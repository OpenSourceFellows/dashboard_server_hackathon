'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.addConstraint('campaigns', {
      fields: ['letter_template_id'],
      type: 'foreign key',
      references: {
        table: 'letter_templates',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    await queryInterface.addConstraint('letter_templates', {
      fields: ['campaign_id'],
      type: 'foreign key',
      references: {
        table: 'campaigns',
        field: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint('campaigns', 'campaigns_letter_template_id_fkey');
    await queryInterface.removeConstraint('letter_templates', 'letter_templates_campaign_id_fkey');
  },
};
