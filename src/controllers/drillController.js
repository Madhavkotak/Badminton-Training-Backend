const Drill = require('../models/Drill');
const { asyncHandler } = require('../middleware/validators');

// @desc    Get all drills
// @route   GET /api/drills
// @access  Public
exports.getDrills = asyncHandler(async (req, res) => {
  const { type, difficulty, day, search } = req.query;

  // Build query
  let query = { isActive: true };

  if (type) query.type = type;
  if (difficulty) query.difficulty = difficulty;
  if (day) query.daysOfWeek = day;
  if (search) {
    query.$text = { $search: search };
  }

  const drills = await Drill.find(query).sort('name');

  res.status(200).json({
    success: true,
    count: drills.length,
    data: drills,
  });
});

// @desc    Get single drill
// @route   GET /api/drills/:id
// @access  Public
exports.getDrill = asyncHandler(async (req, res) => {
  const drill = await Drill.findById(req.params.id);

  if (!drill) {
    return res.status(404).json({
      success: false,
      message: 'Drill not found',
    });
  }

  res.status(200).json({
    success: true,
    data: drill,
  });
});

// @desc    Create drill
// @route   POST /api/drills
// @access  Private/Admin
exports.createDrill = asyncHandler(async (req, res) => {
  const drill = await Drill.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Drill created successfully',
    data: drill,
  });
});

// @desc    Update drill
// @route   PUT /api/drills/:id
// @access  Private/Admin
exports.updateDrill = asyncHandler(async (req, res) => {
  const drill = await Drill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!drill) {
    return res.status(404).json({
      success: false,
      message: 'Drill not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Drill updated successfully',
    data: drill,
  });
});

// @desc    Delete drill
// @route   DELETE /api/drills/:id
// @access  Private/Admin
exports.deleteDrill = asyncHandler(async (req, res) => {
  const drill = await Drill.findByIdAndDelete(req.params.id);

  if (!drill) {
    return res.status(404).json({
      success: false,
      message: 'Drill not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Drill deleted successfully',
    data: {},
  });
});

// @desc    Get drill types
// @route   GET /api/drills/types
// @access  Public
exports.getDrillTypes = asyncHandler(async (req, res) => {
  const types = await Drill.distinct('type');

  res.status(200).json({
    success: true,
    data: types,
  });
});
