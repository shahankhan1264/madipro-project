const express = require('express');
const { body } = require('express-validator');
const { validateCoupon, getCoupons, createCoupon, updateCoupon, deleteCoupon } = require('../controllers/couponController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const csrfProtection = require('../middleware/csrfProtection');

const router = express.Router();

router.post('/validate', csrfProtection, protect, validateCoupon);

// Admin
router.get('/',    protect, adminOnly, getCoupons);
router.post('/',   csrfProtection, protect, adminOnly, [
  body('code').notEmpty().withMessage('Code is required'),
  body('discount').isInt({ min: 1, max: 100 }).withMessage('Discount must be 1-100'),
], validate, createCoupon);
router.put('/:id',    csrfProtection, protect, adminOnly, updateCoupon);
router.delete('/:id', csrfProtection, protect, adminOnly, deleteCoupon);

module.exports = router;
