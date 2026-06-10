const express = require('express');
const { body } = require('express-validator');
const {
  updateProfile, changePassword, getAddresses, addAddress, updateAddress,
  deleteAddress, setDefaultAddress, getAllUsers,
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const csrfProtection = require('../middleware/csrfProtection');

const router = express.Router();

router.put('/profile', csrfProtection, protect, [
  body('name').notEmpty().withMessage('Name is required'),
], validate, updateProfile);

router.put('/password', csrfProtection, protect, [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
], validate, changePassword);

router.get('/addresses',                                    protect, getAddresses);
router.post('/addresses',                   csrfProtection, protect, addAddress);
router.put('/addresses/:addrId',            csrfProtection, protect, updateAddress);
router.delete('/addresses/:addrId',         csrfProtection, protect, deleteAddress);
router.put('/addresses/:addrId/default',    csrfProtection, protect, setDefaultAddress);

// Admin
router.get('/', protect, adminOnly, getAllUsers);

module.exports = router;
