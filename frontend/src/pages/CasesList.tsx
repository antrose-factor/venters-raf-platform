import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, Plus, ArrowUpDown } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { DigitalIntakeModal } from '../components/modals/DigitalIntakeModal';
import { getAlertLevelColor, getCaseStageLabel, formatDate } from '../utils/helpers';
import type { CaseStage, AlertLevel } from '../types';

export function CasesList() {
  const { matters } = useApp();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<CaseStage | 'all'>('all');
  const [alertFilter, setAlertFilter] = useState<AlertLevel | 'all'>('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Initialize search from URL params
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchTerm(urlSearch);
    }
  }, [searchParams]);

  // Filter cases
  const filteredCases = matters.filter((matter) => {
    const matchesSearch =
      matter.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      matter.client.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      matter.accidentLocation?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || matter.status === statusFilter;
    const matchesAlert = alertFilter === 'all' || matter.prescriptionAlertLevel === alertFilter;

    return matchesSearch && matchesStatus && matchesAlert;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cases</h1>
          <p className="text-gray-600 mt-1">Manage all RAF cases and track their progress</p>
        </div>
        <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Case
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full py-2 pl-10 pr-3 leading-5 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 sm:text-sm"
              placeholder="Search cases..."
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as CaseStage | 'all')}
            className="block w-full py-2 pl-3 pr-10 leading-5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 sm:text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="investigation">Investigation</option>
            <option value="submission_to_raf">RAF Submission</option>
            <option value="litigation">Litigation</option>
            <option value="trial_settlement">Trial/Settlement</option>
            <option value="closed">Closed</option>
          </select>

          {/* Alert Level Filter */}
          <select
            value={alertFilter}
            onChange={(e) => setAlertFilter(e.target.value as AlertLevel | 'all')}
            className="block w-full py-2 pl-3 pr-10 leading-5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 sm:text-sm"
          >
            <option value="all">All Alert Levels</option>
            <option value="green">Green (Safe)</option>
            <option value="yellow">Yellow (Monitor)</option>
            <option value="orange">Orange (Attention)</option>
            <option value="red">Red (Urgent)</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing <span className="font-medium text-gray-900">{filteredCases.length}</span> of{' '}
            <span className="font-medium text-gray-900">{matters.length}</span> cases
          </span>
          {(searchTerm || statusFilter !== 'all' || alertFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setAlertFilter('all');
              }}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Clear filters
            </button>
          )}
        </div>
      </Card>

      {/* Cases Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reference
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Attorney
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Prescription
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Accident Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCases.map((matter) => {
                const colors = getAlertLevelColor(matter.prescriptionAlertLevel);
                const stageVariant =
                  matter.status === 'trial_settlement'
                    ? 'success'
                    : matter.status === 'litigation'
                    ? 'warning'
                    : 'info';

                return (
                  <tr key={matter._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        to={`/cases/${matter._id}`}
                        className="text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        {matter.referenceNumber}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{matter.client.fullName}</div>
                      <div className="text-sm text-gray-500">{matter.accidentLocation}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={stageVariant}>{getCaseStageLabel(matter.status)}</Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {matter.responsibleAttorney.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${colors.text}`}>
                          {matter.daysUntilPrescription} days
                        </span>
                        <Badge
                          variant={
                            matter.prescriptionAlertLevel === 'critical' ||
                            matter.prescriptionAlertLevel === 'red'
                              ? 'danger'
                              : matter.prescriptionAlertLevel === 'orange'
                              ? 'warning'
                              : 'default'
                          }
                        >
                          {matter.prescriptionAlertLevel.toUpperCase()}
                        </Badge>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(matter.accidentDate)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link
                        to={`/cases/${matter._id}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredCases.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm">No cases found matching your filters.</p>
          </div>
        )}
      </Card>

      {/* Create Case Modal */}
      <DigitalIntakeModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => {
          setIsCreateModalOpen(false);
          showToast('success', 'Case created successfully');
        }}
      />
    </div>
  );
}
