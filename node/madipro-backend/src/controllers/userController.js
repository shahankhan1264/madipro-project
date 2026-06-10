const User = require('../models/User');
const { sendResponse, sendError } = require('../utils/response');

// @desc  Update profile
// @route PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone },
      { new: true, runValidators: true }
    );
    if (!user) return sendError(res, 404, 'User not found');
    sendResponse(res, 200, {
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone },
    }, 'Profile updated');
  } catch (err) {
    next(err);
  }
};

// @desc  Change password
// @route PUT /api/users/password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!user) return sendError(res, 404, 'User not found');
    if (!(await user.matchPassword(currentPassword))) {
      return sendError(res, 400, 'Current password is incorrect');
    }
    user.password = newPassword;
    await user.save();
    sendResponse(res, 200, {}, 'Password changed successfully');
  } catch (err) {
    next(err);
  }
};

// @desc  Get addresses
// @route GET /api/users/addresses
const getAddresses = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('addresses');
    if (!user) return sendError(res, 404, 'User not found');
    sendResponse(res, 200, { addresses: user.addresses });
  } catch (err) {
    next(err);
  }
};

// @desc  Add address
// @route POST /api/users/addresses
const addAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return sendError(res, 404, 'User not found');
    const newAddr = sanitizeAddress(req.body);
    if (user.addresses.length === 0) newAddr.isDefault = true;
    user.addresses.push(newAddr);
    await user.save();
    sendResponse(res, 201, { addresses: user.addresses }, 'Address added');
  } catch (err) {
    next(err);
  }
};

// Sanitize a string — strip all HTML tags
const stripHtml = (val) => (typeof val === 'string' ? val.replace(/<[^>]*>/g, '').trim() : val);

// Whitelist and sanitize allowed address fields
const sanitizeAddress = (body) => {
  const allowed = ['label', 'name', 'phone', 'address', 'city', 'state', 'pincode'];
  const result = {};
  for (const key of allowed) {
    if (body[key] !== undefined) result[key] = stripHtml(body[key]);
  }
  return result;
};

// @desc  Update address
// @route PUT /api/users/addresses/:addrId
const updateAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return sendError(res, 404, 'User not found');
    const addr = user.addresses.id(req.params.addrId);
    if (!addr) return sendError(res, 404, 'Address not found');
    Object.assign(addr, sanitizeAddress(req.body));
    await user.save();
    sendResponse(res, 200, { addresses: user.addresses }, 'Address updated');
  } catch (err) {
    next(err);
  }
};

// @desc  Delete address
// @route DELETE /api/users/addresses/:addrId
const deleteAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return sendError(res, 404, 'User not found');
    user.addresses = user.addresses.filter((a) => a._id.toString() !== req.params.addrId);
    await user.save();
    sendResponse(res, 200, { addresses: user.addresses }, 'Address removed');
  } catch (err) {
    next(err);
  }
};

// @desc  Set default address
// @route PUT /api/users/addresses/:addrId/default
const setDefaultAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return sendError(res, 404, 'User not found');
    const exists = user.addresses.some((a) => a._id.toString() === req.params.addrId);
    if (!exists) return sendError(res, 404, 'Address not found');
    user.addresses.forEach((a) => { a.isDefault = a._id.toString() === req.params.addrId; });
    await user.save();
    sendResponse(res, 200, { addresses: user.addresses }, 'Default address updated');
  } catch (err) {
    next(err);
  }
};

// @desc  Get all users (admin)
// @route GET /api/users
const getAllUsers = async (req, res, next) => {
  try {
    const page  = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Number(req.query.limit) || 20);
    const skip  = (page - 1) * limit;
    const total = await User.countDocuments();
    const users = await User.find().select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit);
    sendResponse(res, 200, { users, pagination: { total, page, pages: Math.ceil(total / limit) } });
  } catch (err) {
    next(err);
  }
};

module.exports = { updateProfile, changePassword, getAddresses, addAddress, updateAddress, deleteAddress, setDefaultAddress, getAllUsers };
