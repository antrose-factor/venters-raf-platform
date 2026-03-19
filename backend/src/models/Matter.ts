import mongoose, { Schema } from 'mongoose';
import { IMatter, CaseStage, AlertLevel } from '../types';
import dayjs from 'dayjs';

const matterSchema = new Schema<IMatter>(
  {
    referenceNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    client: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
      index: true,
    },
    responsibleAttorney: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    office: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(CaseStage),
      default: CaseStage.INVESTIGATION,
      required: true,
      index: true,
    },
    accidentDate: {
      type: Date,
      required: true,
      index: true,
    },
    accidentLocation: {
      type: String,
      trim: true,
    },
    policeCaseNumber: {
      type: String,
      trim: true,
    },
    policeStation: {
      type: String,
      trim: true,
    },
    hospitalDetails: {
      name: String,
      admissionDate: Date,
      dischargeDate: Date,
      currentTreatmentStatus: String,
    },
    accidentDescription: {
      type: String,
    },
    injuriesSummary: {
      type: String,
    },
    employmentStatusAtAccident: {
      type: String,
    },
    prescriptionDeadline: {
      type: Date,
      required: true,
      index: true,
    },
    prescriptionAlertLevel: {
      type: String,
      enum: Object.values(AlertLevel),
      default: AlertLevel.GREEN,
      index: true,
    },
    rafLodgementDate: {
      type: Date,
    },
    summonsIssueDate: {
      type: Date,
    },
    trialDate: {
      type: Date,
    },
    meritAssessment: {
      flag: {
        type: String,
        enum: ['green', 'yellow', 'red'],
      },
      reason: String,
    },
    nextCloudFolderPath: {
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

// Compound indexes for common queries
matterSchema.index({ status: 1, responsibleAttorney: 1 });
matterSchema.index({ prescriptionAlertLevel: 1, prescriptionDeadline: 1 });
matterSchema.index({ referenceNumber: 'text', accidentLocation: 'text' });

// Virtual for days until prescription
matterSchema.virtual('daysUntilPrescription').get(function () {
  if (!this.prescriptionDeadline) return null;
  return dayjs(this.prescriptionDeadline).diff(dayjs(), 'days');
});

// Method to calculate alert level based on days until prescription
matterSchema.methods.calculateAlertLevel = function (): AlertLevel {
  const daysUntil = this.daysUntilPrescription;

  if (daysUntil === null || daysUntil < 0) return AlertLevel.CRITICAL;
  if (daysUntil <= 30) return AlertLevel.CRITICAL;
  if (daysUntil <= 90) return AlertLevel.RED;
  if (daysUntil <= 180) return AlertLevel.ORANGE;
  if (daysUntil <= 365) return AlertLevel.YELLOW;
  return AlertLevel.GREEN;
};

// Pre-save hook to calculate prescription deadline (3 years from accident date)
matterSchema.pre('save', function (next) {
  if (this.isModified('accidentDate') && !this.prescriptionDeadline) {
    this.prescriptionDeadline = dayjs(this.accidentDate).add(3, 'years').toDate();
  }

  // Update alert level
  if (this.prescriptionDeadline) {
    this.prescriptionAlertLevel = this.calculateAlertLevel();
  }

  // Generate NextCloud folder path if not set
  if (!this.nextCloudFolderPath) {
    const year = dayjs(this.accidentDate).year();
    this.nextCloudFolderPath = `/Clients/${year}/${this.referenceNumber}`;
  }

  next();
});

// Static method to find matters approaching prescription
matterSchema.statics.findApproachingPrescription = function (days: number = 90) {
  const targetDate = dayjs().add(days, 'days').toDate();
  return this.find({
    prescriptionDeadline: { $lte: targetDate },
    status: { $ne: CaseStage.CLOSED },
    summonsIssueDate: { $exists: false },
  }).populate('client responsibleAttorney');
};

const Matter = mongoose.model<IMatter>('Matter', matterSchema);

export default Matter;
