const express = require('express');
const {
  getExercises,
  getExercise,
  createExercise,
  updateExercise,
  deleteExercise,
  getExerciseCategories,
} = require('../controllers/exerciseController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/').get(getExercises).post(protect, authorize('admin'), createExercise);
router.route('/categories').get(getExerciseCategories);
router
  .route('/:id')
  .get(getExercise)
  .put(protect, authorize('admin'), updateExercise)
  .delete(protect, authorize('admin'), deleteExercise);

module.exports = router;
