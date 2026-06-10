const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { sendResponse, sendError } = require('../utils/response');

// @desc  Register user
// @route POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return sendError(res, 400, 'Email already registered');

    const user = await User.create({ name, email, phone, password });
    const token = generateToken(user._id);

    sendResponse(res, 201, {
      token,
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role },
    }, 'Registration successful');
  } catch (err) {
    next(err);
  }
};

// @desc  Login user
// @route POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return sendError(res, 401, 'Invalid email or password');
    }

    if (!user.isActive) return sendError(res, 403, 'Account has been deactivated');

    const token = generateToken(user._id);

    sendResponse(res, 200, {
      token,
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role },
    }, 'Login successful');
  } catch (err) {
    next(err);
  }
};

// @desc  Get current user
// @route GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return sendError(res, 404, 'User not found');
    sendResponse(res, 200, {
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role, addresses: user.addresses },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe };
