'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('Projects', [
      { name: 'Firstly Project', userId: 1, createdAt: new Date(), updatedAt: new Date() }
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('Projects', null, {});
  }
};
