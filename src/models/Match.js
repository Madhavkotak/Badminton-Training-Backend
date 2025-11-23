const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      index: true,
    },
    userName: {
      type: String,
      required: false,
      index: true,
    },
    date: {
      type: Date,
      required: [true, 'Please provide a match date'],
      index: true,
    },
    matchType: {
      type: String,
      required: [true, 'Please provide a match type'],
      enum: ['Singles', 'Doubles', 'Mixed Doubles'],
    },
    opponent: {
      type: String,
      required: false,
      trim: true,
    },
    opponents: {
      type: [String],
      default: [],
    },
    sets: {
      type: Number,
      min: 1,
      default: 1,
    },
    setScores: [{
      myScore: {
        type: Number,
        min: 0,
        required: true
      },
      opponentScore: {
        type: Number,
        min: 0,
        required: true
      }
    }],
    myScore: {
      type: Number,
      min: 0,
      default: 0,
    },
    opponentScore: {
      type: Number,
      min: 0,
      default: 0,
    },
    partner: {
      type: String,
      trim: true,
      default: null,
      required: function () {
        return this.matchType === 'Doubles' || this.matchType === 'Mixed Doubles';
      },
    },
    result: {
      type: String,
      required: [true, 'Please provide match result'],
      enum: ['Win', 'Loss', 'Draw'],
    },
    score: {
      player1Set1: { type: Number, min: 0, max: 30, default: 0 },
      player2Set1: { type: Number, min: 0, max: 30, default: 0 },
      player1Set2: { type: Number, min: 0, max: 30, default: 0 },
      player2Set2: { type: Number, min: 0, max: 30, default: 0 },
      player1Set3: { type: Number, min: 0, max: 30, default: null },
      player2Set3: { type: Number, min: 0, max: 30, default: null },
    },
    duration: {
      type: Number,
      required: false,
      min: [1, 'Duration must be at least 1 minute'],
    },
    location: {
      type: String,
      trim: true,
      default: null,
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    performance: {
      rating: {
        type: Number,
        min: [1, 'Rating must be between 1 and 5'],
        max: [5, 'Rating must be between 1 and 5'],
        default: null,
      },
      strengths: [String],
      weaknesses: [String],
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
matchSchema.index({ user: 1, date: -1 });
matchSchema.index({ user: 1, matchType: 1 });

// Virtual for match summary
matchSchema.virtual('matchSummary').get(function () {
  const sets = [];
  if (this.score.player1Set1 !== undefined && this.score.player2Set1 !== undefined) {
    sets.push(`${this.score.player1Set1}-${this.score.player2Set1}`);
  }
  if (this.score.player1Set2 !== undefined && this.score.player2Set2 !== undefined) {
    sets.push(`${this.score.player1Set2}-${this.score.player2Set2}`);
  }
  if (this.score.player1Set3 !== null && this.score.player2Set3 !== null) {
    sets.push(`${this.score.player1Set3}-${this.score.player2Set3}`);
  }
  return sets.join(', ');
});

module.exports = mongoose.model('Match', matchSchema);
