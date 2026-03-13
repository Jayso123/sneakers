import Wishlist from '../models/Wishlist.model.js';
import Sneaker from '../models/Sneaker.model.js';

export const getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.user._id }).populate('items.sneakerId');
    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.user._id, items: [] });
    }
    res.json(wishlist);
  } catch (error) {
    next(error);
  }
};

export const addToWishlist = async (req, res, next) => {
  try {
    const { sneakerId } = req.params;
    const sneaker = await Sneaker.findById(sneakerId);
    if (!sneaker) {
      res.status(404);
      return next(new Error('Sneaker not found'));
    }

    let wishlist = await Wishlist.findOne({ userId: req.user._id });
    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.user._id, items: [] });
    }

    const itemExists = wishlist.items.find((item) => item.sneakerId.toString() === sneakerId);
    if (!itemExists) {
      wishlist.items.push({
        sneakerId,
        priceAtAdd: sneaker.price.current || sneaker.price.retail || 0,
      });
      await wishlist.save();
    }
    
    // Auto-populate for return
    wishlist = await Wishlist.findById(wishlist._id).populate('items.sneakerId');
    res.json(wishlist);
  } catch (error) {
    next(error);
  }
};

export const removeFromWishlist = async (req, res, next) => {
  try {
    const { sneakerId } = req.params;
    let wishlist = await Wishlist.findOne({ userId: req.user._id });
    
    if (wishlist) {
      wishlist.items = wishlist.items.filter((item) => item.sneakerId.toString() !== sneakerId);
      await wishlist.save();
    }
    
    res.json({ message: 'Removed from wishlist' });
  } catch (error) {
    next(error);
  }
};
