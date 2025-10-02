import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Chart } from '../components/ui/Chart';
import { 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp,
  Calendar,
  CheckCircle,
  XCircle,
  Filter,
  FileText
} from 'lucide-react';
import { mockPenalties, mockSocieties } from '../data/mockData';
import { Penalty } from '../types';

export const Penalties: React.FC = () => {
  const [penalties] = useState<Penalty[]>(mockPenalties);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'resolved'>('all');
  const [selectedSociety, setSelectedSociety] = useState<string>('all');

  const filteredPenalties = penalties.filter(penalty => {
    const matchesStatus = statusFilter === 'all' || penalty.status === statusFilter;
    const matchesSociety = selectedSociety === 'all' || penalty.societyId === selectedSociety;
    return matchesStatus && matchesSociety;
  });

  const totalActivePenalties = penalties.filter(p => p.status === 'active').length;
  const totalResolvedPenalties = penalties.filter(p => p.status === 'resolved').length;
  const totalPenaltyPoints = penalties.filter(p => p.status === 'active').reduce((sum, p) => sum + p.points, 0);

  // Chart data for penalty distribution by society
  const penaltyDistribution = mockSocieties.map(society => ({
    name: society.name.split(' ')[0], // Short name for chart
    value: penalties.filter(p => p.societyId === society.id && p.status === 'active')
                   .reduce((sum, p) => sum + p.points, 0),
    color: society.penaltyPoints >= 10 ? 'bg-red-500' : 
           society.penaltyPoints >= 5 ? 'bg-yellow-500' : 'bg-green-500'
  })).filter(item => item.value > 0);

  // Monthly penalty trend (mock data)
  const monthlyTrend = [
    { name: 'Jan', value: 15 },
    { name: 'Feb', value: 12 },
    { name: 'Mar', value: 18 },
    { name: 'Apr', value: 10 },
    { name: 'May', value: 14 },
    { name: 'Jun', value: 8 }
  ];

  const getReasonIcon = (reason: string) => {
    if (reason.includes('Segregation')) return '🗂️';
    if (reason.includes('Schedule')) return '⏰';
    if (reason.includes('Dumping')) return '🚫';
    return '⚠️';
  };

  const getPriorityColor = (points: number) => {
    if (points >= 10) return 'text-red-600 bg-red-50';
    if (points >= 5) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Penalty Management</h1>
          <p className="text-gray-600 mt-1">Track and manage society penalties and compliance</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Penalties</p>
              <p className="text-2xl font-bold text-red-600 mt-2">{totalActivePenalties}</p>
              <p className="text-sm text-gray-500 mt-1">
                <TrendingDown className="w-4 h-4 inline mr-1" />
                -12% from last month
              </p>
            </div>
            <div className="p-3 rounded-lg bg-red-50">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved Penalties</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{totalResolvedPenalties}</p>
              <p className="text-sm text-gray-500 mt-1">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                +8% from last month
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Penalty Points</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{totalPenaltyPoints}</p>
              <p className="text-sm text-gray-500 mt-1">Active penalties only</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-50">
              <FileText className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Resolution Time</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">5.2 days</p>
              <p className="text-sm text-gray-500 mt-1">
                <TrendingDown className="w-4 h-4 inline mr-1" />
                -1.3 days improved
              </p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Penalty Distribution by Society" className="h-fit">
          <Chart data={penaltyDistribution} type="bar" />
        </Card>
        <Card title="Monthly Penalty Trend" className="h-fit">
          <Chart data={monthlyTrend} type="line" />
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <select
              value={selectedSociety}
              onChange={(e) => setSelectedSociety(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Societies</option>
              {mockSocieties.map(society => (
                <option key={society.id} value={society.id}>{society.name}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Penalties List */}
      <div className="space-y-4">
        {filteredPenalties.map(penalty => (
          <Card key={penalty.id} className="hover:shadow-md transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getReasonIcon(penalty.reason)}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{penalty.societyName}</h3>
                    <p className="text-sm text-gray-500">{penalty.reason}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(penalty.points)}`}>
                    {penalty.points} points
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    penalty.status === 'active' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {penalty.status === 'active' ? (
                      <><XCircle className="w-3 h-3 inline mr-1" />Active</>
                    ) : (
                      <><CheckCircle className="w-3 h-3 inline mr-1" />Resolved</>
                    )}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">{penalty.description}</p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  <p>Issued on: {new Date(penalty.date).toLocaleDateString()}</p>
                </div>
                <div className="flex space-x-2">
                  {penalty.status === 'active' && (
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      Mark Resolved
                    </button>
                  )}
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredPenalties.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No penalties found</h3>
            <p className="text-gray-500">
              {statusFilter === 'all' 
                ? 'No penalties have been recorded yet.' 
                : `No ${statusFilter} penalties found.`}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};