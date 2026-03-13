import mongoose from 'mongoose';

const interactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  sneakerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sneaker', index: true },
  action: {
    type: String,
    enum: ['view', 'like', 'unlike', 'wishlist', 'unwishlist', 'review', 'compare'],
  },
  weight: { type: Number }, // view=1, like=2, wishlist=3, review=4
  sessionId: { type: String },
  source: { type: String }, // 'recommendation', 'search', 'browse', 'trending', 'quiz'
  timeSpent: { type: Number }, // seconds, for view actions
  timestamp: { type: Date, default: Date.now, index: true },
});

export default mongoose.model('Interaction', interactionSchema);
