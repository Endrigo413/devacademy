const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Certificate extends Model {}

  Certificate.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    code: { type: DataTypes.STRING(32), allowNull: false, unique: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    courseSlug: { type: DataTypes.STRING(120), allowNull: false, field: 'course_slug' },
    courseName: { type: DataTypes.STRING(160), allowNull: false, field: 'course_name' },
    workloadHours: { type: DataTypes.INTEGER, allowNull: false, field: 'workload_hours' },
    issuedAt: { type: DataTypes.DATE, allowNull: false, field: 'issued_at' },
  }, {
    sequelize,
    modelName: 'Certificate',
    tableName: 'certificates',
    underscored: true,
    timestamps: true,
  });

  return Certificate;
};
