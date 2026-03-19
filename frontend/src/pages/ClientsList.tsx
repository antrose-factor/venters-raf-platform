import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Phone, Mail } from 'lucide-react';
import { Card, CardContent } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { useApp } from '../context/AppContext';
import { mockClients } from '../data/mockData';
import { formatPhoneNumber } from '../utils/helpers';

export function ClientsList() {
  const { matters } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  // Count active cases per client
  const clientsWithCases = mockClients.map((client) => ({
    ...client,
    activeCases: matters.filter((m) => m.client._id === client._id).length,
  }));

  // Filter clients based on search
  const filteredClients = clientsWithCases.filter((client) => {
    const matchesSearch =
      client.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.primaryPhone?.includes(searchTerm) ||
      client.idNumber?.includes(searchTerm);
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-600 mt-1">Manage your client database</p>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, email, phone, or ID number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Clear
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredClients.length} of {clientsWithCases.length} clients
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => {
          // Find this client's cases
          const clientCases = matters.filter((m) => m.client._id === client._id);

          return (
            <Card key={client._id} className="hover:shadow-lg transition-shadow">
              <CardContent>
                <div className="space-y-4">
                  {/* Client Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                        <User className="w-6 h-6 text-primary-700" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{client.fullName}</h3>
                        {client.idNumber && (
                          <p className="text-xs text-gray-500">{client.idNumber}</p>
                        )}
                      </div>
                    </div>
                    <Badge variant={client.activeCases > 0 ? 'success' : 'default'}>
                      {client.activeCases} {client.activeCases === 1 ? 'Case' : 'Cases'}
                    </Badge>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{formatPhoneNumber(client.primaryPhone)}</span>
                    </div>
                    {client.email && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span className="truncate">{client.email}</span>
                      </div>
                    )}
                  </div>

                  {/* Cases List */}
                  {clientCases.length > 0 && (
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-xs font-medium text-gray-500 mb-2">Active Cases:</p>
                      <div className="space-y-1">
                        {clientCases.slice(0, 3).map((matter) => (
                          <Link
                            key={matter._id}
                            to={`/cases/${matter._id}`}
                            className="text-sm text-primary-600 hover:text-primary-700 block truncate"
                          >
                            {matter.referenceNumber}
                          </Link>
                        ))}
                        {clientCases.length > 3 && (
                          <p className="text-xs text-gray-500">
                            +{clientCases.length - 3} more
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredClients.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <User className="w-12 h-12 text-gray-400 mx-auto" />
              <p className="text-gray-500 text-sm mt-4">
                No clients found matching your search.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
