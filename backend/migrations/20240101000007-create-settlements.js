'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Settlements', {
      id:           { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      week_start:   { type: Sequelize.DATEONLY, allowNull: false },
      week_end:     { type: Sequelize.DATEONLY, allowNull: false },
      collected:    { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      actual_spent: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      leftover:     { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      closed_at:    { type: Sequelize.DATE, allowNull: true },
      createdAt:    { allowNull: false, type: Sequelize.DATE },
      updatedAt:    { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Settlements');
  },
};