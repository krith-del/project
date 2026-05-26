const sequelize = require('../config/db');
const Admin = require('./Admin');
const Employee = require('./Employee');
const LateEntry = require('./LateEntry');
const Setting = require('./Setting');
const WeeklySettlement = require('./WeeklySettlement');
Employee.hasMany(LateEntry, { onDelete: 'CASCADE' });
LateEntry.belongsTo(Employee);
module.exports = { sequelize, Admin, Employee, LateEntry, Setting, WeeklySettlement };
