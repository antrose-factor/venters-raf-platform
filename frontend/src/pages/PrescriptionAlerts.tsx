import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Calendar, User, MapPin, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { useApp } from '../context/AppContext';
import { getAlertLevelColor, formatDate } from '../utils/helpers';
import type { AlertLevel } from '../types';

export function PrescriptionAlerts() {
  const { matters } = useApp();
  const [alertFilter, setAlertFilter] = useState<AlertLevel | 'all'>('all');
  const [sortBy, setSortBy] = useState<'days' | 'client'>('days');

  // Filter and sort cases
  let filteredCases = matters.filter((matter) => {
    if (alertFilter === 'all') return true;
    return matter.prescriptionAlertLevel === alertFilter;
  });

  // Sort cases
  filteredCases = [...filteredCases].sort((a, b) => {
    if (sortBy === 'days') {
      return a.daysUntilPrescription - b.daysUntilPrescription;
    } else {
      return a.client.fullName.localeCompare(b.client.fullName);
    }
  });

  // Count by alert level
  const alertCounts = {
    critical: matters.filter((m) => m.prescriptionAlertLevel === 'critical').length,
    red: matters.filter((m) => m.prescriptionAlertLevel === 'red').length,
    orange: matters.filter((m) => m.prescriptionAlertLevel === 'orange').length,
    yellow: matters.filter((m) => m.prescriptionAlertLevel === 'yellow').length,
    green: matters.filter((m) => m.prescriptionAlertLevel === 'green').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Prescription Alerts</h1>
        <p className="text-gray-600 mt-1">Monitor cases approaching prescription deadline</p>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card className="border-l-4 border-red-500">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Critical</p>
                <p className="text-2xl font-bold text-red-900">{alertCounts.critical}</p>
                <p className="text-xs text-gray-500 mt-1">&lt; 30 days</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-red-400">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Red</p>
                <p className="text-2xl font-bold text-red-800">{alertCounts.red}</p>
                <p className="text-xs text-gray-500 mt-1">31-90 days</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-orange-400">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Orange</p>
                <p className="text-2xl font-bold text-orange-800">{alertCounts.orange}</p>
                <p className="text-xs text-gray-500 mt-1">91-180 days</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-yellow-400">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Yellow</p>
                <p className="text-2xl font-bold text-yellow-800">{alertCounts.yellow}</p>
                <p className="text-xs text-gray-500 mt-1">181-365 days</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-green-400">
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Green</p>
                <p className="text-2xl font-bold text-green-800">{alertCounts.green}</p>
                <p className="text-xs text-gray-500 mt-1">&gt; 365 days</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Sort */}
      <Card>
        <CardContent>
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Alert Level:</label>
              <select
                value={alertFilter}
                onChange={(e) => setAlertFilter(e.target.value as AlertLevel | 'all')}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Levels</option>
                <option value="critical">Critical</option>
                <option value="red">Red</option>
                <option value="orange">Orange</option>
                <option value="yellow">Yellow</option>
                <option value="green">Green</option>
              </select>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <label className="text-sm font-medium text-gray-700">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'days' | 'client')}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="days">Days Until Prescription</option>
                <option value="client">Client Name</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredCases.length} of {matters.length} cases
      </div>

      {/* Cases List */}
      <div className="space-y-4">
        {filteredCases.map((matter) => {
          const colors = getAlertLevelColor(matter.prescriptionAlertLevel);
          const isPastDeadline = matter.daysUntilPrescription < 0;

          return (
            <Card
              key={matter._id}
              className={`border-l-4 ${colors.border} hover:shadow-lg transition-shadow`}
            >
              <CardContent>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-3">
                      <Link
                        to={`/cases/${matter._id}`}
                        className="text-lg font-semibold text-gray-900 hover:text-primary-600"
                      >
                        {matter.referenceNumber}
                      </Link>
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
                      {isPastDeadline && (
                        <Badge variant="danger">PRESCRIBED</Badge>
                      )}
                    </div>

                    {/* Case Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-start gap-2">
                        <User className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-500">Client</p>
                          <p className="text-sm font-medium text-gray-900">
                            {matter.client.fullName}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-500">Accident Location</p>
                          <p className="text-sm font-medium text-gray-900">
                            {matter.accidentLocation || '-'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-500">Accident Date</p>
                          <p className="text-sm font-medium text-gray-900">
                            {formatDate(matter.accidentDate)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Prescription Info */}
                  <div className={`text-right ${colors.text}`}>
                    <div className="flex items-center gap-2 justify-end mb-1">
                      <AlertTriangle className="w-5 h-5" />
                      <p className="text-3xl font-bold">
                        {isPastDeadline ? 'OVERDUE' : `${matter.daysUntilPrescription}`}
                      </p>
                    </div>
                    {!isPastDeadline && (
                      <p className="text-sm font-medium">days remaining</p>
                    )}
                    <p className="text-xs text-gray-600 mt-2">
                      Deadline: {formatDate(matter.prescriptionDeadline)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredCases.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto" />
              <p className="text-gray-500 text-sm mt-4">
                No cases found matching your filter criteria.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
