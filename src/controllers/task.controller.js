const { Task, Category } = require('../models');
const { Op } = require('sequelize');

// Create Task
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, due_date, categoryId } = req.body;
    const attachment_url = req.file ? req.file.path : null; // local path
    const task = await Task.create({
      title, description, status, due_date, categoryId,
      userId: req.user.id,
      attachment_url
    });
    res.status(201).json(task);
  } catch (err) { next(err); }
};

// Get tasks list with pagination/search/sort
exports.listTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const offset = (page - 1) * limit;
    const search = req.query.search || '';
    const sort_by = req.query.sort_by || 'createdAt';
    const order = req.query.order === 'asc' ? 'ASC' : 'DESC';

    const where = {
      userId: req.user.id,
      [Op.or]: [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ]
    };

    // optional category filter
    if (req.query.categoryId) where.categoryId = req.query.categoryId;

    const { count, rows } = await Task.findAndCountAll({
      where,
      include: [{ model: Category, attributes: ['id','name'] }],
      order: [[sort_by, order]],
      limit,
      offset
    });

    res.json({
      meta: { total: count, page, limit, totalPages: Math.ceil(count/limit) },
      data: rows
    });
  } catch (err) { next(err); }
};

// Get single task
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      },
      include: [{ model: Category, attributes: ['id', 'name'] }]
    });

    if (!task) return res.status(404).json({ message: "Task not found" });

    res.json(task);
  } catch (err) { next(err); }
};

// Update task
exports.updateTask = async (req, res, next) => {
  try {
    const attachment_url = req.file ? req.file.path : null;

    const [updated] = await Task.update(
      {
        title: req.body.title,
        description: req.body.description,
        status: req.body.status,
        due_date: req.body.due_date,
        categoryId: req.body.categoryId,
        attachment_url
      },
      {
        where: {
          id: req.params.id,
          userId: req.user.id
        }
      }
    );

    if (!updated) return res.status(404).json({ message: "Task not found" });

    const task = await Task.findByPk(req.params.id);
    res.json(task);
  } catch (err) { next(err); }
};

// Delete task
exports.deleteTask = async (req, res, next) => {
  try {
    const deleted = await Task.destroy({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!deleted) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted successfully" });
  } catch (err) { next(err); }
};

// Get one, update, delete similarly...
