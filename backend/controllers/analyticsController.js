const dayjs = require('dayjs');
const { Op, fn, col, literal } = require('sequelize');
const { LateEntry, Employee } = require('../models');

// GET /api/analytics/leaderboard?year=2025&month=5
// Defaults to current month. Returns top late employees + top contributors (₹)
exports.leaderboard = async (req, res) => {
  const year  = parseInt(req.query.year  || dayjs().year());
  const month = parseInt(req.query.month || (dayjs().month() + 1));
  const start = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).startOf('month').toDate();
  const end   = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).endOf('month').toDate();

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

// GET /api/analytics/yearly?year=2025  -> monthly totals for that year
exports.yearly = async (req, res) => {
  const year  = parseInt(req.query.year || dayjs().year());
  const start = dayjs(`${year}-01-01`).startOf('year').toDate();
  const end   = dayjs(`${year}-12-31`).endOf('year').toDate();

  const rows = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: [
      [fn('to_char', col('date'), 'YYYY-MM'), 'month'],
      [fn('SUM', col('amount')), 'total'],
      [fn('COUNT', col('id')), 'count'],
    ],
    group: [literal(`to_char("date", 'YYYY-MM')`)],
    order: [[literal(`to_char("date", 'YYYY-MM')`), 'ASC']],
  });

  res.json({ year, rows });
};

// GET /api/analytics/punctual?year=2025&month=5
// Returns employees with ZERO late entries in that month
exports.mostPunctual = async (req, res) => {
  const year  = parseInt(req.query.year  || dayjs().year());
  const month = parseInt(req.query.month || (dayjs().month() + 1));
  const start = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).startOf('month').toDate();
  const end   = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).endOf('month').toDate();

  const lateIds = (await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: ['EmployeeId'], group: ['EmployeeId'],
  })).map(r => r.EmployeeId);

  const punctual = await Employee.findAll({
    where: lateIds.length ? { id: { [Op.notIn]: lateIds } } : {},
  });
  res.json(punctual);
};