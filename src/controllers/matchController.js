const Match = require('../models/Match');
const { asyncHandler } = require('../middleware/validators');

// @desc    Get all matches
// @route   GET /api/matches
// @access  Public
exports.getMatches = asyncHandler(async (req, res) => {
  const { startDate, endDate, matchType, result, userName } = req.query;

  // Build query
  let query = {};

  if (userName) query.userName = userName;

  if (startDate && endDate) {
    query.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  if (matchType) query.matchType = matchType;
  if (result) query.result = result;

  const matches = await Match.find(query).sort('-date');

  res.status(200).json({
    success: true,
    count: matches.length,
    data: matches,
  });
});

// @desc    Get single match
// @route   GET /api/matches/:id
// @access  Public
exports.getMatch = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.id);

  if (!match) {
    return res.status(404).json({
      success: false,
      message: 'Match not found',
    });
  }

  res.status(200).json({
    success: true,
    data: match,
  });
});

// @desc    Create match
// @route   POST /api/matches
// @access  Public
exports.createMatch = asyncHandler(async (req, res) => {
  const match = await Match.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Match created successfully',
    data: match,
  });
});

// @desc    Update match
// @route   PUT /api/matches/:id
// @access  Public
exports.updateMatch = asyncHandler(async (req, res) => {
  let match = await Match.findById(req.params.id);

  if (!match) {
    return res.status(404).json({
      success: false,
      message: 'Match not found',
    });
  }

  match = await Match.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Match updated successfully',
    data: match,
  });
});

// @desc    Delete match
// @route   DELETE /api/matches/:id
// @access  Public
exports.deleteMatch = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.id);

  if (!match) {
    return res.status(404).json({
      success: false,
      message: 'Match not found',
    });
  }

  await match.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Match deleted successfully',
    data: {},
  });
});
