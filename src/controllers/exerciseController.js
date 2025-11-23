const Exercise = require('../models/Exercise');
const { asyncHandler } = require('../middleware/validators');

// @desc    Get all exercises
// @route   GET /api/exercises
// @access  Public
exports.getExercises = asyncHandler(async (req, res) => {
  const { category, difficulty, search } = req.query;

  // Build query
  let query = { isActive: true };

  if (category) query.category = category;
  if (difficulty) query.difficulty = difficulty;
  if (search) {
    query.$text = { $search: search };
  }

  const exercises = await Exercise.find(query).sort('name');

  res.status(200).json({
    success: true,
    count: exercises.length,
    data: exercises,
  });
});

// @desc    Get single exercise
// @route   GET /api/exercises/:id
// @access  Public
exports.getExercise = asyncHandler(async (req, res) => {
  const exercise = await Exercise.findById(req.params.id);

  if (!exercise) {
    return res.status(404).json({
      success: false,
      message: 'Exercise not found',
    });
  }

  res.status(200).json({
    success: true,
    data: exercise,
  });
});

// @desc    Create exercise
// @route   POST /api/exercises
// @access  Private/Admin
exports.createExercise = asyncHandler(async (req, res) => {
  const exercise = await Exercise.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Exercise created successfully',
    data: exercise,
  });
});

// @desc    Update exercise
// @route   PUT /api/exercises/:id
// @access  Private/Admin
exports.updateExercise = asyncHandler(async (req, res) => {
  const exercise = await Exercise.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!exercise) {
    return res.status(404).json({
      success: false,
      message: 'Exercise not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Exercise updated successfully',
    data: exercise,
  });
});

// @desc    Delete exercise
// @route   DELETE /api/exercises/:id
// @access  Private/Admin
exports.deleteExercise = asyncHandler(async (req, res) => {
  const exercise = await Exercise.findByIdAndDelete(req.params.id);

  if (!exercise) {
    return res.status(404).json({
      success: false,
      message: 'Exercise not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Exercise deleted successfully',
    data: {},
  });
});

// @desc    Get exercise categories
// @route   GET /api/exercises/categories
// @access  Public
exports.getExerciseCategories = asyncHandler(async (req, res) => {
  const categories = await Exercise.distinct('category');

  res.status(200).json({
    success: true,
    data: categories,
  });
});
