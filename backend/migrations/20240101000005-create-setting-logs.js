'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('SettingLogs', {
      id:        { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      key:       { type: Sequelize.STRING, allowNull: false },
      oldValue:  { type: Sequelize.STRING, allowNull: true },
      newValue:  { type: Sequelize.STRING, allowNull: false },
      changedBy: { type: Sequelize.STRING, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('SettingLogs');
  },
};