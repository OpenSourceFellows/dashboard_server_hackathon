'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const AdvocacyGroupTypes = ['grassroots', 'enviroment', 'pac', 'indigenous_tribe', '']
    queryInterface.addColumn(
      'advocacy_groups',
      'advocacy_group_type',
      {
        type: Sequelize.ENUM,
        values: AdvocacyGroupTypes,
        allowNull: false,
        defaultValue: ''
      }
    );
  },

  async down (queryInterface, _Sequelize) {
    await queryInterface.removeColumn('advocacy_groups', 'advocacy_group_types');
  }
};

