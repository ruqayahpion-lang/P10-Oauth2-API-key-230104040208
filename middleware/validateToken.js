const jwt = require('jsonwebtoken');

/**
 * Middleware untuk memverifikasi JWT dari Authorization header
 * Format: Authorization: Bearer <token>
 */
const validateToken = async (req, res, next) => {
  let token;

  // 1. Cek Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      // 2. Ambil token
      token = req.headers.authorization.split(' ')[1];

      // 3. Verifikasi token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Sematkan data user ke request
      req.user = {
        id: decoded.id,
        role: decoded.role,
      };

      // 5. Lanjut
      next();
    } catch (error) {
      return res.status(403).json({
        message: 'Akses Ditolak: Token tidak valid atau kedaluwarsa.',
      });
    }
  } else {
    return res.status(403).json({
      message: 'Akses Ditolak: Tidak ada Bearer Token.',
    });
  }
};

module.exports = validateToken;
