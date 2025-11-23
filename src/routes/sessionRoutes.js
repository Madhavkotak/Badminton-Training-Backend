const express = require('express');
const {
  getSessions,
  getSession,
  createSession,
  updateSession,
  deleteSession,
  getCalendarSessions,
} = require('../controllers/sessionController');

const router = express.Router();

// No authentication required - sessions are open access
router.route('/').get(getSessions).post(createSession);
router.route('/calendar').get(getCalendarSessions);
router.route('/:id').get(getSession).put(updateSession).delete(deleteSession);

module.exports = router;
