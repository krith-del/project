const dayjs = require('dayjs');
const { LateEntry, Employee } = require('../models');
const { Op, fn, col } = require('sequelize');

// GET /api/reports/weekly
exports.weeklyByEmployee = async (_req, res) => {
  const start = dayjs().startOf('week').add(1,'day').format('YYYY-MM-DD');
  const end   = dayjs().endOf('week').add(1,'day').format('YYYY-MM-DD');

  const summary = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: ['EmployeeId',
      [fn('COUNT', col('LateEntry.id')), 'days'],
      [fn('SUM', col('amount')), 'total']],
    include: [{ model: Employee, attributes: ['name','empCode'] }],
    group: ['EmployeeId','Employee.id'], raw: true, nest: true
  });

  // Fetch actual late dates for this week per employee
  const entries = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: ['EmployeeId', 'date'],
    order: [['date','ASC']], raw: true
  });

  const dateMap = {};
  entries.forEach(e => {
    if (!dateMap[e.EmployeeId]) dateMap[e.EmployeeId] = [];
    dateMap[e.EmployeeId].push(e.date);
  });

  const data = summary.map(row => ({
    ...row,
    lateDates: dateMap[row.EmployeeId] || []
  }));

  res.json({ start, end, data });
};

// GET /api/reports/monthly?year=2025&month=5
exports.monthlyByEmployee = async (req, res) => {
  const year  = parseInt(req.query.year  || dayjs().year());
  const month = parseInt(req.query.month || (dayjs().month() + 1));
  const start = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).startOf('month').format('YYYY-MM-DD');
  const end   = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).endOf('month').format('YYYY-MM-DD');

  const summary = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: ['EmployeeId',
      [fn('COUNT', col('LateEntry.id')), 'days'],
      [fn('SUM', col('amount')), 'total']],
    include: [{ model: Employee, attributes: ['name','empCode'] }],
    group: ['EmployeeId','Employee.id'], raw: true, nest: true
  });

  const entries = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: ['EmployeeId', 'date', 'amount'],
    order: [['date','ASC']], raw: true
  });

  const dateMap = {};
  entries.forEach(e => {
    if (!dateMap[e.EmployeeId]) dateMap[e.EmployeeId] = [];
    dateMap[e.EmployeeId].push(e.date);
  });

  const data = summary.map(row => ({
    ...row,
    lateDates: dateMap[row.EmployeeId] || []
  }));

  res.json({ start, end, year, month, data });
};

// GET /api/reports/history?year=&month=&day=
exports.history = async (req, res) => {
  const { year, month, day } = req.query;
  let where = {};

  if (day && month && year) {
    const d = `${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    where.date = d;
  } else if (month && year) {
    const start = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).startOf('month').format('YYYY-MM-DD');
    const end   = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).endOf('month').format('YYYY-MM-DD');
    where.date = { [Op.between]: [start, end] };
  } else if (year) {
    where.date = { [Op.between]: [`${year}-01-01`, `${year}-12-31`] };
  }

  const entries = await LateEntry.findAll({
    where,
    include: [{ model: Employee, attributes: ['name'] }],
    order: [['date','DESC']], limit: 500
  });
  res.json(entries);
};