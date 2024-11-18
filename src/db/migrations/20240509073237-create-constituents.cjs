'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.createTable('constituents', {
      id: {
        type: Sequelize.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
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
      },
      firstName: {
        field:'first_name',
        type: Sequelize.DataTypes.STRING,
        allowNull: false
      },
      lastName: {
        field: 'last_name',
        type: Sequelize.DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      phone: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false
      },
      addressLine1: {
        field: 'address_line_1',
        type: Sequelize.DataTypes.STRING,
        allowNull: false
      },
      addressLine2: {
        field: 'address_line_2',
        type: Sequelize.DataTypes.STRING,
      },
      city: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false
      },
      state: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false
      },
      zipCode: {
        field: 'zip_code',
        type: Sequelize.DataTypes.STRING,
        allowNull: false
      },
      password: {
        type: Sequelize.DataTypes.TEXT,
        allowNull: false
      }
    });
  },

  async down (queryInterface) {
    return queryInterface.dropTable('constituents');
  },
};
