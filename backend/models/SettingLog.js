const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

module.exports = sequelize.define('SettingLog', {
  key:       { type: DataTypes.STRING, allowNull: false },
  oldValue:  { type: DataTypes.STRING, allowNull: true },
  newValue:  { type: DataTypes.STRING, allowNull: false },
  changedBy: { type: DataTypes.STRING, allowNull: true },
});