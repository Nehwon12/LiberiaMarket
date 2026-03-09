import Chat from '../models/Chat.js';
import Ad from '../models/Ad.js';

export const startOrGetChat = async (req, res) => {
  try {
    const { adId, sellerId } = req.body;

    if (!adId || !sellerId) {
      return res.status(400).json({ message: 'adId and sellerId are required' });
    }

    const ad = await Ad.findById(adId);
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    const participants = [String(req.user._id), String(sellerId)].sort();

    let chat = await Chat.findOne({
      ad: adId,
      participants: { $all: participants, $size: 2 },
    })
      .populate('participants', 'fullName isVerifiedSeller')
      .populate('ad', 'title images');

    if (!chat) {
      chat = await Chat.create({ ad: adId, participants });
      chat = await Chat.findById(chat._id)
        .populate('participants', 'fullName isVerifiedSeller')
        .populate('ad', 'title images');
    }

    return res.json(chat);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ message: 'Message text is required' });
    }

    const chat = await Chat.findById(req.params.chatId)
      .populate('participants', 'fullName isVerifiedSeller')
      .populate('ad', 'title images');

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    const inChat = chat.participants.some((participant) => String(participant._id) === String(req.user._id));
    if (!inChat) {
      return res.status(403).json({ message: 'Not part of this chat' });
    }

    chat.messages.push({ sender: req.user._id, text });
    await chat.save();

    const populated = await Chat.findById(chat._id)
      .populate('participants', 'fullName isVerifiedSeller')
      .populate('ad', 'title images')
      .populate('messages.sender', 'fullName');

    return res.json(populated);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMyChats = async (req, res) => {
  try {
    const chats = await Chat.find({ participants: req.user._id })
      .populate('participants', 'fullName isVerifiedSeller')
      .populate('ad', 'title images')
      .populate('messages.sender', 'fullName')
      .sort({ updatedAt: -1 });

    return res.json(chats);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
