// seeders/seed.js
require('dotenv').config();
const mongoose = require('mongoose');

// Import Models
const User = require('../models/User');
const ApiKey = require('../models/ApiKey');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI;

// ================= DATA AWAL =================
const products = [
  {
    name: 'Laptop Gaming Pro',
    price: 15000000,
    stock: 10,
    description: 'Laptop performa tinggi.',
  },
  {
    name: 'Monitor 4K Ultra',
    price: 5000000,
    stock: 25,
    description: 'Monitor dengan resolusi terbaik.',
  },
  {
    name: 'Keyboard Mekanik',
    price: 1500000,
    stock: 50,
    description: 'Keyboard dengan switch tactile.',
  },
  {
    name: 'Mouse Wireless Ergonomis',
    price: 500000,
    stock: 80,
    description: 'Mouse nyaman untuk pemakaian lama.',
  },
];

const users = [
  { username: 'admin', password: 'password123', role: 'admin' },
  { username: 'userbiasa', password: 'userpass', role: 'user' },
];

const apiKeys = [
  {
    key: 'PRACTICUM_API_KEY_A_1234567890',
    owner: 'Public App Client A',
    status: 'active',
  },
  {
    key: 'PUBLIC_VIEW_ONLY_KEY_B_ABCDEFG',
    owner: 'Public App Client B',
    status: 'active',
  },
];

// ================= SEED FUNCTION =================
const seedDB = async () => {
  try {
    // 1. Connect DB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Koneksi MongoDB Berhasil');

    // 2. Hapus data lama
    await Product.deleteMany();
    await User.deleteMany();
    await ApiKey.deleteMany();
    console.log('🧹 Data lama berhasil dihapus');

    // 3. Insert Products
    await Product.insertMany(products);
    console.log(`📦 ${products.length} produk dimasukkan`);

    // 4. Insert Users (pakai save agar hashing aktif)
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
    }
    console.log(`👤 ${users.length} user dimasukkan (password di-hash)`);

    // 5. Insert API Keys
    await ApiKey.insertMany(apiKeys);
    console.log(`🔑 ${apiKeys.length} API key dimasukkan`);

    console.log('\n🎉 Seeding database BERHASIL!');
  } catch (error) {
    console.error('\n❌ Gagal seeding:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Koneksi MongoDB ditutup');
  }
};

seedDB();
