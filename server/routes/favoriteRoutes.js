const express = require('express');
const f = require('../controllers/favoriteController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', f.getFavorites);
router.post('/:destinationId', f.addFavorite);
router.delete('/:destinationId', f.removeFavorite);

module.exports = router;
