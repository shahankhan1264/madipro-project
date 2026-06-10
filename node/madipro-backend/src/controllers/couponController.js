const mongoose = require('mongoose');
const Coupon = require('../models/Coupon');
const { sendResponse, sendError } = require('../utils/response');

// @desc  Validate coupon
// @route POST /api/coupons/validate
const validateCoupon = async (req, res, next) => {
  try {
    const { code, orderTotal } = req.body;
    if (!code || typeof code !== 'string') return sendError(res, 400, 'Coupon code is required');
    const safeCode = code.replace(/[^A-Z0-9]/gi, '').toUpperCase();
    if (!safeCode) return sendError(res, 400, 'Invalid coupon code');

    const coupon = await Coupon.findOne({ code: safeCode, isActive: true });
    if (!coupon) return sendError(res, 404, 'Invalid coupon code');
    if (coupon.expiresAt && coupon.expiresAt < new Date()) return sendError(res, 400, 'Coupon has expired');
    if (coupon.usedCount >= coupon.maxUses) return sendError(res, 400, 'Coupon usage limit reached');
    if (orderTotal && Number(orderTotal) < coupon.minOrder) {
      return sendError(res, 400, `Minimum order of Rs.${coupon.minOrder} required`);
    }

    const discountAmount = orderTotal ? Math.round(Number(orderTotal) * coupon.discount / 100) : null;

    sendResponse(res, 200, {
      coupon: { code: coupon.code, discount: coupon.discount, discountAmount, description: coupon.description },
    }, 'Coupon is valid');
  } catch (err) {
    next(err);
  }
};

// @desc  Get all coupons (admin)
// @route GET /api/coupons
const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    sendResponse(res, 200, { coupons });
  } catch (err) {
    next(err);
  }
};

// @desc  Create coupon (admin)
// @route POST /api/coupons
const createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create(req.body);
    sendResponse(res, 201, { coupon }, 'Coupon created');
  } catch (err) {
    next(err);
  }
};

// @desc  Update coupon (admin)
// @route PUT /api/coupons/:id
const updateCoupon = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid coupon ID');
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!coupon) return sendError(res, 404, 'Coupon not found');
    sendResponse(res, 200, { coupon }, 'Coupon updated');
  } catch (err) {
    next(err);
  }
};

// @desc  Delete coupon (admin)
// @route DELETE /api/coupons/:id
const deleteCoupon = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid coupon ID');
    const coupon = await Coupon.findByIdAndDelete(req.params.id);
    if (!coupon) return sendError(res, 404, 'Coupon not found');
    sendResponse(res, 200, {}, 'Coupon deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { validateCoupon, getCoupons, createCoupon, updateCoupon, deleteCoupon };
