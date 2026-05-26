const { Setting } = require('../models');

exports.get = async (_req, res) => {
  const s = await Setting.findOne({ where: { key: 'late_amount' } });
  res.json({ amount: s ? parseInt(s.value) : 50 });
};

exports.update = async (req, res) => {
  const { amount } = req.body;
  const [s] = await Setting.findOrCreate({
    where: { key: 'late_amount' }, defaults: { value: String(amount) }
  });
  s.value = String(amount); await s.save();
  res.json({ amount: parseInt(s.value) });
};