const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:     { type: String, required: true },
  brand:    { type: String, required: true },
  price:    { type: Number, required: true },
  qty:      { type: Number, required: true, min: 1 },
  image:    { type: String },
});

const trackingSchema = new mongoose.Schema({
  status:    { type: String, required: true },
  message:   { type: String },
  timestamp: { type: Date, default: Date.now },
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    deliveryAddress: {
      name:    { type: String, required: true },
      phone:   { type: String, required: true },
      address: { type: String, required: true },
      city:    { type: String, required: true },
      state:   { type: String, required: true },
      pincode: { type: String, required: true },
    },
    paymentMethod: {
      type: String,
      enum: ['cod', 'upi', 'card', 'netbanking'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    orderStatus: {
      type: String,
      enum: ['Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'],
      default: 'Processing',
    },
    tracking: [trackingSchema],
    itemsTotal:   { type: Number, required: true },
    deliveryFee:  { type: Number, default: 0 },
    discount:     { type: Number, default: 0 },
    couponCode:   { type: String },
    grandTotal:   { type: Number, required: true },
    deliveredAt:  { type: Date },
    cancelReason: { type: String },
  },
  { timestamps: true }
);

// Auto-add tracking entry on status change
orderSchema.pre('save', function (next) {
  if (this.isModified('orderStatus')) {
    this.tracking.push({ status: this.orderStatus, message: `Order ${this.orderStatus}` });
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
