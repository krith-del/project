const { Employee } = require('../models');

exports.list   = async (_, res) => res.json(await Employee.findAll({ order: [['name','ASC']] }));
exports.create = async (req, res) => res.json(await Employee.create(req.body));
exports.update = async (req, res) => {
  await Employee.update(req.body, { where: { id: req.params.id } });
  res.json(await Employee.findByPk(req.params.id));
};
exports.remove = async (req, res) => {
  await Employee.destroy({ where: { id: req.params.id } });
  res.json({ ok: true });
};