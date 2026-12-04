const User = require('../models/User');
const Destination = require('../models/Destination');
const asyncHandler = require('../middleware/asyncHandler');

// GET /api/favorites  -> the user's favourite destinations (populate)
exports.getFavorites = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path: 'favorites',
    populate: { path: 'category', select: 'name' },
  });
  res.json(user.favorites);
});

// POST /api/favorites/:destinationId
exports.addFavorite = asyncHandler(async (req, res) => {
  const destination = await Destination.findById(req.params.destinationId);
  if (!destination) {
    res.status(404);
    throw new Error('Destination not found');
  }
  await User.findByIdAndUpdate(req.user._id, { $addToSet: { favorites: destination._id } });
  res.status(201).json({ message: 'Added to favourites' });
});

// DELETE /api/favorites/:destinationId
exports.removeFavorite = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $pull: { favorites: req.params.destinationId } });
  res.json({ message: 'Removed from favourites' });
});
