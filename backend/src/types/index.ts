import { Document, Types } from 'mongoose';

// User Roles
export enum UserRole {
  ATTORNEY = 'attorney',
  ADMIN = 'admin',
  DIRECTOR = 'director',
  STAFF = 'staff',
}

// Case Stages
export enum CaseStage {
  INVESTIGATION = 'investigation',
  SUBMISSION_TO_RAF = 'submission_to_raf',
  LITIGATION = 'litigation',
  TRIAL_SETTLEMENT = 'trial_settlement',
  CLOSED = 'closed',
}

// Alert Levels
export enum AlertLevel {
  GREEN = 'green',
  YELLOW = 'yellow',
  ORANGE = 'orange',
  RED = 'red',
  CRITICAL = 'critical',
}

// Document Categories
export enum DocumentCategory {
  CLIENT_DOCUMENTS = 'client_documents',
  ACCIDENT_EVIDENCE = 'accident_evidence',
  MEDICAL_RECORDS = 'medical_records',
  EXPERT_REPORTS = 'expert_reports',
  RAF_SUBMISSION = 'raf_submission',
  LITIGATION_DOCUMENTS = 'litigation_documents',
  CORRESPONDENCE = 'correspondence',
  COURT_DOCUMENTS = 'court_documents',
  COSTS_DOCUMENTATION = 'costs_documentation',
  OTHER = 'other',
}

// Document Status
export enum DocumentStatus {
  PENDING = 'pending',
  RECEIVED = 'received',
  FILED_AT_COURT = 'filed_at_court',
  SERVED = 'served',
  OUTSTANDING = 'outstanding',
}

// Activity Types
export enum ActivityType {
  EMAIL_SENT = 'email_sent',
  EMAIL_RECEIVED = 'email_received',
  FILE_UPLOADED = 'file_uploaded',
  FILE_ACCESSED = 'file_accessed',
  CASE_STATUS_CHANGED = 'case_status_changed',
  FOLLOW_UP_CREATED = 'follow_up_created',
  CASE_NOTE_ADDED = 'case_note_added',
  PHONE_CALL = 'phone_call',
  MEETING = 'meeting',
  RESEARCH = 'research',
  COURT_ATTENDANCE = 'court_attendance',
  OTHER = 'other',
}

// Action Types
export enum ActionType {
  PLEA_FILING = 'plea_filing',
  DISCOVERY_AFFIDAVIT = 'discovery_affidavit',
  EXPERT_REPORT_REQUEST = 'expert_report_request',
  SETTLEMENT_OFFER = 'settlement_offer',
  UNDERTAKING_FOLLOW_UP = 'undertaking_follow_up',
  DOCUMENT_REQUEST = 'document_request',
  OTHER = 'other',
}

// Action Status
export enum ActionStatus {
  PENDING = 'pending',
  OVERDUE = 'overdue',
  COMPLETED = 'completed',
  PAUSED = 'paused',
}

// User Interface
export interface IUser extends Document {
  _id: Types.ObjectId;
  email: string;
  name: string;
  role: UserRole;
  googleId?: string;
  profilePicture?: string;
  phone?: string;
  billableRate?: number;
  office?: string;
  emailSignature?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Client Interface
export interface IClient extends Document {
  _id: Types.ObjectId;
  fullName: string;
  idNumber?: string;
  passportNumber?: string;
  dateOfBirth?: Date;
  gender?: string;
  primaryPhone?: string;
  secondaryPhone?: string;
  whatsappNumber?: string;
  email?: string;
  physicalAddress?: {
    street?: string;
    suburb?: string;
    city?: string;
    postalCode?: string;
  };
  maritalStatus?: string;
  dependents?: Array<{ age: number }>;
  preferredLanguage?: string;
  preferredCommunicationMethod?: string;
  consentToProcessData: boolean;
  consentTimestamp?: Date;
  notes?: string;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Matter (Case) Interface
export interface IMatter extends Document {
  _id: Types.ObjectId;
  referenceNumber: string;
  client: Types.ObjectId;
  responsibleAttorney: Types.ObjectId;
  office?: string;
  status: CaseStage;
  accidentDate: Date;
  accidentLocation?: string;
  policeCase Number?: string;
  policeStation?: string;
  hospitalDetails?: {
    name?: string;
    admissionDate?: Date;
    dischargeDate?: Date;
    currentTreatmentStatus?: string;
  };
  accidentDescription?: string;
  injuriesSummary?: string;
  employmentStatusAtAccident?: string;
  prescriptionDeadline: Date;
  prescriptionAlertLevel: AlertLevel;
  rafLodgementDate?: Date;
  summonsIssueDate?: Date;
  trialDate?: Date;
  meritAssessment?: {
    flag: 'green' | 'yellow' | 'red';
    reason?: string;
  };
  nextCloudFolderPath?: string;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Document Interface
export interface IDocument extends Document {
  _id: Types.ObjectId;
  matter: Types.ObjectId;
  category: DocumentCategory;
  status: DocumentStatus;
  fileName: string;
  nextCloudPath: string;
  fileSize?: number;
  fileType?: string;
  uploadedBy: Types.ObjectId;
  uploadedAt: Date;
  version?: number;
  notes?: string;
}

// Activity Interface
export interface IActivity extends Document {
  _id: Types.ObjectId;
  matter: Types.ObjectId;
  activityType: ActivityType;
  description: string;
  performedBy: Types.ObjectId;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// Action/Follow-up Interface
export interface IAction extends Document {
  _id: Types.ObjectId;
  matter: Types.ObjectId;
  actionType: ActionType;
  responsibleParty: string;
  dueDate: Date;
  status: ActionStatus;
  contactEmails: string[];
  priority: 'normal' | 'high' | 'urgent';
  followUpSchedule?: string[];
  lastFollowUpDate?: Date;
  nextFollowUpDate?: Date;
  followUpCount: number;
  emailTemplateId?: Types.ObjectId;
  automationPaused: boolean;
  completedDate?: Date;
  completedBy?: Types.ObjectId;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Email Template Interface
export interface IEmailTemplate extends Document {
  _id: Types.ObjectId;
  name: string;
  subject: string;
  body: string;
  category: ActionType | 'general';
  isSystemTemplate: boolean;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Prescription Alert Interface
export interface IPrescriptionAlert extends Document {
  _id: Types.ObjectId;
  matter: Types.ObjectId;
  alertLevel: AlertLevel;
  daysUntilPrescription: number;
  sentTo: Types.ObjectId[];
  sentAt: Date;
  acknowledged: boolean;
  acknowledgedBy?: Types.ObjectId;
  acknowledgedAt?: Date;
}

// JWT Payload
export interface IJWTPayload {
  userId: string;
  email: string;
  role: UserRole;
}

// Express Request with User
declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}
