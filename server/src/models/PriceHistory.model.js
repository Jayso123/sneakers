import mongoose from 'mongoose';

const priceHistorySchema = new mongoose.Schema({
  sneakerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sneaker', index: true, required: true },
  price: { type: Number, required: true },
  retailer: { type: String, required: true },
  recordedAt: { type: Date, default: Date.now, index: true },
});

export default mongoose.model('PriceHistory', priceHistorySchema);
