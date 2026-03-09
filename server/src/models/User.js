import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, unique: true, sparse: true },
    phone: { type: String, trim: true, unique: true, sparse: true },
    password: { type: String },
    socialProvider: { type: String, enum: ['google', 'facebook', null], default: null },
    socialId: { type: String, default: null },
    location: { type: String, default: 'Monrovia' },
    bio: { type: String, default: '' },
    avatarUrl: { type: String, default: '' },
    isAdmin: { type: Boolean, default: false },
    isVerifiedSeller: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
