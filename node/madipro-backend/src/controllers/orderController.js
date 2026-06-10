const mongoose = require('mongoose');
const Order   = require('../models/Order');
const Product = require('../models/Product');
const Coupon  = require('../models/Coupon');
const { sendResponse, sendError } = require('../utils/response');

const VALID_STATUSES = ['Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];

// @desc  Place new order
// @route POST /api/orders
const placeOrder = async (req, res, next) => {
  try {
    const { items, deliveryAddress, paymentMethod, couponCode } = req.body;

    if (!items || items.length === 0) return sendError(res, 400, 'No items in order');

    let itemsTotal = 0;
    const orderItems = [];

    for (const item of items) {
      const qty = parseInt(item.qty, 10);
      if (isNaN(qty) || qty < 1) return sendError(res, 400, 'Invalid item quantity');

      if (!mongoose.isValidObjectId(item.product)) {
        return sendError(res, 400, `Invalid product ID: ${item.product}`);
      }

      const product = await Product.findById(item.product);
      if (!product || !product.isActive) return sendError(res, 400, `Product not found: ${item.product}`);
      if (!product.inStock || product.stock <= 0) return sendError(res, 400, `${product.name} is out of stock`);
      if (product.stock < qty) return sendError(res, 400, `Only ${product.stock} unit(s) of ${product.name} available`);
      if (product.prescription) return sendError(res, 400, `${product.name} requires prescription approval before ordering`);

      orderItems.push({
        product: product._id,
        name:    product.name,
        brand:   product.brand,
        price:   product.price,
        qty,
        image:   product.image,
      });
      itemsTotal += product.price * qty;
    }

    // Coupon validation
    let discount = 0;
    let validCoupon = null;
    if (couponCode) {
      validCoupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
      if (!validCoupon)                                              return sendError(res, 400, 'Invalid coupon code');
      if (validCoupon.expiresAt && validCoupon.expiresAt < new Date()) return sendError(res, 400, 'Coupon has expired');
      if (validCoupon.usedCount >= validCoupon.maxUses)              return sendError(res, 400, 'Coupon usage limit reached');
      if (itemsTotal < validCoupon.minOrder)                         return sendError(res, 400, `Minimum order of Rs.${validCoupon.minOrder} required for this coupon`);
      discount = Math.round(itemsTotal * validCoupon.discount / 100);
    }

    const deliveryFee = itemsTotal > 499 ? 0 : 49;
    const grandTotal  = itemsTotal - discount + deliveryFee;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      deliveryAddress,
      paymentMethod,
      itemsTotal,
      deliveryFee,
      discount,
      couponCode: validCoupon ? validCoupon.code : undefined,
      grandTotal,
    });

    if (validCoupon) {
      validCoupon.usedCount += 1;
      await validCoupon.save();
    }

    // Atomically decrement stock and update inStock flag
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, [
        { $set: { stock: { $max: [0, { $subtract: ['$stock', item.qty] }] } } },
        { $set: { inStock: { $gt: [{ $max: [0, { $subtract: ['$stock', item.qty] }] }, 0] } } },
      ]);
    }

    sendResponse(res, 201, { order }, 'Order placed successfully');
  } catch (err) {
    next(err);
  }
};

// @desc  Get logged-in user's orders
// @route GET /api/orders/my
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'name image')
      .sort({ createdAt: -1 });
    sendResponse(res, 200, { orders });
  } catch (err) {
    next(err);
  }
};

// @desc  Get single order
// @route GET /api/orders/:id
const getOrder = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid order ID');
    const order = await Order.findById(req.params.id).populate('items.product', 'name image brand');
    if (!order) return sendError(res, 404, 'Order not found');
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return sendError(res, 403, 'Not authorized');
    }
    sendResponse(res, 200, { order });
  } catch (err) {
    next(err);
  }
};

// @desc  Cancel order
// @route PUT /api/orders/:id/cancel
const cancelOrder = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid order ID');
    const order = await Order.findById(req.params.id);
    if (!order) return sendError(res, 404, 'Order not found');
    if (order.user.toString() !== req.user._id.toString()) return sendError(res, 403, 'Not authorized');
    if (['Delivered', 'Cancelled'].includes(order.orderStatus)) {
      return sendError(res, 400, `Cannot cancel a ${order.orderStatus} order`);
    }
    order.orderStatus  = 'Cancelled';
    order.cancelReason = req.body.reason || 'Cancelled by user';
    await order.save();
    sendResponse(res, 200, { order }, 'Order cancelled');
  } catch (err) {
    next(err);
  }
};

// @desc  Get all orders (admin)
// @route GET /api/orders
const getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { orderStatus: status } : {};
    const skip  = (Math.max(1, Number(page)) - 1) * Math.min(100, Number(limit));
    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Math.min(100, Number(limit)));
    sendResponse(res, 200, { orders, pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) } });
  } catch (err) {
    next(err);
  }
};

// @desc  Update order status (admin)
// @route PUT /api/orders/:id/status
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!VALID_STATUSES.includes(status)) return sendError(res, 400, `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`);
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid order ID');

    const order = await Order.findById(req.params.id);
    if (!order) return sendError(res, 404, 'Order not found');
    order.orderStatus = status;
    if (status === 'Delivered') {
      order.deliveredAt   = new Date();
      order.paymentStatus = 'paid';
    }
    await order.save();
    sendResponse(res, 200, { order }, 'Order status updated');
  } catch (err) {
    next(err);
  }
};

module.exports = { placeOrder, getMyOrders, getOrder, cancelOrder, getAllOrders, updateOrderStatus };
