const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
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
      required: [true, 'Please provide a session date'],
      index: true,
    },
    day: {
      type: String,
      required: [true, 'Please provide the day of the week'],
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    sessionType: {
      type: String,
      required: [true, 'Please provide a session type'],
      enum: ['on-court', 'fitness'],
    },
    // On-Court Session Fields
    drill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Drill',
      required: function () {
        return this.sessionType === 'on-court';
      },
    },
    drillType: {
      type: String,
      required: function () {
        return this.sessionType === 'on-court';
      },
    },
    duration: {
      type: Number,
      required: function () {
        return this.sessionType === 'on-court';
      },
      min: [1, 'Duration must be at least 1 minute'],
    },
    players: {
      type: [String],
      default: [],
    },
    // Fitness Exercises
    exercises: [
      {
        exercise: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Exercise',
        },
        name: String,
        category: String,
        sets: {
          type: Number,
          required: true,
          min: [1, 'Sets must be at least 1'],
        },
        reps: {
          type: Number,
          required: true,
          min: [1, 'Reps must be at least 1'],
        },
        weights: {
          type: Number,
          default: null,
        },
        duration: {
          type: Number,
          default: null,
        },
      },
    ],
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be between 1 and 5'],
      max: [5, 'Rating must be between 1 and 5'],
      default: null,
    },
    mood: {
      type: String,
      enum: ['excellent', 'good', 'average', 'poor'],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
sessionSchema.index({ user: 1, date: -1 });
sessionSchema.index({ user: 1, sessionType: 1 });

// Calculate total calories burned (virtual)
sessionSchema.virtual('totalCalories').get(function () {
  if (!this.exercises || this.exercises.length === 0) return 0;
  return this.exercises.reduce((total, ex) => {
    return total + (ex.sets || 0) * 5; // Simplified calculation
  }, 0);
});

module.exports = mongoose.model('Session', sessionSchema);
