const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class LessonNote extends Model {}

  LessonNote.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    lessonSlug: { type: DataTypes.STRING(120), allowNull: false, field: 'lesson_slug' },
    content: { type: DataTypes.TEXT, allowNull: false, defaultValue: '' },
  }, {
    sequelize,
    modelName: 'LessonNote',
    tableName: 'lesson_notes',
    underscored: true,
    timestamps: true,
    indexes: [{ unique: true, fields: ['user_id', 'lesson_slug'] }],
  });

  return LessonNote;
};
