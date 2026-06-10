const express = require('express');
const { body } = require('express-validator');
const {
  getProducts, getProduct, createProduct, updateProduct, deleteProduct, addReview, getReviews,
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const csrfProtection = require('../middleware/csrfProtection');

const router = express.Router();

router.get('/',    getProducts);
router.get('/:id', getProduct);

router.post('/', csrfProtection, protect, adminOnly, [
  body('name').notEmpty().withMessage('Name is required'),
  body('brand').notEmpty().withMessage('Brand is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('mrp').isNumeric().withMessage('MRP must be a number'),
  body('description').notEmpty().withMessage('Description is required'),
], validate, createProduct);

router.put('/:id',    csrfProtection, protect, adminOnly, updateProduct);
router.delete('/:id', csrfProtection, protect, adminOnly, deleteProduct);

router.get('/:id/reviews', getReviews);
router.post('/:id/reviews', csrfProtection, protect, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').notEmpty().withMessage('Comment is required'),
], validate, addReview);

module.exports = router;
