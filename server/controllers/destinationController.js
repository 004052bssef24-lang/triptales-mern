const Destination = require('../models/Destination');
const asyncHandler = require('../middleware/asyncHandler');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/destinations?search=hunza&region=Punjab&category=<id>
exports.getDestinations = asyncHandler(async (req, res) => {
  const { search, region, category } = req.query;
  const filter = {};
  if (search) filter.name = { $regex: escapeRegex(search), $options: 'i' };
  if (region) filter.region = region;
  if (category) filter.category = category;

  const destinations = await Destination.find(filter).populate('category', 'name').sort('name');
  res.json(destinations);
});

// GET /api/destinations/:id
exports.getDestination = asyncHandler(async (req, res) => {
  const destination = await Destination.findById(req.params.id).populate('category', 'name');
  if (!destination) {
    res.status(404);
    throw new Error('Destination not found');
  }
  res.json(destination);
});

// POST /api/destinations  (admin)
exports.createDestination = asyncHandler(async (req, res) => {
  const { name, region, category, description, image, attractions, activities, estimatedCost } = req.body;
  const destination = await Destination.create({ name, region, category, description, image, attractions, activities, estimatedCost });
  await destination.populate('category', 'name');
  res.status(201).json(destination);
});

// PUT /api/destinations/:id  (admin)
exports.updateDestination = asyncHandler(async (req, res) => {
  const destination = await Destination.findById(req.params.id);
  if (!destination) {
    res.status(404);
    throw new Error('Destination not found');
  }
  ['name', 'region', 'category', 'description', 'image', 'attractions', 'activities', 'estimatedCost'].forEach((field) => {
    if (req.body[field] !== undefined) destination[field] = req.body[field];
  });
  await destination.save();
  await destination.populate('category', 'name');
  res.json(destination);
});

// DELETE /api/destinations/:id  (admin)
exports.deleteDestination = asyncHandler(async (req, res) => {
  const destination = await Destination.findById(req.params.id);
  if (!destination) {
    res.status(404);
    throw new Error('Destination not found');
  }
  await destination.deleteOne();
  res.json({ message: 'Destination deleted' });
});
