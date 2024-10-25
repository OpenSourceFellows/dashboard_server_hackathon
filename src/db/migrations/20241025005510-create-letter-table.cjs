'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.createTable('letter', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      transactionId: {
        field: 'transaction_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Transaction',
          key: 'stripe_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      letterTypeId: {
        field: 'letter_type_id',
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'LetterType',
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
          model: 'LetterStatus',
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
          model: 'Constituent',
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
    return queryInterface.dropTable('letter');
  }
};
