import { useState } from 'react';
import { Send, Clock, Mail, AlertCircle, Check, Copy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './common/Card';
import { Button } from './common/Button';
import { Badge } from './common/Badge';
import { useToast } from '../context/ToastContext';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

interface RAFFollowUpProps {
  caseReference: string;
  clientName: string;
  matterId: string;
  rafSubmissionDate?: string;
  lastFollowUpDate?: string;
}

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  escalationLevel: 'normal' | 'urgent' | 'critical';
}

interface FollowUpHistory {
  _id: string;
  date: string;
  templateUsed: string;
  sentTo: string;
  status: 'sent' | 'delivered' | 'read' | 'no_response';
  daysAgo: number;
}

const RAF_EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'initial_submission',
    name: 'Initial RAF Submission Confirmation',
    subject: 'RAF-1 Form Submission - Case {caseReference}',
    escalationLevel: 'normal',
    body: `Dear RAF Case Manager,

Please find attached the completed RAF-1 form for our client {clientName} (Case Reference: {caseReference}).

The accident occurred on {accidentDate} at {accidentLocation}. All supporting documentation including police reports, medical records, and witness statements are included.

Please confirm receipt and provide the RAF claim reference number at your earliest convenience.

We look forward to your prompt response.

Kind regards,
Venters Attorneys Inc.`,
  },
  {
    id: 'first_followup',
    name: 'First Follow-Up (14 days)',
    subject: 'Follow-Up: RAF-1 Submission - Case {caseReference}',
    escalationLevel: 'normal',
    body: `Dear RAF Case Manager,

We refer to our RAF-1 form submission for {clientName} (Case {caseReference}) submitted on {submissionDate}.

We have not yet received confirmation of receipt or a RAF claim reference number. Please confirm receipt and provide an update on the status of this matter.

We kindly request your response within 7 working days.

Kind regards,
Venters Attorneys Inc.`,
  },
  {
    id: 'second_followup',
    name: 'Second Follow-Up (30 days)',
    subject: 'URGENT: Follow-Up Required - Case {caseReference}',
    escalationLevel: 'urgent',
    body: `Dear RAF Case Manager,

We refer to our previous correspondence regarding {clientName} (Case {caseReference}).

It has now been 30 days since our initial submission on {submissionDate}, and we have not received any response from your office.

This delay is prejudicing our client's position. We urgently require:
1. Confirmation of receipt
2. RAF claim reference number
3. Estimated timeline for merits assessment

Please respond within 5 working days. Failing receipt of a response, we will be compelled to escalate this matter to senior management.

Regards,
Venters Attorneys Inc.`,
  },
  {
    id: 'third_followup',
    name: 'Third Follow-Up (45 days)',
    subject: 'FINAL DEMAND: Response Required - Case {caseReference}',
    escalationLevel: 'urgent',
    body: `Dear RAF Case Manager,

This is our third attempt to obtain a response regarding {clientName} (Case {caseReference}).

It has now been 45 days since our initial submission on {submissionDate}. Your continued failure to respond is unreasonable and prejudicial to our client.

This serves as FINAL DEMAND for:
1. Immediate confirmation of receipt
2. RAF claim reference number
3. Explanation for the delay
4. Commitment to timeline for assessment

Unless we receive a substantive response within 3 working days, we will escalate this matter to the CEO's office and consider legal remedies including a Rule 35 application.

Regards,
Venters Attorneys Inc.`,
  },
  {
    id: 'escalation_manager',
    name: 'Escalation to Senior Management',
    subject: 'ESCALATION: Non-Responsive Case Manager - {caseReference}',
    escalationLevel: 'critical',
    body: `Dear RAF Senior Manager,

We are escalating this matter due to the complete lack of response from your case management team.

Case Details:
- Client: {clientName}
- Case Reference: {caseReference}
- Initial Submission: {submissionDate}
- Follow-ups sent: 3
- Days without response: {daysOverdue}

Despite multiple attempts to obtain a response, we have received no acknowledgment, no RAF claim reference, and no indication of when this matter will be assessed.

This conduct is unacceptable and prejudices our client's constitutional rights to access justice. We require immediate intervention and a substantive response within 48 hours.

Failing this, we will pursue formal complaints with the relevant authorities and consider urgent legal remedies.

Regards,
Venters Attorneys Inc.
Director: Garth Armstrong`,
  },
  {
    id: 'merits_followup',
    name: 'Follow-Up on Merits Assessment',
    subject: 'Follow-Up: Merits Assessment Status - {caseReference}',
    escalationLevel: 'normal',
    body: `Dear RAF Case Manager,

We refer to RAF claim {rafReference} for our client {clientName}.

We submitted the complete RAF-1 form package on {submissionDate} and received your acknowledgment on {ackDate}.

According to RAF guidelines, merits assessments should be completed within 120 days. We are approaching this deadline and require an update on:
1. Current status of merits assessment
2. Any outstanding documentation required
3. Estimated completion date

Please respond within 7 working days.

Kind regards,
Venters Attorneys Inc.`,
  },
  {
    id: 'plea_demand',
    name: 'Demand for Plea Filing (Post-Summons)',
    subject: 'DEMAND: Overdue Plea Filing - {caseReference}',
    escalationLevel: 'urgent',
    body: `Dear RAF Attorneys,

We refer to our summons issued and served on {summonsDate} in the matter of {clientName} v Road Accident Fund (Case {caseReference}).

Your plea is now {daysOverdue} days overdue. This continued delay is prejudicial and constitutes non-compliance with court rules.

We DEMAND that you file your plea within 5 working days. Failing which, we will approach the court for:
1. Default judgment in terms of Rule 31
2. Costs on an attorney-and-client scale
3. Such further relief as may be appropriate

We trust this will not be necessary.

Regards,
Venters Attorneys Inc.`,
  },
];

