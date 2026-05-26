const dayjs = require('dayjs');
const { Op, fn, col, literal } = require('sequelize');
const { LateEntry, Employee, sequelize } = require('../models');

// GET /api/analytics/leaderboard?range=month
// Returns top late employees + top contributors (₹)
exports.leaderboard = async (req, res) => {
  const start = dayjs().startOf('month').toDate();
  const end   = dayjs().endOf('month').toDate();

  const rows = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: [
      'EmployeeId',
      [fn('COUNT', col('LateEntry.id')), 'lateCount'],
      [fn('SUM', col('amount')), 'totalPaid'],
    ],
    include: [{ model: Employee, attributes: ['name'] }],
    group: ['EmployeeId', 'Employee.id'],
    order: [[literal('"totalPaid"'), 'DESC']],
  });

  res.json(rows);
};

// GET /api/analytics/monthly  -> last 6 months totals
exports.monthly = async (req, res) => {
  const start = dayjs().subtract(5, 'month').startOf('month').toDate();

  const rows = await LateEntry.findAll({
    where: { date: { [Op.gte]: start } },
    attributes: [
      [fn('to_char', col('date'), 'YYYY-MM'), 'month'],
      [fn('SUM', col('amount')), 'total'],
      [fn('COUNT', col('id')), 'count'],
    ],
    group: [literal(`to_char("date", 'YYYY-MM')`)],
    order: [[literal(`to_char("date", 'YYYY-MM')`), 'ASC']],
  });

  res.json(rows);
};

// GET /api/analytics/punctual  -> employees with ZERO late entries this month
exports.mostPunctual = async (req, res) => {
  const start = dayjs().startOf('month').toDate();
  const end   = dayjs().endOf('month').toDate();

  const lateIds = (await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: ['EmployeeId'], group: ['EmployeeId'],
  })).map(r => r.EmployeeId);

  const punctual = await Employee.findAll({
    where: lateIds.length ? { id: { [Op.notIn]: lateIds } } : {},
  });
  res.json(punctual);
};