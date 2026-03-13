import User from '../models/User.model.js';
import bcrypt from 'bcryptjs';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js';

const setTokenCookie = (res, token) => {
  res.cookie('jwt_refresh', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      return next(new Error('User already exists'));
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (user) {
      res.status(201).json({ message: 'User registered successfully. Please login.' });
    } else {
      res.status(400);
      next(new Error('Invalid user data'));
    }
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    // Check lockout
    if (user && user.lockUntil && user.lockUntil > Date.now()) {
      res.status(403);
      return next(new Error('Account is temporarily locked due to too many failed login attempts. Try again later.'));
    }

    if (user && (await bcrypt.compare(password, user.password))) {
      // Reset login attempts
      user.loginAttempts = 0;
      user.lockUntil = undefined;
      
      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken(user._id);

      // Store hashed refresh token in DB
      const salt = await bcrypt.genSalt(10);
      user.refreshToken = await bcrypt.hash(refreshToken, salt);
      user.lastActive = Date.now();
      await user.save();

      setTokenCookie(res, refreshToken);

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        accessToken,
      });
    } else {
      if (user) {
        user.loginAttempts += 1;
        if (user.loginAttempts >= 5) {
          user.lockUntil = Date.now() + 15 * 60 * 1000; // Lock for 15 mins
        }
        await user.save();
      }
      res.status(401);
      next(new Error('Invalid email or password'));
    }
  } catch (error) {
    next(error);
  }
};

export const logoutUser = async (req, res, next) => {
  try {
    // We expect the user to pass their current refresh token cookie
    const refreshToken = req.cookies?.jwt_refresh;
    if (refreshToken) {
      const decoded = verifyRefreshToken(refreshToken);
      const user = await User.findById(decoded.id);
      if (user) {
        user.refreshToken = undefined;
        await user.save();
      }
    }
    
    res.cookie('jwt_refresh', '', {
      httpOnly: true,
      expires: new Date(0),
    });
    
    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.jwt_refresh;

    if (!token) {
      res.status(401);
      return next(new Error('Not authorized, no refresh token'));
    }

    const decoded = verifyRefreshToken(token);
    const user = await User.findById(decoded.id);

    if (!user || !user.refreshToken) {
      res.status(401);
      return next(new Error('Not authorized, invalid reset token state'));
    }

    // Compare token hash
    const isMatch = await bcrypt.compare(token, user.refreshToken);
    if (!isMatch) {
      res.status(401);
      return next(new Error('Not authorized, token mismatch'));
    }

    const newAccessToken = generateAccessToken(user._id);
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(401);
    next(new Error('Not authorized, token failed'));
  }
};
