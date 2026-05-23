const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Property = sequelize.define('Property', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  type: {
    type: DataTypes.ENUM('house', 'apartment'),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('for_sale', 'for_rent'),
    allowNull: false,
    comment: 'Statut: for_sale (à vendre) ou for_rent (à louer)',
  },
  price: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
    comment: 'Prix ou loyer (en euros)',
  },
  rooms: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
    },
  },
  surface: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    comment: 'Surface en m²',
  },
  dpe: {
    type: DataTypes.ENUM('A', 'B', 'C', 'D', 'E', 'F', 'G'),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  coverImage: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'URL de l\'image de couverture',
  },
  images: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: [],
    comment: 'Array d\'URLs pour le slider',
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'properties',
  timestamps: true,
});

module.exports = Property;
