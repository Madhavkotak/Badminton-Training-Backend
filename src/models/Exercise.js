const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide an exercise name'],
      unique: true,
      trim: true,
      maxlength: [100, 'Exercise name cannot exceed 100 characters'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: ['Cardio', 'Strength', 'Flexibility', 'Core', 'Endurance'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    muscleGroups: {
      type: [String],
      default: [],
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    defaultSets: {
      type: Number,
      default: 3,
      min: [1, 'Sets must be at least 1'],
    },
    defaultReps: {
      type: Number,
      default: 12,
      min: [1, 'Reps must be at least 1'],
    },
    equipment: {
      type: [String],
      default: ['None'],
    },
    instructions: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: [],
    },
    videoUrl: {
      type: String,
      default: null,
    },
    imageUrl: {
      type: String,
      default: null,
    },
    caloriesBurnedPerSet: {
      type: Number,
      default: 0,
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
exerciseSchema.index({ name: 'text', category: 'text', description: 'text' });

module.exports = mongoose.model('Exercise', exerciseSchema);
