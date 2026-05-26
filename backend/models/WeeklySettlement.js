const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const WeeklySettlement = sequelize.define('WeeklySettlement', {
  weekStart: { type: DataTypes.DATEONLY, allowNull: false },
  weekEnd:   { type: DataTypes.DATEONLY, allowNull: false },
  totalAmount: { type: DataTypes.INTEGER, allowNull: false },
  lateCount:   { type: DataTypes.INTEGER, allowNull: false },
  spentOn:   { type: DataTypes.STRING, allowNull: true },   // "Pizza party"
  settledBy: { type: DataTypes.STRING, allowNull: true },   // admin email
  note:      { type: DataTypes.TEXT,   allowNull: true },
}, {
  indexes: [{ unique: true, fields: ['weekStart'] }],
});

module.exports = WeeklySettlement;