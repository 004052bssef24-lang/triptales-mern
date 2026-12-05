const express = require('express');
const t = require('../controllers/tripController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // every trip route needs login

router.route('/').get(t.getTrips).post(t.createTrip);
router.route('/:id').get(t.getTrip).put(t.updateTrip).delete(t.deleteTrip);

module.exports = router;
