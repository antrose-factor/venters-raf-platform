import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { useTimeTracking } from '../context/TimeTrackingContext';

export function TimeTracker() {
  const { currentSession, isTracking, getCurrentDuration } = useTimeTracking();
  const [duration, setDuration] = useState(0);

  // Update duration every second when tracking
  useEffect(() => {
    if (!isTracking) {
      setDuration(0);
      return;
    }

    const interval = setInterval(() => {
      setDuration(getCurrentDuration());
    }, 1000);

    return () => clearInterval(interval);
  }, [isTracking, getCurrentDuration]);

  if (!isTracking || !currentSession) {
    return null;
  }

  const formatDuration = (minutes: number) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hrs > 0) {
      return `${hrs}h ${mins}m`;
    }
    return `${mins} min`;
  };

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg">
      <div className="relative">
        <Clock className="w-4 h-4 text-green-600" />
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-medium text-green-900">
          {formatDuration(duration)}
        </span>
        <span className="text-[10px] text-green-600 truncate max-w-[150px]">
          {currentSession.activity}
        </span>
      </div>
    </div>
  );
}
