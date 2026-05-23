const sequelize = require('../config/database');

const resetDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ Connexion établie');

    await sequelize.sync({ force: true, logging: console.log });
    console.log('✓ Base de données réinitialisée');

    process.exit(0);
  } catch (error) {
    console.error('✗ Erreur:', error);
    process.exit(1);
  }
};

resetDatabase();
