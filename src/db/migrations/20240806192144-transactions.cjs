'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.createTable('transactions', {
      id: {
        type: Sequelize.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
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
      stripeId: {
        field: 'stripe_id',
        type: Sequelize.DataTypes.STRING,
        allowNull: false,
      },
      amount: {
        field: 'amount',
        type: Sequelize.DataTypes.INTEGER,
        allowNull: false,
        
      },
      statusId: {
        field: 'status_id',
        type: Sequelize.DataTypes.STRING,
        allowNull: false,
      },
      constituentId: {
        field: 'constituent_id',
        type: Sequelize.DataTypes.INTEGER,
        references: {
          model: {
            tableName: 'constituents'
          },
          key: 'id',
        },
        allowNull: false,
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
    });
  },



  async down(queryInterface) {
    return queryInterface.dropTable('transactions');
  },


};
