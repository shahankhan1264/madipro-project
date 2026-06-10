const mongoose = require('mongoose');
const Product = require('../models/Product');
const { sendResponse, sendError } = require('../utils/response');

// @desc  Get all products with filter, search, sort, pagination
// @route GET /api/products
const getProducts = async (req, res, next) => {
  try {
    const { category, search, sort, minPrice, maxPrice, inStock } = req.query;
    const page  = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 12));

    const query = { isActive: true };

    if (category && typeof category === 'string' && category !== 'All') query.category = String(category);
    if (typeof inStock === 'string' && inStock === 'true') query.inStock = true;
    if (minPrice || maxPrice) {
      query.price = {};
      const min = parseFloat(minPrice);
      const max = parseFloat(maxPrice);
      if (minPrice && !isNaN(min) && isFinite(min)) query.price.$gte = min;
      if (maxPrice && !isNaN(max) && isFinite(max)) query.price.$lte = max;
    }
    if (search && typeof search === 'string') {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.$or = [
        { name:        { $regex: escapedSearch, $options: 'i' } },
        { brand:       { $regex: escapedSearch, $options: 'i' } },
        { description: { $regex: escapedSearch, $options: 'i' } },
      ];
    }

    const sortMap = {
      price_asc:  { price: 1 },
      price_desc: { price: -1 },
      rating:     { rating: -1 },
      discount:   { mrp: -1, price: 1 },
      newest:     { createdAt: -1 },
    };
    const sortBy = (typeof sort === 'string' && sortMap[sort]) || { createdAt: -1 };

    const skip  = (page - 1) * limit;
    const total = await Product.countDocuments(query);
    const products = await Product.find(query).sort(sortBy).skip(skip).limit(limit);

    sendResponse(res, 200, {
      products,
      pagination: { total, page, pages: Math.ceil(total / limit), limit },
    });
  } catch (err) {
    next(err);
  }
};

// @desc  Get single product
// @route GET /api/products/:id
const getProduct = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid product ID');
    const product = await Product.findById(req.params.id).populate('reviews.user', 'name');
    if (!product || !product.isActive) return sendError(res, 404, 'Product not found');
    sendResponse(res, 200, { product });
  } catch (err) {
    next(err);
  }
};

// @desc  Create product (admin)
// @route POST /api/products
const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    sendResponse(res, 201, { product }, 'Product created');
  } catch (err) {
    next(err);
  }
};

// @desc  Update product (admin)
// @route PUT /api/products/:id
const updateProduct = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid product ID');
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return sendError(res, 404, 'Product not found');
    sendResponse(res, 200, { product }, 'Product updated');
  } catch (err) {
    next(err);
  }
};

// @desc  Delete product (admin)
// @route DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid product ID');
    const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!product) return sendError(res, 404, 'Product not found');
    sendResponse(res, 200, {}, 'Product deleted');
  } catch (err) {
    next(err);
  }
};

// @desc  Add review
// @route POST /api/products/:id/reviews
const addReview = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid product ID');
    const { rating, comment } = req.body;
    if (!comment || typeof comment !== 'string') return sendError(res, 400, 'Comment is required');
    const safeComment = comment.replace(/<[^>]*>/g, '').trim();
    if (!safeComment) return sendError(res, 400, 'Comment cannot be empty');
    const product = await Product.findById(new mongoose.Types.ObjectId(req.params.id));
    if (!product || !product.isActive) return sendError(res, 404, 'Product not found');

    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) return sendError(res, 400, 'You have already reviewed this product');

    product.reviews.push({ user: req.user._id, name: String(req.user.name), rating: Number(rating), comment: safeComment });
    product.updateRating();
    await product.save();

    sendResponse(res, 201, {}, 'Review added');
  } catch (err) {
    next(err);
  }
};

// @desc  Get reviews for a product
// @route GET /api/products/:id/reviews
const getReviews = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid product ID');
    const product = await Product.findById(req.params.id).select('reviews rating numReviews');
    if (!product) return sendError(res, 404, 'Product not found');
    sendResponse(res, 200, { reviews: product.reviews, rating: product.rating, numReviews: product.numReviews });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct, addReview, getReviews };
