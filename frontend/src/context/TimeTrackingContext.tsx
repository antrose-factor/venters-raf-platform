import { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from 'react';

export interface WorkSession {
  id: string;
  activity: string;
  caseReference?: string;
  clientName?: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // minutes
  billableRate: number; // R2000/hour
  billableAmount: number;
  category: 'Client Consultation' | 'Document Preparation' | 'Correspondence' | 'Case Management' | 'Research';
  autoTracked: boolean;
  confirmed: boolean;
  matterId?: string;
}

interface TimeTrackingContextType {
  currentSession: WorkSession | null;
  todaySessions: WorkSession[];
  pendingSessions: WorkSession[];
  confirmedSessions: WorkSession[];
  totalBillableToday: number;
  totalPendingReview: number;
  isTracking: boolean;
  startTracking: (activity: string, category: WorkSession['category'], matterId?: string, caseReference?: string, clientName?: string) => void;
  stopTracking: () => void;
  confirmSession: (sessionId: string) => void;
  confirmAllSessions: () => void;
  skipSession: (sessionId: string) => void;
  editSession: (sessionId: string, updates: Partial<WorkSession>) => void;
  getCurrentDuration: () => number;
}

const TimeTrackingContext = createContext<TimeTrackingContextType | undefined>(undefined);

const BILLABLE_RATE = 2000; // R2000 per hour

export function TimeTrackingProvider({ children }: { children: ReactNode }) {
  const [currentSession, setCurrentSession] = useState<WorkSession | null>(null);
  const [sessions, setSessions] = useState<WorkSession[]>(() => {
    const stored = localStorage.getItem('venters_work_sessions');
    return stored ? JSON.parse(stored, (key, value) => {
      if (key === 'startTime' || key === 'endTime') {
        return value ? new Date(value) : value;
      }
      return value;
    }) : [];
  });

  // Persist sessions to localStorage
  useEffect(() => {
    localStorage.setItem('venters_work_sessions', JSON.stringify(sessions));
  }, [sessions]);

  // Calculate total billable for today
  const totalBillableToday = sessions
    .filter(s => {
      const sessionDate = new Date(s.startTime);
      const today = new Date();
      return sessionDate.toDateString() === today.toDateString() && s.confirmed;
    })
    .reduce((sum, s) => sum + s.billableAmount, 0);

  // Calculate total pending review
  const totalPendingReview = sessions
    .filter(s => {
      const sessionDate = new Date(s.startTime);
      const today = new Date();
      return sessionDate.toDateString() === today.toDateString() && !s.confirmed;
    })
    .reduce((sum, s) => sum + s.billableAmount, 0);

  // Filter sessions
  const todaySessions = sessions.filter(s => {
    const sessionDate = new Date(s.startTime);
    const today = new Date();
    return sessionDate.toDateString() === today.toDateString();
  });

  const pendingSessions = todaySessions.filter(s => !s.confirmed);
  const confirmedSessions = todaySessions.filter(s => s.confirmed);

  const startTracking = useCallback((
    activity: string,
    category: WorkSession['category'],
    matterId?: string,
    caseReference?: string,
    clientName?: string
  ) => {
    const newSession: WorkSession = {
      id: `ws-${Date.now()}`,
      activity,
      caseReference,
      clientName,
      matterId,
      startTime: new Date(),
      duration: 0,
      billableRate: BILLABLE_RATE,
      billableAmount: 0,
      category,
      autoTracked: true,
      confirmed: false,
    };
    setCurrentSession(newSession);
  }, []);

  const stopTracking = useCallback(() => {
    if (!currentSession) return;

    const endTime = new Date();
    const durationMs = endTime.getTime() - currentSession.startTime.getTime();
    const durationMinutes = Math.ceil(durationMs / 60000); // Round up to nearest minute
    const billableAmount = (durationMinutes / 60) * BILLABLE_RATE;

    const completedSession: WorkSession = {
      ...currentSession,
      endTime,
      duration: durationMinutes,
      billableAmount: Math.round(billableAmount * 100) / 100, // Round to 2 decimals
    };

    setSessions(prev => [completedSession, ...prev]);
    setCurrentSession(null);
  }, [currentSession]);

  const confirmSession = useCallback((sessionId: string) => {
    setSessions(prev =>
      prev.map(s => (s.id === sessionId ? { ...s, confirmed: true } : s))
    );
  }, []);

  const confirmAllSessions = useCallback(() => {
    setSessions(prev =>
      prev.map(s => {
        const sessionDate = new Date(s.startTime);
        const today = new Date();
        if (sessionDate.toDateString() === today.toDateString() && !s.confirmed) {
          return { ...s, confirmed: true };
        }
        return s;
      })
    );
  }, []);

  const skipSession = useCallback((sessionId: string) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId));
  }, []);

  const editSession = useCallback((sessionId: string, updates: Partial<WorkSession>) => {
    setSessions(prev =>
      prev.map(s => {
        if (s.id === sessionId) {
          const updated = { ...s, ...updates };
          // Recalculate billable amount if duration changed
          if (updates.duration !== undefined) {
            updated.billableAmount = Math.round(((updates.duration / 60) * BILLABLE_RATE) * 100) / 100;
          }
          return updated;
        }
        return s;
      })
    );
  }, []);

  const getCurrentDuration = useCallback(() => {
    if (!currentSession) return 0;
    const now = new Date();
    const durationMs = now.getTime() - currentSession.startTime.getTime();
    return Math.ceil(durationMs / 60000); // Minutes
  }, [currentSession]);

  return (
    <TimeTrackingContext.Provider
      value={{
        currentSession,
        todaySessions,
        pendingSessions,
        confirmedSessions,
        totalBillableToday,
        totalPendingReview,
        isTracking: !!currentSession,
        startTracking,
        stopTracking,
        confirmSession,
        confirmAllSessions,
        skipSession,
        editSession,
        getCurrentDuration,
      }}
    >
      {children}
    </TimeTrackingContext.Provider>
  );
}

export function useTimeTracking() {
  const context = useContext(TimeTrackingContext);
  if (context === undefined) {
    throw new Error('useTimeTracking must be used within a TimeTrackingProvider');
  }
  return context;
}
