const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ExerciseAttempt extends Model {}

  ExerciseAttempt.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    lessonSlug: { type: DataTypes.STRING(120), allowNull: false, field: 'lesson_slug' },
    selectedAnswer: { type: DataTypes.INTEGER, allowNull: false, field: 'selected_answer' },
    isCorrect: { type: DataTypes.BOOLEAN, allowNull: false, field: 'is_correct' },
  }, {
    sequelize,
    modelName: 'ExerciseAttempt',
    tableName: 'exercise_attempts',
    underscored: true,
    timestamps: true,
    indexes: [{ fields: ['user_id', 'lesson_slug'] }],
  });

  return ExerciseAttempt;
};
