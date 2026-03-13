import mongoose from 'mongoose';

const quizResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
  brands: [{ type: String }],
  archetype: { type: String },
  colorPrefs: [{ type: String }],
  priceRange: {
    min: { type: Number },
    max: { type: Number },
  },
  occasions: [{ type: String }],
  completedAt: { type: Date, default: Date.now },
});

export default mongoose.model('QuizResult', quizResultSchema);
