const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

module.exports = sequelize.define('Setting', {
  key:   { type: DataTypes.STRING, unique: true, allowNull: false },
  value: { type: DataTypes.STRING, allowNull: false },
});