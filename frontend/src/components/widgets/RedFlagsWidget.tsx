import { AlertTriangle, FileX, Clock, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../common/Card';
import { Badge } from '../common/Badge';
import { useApp } from '../../context/AppContext';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

interface RedFlag {
  _id: string;
  caseReference: string;
  clientName: string;
  type: 'missing_docs' | 'inactive' | 'overdue_raf';
  message: string;
  daysOverdue: number;
  severity: 'high' | 'medium';
}

export function RedFlagsWidget() {
  const { matters } = useApp();
  const navigate = useNavigate();

  // Calculate red flags
  const redFlags: RedFlag[] = [];

  matters.forEach((matter) => {
    const daysSinceUpdate = dayjs().diff(dayjs(matter.updatedAt), 'days');
    const daysSinceCreation = dayjs().diff(dayjs(matter.createdAt), 'days');

    // Flag 1: Cases with no activity in 30+ days
    if (daysSinceUpdate >= 30 && matter.status !== 'closed') {
      redFlags.push({
        _id: `inactive_${matter._id}`,
        caseReference: matter.referenceNumber,
        clientName: matter.client.fullName,
        type: 'inactive',
        message: `No activity for ${daysSinceUpdate} days`,
        daysOverdue: daysSinceUpdate,
        severity: daysSinceUpdate >= 60 ? 'high' : 'medium',
      });
    }

    // Flag 2: Cases missing critical documents (heuristic: investigation stage > 60 days)
    if (matter.status === 'investigation' && daysSinceCreation >= 60) {
      redFlags.push({
        _id: `missing_docs_${matter._id}`,
        caseReference: matter.referenceNumber,
        clientName: matter.client.fullName,
        type: 'missing_docs',
        message: `Stuck in investigation for ${daysSinceCreation} days`,
        daysOverdue: daysSinceCreation - 60,
        severity: daysSinceCreation >= 90 ? 'high' : 'medium',
      });
    }

    // Flag 3: Pending RAF responses overdue (submission_to_raf stage > 30 days)
    if (matter.status === 'submission_to_raf' && daysSinceUpdate >= 30) {
      redFlags.push({
        _id: `overdue_raf_${matter._id}`,
        caseReference: matter.referenceNumber,
        clientName: matter.client.fullName,
        type: 'overdue_raf',
        message: `RAF response pending for ${daysSinceUpdate} days`,
        daysOverdue: daysSinceUpdate - 30,
        severity: daysSinceUpdate >= 60 ? 'high' : 'medium',
      });
    }
  });

  // Sort by severity and days overdue
  redFlags.sort((a, b) => {
    if (a.severity !== b.severity) {
      return a.severity === 'high' ? -1 : 1;
    }
    return b.daysOverdue - a.daysOverdue;
  });

  // Group by type for summary
  const flagsByType = {
    missing_docs: redFlags.filter((f) => f.type === 'missing_docs').length,
    inactive: redFlags.filter((f) => f.type === 'inactive').length,
    overdue_raf: redFlags.filter((f) => f.type === 'overdue_raf').length,
  };

  const getIcon = (type: RedFlag['type']) => {
    switch (type) {
      case 'missing_docs':
        return <FileX className="w-4 h-4" />;
      case 'inactive':
        return <Clock className="w-4 h-4" />;
      case 'overdue_raf':
        return <Mail className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: RedFlag['type']) => {
    switch (type) {
      case 'missing_docs':
        return 'Missing Documents';
      case 'inactive':
        return 'Inactive Case';
      case 'overdue_raf':
        return 'Overdue RAF Response';
    }
  };

  const handleCaseClick = (caseReference: string) => {
    navigate(`/cases/${caseReference}`);
  };

  const totalFlags = redFlags.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <CardTitle>Red Flags</CardTitle>
          </div>
          <Badge variant={totalFlags > 0 ? 'danger' : 'success'} className="text-lg px-3 py-1">
            {totalFlags}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 mt-1">Cases requiring immediate attention</p>
      </CardHeader>
      <CardContent>
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-gray-200">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-orange-600 mb-1">
              <FileX className="w-4 h-4" />
              <span className="text-xl font-bold">{flagsByType.missing_docs}</span>
            </div>
            <p className="text-xs text-gray-600">Missing Docs</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-amber-600 mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-xl font-bold">{flagsByType.inactive}</span>
            </div>
            <p className="text-xs text-gray-600">Inactive</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-red-600 mb-1">
              <Mail className="w-4 h-4" />
              <span className="text-xl font-bold">{flagsByType.overdue_raf}</span>
            </div>
            <p className="text-xs text-gray-600">RAF Overdue</p>
          </div>
        </div>

        {/* Red Flags List */}
        {totalFlags === 0 ? (
          <div className="text-center py-6 text-gray-500">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <p className="text-sm font-medium">No red flags detected</p>
            <p className="text-xs mt-1">All cases are on track</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {redFlags.slice(0, 10).map((flag) => (
              <div
                key={flag._id}
                onClick={() => handleCaseClick(flag.caseReference)}
                className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  flag.severity === 'high'
                    ? 'border-red-300 bg-red-50 hover:bg-red-100'
                    : 'border-orange-300 bg-orange-50 hover:bg-orange-100'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2 flex-1 min-w-0">
                    <div
                      className={`p-1.5 rounded ${
                        flag.severity === 'high' ? 'bg-red-200 text-red-700' : 'bg-orange-200 text-orange-700'
                      }`}
                    >
                      {getIcon(flag.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-sm text-gray-900 truncate">{flag.caseReference}</p>
                        <Badge variant={flag.severity === 'high' ? 'danger' : 'warning'} className="text-xs">
                          {flag.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 truncate">{flag.clientName}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-xs font-medium text-gray-700">{getTypeLabel(flag.type)}:</span>
                        <span className="text-xs text-gray-600">{flag.message}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {redFlags.length > 10 && (
              <div className="text-center pt-2">
                <button
                  onClick={() => navigate('/cases')}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  View all {redFlags.length} red flags →
                </button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
