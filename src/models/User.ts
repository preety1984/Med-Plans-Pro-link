
import mongoose, { Schema, Document, models } from 'mongoose';

export interface IUser extends Document {
  username: string;
  email: string;
  password?: string; // Make password optional as it won't be sent to client
  role: 'user' | 'admin';
  createdAt: Date;
}

const UserSchema: Schema<IUser> = new Schema({
  username: {
    type: String,
    required: [true, 'Username is required.'],
    trim: true,
    unique: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required.'],
    unique: true,
    match: [/.+\@.+\..+/, 'Please use a valid email address.'],
  },
  password: {
    type: String,
    required: [true, 'Password is required.'],
    select: false, // Ensure password is not returned by default
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Check if the model already exists before defining it
const UserModel = models.User || mongoose.model<IUser>('User', UserSchema);

export default UserModel as mongoose.Model<IUser>;
