import mongoose from 'mongoose';

const adSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    location: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    images: [{ type: String }],
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    isPromoted: { type: Boolean, default: false },
    promotedUntil: { type: Date, default: null },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

adSchema.index({ title: 'text', description: 'text' });

export default mongoose.model('Ad', adSchema);
