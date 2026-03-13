import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    sneakerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sneaker', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    title: { type: String },
    body: { type: String, required: true },
    images: [{ type: String }],
    helpfulVotes: { type: Number, default: 0 },
    sizeWorn: { type: Number },
    fit: { type: String, enum: ['runs small', 'true to size', 'runs large'] },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Review', reviewSchema);
