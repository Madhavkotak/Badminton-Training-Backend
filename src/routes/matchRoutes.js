const express = require('express');
const {
  getMatches,
  getMatch,
  createMatch,
  updateMatch,
  deleteMatch,
} = require('../controllers/matchController');

const router = express.Router();

// No authentication required - matches are open access
router.route('/').get(getMatches).post(createMatch);
router.route('/:id').get(getMatch).put(updateMatch).delete(deleteMatch);

module.exports = router;
