import mongoose, { Schema } from 'mongoose';
import { IUser, UserRole } from '../types';

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.ATTORNEY,
      required: true,
    },
    googleId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    profilePicture: {
      type: String,
    },
    phone: {
      type: String,
      trim: true,
    },
    billableRate: {
      type: Number,
      default: 2000, // R2,000/hour as per client requirements
    },
    office: {
      type: String,
      trim: true,
    },
    emailSignature: {
      type: String,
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

// Indexes for performance
userSchema.index({ email: 1, isActive: 1 });
userSchema.index({ role: 1, isActive: 1 });

// Virtual for full profile
userSchema.virtual('profile').get(function () {
  return {
    id: this._id,
    email: this.email,
    name: this.name,
    role: this.role,
    profilePicture: this.profilePicture,
  };
});

const User = mongoose.model<IUser>('User', userSchema);

export default User;
