import { generateRecommendations, invalidateCache } from '../services/recommendationService.js';

export const getPersonalized = async (req, res, next) => {
  try {
    const recommendations = await generateRecommendations(req.user._id);
    res.json(recommendations);
  } catch (error) {
    next(error);
  }
};

export const getColdStart = async (req, res, next) => {
  res.json({ message: 'Cold start recommendations not fully implemented yet' });
};

export const forceRefresh = async (req, res, next) => {
  try {
    invalidateCache(req.user._id);
    const recommendations = await generateRecommendations(req.user._id);
    res.json(recommendations);
  } catch (error) {
    next(error);
  }
};
