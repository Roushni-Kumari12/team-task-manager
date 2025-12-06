const { Category } = require('../models');

exports.create = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const c = await Category.create({ name, description });
    res.status(201).json(c);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const cats = await Category.findAll();
    res.json(cats);
  } catch (err) { next(err); }
};