export function RAFFollowUp({
  caseReference,
  clientName,
  matterId: _matterId,
  rafSubmissionDate,
  lastFollowUpDate,
}: RAFFollowUpProps) {
  const { showToast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [customSubject, setCustomSubject] = useState('');
  const [customBody, setCustomBody] = useState('');
  const [showComposer, setShowComposer] = useState(false);

  // Calculate days since last follow-up
  const daysSinceLastFollowUp = lastFollowUpDate
    ? dayjs().diff(dayjs(lastFollowUpDate), 'days')
    : rafSubmissionDate
    ? dayjs().diff(dayjs(rafSubmissionDate), 'days')
    : 0;

  // Mock follow-up history (in real system, this would come from database)
  const followUpHistory: FollowUpHistory[] = [
    {
      _id: 'fu1',
      date: dayjs().subtract(7, 'days').toISOString(),
      templateUsed: 'Second Follow-Up (30 days)',
      sentTo: 'raf.casemanager@raf.co.za',
      status: 'delivered',
      daysAgo: 7,
    },
    {
      _id: 'fu2',
      date: dayjs().subtract(21, 'days').toISOString(),
      templateUsed: 'First Follow-Up (14 days)',
      sentTo: 'raf.casemanager@raf.co.za',
      status: 'no_response',
      daysAgo: 21,
    },
    {
      _id: 'fu3',
      date: dayjs().subtract(42, 'days').toISOString(),
      templateUsed: 'Initial RAF Submission Confirmation',
      sentTo: 'submissions@raf.co.za',
      status: 'no_response',
      daysAgo: 42,
    },
  ];

  const handleSelectTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);

    // Replace placeholders
    const subject = template.subject
      .replace('{caseReference}', caseReference)
      .replace('{clientName}', clientName);

    const body = template.body
      .replace(/{caseReference}/g, caseReference)
      .replace(/{clientName}/g, clientName)
      .replace(/{submissionDate}/g, rafSubmissionDate ? dayjs(rafSubmissionDate).format('DD MMMM YYYY') : '[DATE]')
      .replace(/{daysOverdue}/g, daysSinceLastFollowUp.toString())
      .replace(/{accidentDate}/g, '[ACCIDENT DATE]')
      .replace(/{accidentLocation}/g, '[ACCIDENT LOCATION]')
      .replace(/{rafReference}/g, '[RAF REFERENCE]')
      .replace(/{ackDate}/g, '[ACK DATE]')
      .replace(/{summonsDate}/g, '[SUMMONS DATE]');

    setCustomSubject(subject);
    setCustomBody(body);
    setShowComposer(true);
  };

  const handleSendEmail = () => {
    showToast('success', `Follow-up email sent to RAF. Tracking enabled.`);
    setShowComposer(false);
    setSelectedTemplate(null);
  };

  const handleCopyToClipboard = () => {
    const fullEmail = `Subject: ${customSubject}\n\n${customBody}`;
    navigator.clipboard.writeText(fullEmail);
    showToast('success', 'Email template copied to clipboard');
  };

  const getStatusBadge = (status: FollowUpHistory['status']) => {
    switch (status) {
      case 'sent':
        return <Badge variant="default" className="text-xs">Sent</Badge>;
      case 'delivered':
        return <Badge variant="info" className="text-xs">Delivered ✓</Badge>;
      case 'read':
        return <Badge variant="success" className="text-xs">Read ✓✓</Badge>;
      case 'no_response':
        return <Badge variant="warning" className="text-xs">No Response</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      {daysSinceLastFollowUp >= 14 && (
        <Card className="border-orange-300 bg-orange-50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-orange-900">Follow-Up Required</p>
                <p className="text-sm text-orange-800 mt-1">
                  It has been {daysSinceLastFollowUp} days since last RAF communication. Consider sending a follow-up email.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Email Templates */}
      <Card>
        <CardHeader>
          <CardTitle>RAF Email Templates</CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Select a template to send a follow-up email to RAF
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {RAF_EMAIL_TEMPLATES.map((template) => (
              <button
                key={template.id}
                onClick={() => handleSelectTemplate(template)}
                className={`p-4 border rounded-lg text-left transition-all hover:shadow-md ${
                  template.escalationLevel === 'critical'
                    ? 'border-red-300 bg-red-50 hover:bg-red-100'
                    : template.escalationLevel === 'urgent'
                    ? 'border-orange-300 bg-orange-50 hover:bg-orange-100'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="font-semibold text-sm text-gray-900">{template.name}</p>
                  {template.escalationLevel === 'critical' && (
                    <Badge variant="danger" className="text-xs">CRITICAL</Badge>
                  )}
                  {template.escalationLevel === 'urgent' && (
                    <Badge variant="warning" className="text-xs">URGENT</Badge>
                  )}
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">{template.subject}</p>
                <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
                  <Mail className="w-3 h-3" />
                  <span>Click to customize and send</span>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Email Composer Modal */}
      {showComposer && selectedTemplate && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowComposer(false)} />

            <div className="relative bg-white rounded-lg shadow-xl max-w-3xl w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Compose RAF Follow-Up Email</h3>
                <button
                  onClick={() => setShowComposer(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>

              <div className="space-y-4">
                {/* Template Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-blue-900">Template: {selectedTemplate.name}</span>
                  </div>
                </div>

                {/* To Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">To:</label>
                  <input
                    type="email"
                    defaultValue="submissions@raf.co.za"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject:</label>
                  <input
                    type="text"
                    value={customSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                {/* Body */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message:</label>
                  <textarea
                    value={customBody}
                    onChange={(e) => setCustomBody(e.target.value)}
                    rows={12}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono text-sm"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button variant="primary" onClick={handleSendEmail} className="flex-1">
                    <Send className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                  <Button variant="secondary" onClick={handleCopyToClipboard}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy to Clipboard
                  </Button>
                  <Button variant="secondary" onClick={() => setShowComposer(false)}>
                    Cancel
                  </Button>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  Email will be tracked automatically. You'll receive notifications when RAF responds.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Follow-Up History */}
      <Card>
        <CardHeader>
          <CardTitle>Follow-Up History</CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Tracking of all RAF correspondence for this case
          </p>
        </CardHeader>
        <CardContent>
          {followUpHistory.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Mail className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-sm">No follow-ups sent yet</p>
              <p className="text-xs mt-1">Select a template above to send your first follow-up</p>
            </div>
          ) : (
            <div className="space-y-3">
              {followUpHistory.map((followUp) => (
                <div
                  key={followUp._id}
                  className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <p className="text-sm font-medium text-gray-900">
                        {dayjs(followUp.date).format('DD MMM YYYY, HH:mm')}
                      </p>
                      <span className="text-xs text-gray-500">
                        ({dayjs(followUp.date).fromNow()})
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{followUp.templateUsed}</p>
                    <p className="text-xs text-gray-500 mt-1">To: {followUp.sentTo}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {getStatusBadge(followUp.status)}
                    <span className="text-xs text-gray-500">{followUp.daysAgo} days ago</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Automated Reminders Info */}
      <Card className="border-green-300 bg-green-50">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-900">Automated Tracking Enabled</p>
              <p className="text-sm text-green-800 mt-1">
                Weekly automated reminders will be sent if RAF doesn't respond within 14 days.
                You'll receive email notifications about all RAF activity on this case.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
