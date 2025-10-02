import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { 
  MapPin, 
  Clock, 
  Truck, 
  CheckCircle, 
  Play, 
  Square,
  Navigation,
  QrCode,
  Weight
} from 'lucide-react';
import { mockVisits } from '../data/mockData';
import { Visit } from '../types';

export const Visits: React.FC = () => {
  const [visits, setVisits] = useState<Visit[]>(mockVisits);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'ongoing' | 'completed'>('all');

  const filteredVisits = visits.filter(visit => 
    statusFilter === 'all' || visit.status === statusFilter
  );

  const handleMarkComplete = (visitId: string) => {
    setVisits(visits.map(visit => 
      visit.id === visitId 
        ? { 
            ...visit, 
            status: 'completed' as const,
            endTime: new Date().toISOString(),
            wasteCollected: Math.floor(Math.random() * 50) + 10 // Mock waste collection
          }
        : visit
    ));
  };

  const handleStartVisit = (visitId: string) => {
    setVisits(visits.map(visit => 
      visit.id === visitId 
        ? { 
            ...visit, 
            status: 'ongoing' as const,
            startTime: new Date().toISOString()
          }
        : visit
    ));
  };

  const getStatusIcon = (status: Visit['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'ongoing':
        return <Play className="w-5 h-5 text-blue-600" />;
      default:
        return <Square className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: Visit['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'ongoing':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Visit Tracking</h1>
          <p className="text-gray-600 mt-1">Monitor waste collection visits and routes</p>
        </div>
        
        {/* Status Filter */}
        <div className="flex items-center space-x-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'pending' | 'ongoing' | 'completed')}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="all">All Visits</option>
            <option value="pending">Pending</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <span className="text-sm text-gray-600">Pending</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {visits.filter(v => v.status === 'pending').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Ongoing</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {visits.filter(v => v.status === 'ongoing').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Completed</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {visits.filter(v => v.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <Weight className="w-4 h-4 text-green-600" />
            <span className="text-sm text-gray-600">Total Collected</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {visits.filter(v => v.status === 'completed').reduce((sum, v) => sum + v.wasteCollected, 0)} kg
          </p>
        </div>
      </div>

      {/* Visits List */}
      <div className="space-y-4">
        {filteredVisits.map(visit => (
          <Card key={visit.id} className="hover:shadow-md transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(visit.status)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{visit.societyName}</h3>
                    <p className="text-sm text-gray-500">Driver: {visit.driverName}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(visit.status)}`}>
                  {visit.status.charAt(0).toUpperCase() + visit.status.slice(1)}
                </span>
              </div>

              {/* Visit Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">Vehicle ID</p>
                    <p className="text-gray-600">{visit.vehicleId}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">Start Time</p>
                    <p className="text-gray-600">
                      {new Date(visit.startTime).toLocaleString()}
                    </p>
                  </div>
                </div>

                {visit.endTime && (
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <div>
                      <p className="font-medium text-gray-900">End Time</p>
                      <p className="text-gray-600">
                        {new Date(visit.endTime).toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}

                {visit.status === 'completed' && (
                  <div className="flex items-center space-x-2">
                    <Weight className="w-4 h-4 text-green-500" />
                    <div>
                      <p className="font-medium text-gray-900">Waste Collected</p>
                      <p className="text-gray-600">{visit.wasteCollected} kg</p>
                    </div>
                  </div>
                )}
              </div>

              {/* GPS Tracking */}
              {visit.gpsPoints.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium text-gray-900">GPS Tracking</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Latest position: {visit.gpsPoints[visit.gpsPoints.length - 1]?.lat.toFixed(4)}, {visit.gpsPoints[visit.gpsPoints.length - 1]?.lng.toFixed(4)}</p>
                    <p>Last updated: {new Date(visit.gpsPoints[visit.gpsPoints.length - 1]?.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                {visit.status === 'pending' && (
                  <button
                    onClick={() => handleStartVisit(visit.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Start Visit</span>
                  </button>
                )}
                
                {visit.status === 'ongoing' && (
                  <>
                    <button
                      onClick={() => handleMarkComplete(visit.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Mark Complete</span>
                    </button>
                    <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2">
                      <QrCode className="w-4 h-4" />
                      <span>Scan QR</span>
                    </button>
                  </>
                )}
                
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
                  <Navigation className="w-4 h-4" />
                  <span>View Route</span>
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredVisits.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No visits found</h3>
            <p className="text-gray-500">
              {statusFilter === 'all' 
                ? 'No visits have been scheduled yet.' 
                : `No ${statusFilter} visits found.`}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};