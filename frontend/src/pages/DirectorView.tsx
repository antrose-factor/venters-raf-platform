import { AlertTriangle, TrendingUp, DollarSign, Clock, Users, FileText, Shield, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

interface AttorneyPerformance {
  attorney: string;
  totalCases: number;
  casesAtRisk: number;
  inactiveCases: number;
  billableHoursThisMonth: number;
  overdueActions: number;
}

export function DirectorView() {
  const { matters, activities } = useApp();
  const navigate = useNavigate();

  // Calculate KPIs
  const totalActiveCases = matters.filter(m => m.status !== 'closed').length;
  const casesAtRisk = matters.filter(m => ['critical', 'red'].includes(m.prescriptionAlertLevel)).length;
  const criticalCases = matters.filter(m => m.prescriptionAlertLevel === 'critical').length;

  // Calculate inactive cases (no activity in 30+ days)
  const inactiveCases = matters.filter(m => {
    const daysSinceUpdate = dayjs().diff(dayjs(m.updatedAt), 'days');
    return daysSinceUpdate >= 30 && m.status !== 'closed';
  }).length;

  // Calculate estimated revenue at risk (R500k average case value)
  const revenueAtRisk = casesAtRisk * 500000;

  // Mock billable hours (in real system, this would come from time tracking)
  const billableHoursThisMonth = 142.5;
  const billableHoursTarget = 160;

  // Calculate attorney performance
  const attorneyPerformance: AttorneyPerformance[] = [
    {
      attorney: 'Garth Armstrong',
      totalCases: matters.filter(m => m.responsibleAttorney.name === 'Garth Armstrong').length,
      casesAtRisk: matters.filter(m => m.responsibleAttorney.name === 'Garth Armstrong' && ['critical', 'red'].includes(m.prescriptionAlertLevel)).length,
      inactiveCases: matters.filter(m => {
        const daysSinceUpdate = dayjs().diff(dayjs(m.updatedAt), 'days');
        return m.responsibleAttorney.name === 'Garth Armstrong' && daysSinceUpdate >= 30;
      }).length,
      billableHoursThisMonth: 48.5,
      overdueActions: 3,
    },
    {
      attorney: 'Linda Matthews',
      totalCases: matters.filter(m => m.responsibleAttorney.name === 'Linda Matthews').length,
      casesAtRisk: matters.filter(m => m.responsibleAttorney.name === 'Linda Matthews' && ['critical', 'red'].includes(m.prescriptionAlertLevel)).length,
      inactiveCases: matters.filter(m => {
        const daysSinceUpdate = dayjs().diff(dayjs(m.updatedAt), 'days');
        return m.responsibleAttorney.name === 'Linda Matthews' && daysSinceUpdate >= 30;
      }).length,
      billableHoursThisMonth: 42.0,
      overdueActions: 2,
    },
    {
      attorney: 'Armand Venter',
      totalCases: matters.filter(m => m.responsibleAttorney.name === 'Armand Venter').length,
      casesAtRisk: matters.filter(m => m.responsibleAttorney.name === 'Armand Venter' && ['critical', 'red'].includes(m.prescriptionAlertLevel)).length,
      inactiveCases: matters.filter(m => {
        const daysSinceUpdate = dayjs().diff(dayjs(m.updatedAt), 'days');
        return m.responsibleAttorney.name === 'Armand Venter' && daysSinceUpdate >= 30;
      }).length,
      billableHoursThisMonth: 35.5,
      overdueActions: 1,
    },
    {
      attorney: 'Emil Petersen',
      totalCases: matters.filter(m => m.responsibleAttorney.name === 'Emil Petersen').length,
      casesAtRisk: matters.filter(m => m.responsibleAttorney.name === 'Emil Petersen' && ['critical', 'red'].includes(m.prescriptionAlertLevel)).length,
      inactiveCases: matters.filter(m => {
        const daysSinceUpdate = dayjs().diff(dayjs(m.updatedAt), 'days');
        return m.responsibleAttorney.name === 'Emil Petersen' && daysSinceUpdate >= 30;
      }).length,
      billableHoursThisMonth: 16.5,
      overdueActions: 4,
    },
  ];

  // Get critical cases requiring director attention
  const criticalCasesForReview = matters
    .filter(m =>
      m.prescriptionAlertLevel === 'critical' ||
      (m.prescriptionAlertLevel === 'red' && m.daysUntilPrescription <= 60) ||
      dayjs().diff(dayjs(m.updatedAt), 'days') >= 60
    )
    .sort((a, b) => a.daysUntilPrescription - b.daysUntilPrescription)
    .slice(0, 10);

  const handleCaseClick = (caseId: string) => {
    navigate(`/cases/${caseId}`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Director Dashboard</h1>
        <p className="text-gray-600 mt-1">Executive overview of RAF practice performance and risks</p>
      </div>

      {/* Critical Alert Banner */}
      {criticalCases > 0 && (
        <Card className="border-red-300 bg-red-50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold text-red-900 text-lg">CRITICAL: {criticalCases} cases prescribing within 30 days</p>
                <p className="text-sm text-red-800 mt-1">
                  These cases require immediate director attention. Estimated revenue at risk: R{(criticalCases * 500000).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Executive KPIs */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Cases</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{totalActiveCases}</p>
                <p className="text-xs text-gray-500 mt-1">Across all attorneys</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Cases at Risk</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{casesAtRisk}</p>
                <p className="text-xs text-red-500 mt-1">Critical/Red alerts</p>
              </div>
              <div className="p-3 rounded-full bg-red-100">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Revenue at Risk</p>
                <p className="text-2xl font-bold text-orange-600 mt-2">R{(revenueAtRisk / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-orange-500 mt-1">Est. case values</p>
              </div>
              <div className="p-3 rounded-full bg-orange-100">
                <DollarSign className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Billable Hours</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{billableHoursThisMonth}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {Math.round((billableHoursThisMonth / billableHoursTarget) * 100)}% of target
                </p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Inactive Cases</p>
                <p className="text-3xl font-bold text-amber-600 mt-2">{inactiveCases}</p>
                <p className="text-xs text-amber-500 mt-1">30+ days no activity</p>
              </div>
              <div className="p-3 rounded-full bg-amber-100">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Attorney Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Attorney Performance Overview</CardTitle>
          <p className="text-sm text-gray-600 mt-1">Caseload, risks, and productivity by attorney</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Attorney</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Total Cases</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Cases at Risk</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Inactive Cases</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Billable Hours</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Overdue Actions</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {attorneyPerformance.map((perf, index) => {
                  const riskScore = perf.casesAtRisk + perf.inactiveCases + perf.overdueActions;
                  const performanceStatus =
                    riskScore >= 6 ? 'critical' :
                    riskScore >= 3 ? 'warning' :
                    'good';

                  return (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-500" />
                          <span className="font-medium text-gray-900">{perf.attorney}</span>
                        </div>
                      </td>
                      <td className="text-center py-3 px-4 text-gray-900">{perf.totalCases}</td>
                      <td className="text-center py-3 px-4">
                        {perf.casesAtRisk > 0 ? (
                          <Badge variant="danger">{perf.casesAtRisk}</Badge>
                        ) : (
                          <span className="text-gray-500">0</span>
                        )}
                      </td>
                      <td className="text-center py-3 px-4">
                        {perf.inactiveCases > 0 ? (
                          <Badge variant="warning">{perf.inactiveCases}</Badge>
                        ) : (
                          <span className="text-gray-500">0</span>
                        )}
                      </td>
                      <td className="text-center py-3 px-4 font-medium text-gray-900">
                        {perf.billableHoursThisMonth}h
                      </td>
                      <td className="text-center py-3 px-4">
                        {perf.overdueActions > 0 ? (
                          <Badge variant="warning">{perf.overdueActions}</Badge>
                        ) : (
                          <span className="text-green-600 font-medium">✓</span>
                        )}
                      </td>
                      <td className="text-center py-3 px-4">
                        {performanceStatus === 'critical' && (
                          <Badge variant="danger">Needs Attention</Badge>
                        )}
                        {performanceStatus === 'warning' && (
                          <Badge variant="warning">Monitor</Badge>
                        )}
                        {performanceStatus === 'good' && (
                          <Badge variant="success">Good</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Critical Cases Requiring Director Attention */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Cases Requiring Director Attention
          </CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Critical prescription risks, long-term inactive cases, and high-value matters
          </p>
        </CardHeader>
        <CardContent>
          {criticalCasesForReview.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Shield className="w-12 h-12 mx-auto mb-3 text-green-500" />
              <p className="text-sm font-medium">No cases requiring urgent attention</p>
              <p className="text-xs mt-1">All cases are within acceptable risk parameters</p>
            </div>
          ) : (
            <div className="space-y-2">
              {criticalCasesForReview.map((matter) => {
                const daysSinceUpdate = dayjs().diff(dayjs(matter.updatedAt), 'days');
                const reasons = [];

                if (matter.prescriptionAlertLevel === 'critical') {
                  reasons.push(`Prescribes in ${matter.daysUntilPrescription} days`);
                }
                if (matter.prescriptionAlertLevel === 'red' && matter.daysUntilPrescription <= 60) {
                  reasons.push(`RED alert - ${matter.daysUntilPrescription} days remaining`);
                }
                if (daysSinceUpdate >= 60) {
                  reasons.push(`No activity for ${daysSinceUpdate} days`);
                }

                return (
                  <div
                    key={matter._id}
                    onClick={() => handleCaseClick(matter._id)}
                    className="flex items-start justify-between p-4 border border-red-200 rounded-lg hover:bg-red-50 cursor-pointer transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-gray-900">{matter.referenceNumber}</p>
                        <Badge variant={matter.prescriptionAlertLevel === 'critical' ? 'danger' : 'warning'}>
                          {matter.prescriptionAlertLevel.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-700">{matter.client.fullName}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        Attorney: {matter.responsibleAttorney.name} | Office: {matter.office}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {reasons.map((reason, idx) => (
                          <span key={idx} className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                            {reason}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-xs text-gray-500">Est. Value</p>
                      <p className="text-lg font-bold text-gray-900">R500k</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Practice Financial Summary</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Estimated case values and revenue pipeline</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-700">Total Pipeline Value</p>
                  <p className="text-2xl font-bold text-green-700">R{(totalActiveCases * 500000 / 1000000).toFixed(1)}M</p>
                  <p className="text-xs text-gray-600 mt-1">{totalActiveCases} active cases @ avg R500k</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>

              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-700">At-Risk Revenue</p>
                  <p className="text-2xl font-bold text-orange-700">R{(revenueAtRisk / 1000000).toFixed(1)}M</p>
                  <p className="text-xs text-gray-600 mt-1">{casesAtRisk} cases at risk of prescription</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-700">Expected Monthly Fees</p>
                  <p className="text-2xl font-bold text-blue-700">R{(billableHoursThisMonth * 2000).toLocaleString()}</p>
                  <p className="text-xs text-gray-600 mt-1">{billableHoursThisMonth}h @ R2,000/hour</p>
                </div>
                <DollarSign className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance & Risk Metrics</CardTitle>
            <p className="text-sm text-gray-600 mt-1">LPC compliance and operational risks</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${casesAtRisk === 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Prescription Risk</p>
                    <p className="text-xs text-gray-600">{casesAtRisk} cases at risk</p>
                  </div>
                </div>
                {casesAtRisk === 0 ? (
                  <Badge variant="success">Compliant</Badge>
                ) : (
                  <Badge variant="danger">Action Required</Badge>
                )}
              </div>

              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${inactiveCases <= 5 ? 'bg-green-500' : 'bg-orange-500'}`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Client Communication</p>
                    <p className="text-xs text-gray-600">{inactiveCases} cases inactive 30+ days</p>
                  </div>
                </div>
                {inactiveCases <= 5 ? (
                  <Badge variant="success">Good</Badge>
                ) : (
                  <Badge variant="warning">Review</Badge>
                )}
              </div>

              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Time Capture</p>
                    <p className="text-xs text-gray-600">Automated tracking active</p>
                  </div>
                </div>
                <Badge variant="success">Optimized</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">RAF Follow-Ups</p>
                    <p className="text-xs text-gray-600">Template system active</p>
                  </div>
                </div>
                <Badge variant="success">Automated</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Firm Activity</CardTitle>
          <p className="text-sm text-gray-600 mt-1">Latest actions across all cases (last 24 hours)</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {activities.slice(0, 10).map((activity) => (
              <div key={activity._id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {activity.performedBy.name} • {dayjs(activity.timestamp).fromNow()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
