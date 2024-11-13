'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.createTable('campaigns', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      campaignText: {
        field: 'campaign_text',
        type: Sequelize.JSONB,
        allowNull: false,
      },
      campaignAssets: {
        field: 'campaign_assets',
        type: Sequelize.JSONB,
        allowNull: false,
      },
      politistatsTemplate: {
        field: 'politistats_template',
        type: Sequelize.JSONB,
        allowNull: false,
      },
      letterTemplateId: {
        field: 'letter_template_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'letter_templates',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      advocacyGroupId: {
        field: 'advocacy_group_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'advocacy_groups',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
    return queryInterface.dropTable('campaigns');
  },
};
