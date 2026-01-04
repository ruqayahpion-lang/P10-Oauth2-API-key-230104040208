const User = require('../models/User');
const generateToken = require('../utils/generateToken');

/**
 * POST /api/v1/auth/token
 */
const authUser = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (user && (await user.matchPassword(password))) {
    const token = generateToken(user._id, user.role);

    res.status(200).json({
      token_type: 'Bearer',
      access_token: token,
      expires_in: '7d',
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } else {
    res.status(401).json({
      message: 'Otentikasi gagal: Username atau password salah.',
    });
  }
};

module.exports = { authUser };
