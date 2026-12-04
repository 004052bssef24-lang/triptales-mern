const express = require('express');
const c = require('../controllers/categoryController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', c.getCategories);
router.post('/', protect, adminOnly, c.createCategory);
router.put('/:id', protect, adminOnly, c.updateCategory);
router.delete('/:id', protect, adminOnly, c.deleteCategory);

module.exports = router;
