require('dotenv').config();
const mongoose = require('mongoose');
const Drill = require('../models/Drill');
const Exercise = require('../models/Exercise');
const Player = require('../models/Player');

const drills = [
  {
    name: 'Drop and Dribble',
    type: 'Drop and Dribble',
    description: 'Focus on drop shots and dribbling techniques to enhance control and precision.',
    difficulty: 'beginner',
    duration: { min: 30, max: 45 },
    daysOfWeek: ['Monday'],
    objectives: ['Improve drop shot accuracy', 'Enhance dribbling skills', 'Build control over the shuttlecock'],
    equipment: ['Shuttlecocks', 'Rackets'],
    playersRequired: { min: 1, max: 2 },
    tags: ['drop', 'dribble', 'technique'],
  },
  {
    name: 'Lifts',
    type: 'Lifts',
    description: 'Practice lifting techniques to develop power and height in shots.',
    difficulty: 'beginner',
    duration: { min: 30, max: 45 },
    daysOfWeek: ['Monday'],
    objectives: ['Enhance lift shot power', 'Improve height and accuracy', 'Build shot consistency'],
    equipment: ['Shuttlecocks', 'Rackets'],
    playersRequired: { min: 1, max: 2 },
    tags: ['lift', 'technique', 'power'],
  },
  {
    name: 'Smash and Net',
    type: 'Smash and Net',
    description: 'Combine smash techniques with net play to improve overall offensive skills.',
    difficulty: 'intermediate',
    duration: { min: 30, max: 60 },
    daysOfWeek: ['Tuesday'],
    objectives: ['Increase smash power', 'Improve net play', 'Enhance shot placement'],
    equipment: ['Shuttlecocks', 'Rackets'],
    playersRequired: { min: 2, max: 2 },
    tags: ['smash', 'net', 'offense'],
  },
  {
    name: 'Alternate Smash',
    type: 'Alternate Smash',
    description: 'Focus on alternating smash techniques to improve versatility and adaptability on court.',
    difficulty: 'intermediate',
    duration: { min: 20, max: 40 },
    daysOfWeek: ['Tuesday'],
    objectives: ['Enhance smash technique', 'Improve reaction time', 'Build stamina'],
    equipment: ['Shuttlecocks', 'Rackets'],
    playersRequired: { min: 2, max: 2 },
    tags: ['smash', 'alternate', 'technique'],
  },
  {
    name: 'Defense',
    type: 'Defense',
    description: 'Defensive training focusing on blocks, lifts, and recovery techniques.',
    difficulty: 'intermediate',
    duration: { min: 25, max: 50 },
    daysOfWeek: ['Wednesday'],
    objectives: ['Improve defensive skills', 'Enhance reaction time', 'Practice recovery shots'],
    equipment: ['Shuttlecocks', 'Rackets'],
    playersRequired: { min: 2, max: 4 },
    tags: ['defense', 'reaction', 'technique'],
  },
  {
    name: 'Toss and Lift',
    type: 'Toss and Lift',
    description: 'Practice toss and lift techniques to improve shot quality and control.',
    difficulty: 'beginner',
    duration: { min: 30, max: 45 },
    daysOfWeek: ['Thursday'],
    objectives: ['Enhance toss accuracy', 'Improve lift technique', 'Build shot consistency'],
    equipment: ['Shuttlecocks', 'Rackets'],
    playersRequired: { min: 1, max: 2 },
    tags: ['toss', 'lift', 'technique'],
  },
  {
    name: 'Full Court Attack',
    type: 'Full Court Attack',
    description: 'Engage in full court attacking drills to improve offensive play and court coverage.',
    difficulty: 'advanced',
    duration: { min: 30, max: 60 },
    daysOfWeek: ['Friday'],
    objectives: ['Improve attacking skills', 'Enhance court coverage', 'Build stamina'],
    equipment: ['Shuttlecocks', 'Rackets'],
    playersRequired: { min: 2, max: 4 },
    tags: ['attack', 'full court', 'offense'],
  },
];

