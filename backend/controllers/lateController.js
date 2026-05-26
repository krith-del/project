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
      return res.status(400).json({ error: 'Already marked late today' });
    res.status(500).json({ error: e.message });
  }
};

exports.unmarkLate = async (req, res) => {
  const { employeeId, date } = req.body;
  const d = date || dayjs().format('YYYY-MM-DD');
  await LateEntry.destroy({ where: { EmployeeId: employeeId, date: d } });
  res.json({ ok: true });
};

exports.todayList = async (_req, res) => {
  const d = dayjs().format('YYYY-MM-DD');
  const entries = await LateEntry.findAll({ where: { date: d } });
  res.json(entries.map(e => e.EmployeeId));
};

exports.weekTotal = async (_req, res) => {
  const start = dayjs().startOf('week').add(1, 'day').format('YYYY-MM-DD'); // Monday
  const end   = dayjs().endOf('week').add(1, 'day').format('YYYY-MM-DD');
  const rows = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: [[fn('SUM', col('amount')), 'total'], [fn('COUNT', col('id')), 'count']],
    raw: true
  });
  res.json({ start, end, total: parseInt(rows[0].total || 0), count: parseInt(rows[0].count || 0) });
};