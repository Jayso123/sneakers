import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';
import { verifyAccessToken } from '../utils/jwt.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = verifyAccessToken(token);

      req.user = await User.findById(decoded.id).select('-password -refreshToken');
      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        res.status(401);
        return next(new Error('Token expired, please refresh'));
      }
      res.status(401);
      next(new Error('Not authorized, token failed'));
    }
  }

  if (!token) {
    res.status(401);
    next(new Error('Not authorized, no token'));
  }
};

export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    next(new Error('Not authorized as an admin'));
  }
};
