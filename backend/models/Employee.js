const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

module.exports = sequelize.define('Employee', {
  name:       { type: DataTypes.STRING, allowNull: false },
  empCode:    { type: DataTypes.STRING, unique: true, allowNull: false },
  department: { type: DataTypes.STRING },
  email:      { type: DataTypes.STRING, allowNull: true },
  active:     { type: DataTypes.BOOLEAN, defaultValue: true },
});