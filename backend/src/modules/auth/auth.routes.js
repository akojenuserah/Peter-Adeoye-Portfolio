const express = require('express');
const { body } = require('express-validator');
const auth = require('../../middleware/auth');
const validate = require('../../middleware/validate');
const { loginLimiter, changePasswordLimiter } = require('../../middleware/rateLimit');
const { PASSWORD_COMPLEXITY_REGEX, PASSWORD_REQUIREMENTS_MESSAGE } = require('./password-policy');
const { login, logout, me, changePassword } = require('./auth.controller');

const router = express.Router();

// isString()/notEmpty() reject non-string payloads (e.g. an array of
// candidate passwords) with a clean 400 before they ever reach bcrypt.
const loginValidators = [
  body('email').isString().trim().notEmpty().withMessage('Email is required').bail().isEmail().withMessage('Enter a valid email'),
  body('password').isString().notEmpty().withMessage('Password is required'),
];

const changePasswordValidators = [
  body('currentPassword').isString().notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isString()
    .matches(PASSWORD_COMPLEXITY_REGEX)
    .withMessage(PASSWORD_REQUIREMENTS_MESSAGE),
  body('confirmPassword')
    .isString()
    .custom((value, { req }) => value === req.body.newPassword)
    .withMessage('Passwords do not match'),
];

router.post('/login', loginLimiter, loginValidators, validate, login);
router.post('/logout', logout);
router.get('/me', auth, me);
router.post('/change-password', auth, changePasswordLimiter, changePasswordValidators, validate, changePassword);

module.exports = router;
