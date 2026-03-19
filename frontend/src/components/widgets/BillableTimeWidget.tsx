import { useState } from 'react';
import { DollarSign, Clock, TrendingUp } from 'lucide-react';
import { useTimeTracking } from '../../context/TimeTrackingContext';
import { WorkSessionReviewModal } from '../modals/WorkSessionReviewModal';

export function BillableTimeWidget() {
  const { totalBillableToday, totalPendingReview, todaySessions } = useTimeTracking();
  const [showReviewModal, setShowReviewModal] = useState(false);

  const totalMinutesConfirmed = todaySessions
    .filter(s => s.confirmed)
    .reduce((sum, s) => sum + s.duration, 0);

  const totalMinutesPending = todaySessions
    .filter(s => !s.confirmed)
    .reduce((sum, s) => sum + s.duration, 0);

  const formatDuration = (minutes: number) => {
    const hours = (minutes / 60).toFixed(1);
    return `${hours} hours`;
  };

  // Mock "this month" data (for demo purposes)
  const thisMonthBillable = totalBillableToday * 20; // Simulate 20 working days
  const lastMonthBillable = thisMonthBillable * 0.62; // Show 62% less (old system)
  const improvement = ((thisMonthBillable - lastMonthBillable) / lastMonthBillable) * 100;

  return (
    <>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              Billable Time Captured Today
            </h3>
          </div>
          {totalPendingReview > 0 && (
            <button
              onClick={() => setShowReviewModal(true)}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
            >
              Review Work
            </button>
          )}
        </div>

        <div className="space-y-4">
          {/* Confirmed Time */}
          <div className="border-b border-gray-100 pb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Confirmed</span>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">
                  {formatDuration(totalMinutesConfirmed)}
                </span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">
                R{totalBillableToday.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Pending Review */}
          {totalPendingReview > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-yellow-900">
                  Pending Review
                </span>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm text-yellow-700">
                    {formatDuration(totalMinutesPending)}
                  </span>
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-yellow-900">
                  R{totalPendingReview.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-yellow-700 mt-2">
                💡 Review and confirm these sessions to add them to your billable time
              </p>
            </div>
          )}

          {/* This Month Summary */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-900 mb-3">
              This Month (Projected)
            </h4>

            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Current System:</span>
                <span className="font-semibold text-gray-900">
                  R{thisMonthBillable.toFixed(0)} ({formatDuration(totalMinutesConfirmed * 20)})
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Old System (Manual):</span>
                <span className="font-semibold text-gray-500">
                  R{lastMonthBillable.toFixed(0)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-green-200">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-green-600">
                    +{improvement.toFixed(0)}%
                  </span>
                  <span className="text-sm text-gray-600">improvement</span>
                </div>
                <p className="text-xs text-gray-500">
                  R{(thisMonthBillable - lastMonthBillable).toFixed(0)} recovered per month
                </p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-2">
              <span>Today's Progress</span>
              <span>Target: R6,000 (3 hours)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min((totalBillableToday / 6000) * 100, 100)}%`
                }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {((totalBillableToday / 6000) * 100).toFixed(0)}% of daily target
            </p>
          </div>

          {/* Call to Action */}
          {totalPendingReview === 0 && totalBillableToday === 0 && (
            <div className="text-center py-4">
              <Clock className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">
                Start working on cases to capture billable time automatically
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Work Session Review Modal */}
      <WorkSessionReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
      />
    </>
  );
}
