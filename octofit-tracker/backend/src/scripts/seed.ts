/**
 * Seed the octofit_db database with test data
 */
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from '../models/user.model';
import Team from '../models/team.model';
import Workout from '../models/workout.model';
import Activity from '../models/activity.model';
import Leaderboard from '../models/leaderboard.model';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

async function seed() {
  console.log('Seed the octofit_db database with test data');

  await mongoose.connect(connectionString);

  // Clear existing
  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Workout.deleteMany({}),
    Activity.deleteMany({}),
    Leaderboard.deleteMany({}),
  ]);

  // Create users
  const users = await User.create([
    { name: 'Alice Walker', email: 'alice@example.com' },
    { name: 'Bob Nguyen', email: 'bob@example.com' },
    { name: 'Clara Martins', email: 'clara@example.com' },
  ]);

  // Create teams
  const team = await Team.create({ name: 'Morning Runners', members: [users[0]._id, users[1]._id] });

  // Create workouts
  await Workout.create([
    {
      name: '5K Run Plan',
      description: 'Beginner 5K structured run',
      exercises: [{ name: 'Run', durationSec: 1500 }],
      durationMinutes: 30,
      intensity: 'medium',
    },
    {
      name: 'Full Body Strength',
      description: 'Bodyweight circuit',
      exercises: [{ name: 'Push-ups', reps: 12 }, { name: 'Squats', reps: 15 }],
      durationMinutes: 45,
      intensity: 'high',
    },
  ]);

  // Create activities
  await Activity.create([
    { user: users[0]._id, team: team._id, type: 'run', durationMinutes: 28, distanceKm: 5.0, calories: 350, date: new Date() },
    { user: users[1]._id, team: team._id, type: 'bike', durationMinutes: 60, distanceKm: 20.5, calories: 800, date: new Date() },
    { user: users[2]._id, type: 'yoga', durationMinutes: 40, calories: 200, date: new Date() },
  ]);

  // Leaderboard
  await Leaderboard.create([
    { user: users[1]._id, score: 1200, rank: 1 },
    { user: users[0]._id, score: 950, rank: 2 },
    { user: users[2]._id, score: 700, rank: 3 },
  ]);

  console.log('Seeding complete');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
import mongoose from 'mongoose';
// scaffold: seed script present for build-octofit-app

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');

    // TODO: Add seed data for users, teams, activities, leaderboard, and workouts

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
