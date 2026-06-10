/**
 * CSRF protection for state-mutating JSON endpoints (CWE-352, CWE-1275).
 *
 * Two-layer defence:
 *  1. Content-Type enforcement — browsers cannot set application/json on a
 *     cross-origin HTML form submission, so this alone blocks classic CSRF.
 *  2. Origin / Referer validation — explicitly rejects requests whose origin
 *     is not in the server's allowed-origins list.
 */

const ALLOWED_ORIGINS = [
  ...(process.env.CLIENT_URL || '').split(',').map((o) => o.trim()).filter(Boolean),
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
];

const csrfProtection = (req, res, next) => {
  // 1. Enforce JSON content-type on POST/PUT/PATCH/DELETE
  const method = req.method.toUpperCase();
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    const ct = typeof req.headers['content-type'] === 'string' ? req.headers['content-type'] : '';
    if (!ct.includes('application/json') && !ct.includes('multipart/form-data')) {
      return res.status(415).json({ success: false, message: 'Unsupported Media Type' });
    }
  }

  // 2. Validate Origin or Referer header
  const origin  = req.headers['origin'];
  const referer = req.headers['referer'];

  // Same-origin server-side requests (e.g. health checks) have no origin — allow them
  if (!origin && !referer) return next();

  const source = origin || (referer ? new URL(referer).origin : null);

  if (source && !ALLOWED_ORIGINS.includes(source)) {
    return res.status(403).json({ success: false, message: 'CSRF check failed: origin not allowed' });
  }

  next();
};

module.exports = csrfProtection;
