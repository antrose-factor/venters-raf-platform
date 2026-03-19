import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  Briefcase,
  Users,
  FileText,
  AlertTriangle,
  BarChart3,
  Settings,
  Bell,
  Search
} from 'lucide-react';
import { TimeTracker } from '../TimeTracker';
import { useApp } from '../../context/AppContext';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { matters } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Cases', href: '/cases', icon: Briefcase },
    { name: 'Clients', href: '/clients', icon: Users },
    { name: 'Documents', href: '/documents', icon: FileText },
    { name: 'Prescription Alerts', href: '/prescription-alerts', icon: AlertTriangle, badge: 3 },
    { name: 'Director View', href: '/director', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  // Filter search results
  const searchResults = searchTerm.trim()
    ? matters.filter((matter) => {
        const term = searchTerm.toLowerCase();
        return (
          matter.referenceNumber.toLowerCase().includes(term) ||
          matter.client.fullName.toLowerCase().includes(term) ||
          matter.accidentLocation?.toLowerCase().includes(term) ||
          matter.responsibleAttorney.name.toLowerCase().includes(term)
        );
      }).slice(0, 5) // Limit to 5 results
    : [];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSelect = (caseReference: string) => {
    navigate(`/cases/${caseReference}`);
    setSearchTerm('');
    setShowResults(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setShowResults(value.trim().length > 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-primary-600">Venters RAF</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`
                  group flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors
                  ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }
                `}
              >
                <div className="flex items-center">
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </div>
                {item.badge && (
                  <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-700 font-medium text-sm">GA</span>
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">Garth Armstrong</p>
              <p className="text-xs text-gray-500">Director</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pl-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-6">
            {/* Search */}
            <div className="flex-1 max-w-lg" ref={searchRef}>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => searchTerm.trim() && setShowResults(true)}
                  className="block w-full py-2 pl-10 pr-3 leading-5 bg-gray-100 border border-transparent rounded-lg placeholder-gray-500 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 sm:text-sm"
                  placeholder="Search cases, clients..."
                />

                {/* Search Results Dropdown */}
                {showResults && searchResults.length > 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
                    <div className="p-2">
                      <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
                        Cases ({searchResults.length})
                      </p>
                      {searchResults.map((matter) => (
                        <button
                          key={matter._id}
                          onClick={() => handleSearchSelect(matter.referenceNumber)}
                          className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {matter.referenceNumber}
                              </p>
                              <p className="text-xs text-gray-600 truncate">
                                {matter.client.fullName}
                              </p>
                            </div>
                            <div className="ml-2 flex-shrink-0">
                              <span className={`text-xs font-medium ${
                                matter.prescriptionAlertLevel === 'critical' || matter.prescriptionAlertLevel === 'red'
                                  ? 'text-red-600'
                                  : matter.prescriptionAlertLevel === 'orange'
                                  ? 'text-orange-600'
                                  : matter.prescriptionAlertLevel === 'yellow'
                                  ? 'text-yellow-600'
                                  : 'text-green-600'
                              }`}>
                                {matter.daysUntilPrescription}d
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 p-2">
                      <button
                        onClick={() => {
                          navigate(`/cases?search=${encodeURIComponent(searchTerm)}`);
                          setSearchTerm('');
                          setShowResults(false);
                        }}
                        className="w-full text-center px-3 py-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                      >
                        View all results →
                      </button>
                    </div>
                  </div>
                )}

                {/* No Results */}
                {showResults && searchTerm.trim() && searchResults.length === 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <div className="p-4 text-center text-sm text-gray-500">
                      No cases found matching "{searchTerm}"
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {/* Time Tracker */}
              <TimeTracker />

              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-gray-500">
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
