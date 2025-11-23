const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Player name is required'],
      trim: true,
      unique: true,
    },
    userName: {
      type: String,
      required: false,
      index: true,
      trim: true,
    },
    skillLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Legend'],
      default: 'Intermediate',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
playerSchema.index({ userName: 1, name: 1 });
playerSchema.index({ userName: 1, isActive: 1 });

module.exports = mongoose.model('Player', playerSchema);
