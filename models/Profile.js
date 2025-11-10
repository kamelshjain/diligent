const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  fullName: {
    type: DataTypes.STRING
  },
  shippingAddress: {
    type: DataTypes.STRING
  },
  billingAddress: {
    type: DataTypes.STRING
  },
  phone: {
    type: DataTypes.STRING
  }
});

module.exports = Profile;
