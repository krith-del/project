'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Employees', {
      id:         { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      name:       { type: Sequelize.STRING, allowNull: false },
      empCode:    { type: Sequelize.STRING, allowNull: false, unique: true },
      department: { type: Sequelize.STRING, allowNull: true },
      email:      { type: Sequelize.STRING, allowNull: true },
      active:     { type: Sequelize.BOOLEAN, allowNull: true, defaultValue: true },
      createdAt:  { allowNull: false, type: Sequelize.DATE },
      updatedAt:  { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Employees');
  },
};