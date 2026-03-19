import { useState } from 'react';
import { Clock, Check, X, Edit2, Sparkles } from 'lucide-react';
import { useTimeTracking } from '../../context/TimeTrackingContext';
import { useToast } from '../../context/ToastContext';
import type { WorkSession } from '../../context/TimeTrackingContext';

interface WorkSessionReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WorkSessionReviewModal({ isOpen, onClose }: WorkSessionReviewModalProps) {
  const {
    pendingSessions,
    confirmSession,
    confirmAllSessions,
    skipSession,
    editSession
  } = useTimeTracking();
  const { showToast } = useToast();
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<WorkSession>>({});
  const [showConfetti, setShowConfetti] = useState(false);

  if (!isOpen) return null;

  const handleConfirmSession = (sessionId: string, billableAmount: number) => {
    confirmSession(sessionId);
    showToast('success', `💰 R${billableAmount.toFixed(2)} added to billable time`);
  };

  const handleConfirmAll = () => {
    const totalAmount = pendingSessions.reduce((sum, s) => sum + s.billableAmount, 0);
    confirmAllSessions();
    setShowConfetti(true);
    showToast('success', `🎯 R${totalAmount.toFixed(2)} captured - You just saved work that would have been lost!`);

    // Hide confetti after 3 seconds
    setTimeout(() => {
      setShowConfetti(false);
      onClose();
    }, 3000);
  };

  const handleSkipSession = (sessionId: string) => {
    skipSession(sessionId);
    showToast('info', 'Work session removed');
  };

  const handleStartEdit = (session: WorkSession) => {
    setEditingSessionId(session.id);
    setEditFormData({
      activity: session.activity,
      duration: session.duration,
      category: session.category,
    });
  };

  const handleSaveEdit = (sessionId: string) => {
    if (editFormData.duration && editFormData.duration < 1) {
      showToast('error', 'Duration must be at least 1 minute');
      return;
    }

    editSession(sessionId, editFormData);
    setEditingSessionId(null);
    setEditFormData({});
    showToast('success', 'Work session updated');
  };

  const handleCancelEdit = () => {
    setEditingSessionId(null);
    setEditFormData({});
  };

  const totalDuration = pendingSessions.reduce((sum, s) => sum + s.duration, 0);
  const totalBillable = pendingSessions.reduce((sum, s) => sum + s.billableAmount, 0);

  const formatDuration = (minutes: number) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hrs > 0) {
      return `${hrs}h ${mins}m`;
    }
    return `${mins} min`;
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-ZA', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">

            {/* Confetti Overlay */}
            {showConfetti && (
              <div className="absolute inset-0 z-10 pointer-events-none">
                {[...Array(50)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute animate-confetti"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: '-10px',
                      animationDelay: `${Math.random() * 0.5}s`,
                      animationDuration: `${2 + Math.random() * 1}s`,
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                  </div>
                ))}
              </div>
            )}

            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-500 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">
                      Today's Captured Work - Ready for Review
                    </h2>
                    <p className="text-sm text-green-50">
                      Review and confirm your billable time before end of day
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              {pendingSessions.length === 0 ? (
                <div className="text-center py-12">
                  <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No Pending Work Sessions
                  </h3>
                  <p className="text-gray-500">
                    All your work has been reviewed and confirmed!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingSessions.map((session) => (
                    <div
                      key={session.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors"
                    >
                      {editingSessionId === session.id ? (
                        // Edit Mode
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Activity
                            </label>
                            <input
                              type="text"
                              value={editFormData.activity || ''}
                              onChange={(e) => setEditFormData({ ...editFormData, activity: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Duration (minutes)
                              </label>
                              <input
                                type="number"
                                min="1"
                                value={editFormData.duration || ''}
                                onChange={(e) => setEditFormData({ ...editFormData, duration: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Category
                              </label>
                              <select
                                value={editFormData.category || ''}
                                onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value as WorkSession['category'] })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              >
                                <option value="Client Consultation">Client Consultation</option>
                                <option value="Document Preparation">Document Preparation</option>
                                <option value="Correspondence">Correspondence</option>
                                <option value="Case Management">Case Management</option>
                                <option value="Research">Research</option>
                              </select>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSaveEdit(session.id)}
                              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                            >
                              Save Changes
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            {/* Title */}
                            <h3 className="font-medium text-gray-900 mb-2">
                              {session.activity}
                            </h3>

                            {/* Case Reference */}
                            {(session.caseReference || session.clientName) && (
                              <p className="text-sm text-gray-600 mb-2">
                                {session.caseReference && <span className="font-medium">{session.caseReference}</span>}
                                {session.caseReference && session.clientName && ' - '}
                                {session.clientName}
                              </p>
                            )}

                            {/* Badges Row */}
                            <div className="flex items-center gap-2 mb-3">
                              <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                                {session.category}
                              </span>
                              {session.autoTracked && (
                                <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
                                  Auto-tracked
                                </span>
                              )}
                            </div>

                            {/* Time & Money Row */}
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-gray-500">
                                {formatTime(session.startTime)}
                                {session.endTime && ` - ${formatTime(session.endTime)}`}
                              </span>
                              <span className="font-medium text-green-600">
                                {formatDuration(session.duration)}
                              </span>
                              <span className="font-semibold text-gray-900">
                                R{session.billableAmount.toFixed(2)}
                              </span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-start gap-2">
                            <button
                              onClick={() => handleConfirmSession(session.id, session.billableAmount)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                              title="Confirm"
                            >
                              <Check className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleStartEdit(session)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                              title="Edit"
                            >
                              <Edit2 className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleSkipSession(session.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                              title="Skip"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {pendingSessions.length > 0 && (
              <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <span className="text-sm text-gray-500">Total Time:</span>
                      <span className="ml-2 text-lg font-semibold text-gray-900">
                        {formatDuration(totalDuration)}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Total Billable:</span>
                      <span className="ml-2 text-lg font-semibold text-green-600">
                        R{totalBillable.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={onClose}
                      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
                    >
                      Review Later
                    </button>
                    <button
                      onClick={handleConfirmAll}
                      className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
                    >
                      Confirm All
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-500 text-center">
                  💡 Tip: Confirming work sessions ensures accurate billing and prevents revenue leakage
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confetti Animation Styles */}
      <style>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti 3s ease-in-out forwards;
        }
      `}</style>
    </>
  );
}
