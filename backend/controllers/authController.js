const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Admin } = require('../models');

/*exports.signup = async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email & password required' });
  const exists = await Admin.findOne({ where: { email } });
  if (exists) return res.status(400).json({ error: 'Email already registered' });
  const hash = await bcrypt.hash(password, 10);
  const admin = await Admin.create({ email, password: hash, name });
  const token = jwt.sign({ id: admin.id, email }, process.env.JWT_SECRET    , { expiresIn: '7d' });
  res.json({ token, admin: { id: admin.id, email, name } });
};*/

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ where: { email } });
  if (!admin) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, admin.password);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: admin.id, email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, admin: { id: admin.id, email, name: admin.name } });
};

exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword)
    return res.status(400).json({ error: 'Both current and new password required' });
  if (newPassword.length < 6)
    return res.status(400).json({ error: 'New password must be at least 6 characters' });

  const admin = await Admin.findByPk(req.admin.id);
  if (!admin) return res.status(404).json({ error: 'Admin not found' });

  const ok = await bcrypt.compare(currentPassword, admin.password);
  if (!ok) return res.status(400).json({ error: 'Current password is incorrect' });

  admin.password = await bcrypt.hash(newPassword, 10);
  await admin.save();
  res.json({ message: 'Password updated successfully' });
};

exports.me = async (req, res) => {
  const admin = await Admin.findByPk(req.admin.id, { attributes: ['id', 'email', 'name'] });
  res.json(admin);
};