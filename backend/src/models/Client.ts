import mongoose, { Schema } from 'mongoose';
import { IClient } from '../types';

const clientSchema = new Schema<IClient>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    idNumber: {
      type: String,
      trim: true,
      sparse: true,
      index: true,
    },
    passportNumber: {
      type: String,
      trim: true,
      sparse: true,
    },
    dateOfBirth: {
      type: Date,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
    },
    primaryPhone: {
      type: String,
      trim: true,
    },
    secondaryPhone: {
      type: String,
      trim: true,
    },
    whatsappNumber: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    physicalAddress: {
      street: String,
      suburb: String,
      city: String,
      postalCode: String,
    },
    maritalStatus: {
      type: String,
      enum: ['Single', 'Married', 'Divorced', 'Widowed', 'Other'],
    },
    dependents: [
      {
        age: Number,
      },
    ],
    preferredLanguage: {
      type: String,
      default: 'English',
    },
    preferredCommunicationMethod: {
      type: String,
      enum: ['Email', 'WhatsApp', 'Phone', 'SMS', 'Letter'],
      default: 'Phone',
    },
    consentToProcessData: {
      type: Boolean,
      required: true,
      default: false,
    },
    consentTimestamp: {
      type: Date,
    },
    notes: {
      type: String,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
clientSchema.index({ fullName: 'text' });
clientSchema.index({ createdBy: 1, createdAt: -1 });

// Pre-save hook to set consent timestamp
clientSchema.pre('save', function (next) {
  if (this.isModified('consentToProcessData') && this.consentToProcessData) {
    this.consentTimestamp = new Date();
  }
  next();
});

const Client = mongoose.model<IClient>('Client', clientSchema);

export default Client;
