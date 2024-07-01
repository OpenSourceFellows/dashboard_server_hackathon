'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.createTable('admins', {
      id: {
        type: Sequelize.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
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
      firstName: {
        field: 'first_name',
        type: Sequelize.DataTypes.STRING,
        allowNull: false,
      },
      lastName: {
        field: 'last_name',
        type: Sequelize.DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false,
        unique: true, // This also adds an index to the column, which will optimize searching by email.
      },
      password: {
        type: Sequelize.DataTypes.TEXT,
        allowNull: false,
      },
      active: {
        type: Sequelize.DataTypes.BOOLEAN,
        allowNull: false,
      },
      // advocacyGroupId: {
      //   field: 'advocacy_group_id',
      //   type: Sequelize.DataTypes.INTEGER,
      //   references: {
      //     model: 'AdvocacyGroup',
      //     key: 'id',
      //   },
      //   allowNull: false,
      //   onUpdate: 'CASCADE',
      //   onDelete: 'CASCADE',
      // },
    });
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.dropTable("admins");
  }
};
