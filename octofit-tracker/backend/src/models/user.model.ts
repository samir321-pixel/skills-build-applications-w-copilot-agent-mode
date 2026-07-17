import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  teams: mongoose.Types.ObjectId[];
  totalDistance?: number;
  totalWorkouts?: number;
  createdAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    teams: [{ type: Schema.Types.ObjectId, ref: 'Team' }],
    totalDistance: { type: Number, default: 0 },
    totalWorkouts: { type: Number, default: 0 },
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

export default mongoose.model<IUser>('User', UserSchema);
