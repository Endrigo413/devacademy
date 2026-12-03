module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('gamification_events', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      source_key: { type: Sequelize.STRING(180), allowNull: false },
      event_type: { type: Sequelize.STRING(40), allowNull: false },
      points: { type: Sequelize.INTEGER, allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
    await queryInterface.addConstraint('gamification_events', { fields: ['user_id', 'source_key'], type: 'unique', name: 'uq_gamification_user_source' });
  },
  async down(queryInterface) { await queryInterface.dropTable('gamification_events'); },
};
