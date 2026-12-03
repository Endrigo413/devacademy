const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const User = require('./user')(sequelize, DataTypes);
const Role = require('./role')(sequelize, DataTypes);
const Permission = require('./permission')(sequelize, DataTypes);
const Progress = require('./progress')(sequelize, DataTypes);
const UserRole = require('./user-role')(sequelize, DataTypes);
const RolePermission = require('./role-permission')(sequelize, DataTypes);
const LessonNote = require('./lesson-note')(sequelize, DataTypes);
const Certificate = require('./certificate')(sequelize, DataTypes);
const ExerciseAttempt = require('./exercise-attempt')(sequelize, DataTypes);
const StudyPlan = require('./study-plan')(sequelize, DataTypes);
const GamificationEvent = require('./gamification-event')(sequelize, DataTypes);

User.belongsToMany(Role, { through: UserRole, as: 'roles', foreignKey: 'userId', otherKey: 'roleId' });
Role.belongsToMany(User, { through: UserRole, as: 'users', foreignKey: 'roleId', otherKey: 'userId' });
Role.belongsToMany(Permission, { through: RolePermission, as: 'permissions', foreignKey: 'roleId', otherKey: 'permissionId' });
Permission.belongsToMany(Role, { through: RolePermission, as: 'roles', foreignKey: 'permissionId', otherKey: 'roleId' });
User.hasMany(Progress, { foreignKey: 'userId', as: 'progress' });
Progress.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(LessonNote, { foreignKey: 'userId', as: 'notes' });
LessonNote.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Certificate, { foreignKey: 'userId', as: 'certificates' });
Certificate.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(ExerciseAttempt, { foreignKey: 'userId', as: 'exerciseAttempts' });
ExerciseAttempt.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasOne(StudyPlan, { foreignKey: 'userId', as: 'studyPlan' });
StudyPlan.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(GamificationEvent, { foreignKey: 'userId', as: 'gamificationEvents' });
GamificationEvent.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = { sequelize, User, Role, Permission, Progress, UserRole, RolePermission, LessonNote, Certificate, ExerciseAttempt, StudyPlan, GamificationEvent };
