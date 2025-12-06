const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Task = sequelize.define('Task', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('todo','in_progress','done'), defaultValue: 'todo' },
  due_date: { type: DataTypes.DATE, allowNull: true },
  attachment_url: { type: DataTypes.STRING, allowNull: true },
}, { timestamps: true });

module.exports = Task;
