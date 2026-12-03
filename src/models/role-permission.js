const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class RolePermission extends Model {}

  RolePermission.init({
    roleId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      field: 'role_id',
      references: { model: 'roles', key: 'id' },
    },
    permissionId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      field: 'permission_id',
      references: { model: 'permissions', key: 'id' },
    },
  }, {
    sequelize,
    modelName: 'RolePermission',
    tableName: 'role_permissions',
    underscored: true,
    timestamps: false,
  });

  return RolePermission;
};
