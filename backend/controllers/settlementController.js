const dayjs = require('dayjs');
const { Op, fn, col } = require('sequelize');
const { LateEntry, Setting, WeeklySettlement } = require('../models');

// GET /api/settlements  -> list all past settlements (newest first)
exports.list = async (req, res) => {
  const rows = await WeeklySettlement.findAll({ order: [['weekStart', 'DESC']] });
  res.json(rows);
};

// POST /api/settlements/close  body: { spentOn, note }
// Closes the CURRENT week: snapshots total + count, then we treat it as archived.
exports.closeCurrentWeek = async (req, res) => {
  const { spentOn, note } = req.body;

  const weekStart = dayjs().startOf('week').add(1, 'day');   // Monday
  const weekEnd   = weekStart.add(6, 'day');                 // Sunday

  // Prevent double-close
  const existing = await WeeklySettlement.findOne({
    where: { weekStart: weekStart.format('YYYY-MM-DD') },
  });
  if (existing) {
    return res.status(400).json({ message: 'This week is already settled.' });
  }

  const entries = await LateEntry.findAll({
    where: {
      date: { [Op.between]: [weekStart.toDate(), weekEnd.toDate()] },
    },
  });

  const totalAmount = entries.reduce((sum, e) => sum + e.amount, 0);
  const lateCount   = entries.length;

  const settlement = await WeeklySettlement.create({
    weekStart: weekStart.format('YYYY-MM-DD'),
    weekEnd:   weekEnd.format('YYYY-MM-DD'),
    totalAmount,
    lateCount,
    spentOn,
    note,
    settledBy: req.admin?.email || 'admin',
  });

  res.status(201).json(settlement);
};