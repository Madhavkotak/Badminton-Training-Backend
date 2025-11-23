const Session = require('../models/Session');
const { asyncHandler } = require('../middleware/validators');

// @desc    Get all sessions
// @route   GET /api/sessions
// @access  Public
exports.getSessions = asyncHandler(async (req, res) => {
  const { startDate, endDate, sessionType, day, userName } = req.query;

  // Build query
  let query = {};

  if (userName) query.userName = userName;

  if (startDate && endDate) {
    query.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  if (sessionType) query.sessionType = sessionType;
  if (day) query.day = day;

  const sessions = await Session.find(query)
    .populate('drill', 'name type description')
    .populate('exercises.exercise', 'name category')
    .sort('-date');

  res.status(200).json({
    success: true,
    count: sessions.length,
    data: sessions,
  });
});

// @desc    Get single session
// @route   GET /api/sessions/:id
// @access  Public
exports.getSession = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id)
    .populate('drill', 'name type description')
    .populate('exercises.exercise', 'name category');

  if (!session) {
    return res.status(404).json({
      success: false,
      message: 'Session not found',
    });
  }

  res.status(200).json({
    success: true,
    data: session,
  });
});

// @desc    Create session
// @route   POST /api/sessions
// @access  Public
exports.createSession = asyncHandler(async (req, res) => {
  const session = await Session.create(req.body);

  
  res.status(201).json({
    success: true,
    message: 'Session created successfully',
    data: session,
  });
  console.log(res);
});

// @desc    Update session
// @route   PUT /api/sessions/:id
// @access  Public
exports.updateSession = asyncHandler(async (req, res) => {
  let session = await Session.findById(req.params.id);

  if (!session) {
    return res.status(404).json({
      success: false,
      message: 'Session not found',
    });
  }

  session = await Session.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Session updated successfully',
    data: session,
  });
});

// @desc    Delete session
// @route   DELETE /api/sessions/:id
// @access  Public
exports.deleteSession = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id);

  if (!session) {
    return res.status(404).json({
      success: false,
      message: 'Session not found',
    });
  }

  await session.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Session deleted successfully',
    data: {},
  });
});

// @desc    Get sessions by date range
// @route   GET /api/sessions/calendar
// @access  Public
exports.getCalendarSessions = asyncHandler(async (req, res) => {
  const { month, year } = req.query;

  if (!month || !year) {
    return res.status(400).json({
      success: false,
      message: 'Please provide month and year',
    });
  }

  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);

  const sessions = await Session.find({
    date: {
      $gte: startDate,
      $lte: endDate,
    },
  })
    .populate('drill', 'name type')
    .sort('date');

  // Group sessions by date
  const groupedSessions = sessions.reduce((acc, session) => {
    const dateKey = session.date.toISOString().split('T')[0];
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(session);
    return acc;
  }, {});

  res.status(200).json({
    success: true,
    data: groupedSessions,
  });
});
