import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { mockMatters, mockActivities, mockClients, mockUsers } from '../data/mockData';
import type { Matter, Activity, Client, User } from '../types';

interface AppContextType {
  matters: Matter[];
  activities: Activity[];
  clients: Client[];
  users: User[];
  addMatter: (matter: Omit<Matter, '_id' | 'createdAt' | 'updatedAt'>) => void;
  updateMatter: (id: string, updates: Partial<Matter>) => void;
  deleteMatter: (id: string) => void;
  addClient: (client: any) => void;
  addActivity: (activity: Omit<Activity, '_id' | 'timestamp'>) => void;
  addDocument: (matterId: string, document: { name: string; type: string; size: number }) => void;
  addCommunication: (matterId: string, communication: { type: string; summary: string; notes?: string }) => void;
  resetToMockData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize state from localStorage or use mock data
  const [matters, setMatters] = useState<Matter[]>(() => {
    const stored = localStorage.getItem('venters_matters');
    return stored ? JSON.parse(stored) : mockMatters;
  });

  const [activities, setActivities] = useState<Activity[]>(() => {
    const stored = localStorage.getItem('venters_activities');
    return stored ? JSON.parse(stored) : mockActivities;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const stored = localStorage.getItem('venters_clients');
    return stored ? JSON.parse(stored) : mockClients;
  });

  const [users] = useState<User[]>(mockUsers);

  // Persist to localStorage whenever matters or activities change
  useEffect(() => {
    localStorage.setItem('venters_matters', JSON.stringify(matters));
  }, [matters]);

  useEffect(() => {
    localStorage.setItem('venters_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('venters_clients', JSON.stringify(clients));
  }, [clients]);

  const addMatter = (matterData: Omit<Matter, '_id' | 'createdAt' | 'updatedAt'>) => {
    const newMatter: Matter = {
      ...matterData,
      _id: `m${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setMatters((prev) => [newMatter, ...prev]);

    // Add activity for case creation
    addActivity({
      matterId: newMatter._id,
      activityType: 'case_created',
      description: `Case ${newMatter.referenceNumber} created`,
      performedBy: {
        _id: 'u1',
        name: 'Current User',
        email: 'user@venters.com',
        role: 'attorney' as const,
      },
    });
  };

  const updateMatter = (id: string, updates: Partial<Matter>) => {
    setMatters((prev) =>
      prev.map((matter) =>
        matter._id === id
          ? { ...matter, ...updates, updatedAt: new Date().toISOString() }
          : matter
      )
    );

    // Add activity for case update
    addActivity({
      matterId: id,
      activityType: 'case_updated',
      description: 'Case details updated',
      performedBy: {
        _id: 'u1',
        name: 'Current User',
        email: 'user@venters.com',
        role: 'attorney' as const,
      },
    });
  };

  const deleteMatter = (id: string) => {
    setMatters((prev) => prev.filter((matter) => matter._id !== id));
  };

  const addActivity = (activityData: Omit<Activity, '_id' | 'timestamp'>) => {
    const newActivity: Activity = {
      ...activityData,
      _id: `a${Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    setActivities((prev) => [newActivity, ...prev]);
  };

  const addDocument = (matterId: string, document: { name: string; type: string; size: number }) => {
    const matter = matters.find((m) => m._id === matterId);
    if (!matter) return;

    addActivity({
      matterId,
      activityType: 'document_uploaded',
      description: `Document "${document.name}" uploaded`,
      performedBy: {
        _id: 'u1',
        name: 'Current User',
        email: 'user@venters.com',
        role: 'attorney' as const,
      },
    });
  };

  const addCommunication = (
    matterId: string,
    communication: { type: string; summary: string; notes?: string }
  ) => {
    const matter = matters.find((m) => m._id === matterId);
    if (!matter) return;

    addActivity({
      matterId,
      activityType: 'communication_logged',
      description: `${communication.type}: ${communication.summary}`,
      performedBy: {
        _id: 'u1',
        name: 'Current User',
        email: 'user@venters.com',
        role: 'attorney' as const,
      },
    });
  };

  const addClient = (client: any) => {
    setClients((prev) => [client, ...prev]);
  };

  const resetToMockData = () => {
    localStorage.removeItem('venters_matters');
    localStorage.removeItem('venters_activities');
    localStorage.removeItem('venters_clients');
    setMatters(mockMatters);
    setActivities(mockActivities);
    setClients(mockClients);
  };

  return (
    <AppContext.Provider
      value={{
        matters,
        activities,
        clients,
        users,
        addMatter,
        updateMatter,
        deleteMatter,
        addClient,
        addActivity,
        addDocument,
        addCommunication,
        resetToMockData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
