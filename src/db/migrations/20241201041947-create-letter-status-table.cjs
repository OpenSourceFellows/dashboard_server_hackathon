'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const LetterStatusEnum = ['SENT', 'UNSENT', 'UNDELIVERABLE'];

    return queryInterface.createTable('letter_statuses', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      status: {
        type: Sequelize.ENUM,
        values: Object.values(LetterStatusEnum),
        allowNull: false
      },
      createdAt: {
        field: 'created_at',
        type: Sequelize.DataTypes.DATE(3),
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP(3)')
      },
      updatedAt: {
        field: 'updated_at',
        type: Sequelize.DataTypes.DATE(3),
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP(3)')
      }
    });
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.dropTable('letter_statuses');
  }
};
