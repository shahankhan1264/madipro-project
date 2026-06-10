const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema(
  {
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:    { type: String, required: true },
    phone:   { type: String, required: true },
    notes:   { type: String },
    file:    { type: String, required: true },
    status:  {
      type: String,
      enum: ['Pending', 'Under Review', 'Fulfilled', 'Rejected'],
      default: 'Pending',
    },
    adminNote: { type: String },
    order:     { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Prescription', prescriptionSchema);
