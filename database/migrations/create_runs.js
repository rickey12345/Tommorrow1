'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Runs', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      projectId: Sequelize.INTEGER,
      language: Sequelize.STRING,
      output: Sequelize.TEXT,
      createdAt: Sequelize.DATE,
      updatedAt: Sequelize.DATE
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('Runs');
  }
};
