const ApiKey = require('../models/ApiKey');

/**
 * Middleware untuk memvalidasi API Key dari header x-api-key
 */
const validateApiKey = async (req, res, next) => {
  // 1. Ambil API Key dari header
  const apiKey = req.header('x-api-key');

  // 2. Jika API Key tidak ada
  if (!apiKey) {
    return res.status(401).json({
      message: 'Akses Ditolak: API Key tidak ditemukan di header "x-api-key".',
    });
  }

  try {
    // 3. Cari API Key di database
    const existingKey = await ApiKey.findOne({
      key: apiKey,
      status: 'active',
    });

    // 4. Jika tidak valid
    if (!existingKey) {
      return res.status(401).json({
        message: 'Akses Ditolak: API Key tidak valid atau sudah dicabut.',
      });
    }

    // 5. (Opsional) Simpan info API key ke request
    req.apiKey = existingKey;

    // 6. Lanjutkan ke controller
    next();
  } catch (error) {
    console.error('API Key Validation Error:', error);
    return res.status(500).json({
      message: 'Internal Server Error selama validasi API Key.',
    });
  }
};

module.exports = validateApiKey;
