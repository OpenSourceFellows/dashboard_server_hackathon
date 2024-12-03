'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.createTable('letters', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      campaignId: {
        field: 'campaign_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'campaigns',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      transactionId: {
        field: 'transaction_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'transactions',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      constituentId: {
        field: 'constituent_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'constituents',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      letterTypeId: {
        field: 'letter_type_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'letter_types',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      letterStatusId: {
        field: 'letter_status_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'letter_statuses',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      html: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      mergeVariables: {
        field: 'merge_variables',
        type: Sequelize.JSONB,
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
    return queryInterface.dropTable('letters');
  }
};
