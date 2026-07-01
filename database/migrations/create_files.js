'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Files', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      filename: Sequelize.STRING,
      content: Sequelize.TEXT,
      projectId: Sequelize.INTEGER,
      createdAt: Sequelize.DATE,
      updatedAt: Sequelize.DATE
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('Files');
  }
};
