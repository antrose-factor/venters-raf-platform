import { AlertTriangle, Briefcase, Clock, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { BillableTimeWidget } from '../components/widgets/BillableTimeWidget';
import { RedFlagsWidget } from '../components/widgets/RedFlagsWidget';
import { useApp } from '../context/AppContext';
import { mockDashboardStats, getCasesApproachingPrescription } from '../data/mockData';
import { getAlertLevelColor, getRelativeTime, getCaseStageLabel } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const { matters, activities, resetToMockData } = useApp();
  const navigate = useNavigate();
  const stats = mockDashboardStats;

  const handleResetData = () => {
    if (window.confirm('Reset to demo data? This will clear any cases you created and restore the original 35 demo cases including Thabo Nkosi.')) {
      resetToMockData();
      window.location.reload();
    }
  };

  const handleCaseClick = (caseReference: string) => {
    navigate(`/cases/${caseReference}`);
  };

  // Calculate real-time stats from actual data
  const watchlistCases = matters
    .filter((m) => m.daysUntilPrescription <= 180)
    .sort((a, b) => a.daysUntilPrescription - b.daysUntilPrescription)
    .slice(0, 5);

  const recentActivities = activities.slice(0, 5);

  const statCards = [
    {
      title: 'Total Active Cases',
      value: stats.totalActiveCases,
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Requiring Attention',
      value: stats.casesRequiringAttention,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      title: 'Prescription Watchlist',
      value: stats.prescriptionWatchlist,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'In Litigation',
      value: stats.casesByStage.litigation,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, Garth Armstrong. Here's what's happening with your cases.</p>
        </div>
        <button
          onClick={handleResetData}
          className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
        >
          Reset to Demo Data
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Red Flags Widget - Critical Issues */}
        <div className="lg:col-span-1">
          <RedFlagsWidget />
        </div>

        {/* Billable Time Widget - Featured */}
        <div className="lg:col-span-1">
          <BillableTimeWidget />
        </div>

        {/* Prescription Watchlist */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Prescription Watchlist</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Cases approaching prescription deadline</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {watchlistCases.map((matter) => {
                const colors = getAlertLevelColor(matter.prescriptionAlertLevel);
                return (
                  <div
                    key={matter._id}
                    onClick={() => handleCaseClick(matter.referenceNumber)}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-900">{matter.referenceNumber}</p>
                        <Badge
                          variant={
                            matter.prescriptionAlertLevel === 'critical' || matter.prescriptionAlertLevel === 'red'
                              ? 'danger'
                              : matter.prescriptionAlertLevel === 'orange'
                              ? 'warning'
                              : 'info'
                          }
                        >
                          {matter.prescriptionAlertLevel.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{matter.client.fullName}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {getCaseStageLabel(matter.status)} • {matter.responsibleAttorney.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${colors.text}`}>
                        {matter.daysUntilPrescription} days
                      </p>
                      <p className="text-xs text-gray-500">until prescription</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Latest updates across all cases</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity._id} className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-primary-700 font-medium text-xs">
                        {activity.performedBy.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-gray-500">{activity.performedBy.name}</p>
                      <span className="text-xs text-gray-400">•</span>
                      <p className="text-xs text-gray-500">{getRelativeTime(activity.timestamp)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Case Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle>Case Pipeline by Stage</CardTitle>
          <p className="text-sm text-gray-600 mt-1">Distribution of active cases across workflow stages</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-blue-900">Investigation</p>
              <p className="text-2xl font-bold text-blue-700 mt-2">{stats.casesByStage.investigation}</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm font-medium text-yellow-900">RAF Submission</p>
              <p className="text-2xl font-bold text-yellow-700 mt-2">{stats.casesByStage.submission_to_raf}</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <p className="text-sm font-medium text-orange-900">Litigation</p>
              <p className="text-2xl font-bold text-orange-700 mt-2">{stats.casesByStage.litigation}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm font-medium text-green-900">Trial/Settlement</p>
              <p className="text-2xl font-bold text-green-700 mt-2">{stats.casesByStage.trial_settlement}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
