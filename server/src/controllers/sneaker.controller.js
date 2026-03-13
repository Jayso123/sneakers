import Sneaker from '../models/Sneaker.model.js';

export const getSneakers = async (req, res, next) => {
  try {
    const pageSize = 12;
    const page = Number(req.query.pageNumber) || 1;

    // Filters
    const keyword = req.query.keyword
      ? { name: { $regex: req.query.keyword, $options: 'i' } }
      : {};

    const count = await Sneaker.countDocuments({ ...keyword });
    const sneakers = await Sneaker.find({ ...keyword })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ sneakers, page, pages: Math.ceil(count / pageSize), count });
  } catch (error) {
    next(error);
  }
};

export const getSneakerBySlug = async (req, res, next) => {
  try {
    const sneaker = await Sneaker.findOne({ slug: req.params.slug });
    if (sneaker) {
      res.json(sneaker);
    } else {
      res.status(404);
      next(new Error('Sneaker not found'));
    }
  } catch (error) {
    next(error);
  }
};

export const getTrending = async (req, res, next) => {
  try {
    const sneakers = await Sneaker.find({ isTrending: true }).limit(5);
    res.json(sneakers);
  } catch (error) {
    next(error);
  }
};

export const getFeatured = async (req, res, next) => {
  try {
    const sneakers = await Sneaker.find({ isFeatured: true }).limit(8);
    res.json(sneakers);
  } catch (error) {
    next(error);
  }
};
