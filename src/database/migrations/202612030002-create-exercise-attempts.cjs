module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('exercise_attempts', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      user_id: {
        type: Sequelize.INTEGER, allowNull: false,
        references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE',
      },
      lesson_slug: { type: Sequelize.STRING(120), allowNull: false },
      selected_answer: { type: Sequelize.INTEGER, allowNull: false },
      is_correct: { type: Sequelize.BOOLEAN, allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
    await queryInterface.addIndex('exercise_attempts', ['user_id', 'lesson_slug'], { name: 'ix_exercise_attempts_user_lesson' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('exercise_attempts');
  },
};
