const Category = require('../models/Category');
const Destination = require('../models/Destination');
const asyncHandler = require('../middleware/asyncHandler');

// GET /api/categories
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort('name');
  res.json(categories);
});

// POST /api/categories  (admin)
exports.createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create({ name: req.body.name, description: req.body.description });
  res.status(201).json(category);
});

// PUT /api/categories/:id  (admin)
exports.updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  category.name = req.body.name ?? category.name;
  category.description = req.body.description ?? category.description;
  await category.save();
  res.json(category);
});

// DELETE /api/categories/:id  (admin)
exports.deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  const inUse = await Destination.countDocuments({ category: category._id });
  if (inUse > 0) {
    res.status(400);
    throw new Error(`Cannot delete: ${inUse} destination(s) use this category`);
  }
  await category.deleteOne();
  res.json({ message: 'Category deleted' });
});
