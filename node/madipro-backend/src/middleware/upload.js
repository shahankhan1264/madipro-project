const multer = require('multer');
const path   = require('path');
const fs     = require('fs');

const UPLOADS_DIR = path.resolve(__dirname, '..', '..', 'uploads');
const ALLOWED_EXTS  = new Set(['.jpg', '.jpeg', '.png', '.pdf']);
const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'application/pdf']);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    // Extract extension from originalname, strip any path components first
    const baseName = path.basename(file.originalname);           // drop any directory parts
    const ext      = path.extname(baseName).toLowerCase().replace(/\0/g, ''); // strip null bytes

    if (!ALLOWED_EXTS.has(ext)) {
      return cb(new Error('Invalid file extension'));
    }

    const safeName = `rx-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;

    // Path confinement: ensure resolved path stays inside UPLOADS_DIR
    const finalPath = path.resolve(UPLOADS_DIR, safeName);
    if (!finalPath.startsWith(UPLOADS_DIR + path.sep) && finalPath !== UPLOADS_DIR) {
      return cb(new Error('Invalid file path'));
    }

    cb(null, safeName);
  },
});

const fileFilter = (req, file, cb) => {
  const baseName = path.basename(file.originalname);
  const ext      = path.extname(baseName).toLowerCase().replace(/\0/g, '');

  if (!ALLOWED_EXTS.has(ext) || !ALLOWED_MIMES.has(file.mimetype)) {
    return cb(new Error('Only JPG, PNG, and PDF files are allowed'));
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

module.exports = upload;
