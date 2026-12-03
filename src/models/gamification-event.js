const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class GamificationEvent extends Model {}
  GamificationEvent.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
    sourceKey: { type: DataTypes.STRING(180), allowNull: false, field: 'source_key' },
    eventType: { type: DataTypes.STRING(40), allowNull: false, field: 'event_type' },
    points: { type: DataTypes.INTEGER, allowNull: false },
  }, { sequelize, modelName: 'GamificationEvent', tableName: 'gamification_events', underscored: true, indexes: [{ unique: true, fields: ['user_id', 'source_key'] }] });
  return GamificationEvent;
};
