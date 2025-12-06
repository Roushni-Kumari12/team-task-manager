const router = require('express').Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth.middleware');
const cat = require('../controllers/category.controller');

router.get('/', auth, cat.list);
router.post('/', auth, [ body('name').notEmpty() ], cat.create);

module.exports = router;
