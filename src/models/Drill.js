const mongoose = require('mongoose');

const drillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a drill name'],
      unique: true,
      trim: true,
      maxlength: [100, 'Drill name cannot exceed 100 characters'],
    },
    type: {
      type: String,
      required: [true, 'Please provide a drill type'],
      enum: [
        'Drop and Dribble',
        'Lifts',
        'Smash and Net',
        'Alternate Smash',
        'Defense',
        'Toss and Lift',
        'Full Court Attack',
      ],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'professional'],
      default: 'intermediate',
    },
    duration: {
      min: {
        type: Number,
        required: true,
        default: 15,
      },
      max: {
        type: Number,
        required: true,
        default: 60,
      },
    },
    daysOfWeek: {
      type: [String],
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    },
    objectives: {
      type: [String],
      default: [],
    },
    equipment: {
      type: [String],
      default: ['Shuttlecocks', 'Rackets'],
    },
    playersRequired: {
      min: {
        type: Number,
        default: 1,
      },
      max: {
        type: Number,
        default: 4,
      },
    },
    tags: {
      type: [String],
      default: [],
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

// Index for searching
drillSchema.index({ name: 'text', description: 'text', type: 'text' });

module.exports = mongoose.model('Drill', drillSchema);
