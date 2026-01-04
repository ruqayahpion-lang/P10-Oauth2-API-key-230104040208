// 1. Memuat Variabel Lingkungan
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

//IMPORT ROUTES (Perbaikan:pindahkan kesini)
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
//Asumsi:dilangkah 4 dan 6

// Middleware bawaan untuk parsing body JSON
app.use(express.json());

// --- 2. Koneksi ke MongoDB Atlas ---
const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Koneksi ke MongoDB Atlas Berhasil!');
  } catch (err) {
    console.error('❌ GAGAL koneksi ke MongoDB Atlas:', err.message);
    process.exit(1); // hentikan aplikasi jika DB gagal
  }
};

// --- 3. Route Dasar (Pengujian) ---
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API Server Berjalan!',
    praktikum: 'P10: Simulasi API Key & OAuth 2.0',
  });
});

// --- 4. Interaksi dengan Routes ---
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/auth', authRoutes);

// --- 4. Memulai Server ---
const startServer = () => {
  app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  });
};

// Jalankan koneksi DB lalu server
connectDB().then(startServer);
