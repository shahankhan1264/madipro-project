const express = require('express');
const { uploadPrescription, getMyPrescriptions, getAllPrescriptions, updatePrescriptionStatus } = require('../controllers/prescriptionController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');
const csrfProtection = require('../middleware/csrfProtection');

const router = express.Router();

router.post('/',    csrfProtection, protect, upload.single('file'), uploadPrescription);
router.get('/my',   protect, getMyPrescriptions);

// Admin
router.get('/',           protect, adminOnly, getAllPrescriptions);
router.put('/:id/status', csrfProtection, protect, adminOnly, updatePrescriptionStatus);

module.exports = router;
