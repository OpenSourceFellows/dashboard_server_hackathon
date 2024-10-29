'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.createTable('letter_templates', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      campaignId: {
        field: 'campaign_id',
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      subject: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      html: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      mergeVariables: {
        field: 'merge_variables',
        type: Sequelize.JSONB,
        allowNull: true,
      },
      createdAt: {
        field: 'created_at',
        type: Sequelize.DataTypes.DATE(3),
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP(3)'),
      },
      updatedAt: {
        field: 'updated_at',
        type: Sequelize.DataTypes.DATE(3),
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP(3)'),
      },
    });
  },

  async down(queryInterface) {
    return queryInterface.dropTable('letter_templates');
  },
};
