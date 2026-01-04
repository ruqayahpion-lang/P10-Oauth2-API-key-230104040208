const Product = require('../models/Product');

/**
 * =====================================================
 * 1. PUBLIC HANDLER (API KEY PROTECTED)
 * GET /api/v1/products/public
 * =====================================================
 */
const getPublicProducts = async (req, res) => {
  try {
    const products = await Product.find().select('-__v');

    // API Key disematkan dari middleware validateApiKey
    const keyOwner = req.apiKey ? req.apiKey.owner : 'Unknown';

    res.status(200).json({
      message: `Daftar produk berhasil diambil. Akses oleh API Key: ${keyOwner}`,
      data: products,
    });
  } catch (error) {
    console.error('Error fetching public products:', error.message);
    res.status(500).json({
      message: 'Gagal mengambil data produk publik.',
    });
  }
};

/**
 * =====================================================
 * 2. PRIVATE HANDLER (JWT + RBAC)
 * POST /api/v1/products/private
 * =====================================================
 */
const createProduct = async (req, res) => {
  const { id, role } = req.user;

  // RBAC: hanya admin
  if (role !== 'admin') {
    return res.status(403).json({
      message: 'Akses Ditolak: Hanya Admin yang boleh membuat produk.',
    });
  }

  try {
    const newProduct = await Product.create(req.body);

    res.status(201).json({
      message: `Produk berhasil dibuat oleh ${role} (User ID: ${id})`,
      data: newProduct,
    });
  } catch (error) {
    console.error('Error creating product:', error.message);
    res.status(400).json({
      message: 'Gagal membuat produk.',
      details: error.message,
    });
  }
};

/**
 * =====================================================
 * 3. UPDATE PRODUCT (ADMIN ONLY)
 * PUT /api/v1/products/private/:id
 * =====================================================
 */
const updateProduct = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Akses Ditolak: Hanya Admin yang boleh mengedit produk.',
    });
  }

  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-__v');

    if (!updatedProduct) {
      return res.status(404).json({
        message: 'Produk tidak ditemukan.',
      });
    }

    res.status(200).json({
      message: 'Produk berhasil diperbarui.',
      data: updatedProduct,
    });
  } catch (error) {
    console.error('Error updating product:', error.message);
    res.status(400).json({
      message: 'Gagal memperbarui produk.',
      details: error.message,
    });
  }
};

/**
 * =====================================================
 * 4. DELETE PRODUCT (ADMIN ONLY)
 * DELETE /api/v1/products/private/:id
 * =====================================================
 */
const deleteProduct = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Akses Ditolak: Hanya Admin yang boleh menghapus produk.',
    });
  }

  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({
        message: 'Produk tidak ditemukan.',
      });
    }

    res.status(200).json({
      message: 'Produk berhasil dihapus.',
    });
  } catch (error) {
    console.error('Error deleting product:', error.message);
    res.status(500).json({
      message: 'Gagal menghapus produk.',
    });
  }
};

module.exports = {
  getPublicProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
