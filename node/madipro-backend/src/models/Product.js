const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:    { type: String, required: true },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name:         { type: String, required: true, trim: true },
    brand:        { type: String, required: true, trim: true },
    category:     { type: String, required: true, enum: ['Medicines', 'Health Care', 'Personal Care', 'Baby Care', 'Devices', 'Wellness'] },
    price:        { type: Number, required: true, min: 0 },
    mrp:          { type: Number, required: true, min: 0 },
    description:  { type: String, required: true },
    dosage:       { type: String },
    image:        { type: String, default: null },
    prescription: { type: Boolean, default: false },
    inStock:      { type: Boolean, default: true },
    stock:        { type: Number, default: 100 },
    reviews:      [reviewSchema],
    rating:       { type: Number, default: 0 },
    numReviews:   { type: Number, default: 0 },
    isActive:     { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Update rating on review change
productSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.numReviews = 0;
  } else {
    this.rating = this.reviews.reduce((sum, r) => sum + r.rating, 0) / this.reviews.length;
    this.numReviews = this.reviews.length;
  }
};

// Text index for search
productSchema.index({ name: 'text', brand: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
