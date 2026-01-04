const express = require('express');
const { authUser } = require('../controllers/authController');

const router = express.Router();

// Route untuk login dan mendapatkan token OAuth 2.0
router.post('/token', authUser);

module.exports = router;