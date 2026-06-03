const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const WeeklySettlement = sequelize.define('WeeklySettlement', {
  weekStart:   { type: DataTypes.DATEONLY, allowNull: false },
  weekEnd:     { type: DataTypes.DATEONLY, allowNull: false },
  totalAmount: { type: DataTypes.INTEGER, allowNull: false },
  lateCount:   { type: DataTypes.INTEGER, allowNull: false },
  actualSpent: { type: DataTypes.INTEGER, allowNull: true },
  spentOn:     { type: DataTypes.STRING,  allowNull: true },
  settledBy:   { type: DataTypes.STRING,  allowNull: true },
  note:        { type: DataTypes.TEXT,    allowNull: true },
});

module.exports = WeeklySettlement;