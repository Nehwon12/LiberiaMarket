import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const register = async (req, res) => {
  try {
    const { fullName, email, phone, password, location } = req.body;

    if (!fullName || !password || (!email && !phone)) {
      return res.status(400).json({ message: 'fullName, password, and email or phone are required' });
    }

    const existing = await User.findOne({
      $or: [
        ...(email ? [{ email: email.toLowerCase() }] : []),
        ...(phone ? [{ phone }] : []),
      ],
    });

    if (existing) {
      return res.status(400).json({ message: 'Email or phone already in use' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      fullName,
      email: email?.toLowerCase(),
      phone,
      password: hashed,
      location,
    });

    const token = signToken(user._id);
    return res.status(201).json({ token, user: { ...user.toObject(), password: undefined } });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: 'identifier and password are required' });
    }

    const user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { phone: identifier }],
    });

    if (!user || !user.password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken(user._id);
    return res.json({ token, user: { ...user.toObject(), password: undefined } });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const socialLogin = async (req, res) => {
  try {
    const { fullName, email, socialProvider, socialId } = req.body;

    if (!fullName || !email || !socialProvider || !socialId) {
      return res.status(400).json({ message: 'Missing social login fields' });
    }

    let user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      user = await User.create({
        fullName,
        email: email.toLowerCase(),
        socialProvider,
        socialId,
      });
    }

    const token = signToken(user._id);
    return res.json({ token, user: { ...user.toObject(), password: undefined } });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
