import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, index: true },
    items: [
      {
        sneakerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sneaker' },
        addedAt: { type: Date, default: Date.now },
        priceAtAdd: { type: Number },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Wishlist', wishlistSchema);
