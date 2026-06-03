const { Setting, SettingLog } = require('../models');

exports.get = async (_req, res) => {
  const s = await Setting.findOne({ where: { key: 'late_amount' } });
  res.json({ amount: s ? parseInt(s.value) : 50 });
};

exports.update = async (req, res) => {
  const { amount } = req.body;
  const old = await Setting.findOne({ where: { key: 'late_amount' } });
  const oldValue = old ? old.value : null;

  const [s] = await Setting.findOrCreate({
    where: { key: 'late_amount' }, defaults: { value: String(amount) }
  });
  s.value = String(amount);
  await s.save();

  // Write log entry
  await SettingLog.create({
    key:       'late_amount',
    oldValue:  oldValue,
    newValue:  String(amount),
    changedBy: req.admin?.email || 'admin',
  });

  res.json({ amount: parseInt(s.value) });
};

exports.logs = async (_req, res) => {
  const logs = await SettingLog.findAll({ order: [['createdAt', 'DESC']], limit: 100 });
  res.json(logs);
};