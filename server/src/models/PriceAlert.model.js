import mongoose from 'mongoose';

const priceAlertSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    sneakerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sneaker', required: true },
    targetPrice: { type: Number, required: true },
    triggered: { type: Boolean, default: false },
    triggeredAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('PriceAlert', priceAlertSchema);
