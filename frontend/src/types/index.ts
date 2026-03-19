// User Roles
export type UserRole = 'attorney' | 'admin' | 'director' | 'staff';

// Case Stages
export type CaseStage =
  | 'investigation'
  | 'submission_to_raf'
  | 'litigation'
  | 'trial_settlement'
  | 'closed';

// Alert Levels
export type AlertLevel = 'green' | 'yellow' | 'orange' | 'red' | 'critical';

// Document Categories
export type DocumentCategory =
  | 'client_documents'
  | 'accident_evidence'
  | 'medical_records'
  | 'expert_reports'
  | 'raf_submission'
  | 'litigation_documents'
  | 'correspondence'
  | 'court_documents'
  | 'costs_documentation'
  | 'other';

// User Interface
export interface User {
  _id: string;
  email: string;
  name: string;
  role: UserRole;
  profilePicture?: string;
  phone?: string;
  office?: string;
}

// Client Interface
export interface Client {
  _id: string;
  fullName: string;
  idNumber?: string;
  primaryPhone?: string;
  email?: string;
  createdAt: string;
}

// Matter (Case) Interface
export interface Matter {
  _id: string;
  referenceNumber: string;
  client: Client;
  responsibleAttorney: User;
  office?: string;
  status: CaseStage;
  accidentDate: string;
  accidentLocation?: string;
  prescriptionDeadline: string;
  prescriptionAlertLevel: AlertLevel;
  daysUntilPrescription: number;
  meritAssessment?: {
    flag: 'green' | 'yellow' | 'red';
    reason?: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Activity Interface
export interface Activity {
  _id: string;
  matterId: string;
  activityType: string;
  description: string;
  performedBy: User;
  timestamp: string;
}

// Dashboard Statistics
export interface DashboardStats {
  totalActiveCases: number;
  casesRequiringAttention: number;
  prescriptionWatchlist: number;
  casesByStage: {
    investigation: number;
    submission_to_raf: number;
    litigation: number;
    trial_settlement: number;
  };
  casesByAlertLevel: {
    green: number;
    yellow: number;
    orange: number;
    red: number;
    critical: number;
  };
}
