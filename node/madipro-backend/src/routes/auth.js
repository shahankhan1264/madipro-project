const express = require('express');
const { body } = require('express-validator');

const {
  register,
  login,
  getMe,
} = require('../controllers/authController');

const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const normalizePhone = (value) => {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
};

/* =========================
   Validation Rules
========================= */

const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 3 })
    .withMessage('Name must be at least 3 characters'),

  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('Please enter a valid email'),

  body('phone')
    .customSanitizer(normalizePhone)
    .trim()
    .matches(/^[0-9]{10}$/)
    .withMessage('Phone number must be 10 digits'),

  body('password')
    .trim()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('Please enter a valid email'),

  body('password')
    .trim()
    .notEmpty()
    .withMessage('Password is required'),
];

/* =========================
   Routes
========================= */

// Register User
router.post(
  '/register',
  registerValidation,
  validate,
  register
);

// Login User
router.post(
  '/login',
  loginValidation,
  validate,
  login
);

// Current Logged In User
router.get(
  '/me',
  protect,
  getMe
);

module.exports = router;
