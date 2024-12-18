'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const LetterStatusEnum = ['SENT', 'UNSENT', 'UNDELIVERABLE'];
    const LetterTypeEnum = ['SNAIL_MAIL', 'EMAIL'];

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
      letterStatus: {
        field: 'letter_status',
        type: Sequelize.ENUM,
        values: Object.values(LetterStatusEnum),
        allowNull: false
      },
      letterType: {
        field: 'letter_type',
        type: Sequelize.ENUM,
        values: Object.values(LetterTypeEnum),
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
