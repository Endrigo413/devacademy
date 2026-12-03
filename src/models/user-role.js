const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class UserRole extends Model {}

  UserRole.init({
    userId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      field: 'user_id',
      references: { model: 'users', key: 'id' },
    },
    roleId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      field: 'role_id',
      references: { model: 'roles', key: 'id' },
    },
  }, {
    sequelize,
    modelName: 'UserRole',
    tableName: 'user_roles',
    underscored: true,
    timestamps: false,
  });

  return UserRole;
};
