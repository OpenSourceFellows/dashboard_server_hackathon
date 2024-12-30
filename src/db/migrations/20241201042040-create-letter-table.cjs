'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const STATUS = ['undeliverable', 'unsent', 'sent'];
    const DELIVERY_METHOD = ['email', 'snail_mail'];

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
      status: {
        field: 'status',
        type: Sequelize.ENUM,
        values: STATUS,
        allowNull: false
      },
      deliveryMethod: {
        field: 'delivery_method',
        type: Sequelize.ENUM,
        values: DELIVERY_METHOD,
        allowNull: false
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
