const sequelize = require('../config/database');
const User = require('./user.model');
const Category = require('./category.model');
const Task = require('./task.model');

// Associations
User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' });
Task.belongsTo(User, { foreignKey: 'userId' });

Category.hasMany(Task, { foreignKey: 'categoryId', onDelete: 'SET NULL' });
Task.belongsTo(Category, { foreignKey: 'categoryId' });

module.exports = { sequelize, User, Category, Task };
