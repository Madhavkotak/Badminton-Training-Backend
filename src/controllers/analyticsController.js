const Session = require('../models/Session');
const Match = require('../models/Match');
const { asyncHandler } = require('../middleware/validators');

// @desc    Get user analytics
// @route   GET /api/analytics
// @access  Private
exports.getAnalytics = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { startDate, endDate } = req.query;

  // Date range filter
  const dateFilter = {};
  if (startDate && endDate) {
    dateFilter.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  // Get all sessions
  const sessions = await Session.find({ user: userId, ...dateFilter });
  const matches = await Match.find({ user: userId, ...dateFilter });

  // Calculate session statistics
  const totalSessions = sessions.length;
  const onCourtSessions = sessions.filter((s) => s.sessionType === 'on-court').length;
  const fitnessSessions = sessions.filter((s) => s.sessionType === 'fitness').length;

  // Calculate total training duration
  const totalDuration = sessions.reduce((total, session) => {
    return total + (session.duration || 0);
  }, 0);

  // Drill type breakdown
  const drillTypeBreakdown = sessions
    .filter((s) => s.drillType)
    .reduce((acc, session) => {
      acc[session.drillType] = (acc[session.drillType] || 0) + 1;
      return acc;
    }, {});

  // Exercise category breakdown
  const exerciseCategoryBreakdown = {};
  sessions.forEach((session) => {
    if (session.exercises && session.exercises.length > 0) {
      session.exercises.forEach((ex) => {
        exerciseCategoryBreakdown[ex.category] = (exerciseCategoryBreakdown[ex.category] || 0) + 1;
      });
    }
  });

  // Match statistics
  const totalMatches = matches.length;
  const wins = matches.filter((m) => m.result === 'Win').length;
  const losses = matches.filter((m) => m.result === 'Loss').length;
  const winRate = totalMatches > 0 ? ((wins / totalMatches) * 100).toFixed(2) : 0;

  // Match type breakdown
  const matchTypeBreakdown = matches.reduce((acc, match) => {
    acc[match.matchType] = (acc[match.matchType] || 0) + 1;
    return acc;
  }, {});

  // Sessions per week
  const sessionsPerWeek = sessions.reduce((acc, session) => {
    const week = new Date(session.date).toISOString().slice(0, 10);
    acc[week] = (acc[week] || 0) + 1;
    return acc;
  }, {});

  // Most active days
  const activeDays = sessions.reduce((acc, session) => {
    acc[session.day] = (acc[session.day] || 0) + 1;
    return acc;
  }, {});

  res.status(200).json({
    success: true,
    data: {
      overview: {
        totalSessions,
        onCourtSessions,
        fitnessSessions,
        totalDuration,
        averageDuration: totalSessions > 0 ? (totalDuration / totalSessions).toFixed(2) : 0,
        totalMatches,
        wins,
        losses,
        winRate: `${winRate}%`,
      },
      drillTypeBreakdown,
      exerciseCategoryBreakdown,
      matchTypeBreakdown,
      sessionsPerWeek,
      activeDays,
    },
  });
});

// @desc    Get progress over time
// @route   GET /api/analytics/progress
// @access  Private
exports.getProgress = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { period = '30' } = req.query; // Default to last 30 days

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(period));

  const sessions = await Session.find({
    user: userId,
    date: { $gte: startDate },
  }).sort('date');

  // Group by date
  const progressData = sessions.reduce((acc, session) => {
    const date = session.date.toISOString().split('T')[0];
    if (!acc[date]) {
      acc[date] = {
        date,
        sessions: 0,
        duration: 0,
        exercises: 0,
      };
    }
    acc[date].sessions += 1;
    acc[date].duration += session.duration || 0;
    acc[date].exercises += session.exercises ? session.exercises.length : 0;
    return acc;
  }, {});

  res.status(200).json({
    success: true,
    data: Object.values(progressData),
  });
});

// @desc    Get recent activity
// @route   GET /api/analytics/recent
// @access  Private
exports.getRecentActivity = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { limit = 10 } = req.query;

  const sessions = await Session.find({ user: userId })
    .sort('-date')
    .limit(parseInt(limit))
    .populate('drill', 'name type');

  const matches = await Match.find({ user: userId })
    .sort('-date')
    .limit(parseInt(limit));

  // Combine and sort by date
  const activities = [...sessions, ...matches]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, parseInt(limit));

  res.status(200).json({
    success: true,
    data: activities,
  });
});

// @desc    Get personal bests
// @route   GET /api/analytics/bests
// @access  Private
exports.getPersonalBests = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const sessions = await Session.find({ user: userId });
  const matches = await Match.find({ user: userId });

  // Longest session
  const longestSession = sessions.reduce((max, session) => {
    return session.duration > (max.duration || 0) ? session : max;
  }, {});

  // Most exercises in one session
  const mostExercises = sessions.reduce((max, session) => {
    const count = session.exercises ? session.exercises.length : 0;
    return count > (max.count || 0) ? { ...session.toObject(), count } : max;
  }, { count: 0 });

  // Longest winning streak
  let currentStreak = 0;
  let longestStreak = 0;
  matches
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .forEach((match) => {
      if (match.result === 'Win') {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    });

  res.status(200).json({
    success: true,
    data: {
      longestSession: longestSession.duration || 0,
      mostExercisesInSession: mostExercises.count || 0,
      longestWinningStreak: longestStreak,
      totalSessionsCompleted: sessions.length,
      totalMatchesPlayed: matches.length,
    },
  });
});
