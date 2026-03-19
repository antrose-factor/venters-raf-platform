import dayjs from 'dayjs';

/**
 * Prescription Audit Trail Data
 * This represents the detailed audit trail for Thabo Nkosi case (XYZ-2023-001)
 * Used for ACT 3 demo showing comprehensive prescription monitoring
 */

export interface PrescriptionAuditEntry {
  _id: string;
  timestamp: string;
  type: 'email' | 'sms' | 'director_alert' | 'escalation' | 'attorney_action' | 'system_event';
  status: 'delivered' | 'failed' | 'pending';
  recipient?: string;
  subject?: string;
  message?: string;
  alertLevel?: 'green' | 'yellow' | 'orange' | 'red' | 'critical';
  previousLevel?: 'green' | 'yellow' | 'orange' | 'red' | 'critical';
  actionBy?: string;
  note?: string;
}

/**
 * Generate audit trail for Thabo Nkosi case
 * Case is currently 48 days from prescription (CRITICAL)
 */
export function generatePrescriptionAuditTrail(caseId: string, daysUntilPrescription: number): PrescriptionAuditEntry[] {
  const trail: PrescriptionAuditEntry[] = [];
  let idCounter = 1;

  const now = dayjs();

  // Current: CRITICAL (<30 days) - Daily emails, SMS, and director alerts
  if (daysUntilPrescription <= 90) {
    // Generate daily alerts for the last 30 days
    for (let i = 0; i < Math.min(30, 90 - daysUntilPrescription + 30); i++) {
      const date = now.subtract(i, 'days');

      // Daily email
      trail.push({
        _id: `audit_${caseId}_${idCounter++}`,
        timestamp: date.set('hour', 8).set('minute', 0).toISOString(),
        type: 'email',
        status: 'delivered',
        recipient: 'garth@venters.co.za',
        subject: `[URGENT] Case ${caseId} prescribes in ${daysUntilPrescription + i} days`,
        message: `URGENT: Case ${caseId} for Thabo Nkosi prescribes in ${daysUntilPrescription + i} days. Please take immediate action.`,
      });

      // Daily SMS
      trail.push({
        _id: `audit_${caseId}_${idCounter++}`,
        timestamp: date.set('hour', 8).set('minute', 0).toISOString(),
        type: 'sms',
        status: 'delivered',
        recipient: '+27 82 XXX XXXX',
        message: `URGENT: Case ${caseId} prescribes in ${daysUntilPrescription + i} days. Login to platform.`,
      });

      // Daily director alert
      trail.push({
        _id: `audit_${caseId}_${idCounter++}`,
        timestamp: date.set('hour', 8).set('minute', 0).toISOString(),
        type: 'director_alert',
        status: 'delivered',
        recipient: 'directors@venters.co.za',
        subject: `CRITICAL: Attorney Garth has case prescribing in ${daysUntilPrescription + i} days`,
        message: `Director Alert: Garth Armstrong has case ${caseId} prescribing in ${daysUntilPrescription + i} days.`,
      });
    }
  }

  // Escalation to CRITICAL (< 90 days)
  const criticalEscalationDate = now.subtract(90 - daysUntilPrescription, 'days');
  trail.push({
    _id: `audit_${caseId}_${idCounter++}`,
    timestamp: criticalEscalationDate.set('hour', 9).set('minute', 0).toISOString(),
    type: 'escalation',
    status: 'delivered',
    alertLevel: 'critical',
    previousLevel: 'red',
    message: 'Alert level escalated to CRITICAL. Daily emails, SMS, and director alerts activated.',
  });

  // Attorney actions (periodic reviews)
  const attorneyActions = [
    {
      daysAgo: 9,
      note: 'Summons being drafted by Linda. Expert reports complete.',
    },
    {
      daysAgo: 25,
      note: 'Awaiting final orthopedic report. Follow-up sent to Dr. Malan.',
    },
    {
      daysAgo: 58,
      note: 'Case on track. Medical reports in progress.',
    },
  ];

  attorneyActions.forEach((action, index) => {
    trail.push({
      _id: `audit_${caseId}_${idCounter++}`,
      timestamp: now.subtract(action.daysAgo, 'days').set('hour', 14).set('minute', 30).toISOString(),
      type: 'attorney_action',
      status: 'delivered',
      actionBy: 'Garth Armstrong',
      note: action.note,
    });
  });

  // Escalation to RED (91-120 days)
  if (daysUntilPrescription <= 180) {
    const redEscalationDate = now.subtract(120 - daysUntilPrescription, 'days');
    trail.push({
      _id: `audit_${caseId}_${idCounter++}`,
      timestamp: redEscalationDate.set('hour', 9).set('minute', 0).toISOString(),
      type: 'escalation',
      status: 'delivered',
      alertLevel: 'red',
      previousLevel: 'orange',
      message: 'Alert level escalated to RED. Weekly emails + SMS to attorney, weekly director alerts activated.',
    });
  }

  // Escalation to ORANGE (121-180 days)
  if (daysUntilPrescription <= 365) {
    const orangeEscalationDate = now.subtract(180 - daysUntilPrescription, 'days');
    trail.push({
      _id: `audit_${caseId}_${idCounter++}`,
      timestamp: orangeEscalationDate.set('hour', 9).set('minute', 0).toISOString(),
      type: 'escalation',
      status: 'delivered',
      alertLevel: 'orange',
      previousLevel: 'yellow',
      message: 'Alert level escalated to ORANGE. Fortnightly emails to attorney activated.',
    });
  }

  // First email alert (when case entered YELLOW - 6 months out)
  const firstAlertDate = now.subtract(365 - daysUntilPrescription, 'days');
  trail.push({
    _id: `audit_${caseId}_${idCounter++}`,
    timestamp: firstAlertDate.set('hour', 9).set('minute', 0).toISOString(),
    type: 'email',
    status: 'delivered',
    recipient: 'garth@venters.co.za',
    subject: `Prescription Alert: Case ${caseId} - 12 months remaining`,
    message: `This is your first prescription alert. Case ${caseId} prescribes in 12 months.`,
  });

  // System event: Prescription monitoring initiated
  const monitoringStartDate = now.subtract(365 * 3 - daysUntilPrescription, 'days');
  trail.push({
    _id: `audit_${caseId}_${idCounter++}`,
    timestamp: monitoringStartDate.set('hour', 10).set('minute', 0).toISOString(),
    type: 'system_event',
    status: 'delivered',
    message: `Prescription monitoring initiated. Case created with accident date ${monitoringStartDate.subtract(3, 'years').format('DD MMM YYYY')}. Prescription deadline: ${monitoringStartDate.format('DD MMM YYYY')}.`,
  });

  // Sort by timestamp descending (most recent first)
  return trail.sort((a, b) => dayjs(b.timestamp).valueOf() - dayjs(a.timestamp).valueOf());
}

/**
 * Get icon and color for audit entry type
 */
export function getAuditEntryStyle(type: PrescriptionAuditEntry['type']) {
  switch (type) {
    case 'email':
      return { icon: '✉️', color: 'text-blue-600', bgColor: 'bg-blue-50' };
    case 'sms':
      return { icon: '📱', color: 'text-green-600', bgColor: 'bg-green-50' };
    case 'director_alert':
      return { icon: '📧', color: 'text-purple-600', bgColor: 'bg-purple-50' };
    case 'escalation':
      return { icon: '⚠️', color: 'text-red-600', bgColor: 'bg-red-50' };
    case 'attorney_action':
      return { icon: '✓', color: 'text-green-600', bgColor: 'bg-green-50' };
    case 'system_event':
      return { icon: '⚙️', color: 'text-gray-600', bgColor: 'bg-gray-50' };
    default:
      return { icon: '•', color: 'text-gray-600', bgColor: 'bg-gray-50' };
  }
}
