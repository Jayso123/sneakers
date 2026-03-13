import express from 'express';
import { getSneakers, getSneakerBySlug, getTrending, getFeatured } from '../controllers/sneaker.controller.js';

const router = express.Router();

router.get('/', getSneakers);
router.get('/trending', getTrending);
router.get('/featured', getFeatured);
// Dynamic parameter routes last
router.get('/:slug', getSneakerBySlug);

export default router;
