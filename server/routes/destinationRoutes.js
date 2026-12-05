const express = require('express');
const d = require('../controllers/destinationController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', d.getDestinations);
router.get('/:id', d.getDestination);
router.post('/', protect, adminOnly, d.createDestination);
router.put('/:id', protect, adminOnly, d.updateDestination);
router.delete('/:id', protect, adminOnly, d.deleteDestination);

module.exports = router;
