'use strict';

const { ENUM } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const AdvocacyGroupTypes = ['grassroots', 'enviroment', 'pac', 'indigenous_tribe']
  queryInterface.addColumn(
    'advocacy_groups',
    'advocacy_group_types',
    {type: Sequelize.ENUM,
     allowNull: false,
     values: AdvocacyGroupTypes
    }
  )}};

