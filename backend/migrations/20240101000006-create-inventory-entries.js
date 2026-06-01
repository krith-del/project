'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      CREATE TYPE "enum_InventoryEntries_type" AS ENUM ('adjust', 'spend', 'leftover');
    `);
    await queryInterface.createTable('InventoryEntries', {
      id:        { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      date:      { type: Sequelize.DATEONLY, allowNull: false },
      type:      { type: Sequelize.ENUM('adjust', 'spend', 'leftover'), allowNull: false },
      amount:    { type: Sequelize.INTEGER, allowNull: false },
      note:      { type: Sequelize.STRING, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('InventoryEntries');
    await queryInterface.sequelize.query(`DROP TYPE IF EXISTS "enum_InventoryEntries_type";`);
  },
};