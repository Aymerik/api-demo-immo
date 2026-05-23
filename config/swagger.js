const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Agence Immobilière',
      version: '1.0.0',
      description: 'API REST pour gérer un catalogue de biens immobiliers avec estimation de crédit',
      contact: {
        name: 'Support API',
        email: 'support@agence-immo.local',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur de développement',
      },
    ],
    components: {
      schemas: {
        Property: {
          type: 'object',
          required: ['name', 'city', 'type', 'status', 'price', 'rooms', 'surface', 'dpe'],
          properties: {
            id: {
              type: 'integer',
              example: 1,
              description: 'Identifiant unique du bien',
            },
            name: {
              type: 'string',
              example: 'Villa Méditerranée',
              description: 'Nom du bien immobilier',
            },
            city: {
              type: 'string',
              example: 'Cannes',
              description: 'Ville où se situe le bien',
            },
            type: {
              type: 'string',
              enum: ['house', 'apartment'],
              example: 'house',
              description: 'Type de bien',
            },
            status: {
              type: 'string',
              enum: ['for_sale', 'for_rent'],
              example: 'for_sale',
              description: 'Statut du bien (à vendre ou à louer)',
            },
            price: {
              type: 'number',
              format: 'decimal',
              example: 750000,
              description: 'Prix (si à vendre) ou loyer mensuel (si à louer) en euros',
            },
            rooms: {
              type: 'integer',
              example: 5,
              description: 'Nombre de pièces',
              minimum: 1,
            },
            surface: {
              type: 'number',
              format: 'decimal',
              example: 250,
              description: 'Surface en m²',
            },
            dpe: {
              type: 'string',
              enum: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              example: 'B',
              description: 'Diagnostic de Performance Énergétique',
            },
            description: {
              type: 'string',
              example: 'Superbe villa avec piscine et vue sur la Méditerranée',
              description: 'Description détaillée du bien',
            },
            coverImage: {
              type: 'string',
              format: 'uri',
              example: 'https://images.unsplash.com/photo-...',
              description: 'URL de l\'image de couverture',
            },
            images: {
              type: 'array',
              items: {
                type: 'string',
                format: 'uri',
              },
              example: ['https://images.unsplash.com/photo-1', 'https://images.unsplash.com/photo-2'],
              description: 'Tableau des URLs pour le slider d\'images',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              example: '2024-01-15T10:00:00Z',
              description: 'Date de création',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              example: '2024-01-15T10:00:00Z',
              description: 'Date de dernière modification',
            },
          },
        },
        PropertySummary: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Villa Méditerranée' },
            city: { type: 'string', example: 'Cannes' },
            type: { type: 'string', example: 'house' },
            status: { type: 'string', example: 'for_sale' },
            price: { type: 'number', format: 'decimal', example: 750000 },
            rooms: { type: 'integer', example: 5 },
            coverImage: { type: 'string', format: 'uri', example: 'https://images.unsplash.com/photo-...' },
          },
        },
        LoanEstimate: {
          type: 'object',
          properties: {
            property: {
              type: 'object',
              properties: {
                id: { type: 'integer' },
                name: { type: 'string' },
                price: { type: 'number', format: 'decimal' },
              },
            },
            estimate: {
              type: 'object',
              properties: {
                propertyPrice: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Prix total du bien',
                },
                downPayment: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Apport initial',
                },
                loanAmount: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Montant à emprunter',
                },
                notaryFees: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Frais de notaire (7.5%)',
                },
                agencyFees: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Frais d\'agence (barème dégressif)',
                },
                interestRate: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Taux d\'intérêt annuel en %',
                },
                loanDuration: {
                  type: 'integer',
                  description: 'Durée du crédit en années',
                },
                monthlyPayment: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Mensualité estimée',
                },
                totalInterests: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Montant total des intérêts',
                },
                totalRepaid: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Montant total remboursé',
                },
                totalWithAllFees: {
                  type: 'number',
                  format: 'decimal',
                  description: 'Prix total avec frais de notaire et agence',
                },
              },
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            error: { type: 'string', example: 'Bien immobilier non trouvé' },
          },
        },
      },
    },
  },
  apis: ['./routes/index.js'],
};

const specs = swaggerJsdoc(options);
module.exports = specs;
