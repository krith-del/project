'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('WeeklySettlements', {
      id:          { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      weekStart:   { type: Sequelize.DATEONLY, allowNull: false },
      weekEnd:     { type: Sequelize.DATEONLY, allowNull: false },
      totalAmount: { type: Sequelize.INTEGER, allowNull: false },
      lateCount:   { type: Sequelize.INTEGER, allowNull: false },
      spentOn:     { type: Sequelize.STRING, allowNull: true },
      settledBy:   { type: Sequelize.STRING, allowNull: true },
      note:        { type: Sequelize.TEXT, allowNull: true },
      createdAt:   { allowNull: false, type: Sequelize.DATE },
      updatedAt:   { allowNull: false, type: Sequelize.DATE },
      actualSpent: { type: Sequelize.INTEGER, allowNull: true },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('WeeklySettlements');
  },
};