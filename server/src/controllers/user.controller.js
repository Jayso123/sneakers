import User from '../models/User.model.js';

export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        styleProfile: user.styleProfile,
        preferences: user.preferences,
      });
    } else {
      res.status(404);
      next(new Error('User not found'));
    }
  } catch (error) {
    next(error);
  }
};

export const saveQuizResults = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

    user.styleProfile = req.body;
    user.quizCompleted = true;
    await user.save();
    res.json(user.styleProfile);
  } catch (error) {
    next(error);
  }
};
