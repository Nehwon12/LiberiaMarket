import Ad from '../models/Ad.js';
import User from '../models/User.js';

export const getPendingAds = async (_req, res) => {
  try {
    const ads = await Ad.find({ status: 'pending' })
      .populate('seller', 'fullName phone email isVerifiedSeller')
      .sort({ createdAt: -1 });

    return res.json(ads);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateAdStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status must be approved or rejected' });
    }

    const ad = await Ad.findById(req.params.id);
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    ad.status = status;
    await ad.save();

    return res.json(ad);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const removeAd = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id);
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    await ad.deleteOne();
    return res.json({ message: 'Ad removed' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getUsers = async (_req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const toggleVerification = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isVerifiedSeller = !user.isVerifiedSeller;
    await user.save();

    return res.json({ id: user._id, isVerifiedSeller: user.isVerifiedSeller });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
