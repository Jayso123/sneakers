import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    resetPasswordToken: { type: String },
    resetPasswordExpiry: { type: Date },
    styleProfile: {
      archetype: { type: String, enum: ['streetwear', 'sport', 'minimal', 'luxury', 'techwear'] },
      colorPrefs: [{ type: String }],
      brandPrefs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Sneaker' }],
      priceRange: {
        min: { type: Number },
        max: { type: Number },
      },
      occasions: [{ type: String }],
    },
    quizCompleted: { type: Boolean, default: false },
    aiInteractionVector: [{ type: Number }],
    preferences: {
      notifications: {
        priceDrops: { type: Boolean, default: true },
        newDrops: { type: Boolean, default: true },
        weeklyDigest: { type: Boolean, default: true },
      },
      theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
    },
    refreshToken: { type: String },
    loginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
    lastActive: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
