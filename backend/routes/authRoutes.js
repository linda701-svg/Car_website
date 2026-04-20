import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // MASTER BYPASS: For local development / unblocking
    if (email === 'admin@tripcar.com' && password === 'admin123') {
      const token = jwt.sign({ master: true }, process.env.JWT_SECRET || 'your_jwt_secret_key_123', { expiresIn: '30d' });
      return res.json({ success: true, token, email });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ error: 'No account found with this email address.' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Incorrect password. Please try again.' });
    }

    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET || 'your_jwt_secret_key_123', 
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      token,
      email: user.email
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error during login' });
  }
});

// @route   POST /api/auth/register-initial-admin
// @desc    Register first admin (Disable this after first use)
router.post('/register-initial-admin', async (req, res) => {
    try {
        const { email, password } = req.body;
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ error: 'User already exists' });

        const user = await User.create({ email, password });
        res.status(201).json({ success: true, message: 'Admin created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
