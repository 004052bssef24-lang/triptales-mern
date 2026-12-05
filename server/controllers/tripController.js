const Trip = require('../models/Trip');
const asyncHandler = require('../middleware/asyncHandler');

const FIELDS = ['name', 'destination', 'startDate', 'endDate', 'travellers', 'itinerary', 'budget'];

const pick = (body) => {
  const data = {};
  FIELDS.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  return data;
};

const checkDates = (res, start, end) => {
  if (start && end && new Date(end) < new Date(start)) {
    res.status(400);
    throw new Error('End date cannot be before start date');
  }
};

// Finds a trip and makes sure it belongs to the logged-in user
const getOwnTrip = async (req, res) => {
  const trip = await Trip.findById(req.params.id).populate('destination', 'name region image');
  if (!trip) {
    res.status(404);
    throw new Error('Trip not found');
  }
  if (trip.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only access your own trips');
  }
  return trip;
};

// GET /api/trips?search=name   (own trips only)
exports.getTrips = asyncHandler(async (req, res) => {
  const filter = { user: req.user._id };
  if (req.query.search) {
    filter.name = { $regex: req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  }
  const trips = await Trip.find(filter).populate('destination', 'name region image').sort('-createdAt');
  res.json(trips);
});

// GET /api/trips/:id
exports.getTrip = asyncHandler(async (req, res) => {
  res.json(await getOwnTrip(req, res));
});

// POST /api/trips
exports.createTrip = asyncHandler(async (req, res) => {
  const data = pick(req.body);
  checkDates(res, data.startDate, data.endDate);
  const trip = await Trip.create({ ...data, user: req.user._id });
  await trip.populate('destination', 'name region image');
  res.status(201).json(trip);
});

// PUT /api/trips/:id
exports.updateTrip = asyncHandler(async (req, res) => {
  const trip = await getOwnTrip(req, res);
  const data = pick(req.body);
  checkDates(res, data.startDate || trip.startDate, data.endDate || trip.endDate);
  Object.assign(trip, data);
  await trip.save();
  await trip.populate('destination', 'name region image');
  res.json(trip);
});

// DELETE /api/trips/:id
exports.deleteTrip = asyncHandler(async (req, res) => {
  const trip = await getOwnTrip(req, res);
  await trip.deleteOne();
  res.json({ message: 'Trip deleted' });
});
