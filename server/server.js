import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import connectDB from './src/config/db.js';
import { apiLimiter } from './src/middleware/rateLimiter.middleware.js';
import { notFound, errorHandler } from './src/middleware/errorHandler.middleware.js';
import authRoutes from './src/routes/auth.routes.js';
import sneakerRoutes from './src/routes/sneaker.routes.js';
import recommendationRoutes from './src/routes/recommendation.routes.js';
import userRoutes from './src/routes/user.routes.js';
import wishlistRoutes from './src/routes/wishlist.routes.js';

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Security Middlewares
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));

// CORS setup
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Body & Cookie Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Rate Limiting
app.use('/api', apiLimiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sneakers', sneakerRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/wishlist', wishlistRoutes);

// Default Route
app.get('/', (req, res) => {
  res.send('SneakAI API is running...');
});

// Error Handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
