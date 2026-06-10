const express = require('express');
const { body } = require('express-validator');
const {
  placeOrder, getMyOrders, getOrder, cancelOrder, getAllOrders, updateOrderStatus,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const csrfProtection = require('../middleware/csrfProtection');

const router = express.Router();

// User routes
router.post('/', csrfProtection, protect, [
  body('items').isArray({ min: 1 }).withMessage('Order must have at least one item'),
  body('deliveryAddress.name').notEmpty().withMessage('Delivery name is required'),
  body('deliveryAddress.phone').notEmpty().withMessage('Delivery phone is required'),
  body('deliveryAddress.address').notEmpty().withMessage('Delivery address is required'),
  body('deliveryAddress.city').notEmpty().withMessage('City is required'),
  body('deliveryAddress.state').notEmpty().withMessage('State is required'),
  body('deliveryAddress.pincode').notEmpty().withMessage('Pincode is required'),
  body('paymentMethod').isIn(['cod', 'upi', 'card', 'netbanking']).withMessage('Invalid payment method'),
], validate, placeOrder);

router.get('/my',  protect, getMyOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/cancel', csrfProtection, protect, cancelOrder);

// Admin routes
router.get('/',           protect, adminOnly, getAllOrders);
router.put('/:id/status', csrfProtection, protect, adminOnly, updateOrderStatus);

module.exports = router;
