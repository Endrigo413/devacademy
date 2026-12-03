module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.createTable('lesson_notes', {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        user_id: {
          type: Sequelize.INTEGER, allowNull: false,
          references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE',
        },
        lesson_slug: { type: Sequelize.STRING(120), allowNull: false },
        content: { type: Sequelize.TEXT, allowNull: false, defaultValue: '' },
        created_at: { type: Sequelize.DATE, allowNull: false },
        updated_at: { type: Sequelize.DATE, allowNull: false },
      }, { transaction });
      await queryInterface.addConstraint('lesson_notes', {
        fields: ['user_id', 'lesson_slug'], type: 'unique', name: 'uq_lesson_notes_user_lesson', transaction,
      });

      await queryInterface.createTable('certificates', {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        code: { type: Sequelize.STRING(32), allowNull: false, unique: true },
        user_id: {
          type: Sequelize.INTEGER, allowNull: false,
          references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE',
        },
        course_slug: { type: Sequelize.STRING(120), allowNull: false },
        course_name: { type: Sequelize.STRING(160), allowNull: false },
        workload_hours: { type: Sequelize.INTEGER, allowNull: false },
        issued_at: { type: Sequelize.DATE, allowNull: false },
        created_at: { type: Sequelize.DATE, allowNull: false },
        updated_at: { type: Sequelize.DATE, allowNull: false },
      }, { transaction });
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.dropTable('certificates', { transaction });
      await queryInterface.dropTable('lesson_notes', { transaction });
    });
  },
};