const exercises = [
  {
    name: 'High Volume Squats',
    category: 'Strength',
    description: 'High volume squats focusing on endurance and muscle stamina.',
    muscleGroups: ['Quadriceps', 'Hamstrings', 'Glutes', 'Core'],
    difficulty: 'intermediate',
    defaultSets: 4,
    defaultReps: 20,
    equipment: ['None'],
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body as if sitting back into a chair',
      'Keep knees behind toes',
      'Push through heels to return to start',
    ],
    benefits: ['Increases muscle endurance', 'Improves lower body strength', 'No equipment needed'],
    caloriesBurnedPerSet: 40,
  },
  {
    name: 'Hypertrophy Squats',
    category: 'Strength',
    description: 'Squats designed for muscle growth and hypertrophy.',
    muscleGroups: ['Quadriceps', 'Hamstrings', 'Glutes'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 12,
    equipment: ['Barbell'],
    instructions: [
      'Stand with feet shoulder-width apart and barbell on shoulders',
      'Lower your body until thighs are parallel to the ground',
      'Push through heels to return to standing position',
      'Maintain a straight back throughout',
    ],
    benefits: ['Builds muscle mass', 'Enhances strength', 'Targets lower body effectively'],
    caloriesBurnedPerSet: 50,
  },
  {
    name: 'Reverse Lunges',
    category: 'Strength',
    description: 'Single-leg exercise focusing on balance and strength.',
    muscleGroups: ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 10,
    equipment: ['None'],
    instructions: [
      'Step back with one leg',
      'Lower your hips until both knees are at 90 degrees',
      'Push back to starting position',
      'Alternate legs',
    ],
    benefits: ['Improves balance', 'Builds leg strength', 'Enhances coordination'],
    caloriesBurnedPerSet: 35,
  },
  {
    name: 'Bulgarian Squats',
    category: 'Strength',
    description: 'Single-leg squat variation for increased intensity.',
    muscleGroups: ['Quadriceps', 'Hamstrings', 'Glutes'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 12,
    equipment: ['Bench or Elevated Surface'],
    instructions: [
      'Stand a few feet in front of a bench',
      'Place one foot behind you on the bench',
      'Lower your body until the front thigh is parallel to the ground',
      'Push through the front heel to return to start',
    ],
    benefits: ['Increases leg strength', 'Improves balance', 'Targets glutes effectively'],
    caloriesBurnedPerSet: 45,
  },
  {
    name: 'Calf Raises',
    category: 'Strength',
    description: 'Exercise targeting the calf muscles.',
    muscleGroups: ['Calves'],
    difficulty: 'beginner',
    defaultSets: 3,
    defaultReps: 15,
    equipment: ['None'],
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lift heels off the ground, balancing on toes',
      'Hold at the top for a moment',
      'Lower back down slowly',
    ],
    benefits: ['Strengthens calf muscles', 'Improves ankle stability', 'No equipment needed'],
    caloriesBurnedPerSet: 20,
  },
  {
    name: 'Shoulder Press',
    category: 'Strength',
    description: 'Exercise to strengthen shoulder muscles.',
    muscleGroups: ['Shoulders', 'Triceps'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 12,
    equipment: ['Dumbbells or Barbell'],
    instructions: [
      'Stand or sit with weights at shoulder height',
      'Press weights overhead until arms are fully extended',
      'Lower weights back to shoulder height',
      'Keep core engaged throughout',
    ],
    benefits: ['Builds shoulder strength', 'Improves overhead stability', 'Engages core'],
    caloriesBurnedPerSet: 35,
  },
  {
    name: 'Farmer Walk',
    category: 'Strength',
    description: 'Full-body exercise for grip strength and stability.',
    muscleGroups: ['Full Body', 'Core', 'Forearms'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 30, // duration in seconds
    equipment: ['Dumbbells or Kettlebells'],
    instructions: [
      'Hold weights at your sides',
      'Walk forward for a set distance or time',
      'Maintain a straight posture',
      'Engage your core throughout the movement',
    ],
    benefits: ['Improves grip strength', 'Enhances core stability', 'Full-body workout'],
    caloriesBurnedPerSet: 50,
  },
  {
    name: 'Tricep Dips',
    category: 'Strength',
    description: 'Exercise targeting the triceps muscles.',
    muscleGroups: ['Triceps', 'Chest', 'Shoulders'],
    difficulty: 'beginner',
    defaultSets: 3,
    defaultReps: 12,
    equipment: ['Bench or Chair'],
    instructions: [
      'Sit on the edge of a bench with hands beside hips',
      'Slide off the bench and lower your body by bending elbows',
      'Push back up until arms are straight',
      'Keep elbows close to your body',
    ],
    benefits: ['Strengthens triceps', 'Improves upper body strength', 'No equipment needed'],
    caloriesBurnedPerSet: 30,
  },
  {
    name: 'Hamstring Curl',
    category: 'Strength',
    description: 'Exercise targeting the hamstring muscles.',
    muscleGroups: ['Hamstrings', 'Glutes'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 15,
    equipment: ['Leg Curl Machine or Stability Ball'],
    instructions: [
      'Lie face down on a leg curl machine',
      'Curl legs up towards your glutes',
      'Lower back down slowly',
      'Keep hips pressed into the bench',
    ],
    benefits: ['Strengthens hamstrings', 'Improves leg stability', 'Prevents injuries'],
    caloriesBurnedPerSet: 30,
  },
  {
    name: 'Leg Extensions',
    category: 'Strength',
    description: 'Exercise targeting the quadriceps muscles.',
    muscleGroups: ['Quadriceps'],
    difficulty: 'beginner',
    defaultSets: 3,
    defaultReps: 15,
    equipment: ['Leg Extension Machine'],
    instructions: [
      'Sit on the leg extension machine',
      'Adjust the pad to sit above your ankles',
      'Extend your legs until they are straight',
      'Lower back down slowly',
    ],
    benefits: ['Strengthens quadriceps', 'Improves knee stability', 'Isolation exercise'],
    caloriesBurnedPerSet: 25,
  },
  {
    name: 'Lat Pull Down',
    category: 'Strength',
    description: 'Exercise targeting the latissimus dorsi muscles.',
    muscleGroups: ['Back', 'Biceps'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 12,
    equipment: ['Lat Pull Down Machine'],
    instructions: [
      'Sit at the lat pull down machine',
      'Grip the bar wider than shoulder-width',
      'Pull the bar down to your chest',
      'Slowly return to starting position',
    ],
    benefits: ['Builds back strength', 'Improves posture', 'Engages biceps'],
    caloriesBurnedPerSet: 40,
  },
  {
    name: 'Stair Running',
    category: 'Cardio',
    description: 'High-intensity cardio exercise using stairs.',
    muscleGroups: ['Legs', 'Cardiovascular'],
    difficulty: 'intermediate',
    defaultSets: 3,
    defaultReps: 5, // number of flights or rounds
    equipment: ['Stairs'],
    instructions: [
      'Find a set of stairs',
      'Run up the stairs as fast as possible',
      'Walk or jog back down to recover',
      'Repeat for the desired number of sets',
    ],
    benefits: ['Great for cardiovascular fitness', 'Builds leg strength', 'Burns calories'],
    caloriesBurnedPerSet: 50,
  },
    {
    name: 'Running',
    category: 'Endurance',
    description: 'Steady-state running to build cardiovascular endurance.',
    muscleGroups: ['Legs', 'Cardiovascular'],
    difficulty: 'beginner',
    defaultSets: 1,
    defaultReps: 1, // Duration in minutes
    equipment: ['Running Shoes'],
    instructions: [
      'Find a safe running path or track',
      'Maintain a steady pace',
      'Focus on breathing and posture',
      'Run for the desired duration',
    ],
    benefits: ['Improves cardiovascular health', 'Builds leg endurance', 'Burns calories'],
    caloriesBurnedPerSet: 100, // Adjust based on duration
  },
  {
    name: 'Interval Training',
    category: 'Cardio',
    description: 'High-intensity interval training to improve speed and endurance.',
    muscleGroups: ['Full Body', 'Cardiovascular'],
    difficulty: 'intermediate',
    defaultSets: 4,
    defaultReps: 1, // number of intervals
    equipment: ['None'],
    instructions: [
      'Warm up for 5 minutes',
      'Alternate between high-intensity effort and rest',
      'Repeat for the desired number of intervals',
      'Cool down after completing intervals',
    ],
    benefits: ['Increases cardiovascular fitness', 'Burns fat', 'Improves speed'],
    caloriesBurnedPerSet: 150, // Adjust based on effort and duration
  },
  {
    name: 'Sprints',
    category: 'Cardio',
    description: 'Short bursts of running at maximum effort to improve speed.',
    muscleGroups: ['Legs', 'Cardiovascular'],
    difficulty: 'advanced',
    defaultSets: 6,
    defaultReps: 1, // number of sprints
    equipment: ['Running Shoes'],
    instructions: [
      'Find a flat, open space',
      'Sprint at maximum effort for 20-30 seconds',
      'Rest for 1-2 minutes between sprints',
      'Repeat for the desired number of sprints',
    ],
    benefits: ['Improves speed and power', 'Increases anaerobic capacity', 'Burns calories'],
    caloriesBurnedPerSet: 80, // Adjust based on effort and duration
  },
];

const players = [
  {
    name: 'Sanskriti Jain',
    skillLevel: 'Advanced',
    isActive: true,
  },
  {
    name: 'Tirth Chandra',
    skillLevel: 'Advanced',
    isActive: true,
  },
  {
    name: 'Kabir Jethwani',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Om Patel',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Nisarg Patel',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Riddhi Patel',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Kavya Vora',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Tanya Singh',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Rudra Singh',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Vedant Bengale',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Premraj Verma',
    skillLevel: 'Advanced',
    isActive: true,
  },
   {
    name: 'Adrian George',
    skillLevel: 'Legend',
    isActive: true,
  },
  
];


async function seedData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.DB_NAME || 'badminton_training',
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Drill.deleteMany({});
    await Exercise.deleteMany({});
    await Player.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert drills
    const insertedDrills = await Drill.insertMany(drills);
    console.log(`✅ Inserted ${insertedDrills.length} drills`);

    // Insert exercises
    const insertedExercises = await Exercise.insertMany(exercises);
    console.log(`✅ Inserted ${insertedExercises.length} exercises`);

    // Insert players
    const insertedPlayers = await Player.insertMany(players);
    console.log(`✅ Inserted ${insertedPlayers.length} players`);

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedData();
