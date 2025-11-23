const express = require('express');
const {
  getDrills,
  getDrill,
  createDrill,
  updateDrill,
  deleteDrill,
  getDrillTypes,
} = require('../controllers/drillController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/').get(getDrills).post(protect, authorize('admin'), createDrill);
router.route('/types').get(getDrillTypes);
router
  .route('/:id')
  .get(getDrill)
  .put(protect, authorize('admin'), updateDrill)
  .delete(protect, authorize('admin'), deleteDrill);

module.exports = router;
