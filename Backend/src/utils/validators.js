const { body, param, validationResult } = require('express-validator');

const regex = {
  username: /^[a-zA-Z0-9_]{3,20}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/,
  phone: /^\+?[0-9\s-]{10,15}$/
};

const userRegistrationValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name must be at most 100 characters'),
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .matches(regex.username).withMessage('Username can only contain letters, numbers, and underscores (3-20 characters)'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .matches(regex.email).withMessage('Please provide a valid email address'),
  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .matches(regex.phone).withMessage('Invalid phone format. Use international format (e.g., +62 812...)'),
  body('password')
    .trim()
    .notEmpty().withMessage('Password is required')
    .matches(regex.password).withMessage('Password must be at least 10 characters and include uppercase, lowercase, number, and special character'),
];

const userUpdateValidation = [
  body('id')
    .isInt({ min: 1 }).withMessage('User ID must be a positive integer'),
  body('name')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Name must be at most 100 characters'),
  body('username')
    .optional()
    .trim()
    .matches(regex.username).withMessage('Invalid username format'),
  body('email')
    .optional()
    .trim()
    .matches(regex.email).withMessage('Invalid email format'),
  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .matches(regex.phone).withMessage('Invalid phone format'),
  body('password')
    .optional()
    .trim()
    .matches(regex.password).withMessage('Password does not meet security requirements'),
  body('balance')
    .optional()
    .isInt({ min: 0 }).withMessage('Balance cannot be negative'),
];

const transactionCreationValidation = [
  body('item_id')
    .isInt({ min: 1 }).withMessage('Item ID must be a valid integer'),
  body('quantity')
    .isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description too long'),
];

const itemValidation = [
  body('price')
    .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
  body('stock')
    .isInt({ min: 0 }).withMessage('Stock cannot be negative'),
];

const transactionIdValidation = [
  param('id').isInt({ min: 1 }).withMessage('Invalid Transaction ID format'),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(err => err.msg);
    return res.status(400).json({
      success: false,
      message: messages.join('. '),
      payload: null,
    });
  }
  next();
};

module.exports = {
  userRegistrationValidation,
  userUpdateValidation,
  transactionCreationValidation,
  itemValidation,
  transactionIdValidation,
  validate,
};