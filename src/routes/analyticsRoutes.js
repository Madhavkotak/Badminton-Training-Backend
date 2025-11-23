const express = require('express');
const {
  getAnalytics,
  getProgress,
  getRecentActivity,
  getPersonalBests,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/').get(getAnalytics);
router.route('/progress').get(getProgress);
router.route('/recent').get(getRecentActivity);
router.route('/bests').get(getPersonalBests);

module.exports = router;
