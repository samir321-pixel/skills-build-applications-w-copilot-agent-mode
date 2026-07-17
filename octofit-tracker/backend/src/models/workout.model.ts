import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkout extends Document {
  name: string;
  description?: string;
  exercises: { name: string; reps?: number; durationSec?: number }[];
  durationMinutes?: number;
  intensity?: 'low' | 'medium' | 'high';
}

const WorkoutSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    exercises: [
      {
        name: String,
        reps: Number,
        durationSec: Number,
      },
    ],
    durationMinutes: Number,
    intensity: { type: String, enum: ['low', 'medium', 'high'] },
  },
  { timestamps: true }
);

export default mongoose.model<IWorkout>('Workout', WorkoutSchema);
