import dayjs from 'dayjs';
import type { Activity, User } from '../types';

/**
 * Activity Generator for RAF Cases
 * Creates realistic activity histories spanning the entire lifecycle of a case
 */

interface ActivityTemplate {
  type: string;
  description: string;
  daysAgo: number;
  user?: User;
}

/**
 * Generate comprehensive activity history for Thabo Nkosi case (XYZ-2023-001)
 * Critical prescription case - 48 days remaining
 * Currently in litigation stage
 */
export function generateThaboNkosiActivities(matterId: string, users: User[]): Activity[] {
  const garth = users[0]; // Garth Armstrong
  const linda = users[1]; // Linda Matthews
  const armand = users[2]; // Armand Venter

  const activities: ActivityTemplate[] = [
    // Recent critical activities (last 14 days)
    { type: 'email_sent', description: 'URGENT: Follow-up email to Linda re: summons drafting status', daysAgo: 1, user: garth },
    { type: 'case_note_added', description: 'Note added: Summons drafting in progress. Expert reports all received and reviewed.', daysAgo: 2, user: linda },
    { type: 'document_uploaded', description: 'Uploaded: Actuarial Report - Loss of Earnings Assessment (Final)', daysAgo: 3, user: armand },
    { type: 'email_sent', description: 'Email sent to Dr. Malan requesting final orthopedic report signature', daysAgo: 5, user: linda },
    { type: 'prescription_alert', description: 'CRITICAL ALERT: Case prescribes in 48 days - Summons must be filed immediately', daysAgo: 7, user: garth },
    { type: 'document_reviewed', description: 'Reviewed all expert reports for contradictions - No issues found', daysAgo: 9, user: garth },
    { type: 'case_note_added', description: 'Case review meeting held. Decision: Proceed with summons immediately.', daysAgo: 10, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Industrial Psychologist Report - Dr. P. Naidoo', daysAgo: 12, user: armand },

    // Last month activities (15-45 days ago)
    { type: 'email_sent', description: 'Follow-up email to actuary regarding loss of earnings calculations', daysAgo: 18, user: linda },
    { type: 'case_note_added', description: 'Client consultation via phone - Client confirmed attending all medical appointments', daysAgo: 22, user: armand },
    { type: 'document_uploaded', description: 'Uploaded: Occupational Therapist Report - Home Assessment', daysAgo: 25, user: linda },
    { type: 'email_sent', description: 'Email to RAF requesting update on merits assessment', daysAgo: 28, user: garth },
    { type: 'case_note_added', description: 'Note: All medical appointments completed. Awaiting final reports.', daysAgo: 31, user: linda },
    { type: 'prescription_alert', description: 'RED ALERT: Case prescribes in 90 days - Escalation to weekly alerts', daysAgo: 35, user: garth },
    { type: 'communication_logged', description: 'Phone call: Client confirmed receipt of medical appointment letters', daysAgo: 38, user: armand },
    { type: 'document_uploaded', description: 'Uploaded: Orthopedic Surgeon Report - Dr. Malan (Draft)', daysAgo: 42, user: linda },

    // Two months ago (46-75 days)
    { type: 'email_sent', description: 'Email to Dr. Malan: Appointment scheduled for orthopedic assessment', daysAgo: 50, user: linda },
    { type: 'case_note_added', description: 'Expert reports commissioned: Orthopedic, OT, Industrial Psych, Actuary', daysAgo: 55, user: garth },
    { type: 'case_status_changed', description: 'Case status changed from RAF Submission to Litigation', daysAgo: 60, user: garth },
    { type: 'email_received', description: 'RAF response: Merits denied - Dispute on liability. Litigation required.', daysAgo: 62, user: garth },
    { type: 'email_sent', description: 'Follow-up #8: Requesting RAF response on merits assessment', daysAgo: 68, user: garth },
    { type: 'prescription_alert', description: 'ORANGE ALERT: Case prescribes in 120 days - Fortnightly alerts activated', daysAgo: 72, user: garth },

    // Three months ago (76-105 days)
    { type: 'email_sent', description: 'Follow-up #7: RAF merits assessment - No response for 30 days', daysAgo: 80, user: garth },
    { type: 'communication_logged', description: 'WhatsApp to client: Update on RAF submission status', daysAgo: 85, user: armand },
    { type: 'case_note_added', description: 'Note: RAF non-responsive. Preparing for potential litigation.', daysAgo: 90, user: garth },
    { type: 'email_sent', description: 'Follow-up #6: Requesting urgent response from RAF', daysAgo: 95, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: RAF-1 Form (Completed) - Ready for submission', daysAgo: 100, user: linda },

    // Six months ago (150-180 days) - Investigation phase
    { type: 'document_uploaded', description: 'Uploaded: Hospital records - Tygerberg Hospital (Complete set)', daysAgo: 160, user: armand },
    { type: 'case_note_added', description: 'Investigation complete. All documentation collected. Ready for RAF submission.', daysAgo: 165, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Police report - SAPS Somerset West (AR123/2023)', daysAgo: 170, user: linda },
    { type: 'communication_logged', description: 'Client meeting: Mandate signed, discussed case timeline and process', daysAgo: 175, user: garth },
    { type: 'prescription_alert', description: 'YELLOW ALERT: Case prescribes in 12 months - Monitoring initiated', daysAgo: 180, user: garth },

    // Case creation (3 years ago minus 48 days = ~1050 days ago, but we'll show recent history)
    { type: 'case_status_changed', description: 'Case status changed from Pre-Screening to Investigation', daysAgo: 900, user: garth },
    { type: 'case_created', description: 'Case XYZ-2023-001 created for client Thabo Nkosi - Road accident N2 Highway', daysAgo: 905, user: garth },
  ];

  return activities.map((template, index) => ({
    _id: `activity_thabo_${index + 1}`,
    matterId,
    activityType: template.type,
    description: template.description,
    performedBy: template.user || garth,
    timestamp: dayjs().subtract(template.daysAgo, 'days').toISOString(),
  }));
}

/**
 * Generate activity history for Sipho Dlamini case (XYZ-2023-045)
 * RAF follow-up demo case - Overdue plea filing
 */
export function generateSiphoDlaminiActivities(matterId: string, users: User[]): Activity[] {
  const garth = users[0];
  const linda = users[1];
  const armand = users[2];

  const activities: ActivityTemplate[] = [
    // Recent RAF follow-ups
    { type: 'email_sent', description: 'Follow-up email #12 to RAF: Requesting plea filing - 45 days overdue', daysAgo: 1, user: garth },
    { type: 'case_note_added', description: 'Note: RAF continues to delay plea filing. Considering Rule 35 application.', daysAgo: 3, user: garth },
    { type: 'email_sent', description: 'Follow-up email #11 to RAF: Urgent - Plea filing overdue', daysAgo: 7, user: garth },
    { type: 'communication_logged', description: 'Phone call to RAF case manager - No answer, voicemail left', daysAgo: 10, user: linda },
    { type: 'email_sent', description: 'Follow-up email #10 to RAF: Plea filing deadline passed', daysAgo: 14, user: garth },
    { type: 'case_note_added', description: 'RAF plea filing now 30 days overdue. Escalating to director.', daysAgo: 18, user: garth },
    { type: 'email_sent', description: 'Follow-up email #9 to RAF: Requesting plea', daysAgo: 21, user: garth },
    { type: 'email_sent', description: 'Follow-up email #8 to RAF: Plea filing reminder', daysAgo: 28, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Summons and Particulars of Claim (Served on RAF)', daysAgo: 50, user: linda },
    { type: 'case_note_added', description: 'Summons issued and served on RAF. Plea due in 10 days.', daysAgo: 52, user: garth },
    { type: 'case_status_changed', description: 'Case status changed to Litigation - Summons issued', daysAgo: 55, user: garth },
    { type: 'document_reviewed', description: 'Final review of summons - Approved for filing', daysAgo: 58, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Draft Summons and Particulars of Claim', daysAgo: 65, user: linda },
    { type: 'case_note_added', description: 'RAF rejected settlement offer. Proceeding with litigation.', daysAgo: 70, user: garth },
    { type: 'email_sent', description: 'Settlement offer sent to RAF: R850,000 all-inclusive', daysAgo: 80, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Full liability expert report bundle', daysAgo: 90, user: linda },
  ];

  return activities.map((template, index) => ({
    _id: `activity_sipho_${index + 1}`,
    matterId,
    activityType: template.type,
    description: template.description,
    performedBy: template.user || garth,
    timestamp: dayjs().subtract(template.daysAgo, 'days').toISOString(),
  }));
}

/**
 * Generate activity history for Zanele Khumalo case (XYZ-2024-089)
 * Document-heavy case - Multiple uploads and RAF correspondence
 */
export function generateZaneleKhumaloActivities(matterId: string, users: User[]): Activity[] {
  const garth = users[0];
  const linda = users[1];
  const armand = users[2];

  const activities: ActivityTemplate[] = [
    // Very recent document activity
    { type: 'document_uploaded', description: 'Uploaded: Medical Invoice - Dr. Singh Physiotherapy (Session 12)', daysAgo: 0.125, user: armand }, // 3 hours ago
    { type: 'document_uploaded', description: 'Uploaded: Medical Invoice - Dr. Singh Physiotherapy (Session 11)', daysAgo: 0.5, user: armand },
    { type: 'document_uploaded', description: 'Uploaded: Client ID Document - Certified copy', daysAgo: 1, user: linda },
    { type: 'email_sent', description: 'Follow-up email #8 to RAF: RAF-1 form submitted 60 days ago - requesting update', daysAgo: 2, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Bank statements (3 months) - Proof of income loss', daysAgo: 3, user: armand },
    { type: 'communication_logged', description: 'WhatsApp to client: Requested updated bank statements', daysAgo: 5, user: armand },
    { type: 'document_uploaded', description: 'Uploaded: Salary slips (6 months) - Pre-accident employment', daysAgo: 7, user: linda },
    { type: 'case_note_added', description: 'Document compilation for RAF-1 form progressing well. 80% complete.', daysAgo: 10, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Employer letter - Confirmation of sick leave', daysAgo: 12, user: linda },
    { type: 'email_sent', description: 'Email to employer requesting sick leave confirmation', daysAgo: 15, user: linda },
    { type: 'document_uploaded', description: 'Uploaded: Hospital discharge summary - Mediclinic Panorama', daysAgo: 18, user: armand },
    { type: 'document_uploaded', description: 'Uploaded: Ambulance report - ER24 Emergency Services', daysAgo: 20, user: armand },
    { type: 'document_uploaded', description: 'Uploaded: Hospital records - Mediclinic Panorama (Emergency room)', daysAgo: 22, user: linda },
    { type: 'communication_logged', description: 'Client meeting: Discussed document requirements, signed consent forms', daysAgo: 25, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Witness statement - Mr. David Brown (passenger)', daysAgo: 28, user: armand },
    { type: 'document_uploaded', description: 'Uploaded: Photos of accident scene (10 images)', daysAgo: 30, user: linda },
    { type: 'case_note_added', description: 'Investigation ongoing. Collecting documentation for RAF submission.', daysAgo: 35, user: garth },
    { type: 'document_uploaded', description: 'Uploaded: Police report - SAPS Parow (CAS 45/01/2024)', daysAgo: 40, user: linda },
    { type: 'case_status_changed', description: 'Case status changed to RAF Submission - Documentation phase', daysAgo: 45, user: garth },
    { type: 'communication_logged', description: 'Initial consultation with client - Mandate signed', daysAgo: 50, user: garth },
    { type: 'case_created', description: 'Case XYZ-2024-089 created for client Zanele Khumalo', daysAgo: 55, user: garth },
  ];

  return activities.map((template, index) => ({
    _id: `activity_zanele_${index + 1}`,
    matterId,
    activityType: template.type,
    description: template.description,
    performedBy: template.user || garth,
    timestamp: dayjs().subtract(template.daysAgo, 'days').toISOString(),
  }));
}

/**
 * Generate generic activity history for a case at given stage
 */
export function generateGenericActivities(
  matterId: string,
  caseReference: string,
  stage: string,
  users: User[],
  count: number = 10
): Activity[] {
  const randomUser = () => users[Math.floor(Math.random() * Math.min(3, users.length))];

  const genericTemplates = [
    'Case note added: Follow-up scheduled for next week',
    'Document reviewed: Medical records assessment complete',
    'Email sent: Client update on case progress',
    'Communication logged: Phone call with client',
    'Case note added: File review completed',
    'Email sent: Correspondence to opposing party',
    'Document uploaded: Additional supporting documentation',
    'Case note added: Strategy meeting notes recorded',
    'Communication logged: Email exchange with expert witness',
    'Document reviewed: Legal research completed',
  ];

  const activities: Activity[] = [];

  for (let i = 0; i < count; i++) {
    const description = genericTemplates[i % genericTemplates.length].replace('Case', `Case ${caseReference}`);
    const daysAgo = Math.floor(Math.random() * 60) + (i * 5);

    activities.push({
      _id: `activity_${matterId}_${i + 1}`,
      matterId,
      activityType: ['case_note_added', 'document_uploaded', 'email_sent', 'communication_logged'][Math.floor(Math.random() * 4)],
      description,
      performedBy: randomUser(),
      timestamp: dayjs().subtract(daysAgo, 'days').toISOString(),
    });
  }

  return activities.sort((a, b) => dayjs(b.timestamp).valueOf() - dayjs(a.timestamp).valueOf());
}
