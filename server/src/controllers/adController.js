import Ad from '../models/Ad.js';
import Favorite from '../models/Favorite.js';

export const createAd = async (req, res) => {
  try {
    const { title, price, location, category, description } = req.body;

    if (!title || !price || !location || !category || !description) {
      return res.status(400).json({ message: 'All ad fields are required' });
    }

    const images = (req.files || []).map((file) => `/uploads/${file.filename}`);

    const ad = await Ad.create({
      title,
      price: Number(price),
      location,
      category,
      description,
      images,
      seller: req.user._id,
    });

    return res.status(201).json(ad);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAds = async (req, res) => {
  try {
    const { q, category, location, minPrice, maxPrice, status = 'approved', promoted } = req.query;

    const filter = { status };

    if (q) {
      filter.$text = { $search: q };
    }
    if (category) {
      filter.category = category;
    }
    if (location) {
      filter.location = location;
    }
    if (minPrice || maxPrice) {
      filter.price = {
        ...(minPrice ? { $gte: Number(minPrice) } : {}),
        ...(maxPrice ? { $lte: Number(maxPrice) } : {}),
      };
    }
    if (promoted === 'true') {
      filter.isPromoted = true;
      filter.promotedUntil = { $gte: new Date() };
    }

    const ads = await Ad.find(filter)
      .populate('seller', 'fullName phone location isVerifiedSeller')
      .sort({ isPromoted: -1, createdAt: -1 });

    return res.json(ads);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAdById = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id).populate('seller', 'fullName phone location isVerifiedSeller');

    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    ad.views += 1;
    await ad.save();

    return res.json(ad);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMyAds = async (req, res) => {
  try {
    const ads = await Ad.find({ seller: req.user._id }).sort({ createdAt: -1 });
    return res.json(ads);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const promoteAd = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id);
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    if (String(ad.seller) !== String(req.user._id) && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not allowed to promote this ad' });
    }

    const days = Number(req.body.days || 7);
    const promotedUntil = new Date();
    promotedUntil.setDate(promotedUntil.getDate() + days);

    ad.isPromoted = true;
    ad.promotedUntil = promotedUntil;
    await ad.save();

    return res.json({ message: 'Ad promoted successfully', ad });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const toggleFavorite = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id);
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    const existing = await Favorite.findOne({ user: req.user._id, ad: ad._id });
    if (existing) {
      await existing.deleteOne();
      return res.json({ favorite: false });
    }

    await Favorite.create({ user: req.user._id, ad: ad._id });
    return res.json({ favorite: true });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getFavoriteAds = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id })
      .populate({
        path: 'ad',
        populate: { path: 'seller', select: 'fullName phone isVerifiedSeller' },
      })
      .sort({ createdAt: -1 });

    return res.json(favorites.map((item) => item.ad).filter(Boolean));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
