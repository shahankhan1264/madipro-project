const mongoose = require('mongoose');
const Prescription = require('../models/Prescription');
const { sendResponse, sendError } = require('../utils/response');

// @desc  Upload prescription
// @route POST /api/prescriptions
const uploadPrescription = async (req, res, next) => {
  try {
    if (!req.file) return sendError(res, 400, 'Please upload a file');
    const { name, phone, notes } = req.body;
    if (!name || !name.trim()) return sendError(res, 400, 'Patient name is required');
    if (!phone || !phone.trim()) return sendError(res, 400, 'Phone number is required');

    const prescription = await Prescription.create({
      user:  req.user._id,
      name:  name.trim(),
      phone: phone.trim(),
      notes: notes ? notes.trim() : '',
      file:  req.file.filename,
    });
    sendResponse(res, 201, { prescription }, 'Prescription uploaded successfully');
  } catch (err) {
    next(err);
  }
};

// @desc  Get my prescriptions
// @route GET /api/prescriptions/my
const getMyPrescriptions = async (req, res, next) => {
  try {
    const prescriptions = await Prescription.find({ user: new mongoose.Types.ObjectId(req.user._id) }).sort({ createdAt: -1 });
    sendResponse(res, 200, { prescriptions });
  } catch (err) {
    next(err);
  }
};

// @desc  Get all prescriptions (admin)
// @route GET /api/prescriptions
const getAllPrescriptions = async (req, res, next) => {
  try {
    const VALID_STATUS = ['Pending', 'Under Review', 'Fulfilled', 'Rejected'];
    const status = typeof req.query.status === 'string' && VALID_STATUS.includes(req.query.status) ? req.query.status : null;
    const page  = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, parseInt(req.query.limit, 10) || 20);
    const query = status ? { status: String(status) } : {};
    const skip  = (page - 1) * limit;
    const total = await Prescription.countDocuments(status ? { status: String(status) } : {});
    const prescriptions = await Prescription.find(status ? { status: String(status) } : {})
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    sendResponse(res, 200, { prescriptions, pagination: { total, page, pages: Math.ceil(total / limit) } });
  } catch (err) {
    next(err);
  }
};

// @desc  Update prescription status (admin)
// @route PUT /api/prescriptions/:id/status
const updatePrescriptionStatus = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return sendError(res, 400, 'Invalid prescription ID');
    const { status, adminNote } = req.body;
    const VALID = ['Pending', 'Under Review', 'Fulfilled', 'Rejected'];
    if (typeof status !== 'string' || !VALID.includes(status)) return sendError(res, 400, `Invalid status. Must be one of: ${VALID.join(', ')}`);
    const safeAdminNote = adminNote !== undefined ? String(adminNote).trim() : undefined;

    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      { status, ...(safeAdminNote !== undefined && { adminNote: safeAdminNote }) },
      { new: true }
    );
    if (!prescription) return sendError(res, 404, 'Prescription not found');
    sendResponse(res, 200, { prescription }, 'Status updated');
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadPrescription, getMyPrescriptions, getAllPrescriptions, updatePrescriptionStatus };
