module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('study_plans', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      user_id: { type: Sequelize.INTEGER, allowNull: false, unique: true, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      hours: { type: Sequelize.FLOAT, allowNull: false, defaultValue: 1 },
      days: { type: Sequelize.TEXT, allowNull: false, defaultValue: '[]' },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
  },
  async down(queryInterface) { await queryInterface.dropTable('study_plans'); },
};
