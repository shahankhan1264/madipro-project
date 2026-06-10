const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema(
  {
    code:        { type: String, required: true, unique: true, uppercase: true, trim: true },
    discount:    { type: Number, required: true, min: 1, max: 100 },
    minOrder:    { type: Number, default: 0 },
    maxUses:     { type: Number, default: 100 },
    usedCount:   { type: Number, default: 0 },
    expiresAt:   { type: Date },
    isActive:    { type: Boolean, default: true },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Coupon', couponSchema);
