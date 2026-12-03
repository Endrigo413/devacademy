const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class StudyPlan extends Model {}
  StudyPlan.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, unique: true, field: 'user_id' },
    hours: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 1 },
    days: { type: DataTypes.TEXT, allowNull: false, defaultValue: '[]' },
  }, { sequelize, modelName: 'StudyPlan', tableName: 'study_plans', underscored: true });
  return StudyPlan;
};
