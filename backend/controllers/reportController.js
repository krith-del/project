const dayjs = require('dayjs');
const { LateEntry, Employee } = require('../models');
const { Op, fn, col } = require('sequelize');

exports.weeklyByEmployee = async (_req, res) => {
  const start = dayjs().startOf('week').add(1,'day').format('YYYY-MM-DD');
  const end   = dayjs().endOf('week').add(1,'day').format('YYYY-MM-DD');
  const data = await LateEntry.findAll({
    where: { date: { [Op.between]: [start, end] } },
    attributes: ['EmployeeId',
      [fn('COUNT', col('LateEntry.id')), 'days'],
      [fn('SUM', col('amount')), 'total']],
    include: [{ model: Employee, attributes: ['name','empCode'] }],
    group: ['EmployeeId','Employee.id'], raw: true, nest: true
  });
  res.json({ start, end, data });
};

exports.history = async (_req, res) => {
  const entries = await LateEntry.findAll({
    include: [{ model: Employee, attributes: ['name'] }],
    order: [['date','DESC']], limit: 200
  });
  res.json(entries);
};