const dayjs = require('dayjs');
const { LateEntry, Employee, Setting } = require('../models');
const { Op, fn, col } = require('sequelize');
 
const getAmount = async () => {
  const s = await Setting.findOne({ where: { key: 'late_amount' } });
  return s ? parseInt(s.value) : 50;
};
 
exports.markLate = async (req, res) => {
  const { employeeId, date } = req.body;
  const d = date || dayjs().format('YYYY-MM-DD');
  try {
    const amount = await getAmount();
    const entry = await LateEntry.create({ EmployeeId: employeeId, date: d, amount });
    res.json(entry);
  } catch (e) {
    if (e.name === 'SequelizeUniqueConstraintError')
      return res.status(400).json({ error: 'Already marked late for this date' });
    res.status(500).json({ error: e.message });
  }
};
 
exports.unmarkLate = async (req, res) => {
  const { employeeId, date } = req.body;
  const d = date || dayjs().format('YYYY-MM-DD');
  await LateEntry.destroy({ where: { EmployeeId: employeeId, date: d } });
  res.json({ ok: true });
};
 
// GET /api/late/day?date=YYYY-MM-DD  — returns employeeIds late on that date
exports.dayList = async (req, res) => {
  const d = req.query.date || dayjs().format('YYYY-MM-DD');
  const entries = await LateEntry.findAll({ where: { date: d } });
  res.json(entries.map(e => e.EmployeeId));
};
 
// kept for backward compat — just calls dayList with today
exports.todayList = async (req, res) => {
  const d = dayjs().format('YYYY-MM-DD');
  const entries = await LateEntry.findAll({ where: { date: d } });
  res.json(entries.map(e => e.EmployeeId));
};
 
exports.weekTotal = async (_req, res) => {
  const start = dayjs().startOf('week').add(1, 'day').format('YYYY-MM-DD');
  const end   = dayjs().endOf('week').add(1, 'day').format('YYYY-MM-DD');
  const rows = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: [[fn('SUM', col('amount')), 'total'], [fn('COUNT', col('id')), 'count']],
    raw: true
  });
  res.json({ start, end, total: parseInt(rows[0].total || 0), count: parseInt(rows[0].count || 0) });
};