const dayjs = require('dayjs');
const { Op, fn, col } = require('sequelize');
const { LateEntry, WeeklySettlement } = require('../models');

// GET /api/settlements?view=week|month&year=2025&month=5
exports.list = async (req, res) => {
  const { view, year, month } = req.query;
  let where = {};

  if (view === 'week') {
    // Current week only
    const weekStart = dayjs().startOf('week').add(1, 'day').format('YYYY-MM-DD');
    const weekEnd   = dayjs().startOf('week').add(7, 'day').format('YYYY-MM-DD');
    where.weekStart = { [Op.between]: [weekStart, weekEnd] };
  } else if (view === 'month' && year && month) {
    const start = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).startOf('month').format('YYYY-MM-DD');
    const end   = dayjs(`${year}-${String(month).padStart(2,'0')}-01`).endOf('month').format('YYYY-MM-DD');
    where.weekStart = { [Op.between]: [start, end] };
  }

  const rows = await WeeklySettlement.findAll({
    where,
    order: [['createdAt', 'DESC']],
  });
  res.json(rows);
};

// GET /api/settlements/inventory
exports.inventory = async (req, res) => {
  // Total ever collected = sum of ALL late entries ever
  const allEntriesResult = await LateEntry.findAll({
    attributes: [[fn('SUM', col('amount')), 'total']],
    raw: true,
  });
  const totalEverCollected = parseInt(allEntriesResult[0]?.total || 0);

  // Total spent = sum of actualSpent across ALL settlements
  const settlements = await WeeklySettlement.findAll();
  let totalSpent = 0;
  settlements.forEach(s => {
    totalSpent += s.actualSpent ?? 0;
  });

  const inventoryCurrentFunds = totalEverCollected - totalSpent;

  res.json({ totalEverCollected, totalSpent, inventoryCurrentFunds });
};

// POST /api/settlements/close
exports.closeCurrentWeek = async (req, res) => {
  const { spentOn, actualSpent, note } = req.body;

  if (!actualSpent || actualSpent === '') {
    return res.status(400).json({ message: 'Please enter the amount spent.' });
  }

  const spent = parseInt(actualSpent);
  if (isNaN(spent) || spent <= 0) {
    return res.status(400).json({ message: 'Amount spent must be a positive number.' });
  }

  // Check current inventory balance — cannot spend more than what is available
  const allEntriesResult = await LateEntry.findAll({
    attributes: [[fn('SUM', col('amount')), 'total']],
    raw: true,
  });
  const totalEverCollected = parseInt(allEntriesResult[0]?.total || 0);

  const allSettlements = await WeeklySettlement.findAll();
  let totalAlreadySpent = 0;
  allSettlements.forEach(s => { totalAlreadySpent += s.actualSpent ?? 0; });

  const currentBalance = totalEverCollected - totalAlreadySpent;

  if (spent > currentBalance) {
    return res.status(400).json({
      message: `Cannot spend ₹${spent}. Current inventory balance is only ₹${currentBalance}.`,
    });
  }

  // Use current week range for reference but allow multiple per week
  const weekStart = dayjs().startOf('week').add(1, 'day');
  const weekEnd   = weekStart.add(6, 'day');

  // totalAmount = what was collected this week (for record keeping)
  const entries = await LateEntry.findAll({
    where: {
      date: {
        [Op.between]: [
          weekStart.format('YYYY-MM-DD'),
          weekEnd.format('YYYY-MM-DD'),
        ],
      },
    },
  });
  const totalAmount = entries.reduce((sum, e) => sum + e.amount, 0);
  const lateCount   = entries.length;

  const settlement = await WeeklySettlement.create({
    weekStart:   weekStart.format('YYYY-MM-DD'),
    weekEnd:     weekEnd.format('YYYY-MM-DD'),
    totalAmount,
    lateCount,
    actualSpent: spent,
    spentOn,
    note,
    settledBy: req.admin?.email || 'admin',
  });

  res.status(201).json(settlement);
};