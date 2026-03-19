import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, AlertTriangle, FileText, MessageSquare, Eye, Download, Shield, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { PrescriptionAuditTrail } from '../components/PrescriptionAuditTrail';
import { RAFFollowUp } from '../components/RAFFollowUp';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { CaseModal } from '../components/modals/CaseModal';
import { DocumentModal } from '../components/modals/DocumentModal';
import { CommunicationModal } from '../components/modals/CommunicationModal';
import { DocumentViewerModal } from '../components/modals/DocumentViewerModal';
import { getAlertLevelColor, getCaseStageLabel, formatDate, getRelativeTime, formatPhoneNumber } from '../utils/helpers';

// Demo documents for testing time tracking
const demoDocuments = [
  { id: '1', name: 'Medical Report - Dr. Smith.pdf', type: 'medical_report', size: 245678, uploadedAt: new Date('2025-12-01') },
  { id: '2', name: 'Police Report - Case 2024-5523.pdf', type: 'police_report', size: 156789, uploadedAt: new Date('2025-12-05') },
  { id: '3', name: 'Hospital Records - Groote Schuur.pdf', type: 'hospital_records', size: 892345, uploadedAt: new Date('2025-12-10') },
];

export function CaseDetail() {
  const { id } = useParams();
  const { matters, activities, updateMatter } = useApp();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline' | 'documents' | 'communications' | 'prescription' | 'raf_followup'>('overview');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDocumentModalOpen, setIsDocumentModalOpen] = useState(false);
  const [isCommunicationModalOpen, setIsCommunicationModalOpen] = useState(false);
  const [isDocumentViewerOpen, setIsDocumentViewerOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<typeof demoDocuments[0] | null>(null);

  const handleViewDocument = (doc: typeof demoDocuments[0]) => {
    setSelectedDocument(doc);
    setIsDocumentViewerOpen(true);
  };

  // Find the case
  const matter = matters.find((m) => m._id === id);

  // Filter activities for this case
  const caseActivities = activities.filter((a) => a.matterId === id);

  if (!matter) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">Case Not Found</h2>
        <p className="text-gray-600 mt-2">The case you're looking for doesn't exist.</p>
        <Link to="/cases" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
          Back to Cases
        </Link>
      </div>
    );
  }

  const colors = getAlertLevelColor(matter.prescriptionAlertLevel);

  // Show prescription tab for critical/red/orange alerts
  const showPrescriptionTab = ['critical', 'red', 'orange'].includes(matter.prescriptionAlertLevel);

  // Show RAF follow-up tab for cases in RAF submission or litigation stages
  const showRAFFollowUpTab = ['submission_to_raf', 'litigation', 'trial_settlement'].includes(matter.status);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: FileText },
    { id: 'timeline', name: 'Timeline', icon: Calendar },
    { id: 'documents', name: 'Documents', icon: FileText },
    { id: 'communications', name: 'Communications', icon: MessageSquare },
    ...(showRAFFollowUpTab
      ? [{ id: 'raf_followup', name: 'RAF Follow-Ups', icon: Send }]
      : []),
    ...(showPrescriptionTab
      ? [{ id: 'prescription', name: 'Prescription Audit', icon: Shield }]
      : []),
  ];

  const handleMarkSummonsIssued = () => {
    // Update case to stop prescription alerts
    updateMatter(matter._id, {
      prescriptionAlertLevel: 'green',
      summonsIssued: true,
      summonsIssuedDate: new Date().toISOString(),
    });
    showToast('success', 'Summons marked as issued. Prescription monitoring updated.');
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link to="/cases" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Cases
      </Link>

      {/* Case Header */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900">{matter.referenceNumber}</h1>
              <Badge variant={matter.prescriptionAlertLevel === 'critical' || matter.prescriptionAlertLevel === 'red' ? 'danger' : 'warning'}>
                {getCaseStageLabel(matter.status)}
              </Badge>
            </div>
            <p className="text-lg text-gray-600 mt-2">{matter.client.fullName}</p>

            {/* Key Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Accident Location</p>
                  <p className="text-sm font-medium text-gray-900">{matter.accidentLocation || '-'}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Accident Date</p>
                  <p className="text-sm font-medium text-gray-900">{formatDate(matter.accidentDate)}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <User className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Responsible Attorney</p>
                  <p className="text-sm font-medium text-gray-900">{matter.responsibleAttorney.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className={`w-5 h-5 mt-0.5 ${colors.text}`} />
                <div>
                  <p className="text-xs text-gray-500">Prescription Deadline</p>
                  <p className={`text-sm font-medium ${colors.text}`}>
                    {matter.daysUntilPrescription} days ({formatDate(matter.prescriptionDeadline)})
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => setIsEditModalOpen(true)}>Edit</Button>
            <Button variant="primary" size="sm" onClick={() => setIsCommunicationModalOpen(true)}>Add Note</Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm
                  ${
                    isActive
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <Icon className={`mr-2 w-5 h-5 ${isActive ? 'text-primary-500' : 'text-gray-400'}`} />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Client Information */}
            <Card>
              <CardHeader>
                <CardTitle>Client Information</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                    <dd className="text-sm text-gray-900 mt-1">{matter.client.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">ID Number</dt>
                    <dd className="text-sm text-gray-900 mt-1">{matter.client.idNumber || '-'}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Phone</dt>
                    <dd className="text-sm text-gray-900 mt-1">{formatPhoneNumber(matter.client.primaryPhone)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd className="text-sm text-gray-900 mt-1">{matter.client.email || '-'}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Case Details */}
            <Card>
              <CardHeader>
                <CardTitle>Case Details</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Office</dt>
                    <dd className="text-sm text-gray-900 mt-1">{matter.office || '-'}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Created Date</dt>
                    <dd className="text-sm text-gray-900 mt-1">{formatDate(matter.createdAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Last Updated</dt>
                    <dd className="text-sm text-gray-900 mt-1">{formatDate(matter.updatedAt)}</dd>
                  </div>
                  {matter.meritAssessment && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Merit Assessment</dt>
                      <dd className="text-sm text-gray-900 mt-1">
                        <Badge
                          variant={
                            matter.meritAssessment.flag === 'green'
                              ? 'success'
                              : matter.meritAssessment.flag === 'yellow'
                              ? 'warning'
                              : 'danger'
                          }
                        >
                          {matter.meritAssessment.flag.toUpperCase()}
                        </Badge>
                        {matter.meritAssessment.reason && (
                          <p className="text-xs text-gray-500 mt-1">{matter.meritAssessment.reason}</p>
                        )}
                      </dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'timeline' && (
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flow-root">
                <ul className="-mb-8">
                  {caseActivities.slice(0, 20).map((activity, idx) => (
                    <li key={activity._id}>
                      <div className="relative pb-8">
                        {idx !== caseActivities.slice(0, 20).length - 1 && (
                          <span
                            className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative flex space-x-3">
                          <div>
                            <span className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center ring-8 ring-white">
                              <span className="text-primary-700 font-medium text-xs">
                                {activity.performedBy.name.split(' ').map((n) => n[0]).join('')}
                              </span>
                            </span>
                          </div>
                          <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                            <div>
                              <p className="text-sm text-gray-900">{activity.description}</p>
                              <p className="text-xs text-gray-500 mt-1">{activity.performedBy.name}</p>
                            </div>
                            <div className="whitespace-nowrap text-right text-sm text-gray-500">
                              {getRelativeTime(activity.timestamp)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'documents' && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Documents</CardTitle>
                <Button variant="primary" size="sm" onClick={() => setIsDocumentModalOpen(true)}>
                  Upload Document
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {demoDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{doc.name}</p>
                        <p className="text-sm text-gray-500">
                          {(doc.size / 1024).toFixed(2)} KB • Uploaded {formatDate(doc.uploadedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDocument(doc)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                        title="View document"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => showToast('info', 'Download functionality would trigger here')}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                        title="Download"
                      >
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'communications' && (
          <Card>
            <CardHeader>
              <CardTitle>Communications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto" />
                <p className="text-gray-500 text-sm mt-4">No communications logged yet.</p>
                <Button variant="primary" size="sm" className="mt-4" onClick={() => setIsCommunicationModalOpen(true)}>
                  Log Communication
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'raf_followup' && showRAFFollowUpTab && (
          <RAFFollowUp
            caseReference={matter.referenceNumber}
            clientName={matter.client.fullName}
            matterId={matter._id}
            rafSubmissionDate={matter.createdAt}
            lastFollowUpDate={matter.updatedAt}
          />
        )}

        {activeTab === 'prescription' && showPrescriptionTab && (
          <PrescriptionAuditTrail
            caseId={matter._id}
            caseReference={matter.referenceNumber}
            clientName={matter.client.fullName}
            daysUntilPrescription={matter.daysUntilPrescription}
            alertLevel={matter.prescriptionAlertLevel}
            prescriptionDeadline={matter.prescriptionDeadline}
            onMarkSummonsIssued={handleMarkSummonsIssued}
          />
        )}
      </div>

      {/* Modals */}
      <CaseModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          showToast('success', 'Case updated successfully');
        }}
        matter={matter}
      />
      <DocumentModal
        isOpen={isDocumentModalOpen}
        onClose={() => setIsDocumentModalOpen(false)}
        matterId={id || ''}
        onSuccess={() => {
          showToast('success', 'Document uploaded successfully');
          setActiveTab('timeline');
        }}
      />
      <CommunicationModal
        isOpen={isCommunicationModalOpen}
        onClose={() => setIsCommunicationModalOpen(false)}
        matterId={id || ''}
        onSuccess={() => {
          showToast('success', 'Communication logged successfully');
          setActiveTab('timeline');
        }}
      />
      {selectedDocument && matter && (
        <DocumentViewerModal
          isOpen={isDocumentViewerOpen}
          onClose={() => {
            setIsDocumentViewerOpen(false);
            setSelectedDocument(null);
          }}
          document={selectedDocument}
          caseReference={matter.referenceNumber}
          clientName={matter.client.fullName}
          matterId={id || ''}
        />
      )}
    </div>
  );
}
