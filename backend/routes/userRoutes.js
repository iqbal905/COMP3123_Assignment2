const express = require('express');
const { body } = require('express-validator');
const ctrl = require('../controllers/userController');

const router = express.Router();

router.post(
  '/signup',
  [
    body('username').notEmpty().withMessage('Username required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password too short'),
  ],
  ctrl.signup
);

router.post('/login', ctrl.login);

module.exports = router;