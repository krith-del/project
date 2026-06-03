'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('LateEntries', {
      id:         { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      date:       { type: Sequelize.DATEONLY, allowNull: false },
      amount:     { type: Sequelize.INTEGER, allowNull: false },
      createdAt:  { allowNull: false, type: Sequelize.DATE },
      updatedAt:  { allowNull: false, type: Sequelize.DATE },
      EmployeeId: { type: Sequelize.INTEGER, allowNull: true, references: { model: 'Employees', key: 'id' }, onDelete: 'CASCADE' },
    });
    await queryInterface.addConstraint('LateEntries', {
      fields: ['EmployeeId', 'date'],
      type:   'unique',
      name:   'unique_employee_date',
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('LateEntries');
  },
};