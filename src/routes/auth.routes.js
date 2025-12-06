const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const { body } = require('express-validator');

router.post('/register', [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
], authController.register);

router.post('/login', authController.login);

module.exports = router;
