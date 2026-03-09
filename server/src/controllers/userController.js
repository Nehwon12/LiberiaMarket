import User from '../models/User.js';
import Ad from '../models/Ad.js';
import Favorite from '../models/Favorite.js';
import Chat from '../models/Chat.js';

export const getProfile = async (req, res) => {
  return res.json(req.user);
};

export const updateProfile = async (req, res) => {
  try {
    const { fullName, location, bio, avatarUrl } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.fullName = fullName ?? user.fullName;
    user.location = location ?? user.location;
    user.bio = bio ?? user.bio;
    user.avatarUrl = avatarUrl ?? user.avatarUrl;

    await user.save();
    return res.json({ ...user.toObject(), password: undefined });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const [myAds, approvedAds, pendingAds, favorites, chats] = await Promise.all([
      Ad.countDocuments({ seller: req.user._id }),
      Ad.countDocuments({ seller: req.user._id, status: 'approved' }),
      Ad.countDocuments({ seller: req.user._id, status: 'pending' }),
      Favorite.countDocuments({ user: req.user._id }),
      Chat.countDocuments({ participants: req.user._id }),
    ]);

    return res.json({ myAds, approvedAds, pendingAds, favorites, chats });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
