const express = require('express');
const cors = require('cors');
require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');
const sequelize = require('./config/database');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs, {
  customCss: '.swagger-ui .topbar { display: none }',
  swaggerOptions: {
    url: '/api-docs.json',
  },
}));

app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpecs);
});

// Routes
app.use('/api', routes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API Agence Immo is running' });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

// Démarrage du serveur
const startServer = async () => {
  try {
    // Synchronisation avec la base de données
    await sequelize.authenticate();
    console.log('✓ Connexion à la base de données établie');

    await sequelize.sync();
    console.log('✓ Modèles synchronisés avec la base de données');

    app.listen(PORT, () => {
      console.log(`\n🚀 Serveur démarré sur http://localhost:${PORT}`);
      console.log(`📚 Documentation Swagger: http://localhost:${PORT}/api-docs`);
      console.log(`🔗 API: http://localhost:${PORT}/api/properties`);
    });
  } catch (error) {
    console.error('✗ Erreur au démarrage du serveur:', error);
    process.exit(1);
  }
};

startServer();
