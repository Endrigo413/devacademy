const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Progress extends Model {}

  Progress.init({
    userId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      field: 'user_id',
      references: { model: 'users', key: 'id' },
    },
    lesson: { type: DataTypes.STRING(120), primaryKey: true, allowNull: false },
  }, {
    sequelize,
    modelName: 'Progress',
    tableName: 'progress',
    underscored: true,
    timestamps: false,
  });

  return Progress;
};
