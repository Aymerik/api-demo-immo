const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Récupère la liste des biens immobiliers
 *     description: Retourne une liste paginée des biens avec filtres optionnels
 *     tags:
 *       - Biens Immobiliers
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Numéro de page
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Nombre de résultats par page
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [house, apartment]
 *         description: Type de bien
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [for_sale, for_rent]
 *         description: Statut du bien (à vendre ou à louer)
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *         description: Ville (recherche partielle)
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Recherche par nom du bien
 *       - in: query
 *         name: priceMin
 *         schema:
 *           type: number
 *         description: Prix minimum en euros
 *       - in: query
 *         name: priceMax
 *         schema:
 *           type: number
 *         description: Prix maximum en euros
 *       - in: query
 *         name: roomsMin
 *         schema:
 *           type: integer
 *         description: Nombre minimum de pièces
 *       - in: query
 *         name: roomsMax
 *         schema:
 *           type: integer
 *         description: Nombre maximum de pièces
 *       - in: query
 *         name: surfaceMin
 *         schema:
 *           type: number
 *         description: Surface minimale en m²
 *       - in: query
 *         name: surfaceMax
 *         schema:
 *           type: number
 *         description: Surface maximale en m²
 *       - in: query
 *         name: dpe
 *         schema:
 *           type: string
 *           enum: [A, B, C, D, E, F, G]
 *         description: Lettre du Diagnostic de Performance Énergétique
 *     responses:
 *       200:
 *         description: Liste des biens récupérée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/PropertySummary'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     pages:
 *                       type: integer
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/properties', propertyController.getProperties);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Récupère le détail d'un bien immobilier
 *     description: Retourne toutes les informations d'un bien spécifique
 *     tags:
 *       - Biens Immobiliers
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identifiant du bien
 *     responses:
 *       200:
 *         description: Détail du bien récupéré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Property'
 *       404:
 *         description: Bien non trouvé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/properties/:id', propertyController.getPropertyDetail);

/**
 * @swagger
 * /api/properties/estimate/loan:
 *   post:
 *     summary: Calcule une estimation de crédit
 *     description: Calcule une estimation des mensualités et des frais associés à un crédit immobilier
 *     tags:
 *       - Estimation de Crédit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *               - downPayment
 *               - interestRate
 *               - loanDuration
 *             properties:
 *               propertyId:
 *                 type: integer
 *                 example: 1
 *                 description: Identifiant du bien
 *               downPayment:
 *                 type: number
 *                 example: 150000
 *                 description: Apport initial en euros
 *               interestRate:
 *                 type: number
 *                 example: 3.5
 *                 description: Taux d'intérêt annuel en pourcentage
 *               loanDuration:
 *                 type: integer
 *                 example: 25
 *                 description: Durée du crédit en années
 *     responses:
 *       200:
 *         description: Estimation du crédit calculée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/LoanEstimate'
 *       400:
 *         description: Paramètres invalides
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Bien non trouvé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/properties/estimate/loan', propertyController.calculateLoanEstimate);

module.exports = router;
