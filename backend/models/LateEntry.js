const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

module.exports = sequelize.define('LateEntry', {
  date:   { type: DataTypes.DATEONLY, allowNull: false },
  amount: { type: DataTypes.INTEGER, allowNull: false },
}, {
  indexes: [{ unique: true, fields: ['EmployeeId', 'date'] }] // duplicate prevention
});