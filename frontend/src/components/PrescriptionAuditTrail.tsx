import { useState } from 'react';
import { CheckCircle2, Clock, AlertTriangle, Pause, Send, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './common/Card';
import { Button } from './common/Button';
import { Badge } from './common/Badge';
import { useToast } from '../context/ToastContext';
import { generatePrescriptionAuditTrail, getAuditEntryStyle, type PrescriptionAuditEntry } from '../data/prescriptionAuditData';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

interface PrescriptionAuditTrailProps {
  caseId: string;
  caseReference: string;
  clientName: string;
  daysUntilPrescription: number;
  alertLevel: 'green' | 'yellow' | 'orange' | 'red' | 'critical';
  prescriptionDeadline: string;
  onMarkSummonsIssued?: () => void;
}

export function PrescriptionAuditTrail({
  caseId,
  caseReference,
  clientName,
  daysUntilPrescription,
  alertLevel,
  prescriptionDeadline,
  onMarkSummonsIssued,
}: PrescriptionAuditTrailProps) {
  const { showToast } = useToast();
  const [showSnoozeModal, setShowSnoozeModal] = useState(false);
  const [snoozeDays, setSnoozeDays] = useState(7);
  const [snoozeReason, setSnoozeReason] = useState('');

  // Generate audit trail
  const auditTrail = generatePrescriptionAuditTrail(caseReference, daysUntilPrescription);

  // Filter to show only last 20 entries
  const displayedEntries = auditTrail.slice(0, 30);

  const handleMarkSummonsIssued = () => {
    if (window.confirm('Confirm that the summons has been issued and filed with the court?')) {
      showToast('success', 'Summons marked as issued. Prescription alerts stopped.');
      if (onMarkSummonsIssued) onMarkSummonsIssued();
    }
  };

  const handleSnooze = () => {
    if (!snoozeReason.trim()) {
      showToast('error', 'Please provide a reason for snoozing alerts');
      return;
    }
    showToast('success', `Alerts snoozed for ${snoozeDays} days. Reason: ${snoozeReason}`);
    setShowSnoozeModal(false);
    setSnoozeReason('');
  };

  const handleTestAlert = () => {
    showToast('info', 'Test email sent to garth@venters.co.za');
  };

  const getAlertLevelColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'text-red-600 bg-red-100';
      case 'red':
        return 'text-red-500 bg-red-50';
      case 'orange':
        return 'text-orange-500 bg-orange-50';
      case 'yellow':
        return 'text-yellow-600 bg-yellow-50';
      default:
        return 'text-green-600 bg-green-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Prescription Alert Audit Trail</CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Case: {caseReference} | Client: {clientName}
              </p>
            </div>
            <div className="text-right">
              <Badge
                variant={alertLevel === 'critical' || alertLevel === 'red' ? 'danger' : 'warning'}
                className="text-lg px-4 py-2"
              >
                {alertLevel.toUpperCase()}
              </Badge>
              <p className="text-sm text-gray-600 mt-2">
                {daysUntilPrescription} days remaining
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Alert Level:</span>
                <span className={`ml-2 font-semibold ${getAlertLevelColor(alertLevel)}`}>
                  {alertLevel.toUpperCase()}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Prescription Date:</span>
                <span className="ml-2 font-semibold text-gray-900">
                  {dayjs(prescriptionDeadline).format('DD MMMM YYYY')}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Days Remaining:</span>
                <span className="ml-2 font-bold text-red-600">{daysUntilPrescription} days</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="lg" onClick={handleMarkSummonsIssued} className="flex-1">
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Mark Summons Issued
            </Button>
            <Button variant="secondary" onClick={() => setShowSnoozeModal(true)}>
              <Pause className="w-4 h-4 mr-2" />
              Snooze Alerts
            </Button>
            <Button variant="secondary" onClick={handleTestAlert}>
              <Send className="w-4 h-4 mr-2" />
              Test Send Alert
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            <AlertTriangle className="w-3 h-3 inline mr-1" />
            Marking summons as issued will immediately stop all prescription alerts for this case.
          </p>
        </CardContent>
      </Card>

      {/* Audit Trail */}
      <Card>
        <CardHeader>
          <CardTitle>Alert History (Chronological)</CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Showing last {displayedEntries.length} events • Total: {auditTrail.length} events
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {displayedEntries.map((entry, index) => {
              const style = getAuditEntryStyle(entry.type);
              const isRecent = index < 3;

              return (
                <div
                  key={entry._id}
                  className={`border-l-4 ${
                    entry.type === 'escalation'
                      ? 'border-red-500'
                      : entry.type === 'attorney_action'
                      ? 'border-green-500'
                      : 'border-blue-400'
                  } pl-4 pb-4 ${isRecent ? 'bg-blue-50/30 -ml-4 pl-8 pt-3 rounded-r' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{style.icon}</span>
                        <span className={`font-semibold ${style.color} uppercase text-xs tracking-wide`}>
                          {entry.type.replace('_', ' ')}
                        </span>
                        {entry.status === 'delivered' && (
                          <Badge variant="success" className="text-xs">
                            Delivered ✓
                          </Badge>
                        )}
                      </div>

                      {/* Timestamp */}
                      <p className="text-xs text-gray-500 mb-2">
                        {dayjs(entry.timestamp).format('DD MMM YYYY, HH:mm')} (
                        {dayjs(entry.timestamp).fromNow()})
                      </p>

                      {/* Content */}
                      {entry.type === 'email' && (
                        <div className="text-sm">
                          <p className="text-gray-600">
                            <span className="font-medium">To:</span> {entry.recipient}
                          </p>
                          <p className="text-gray-600">
                            <span className="font-medium">Subject:</span> {entry.subject}
                          </p>
                        </div>
                      )}

                      {entry.type === 'sms' && (
                        <div className="text-sm">
                          <p className="text-gray-600">
                            <span className="font-medium">To:</span> {entry.recipient}
                          </p>
                          <p className="text-gray-700 mt-1 italic">"{entry.message}"</p>
                        </div>
                      )}

                      {entry.type === 'director_alert' && (
                        <div className="text-sm">
                          <p className="text-gray-600">
                            <span className="font-medium">To:</span> {entry.recipient}
                          </p>
                          <p className="text-gray-600">
                            <span className="font-medium">Subject:</span> {entry.subject}
                          </p>
                        </div>
                      )}

                      {entry.type === 'escalation' && (
                        <div className="bg-red-50 border border-red-200 rounded p-3 text-sm">
                          <p className="font-semibold text-red-900 mb-1">
                            Alert Level: {entry.previousLevel?.toUpperCase()} → {entry.alertLevel?.toUpperCase()}
                          </p>
                          <p className="text-red-800">{entry.message}</p>
                        </div>
                      )}

                      {entry.type === 'attorney_action' && (
                        <div className="bg-green-50 border border-green-200 rounded p-3 text-sm">
                          <p className="font-medium text-green-900">
                            Reviewed by {entry.actionBy}
                          </p>
                          <p className="text-green-800 mt-1 italic">Note: "{entry.note}"</p>
                        </div>
                      )}

                      {entry.type === 'system_event' && (
                        <div className="text-sm">
                          <p className="text-gray-700">{entry.message}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {auditTrail.length > displayedEntries.length && (
            <div className="mt-6 text-center">
              <Button variant="secondary" size="sm">
                Load More ({auditTrail.length - displayedEntries.length} more events)
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Snooze Modal */}
      {showSnoozeModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowSnoozeModal(false)} />

            <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Snooze Prescription Alerts</h3>
                <button
                  onClick={() => setShowSnoozeModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Snooze Duration
                  </label>
                  <select
                    value={snoozeDays}
                    onChange={(e) => setSnoozeDays(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value={7}>7 days</option>
                    <option value={14}>14 days</option>
                    <option value={30}>30 days</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Snoozing *
                  </label>
                  <textarea
                    value={snoozeReason}
                    onChange={(e) => setSnoozeReason(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="e.g., Awaiting expert report from Dr. Malan..."
                  />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm text-yellow-800">
                  <AlertTriangle className="w-4 h-4 inline mr-1" />
                  Alerts will resume automatically after {snoozeDays} days.
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="secondary" onClick={() => setShowSnoozeModal(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={handleSnooze} className="flex-1">
                    Snooze Alerts
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
