import mongoose from 'mongoose';

const sneakerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true, index: true },
    brand: { type: String, required: true, index: true },
    brandLogo: { type: String },
    category: {
      type: String,
      enum: ['running', 'basketball', 'casual', 'lifestyle', 'skate', 'trail', 'luxury'],
    },
    price: {
      retail: { type: Number },
      current: { type: Number },
      currency: { type: String, default: 'USD' },
    },
    colors: [
      {
        name: { type: String },
        hex: { type: String },
        imageUrl: { type: String },
        modelTextureUrl: { type: String },
      },
    ],
    sizes: [
      {
        us: { type: Number },
        available: { type: Boolean },
      },
    ],
    description: { type: String },
    features: [{ type: String }],
    images: [{ type: String }],
    modelUrl: { type: String },
    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    stats: {
      views: { type: Number, default: 0 },
      likes: { type: Number, default: 0 },
      wishlists: { type: Number, default: 0 },
      weeklyViews: { type: Number, default: 0 },
    },
    tags: [{ type: String }],
    featureVector: [{ type: Number }],
    releaseDate: { type: Date },
    isTrending: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Sneaker', sneakerSchema);
