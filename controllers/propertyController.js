const { Property } = require('../models');
const { Op } = require('sequelize');

/**
 * Récupère la liste des biens avec pagination et filtres
 * Query params:
 *  - page (default: 1)
 *  - limit (default: 10)
 *  - type (house|apartment)
 *  - status (for_sale|for_rent)
 *  - city
 *  - priceMin
 *  - priceMax
 *  - roomsMin
 *  - roomsMax
 *  - surfaceMin
 *  - surfaceMax
 *  - dpe
 *  - search (recherche par nom)
 */
exports.getProperties = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      type,
      status,
      city,
      priceMin,
      priceMax,
      roomsMin,
      roomsMax,
      surfaceMin,
      surfaceMax,
      dpe,
      search,
    } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);
    const where = {};

    // Filtres optionnels
    if (type) where.type = type;
    if (status) where.status = status;
    if (city) where.city = { [Op.iLike]: `%${city}%` };
    if (dpe) where.dpe = dpe;
    if (search) where.name = { [Op.iLike]: `%${search}%` };

    // Filtres de plage
    if (priceMin || priceMax) {
      where.price = {};
      if (priceMin) where.price[Op.gte] = parseFloat(priceMin);
      if (priceMax) where.price[Op.lte] = parseFloat(priceMax);
    }

    if (roomsMin || roomsMax) {
      where.rooms = {};
      if (roomsMin) where.rooms[Op.gte] = parseInt(roomsMin);
      if (roomsMax) where.rooms[Op.lte] = parseInt(roomsMax);
    }

    if (surfaceMin || surfaceMax) {
      where.surface = {};
      if (surfaceMin) where.surface[Op.gte] = parseFloat(surfaceMin);
      if (surfaceMax) where.surface[Op.lte] = parseFloat(surfaceMax);
    }

    const { count, rows } = await Property.findAndCountAll({
      where,
      attributes: ['id', 'name', 'city', 'type', 'status', 'price', 'coverImage', 'rooms'],
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Récupère le détail d'un bien par son ID
 */
exports.getPropertyDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await Property.findByPk(id);

    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Bien immobilier non trouvé',
      });
    }

    res.json({
      success: true,
      data: property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Calcule l'estimation de crédit
 * Body:
 *  - propertyId: ID du bien
 *  - downPayment: Apport en euros
 *  - interestRate: Taux d'intérêt annuel (en %)
 *  - loanDuration: Durée du crédit en années
 */
exports.calculateLoanEstimate = async (req, res) => {
  try {
    const { propertyId, downPayment, interestRate, loanDuration } = req.body;

    // Validation
    if (!propertyId || downPayment === undefined || !interestRate || !loanDuration) {
      return res.status(400).json({
        success: false,
        error: 'Paramètres manquants: propertyId, downPayment, interestRate, loanDuration',
      });
    }

    const property = await Property.findByPk(propertyId);

    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Bien immobilier non trouvé',
      });
    }

    const propertyPrice = parseFloat(property.price);
    const downPaymentAmount = parseFloat(downPayment);
    const rate = parseFloat(interestRate) / 100 / 12; // Taux mensuel
    const months = parseInt(loanDuration) * 12;

    // Validation des montants
    if (downPaymentAmount >= propertyPrice) {
      return res.status(400).json({
        success: false,
        error: 'L\'apport ne peut pas être égal ou supérieur au prix du bien',
      });
    }

    const loanAmount = propertyPrice - downPaymentAmount;

    // Calcul des frais de notaire (environ 7-8% du prix pour un achat)
    const notaryFees = propertyPrice * 0.075; // 7.5%

    // Barème des frais d'agence (généralement 5-6% du prix)
    let agencyFees;
    if (propertyPrice < 50000) {
      agencyFees = propertyPrice * 0.06; // 6%
    } else if (propertyPrice < 200000) {
      agencyFees = propertyPrice * 0.055; // 5.5%
    } else if (propertyPrice < 500000) {
      agencyFees = propertyPrice * 0.05; // 5%
    } else {
      agencyFees = propertyPrice * 0.045; // 4.5%
    }

    // Calcul de la mensualité avec la formule du crédit
    // M = P * [r(1+r)^n] / [(1+r)^n - 1]
    const monthlyPayment =
      (loanAmount * rate * Math.pow(1 + rate, months)) /
      (Math.pow(1 + rate, months) - 1);

    // Montant total des intérêts
    const totalInterests = monthlyPayment * months - loanAmount;

    // Montant total remboursé
    const totalRepaid = loanAmount + totalInterests;

    res.json({
      success: true,
      data: {
        property: {
          id: property.id,
          name: property.name,
          price: parseFloat(property.price),
        },
        estimate: {
          propertyPrice: parseFloat(property.price),
          downPayment: downPaymentAmount,
          loanAmount: parseFloat(loanAmount.toFixed(2)),
          notaryFees: parseFloat(notaryFees.toFixed(2)),
          agencyFees: parseFloat(agencyFees.toFixed(2)),
          interestRate: parseFloat(interestRate),
          loanDuration: loanDuration,
          monthlyPayment: parseFloat(monthlyPayment.toFixed(2)),
          totalInterests: parseFloat(totalInterests.toFixed(2)),
          totalRepaid: parseFloat(totalRepaid.toFixed(2)),
          totalWithAllFees: parseFloat(
            (propertyPrice + notaryFees + agencyFees).toFixed(2)
          ),
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
