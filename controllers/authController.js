const User = require('../models/User');
const { validationResult } = require('express-validator');

// Helper to return user session data
const getUserSessionData = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  isBanned: user.isBanned
});

// Register a new user
exports.register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, errors: [{ msg: 'Email already registered' }] });
    }

    const user = new User({ name, email, password });
    await user.save();

    req.session.user = getUserSessionData(user);

    res.json({ success: true, user: req.session.user });
  } catch (error) {
    console.error('API Registration error:', error);
    res.status(500).json({ success: false, errors: [{ msg: 'Registration failed. Please try again.' }] });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, errors: [{ msg: 'Invalid email or password' }] });
    }

    if (user.isBanned) {
      return res.status(403).json({ success: false, errors: [{ msg: 'Account suspended. Please contact support.' }] });
    }

    req.session.user = getUserSessionData(user);
    res.json({ success: true, user: req.session.user });
  } catch (error) {
    console.error('API Login error:', error);
    res.status(500).json({ success: false, errors: [{ msg: 'Login failed. Please try again.' }] });
  }
};

// Get current user session info
exports.getMe = (req, res) => {
  if (req.session.user) {
    res.json({ success: true, user: req.session.user });
  } else {
    res.status(401).json({ success: false, message: 'Not authenticated' });
  }
};

// Logout user
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Logout failed' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: true, message: 'Logged out successfully' });
  });
};
