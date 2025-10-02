import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Activity, Filter, Calendar, Thermometer, Droplets, BarChart3, AlertCircle, CheckCircle, PenTool as Tool, Eye } from 'lucide-react';
import { mockEvents } from '../data/mockData';
import { Event } from '../types';

export const Events: React.FC = () => {
  const [events] = useState<Event[]>(mockEvents);
  const [resultFilter, setResultFilter] = useState<'all' | 'normal' | 'overflow' | 'maintenance_required'>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const filteredEvents = events.filter(event => {
    const matchesResult = resultFilter === 'all' || event.result === resultFilter;
    const matchesDate = !dateFilter || event.timestamp.includes(dateFilter);
    return matchesResult && matchesDate;
  });

  const getResultIcon = (result: Event['result']) => {
    switch (result) {
      case 'normal':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'overflow':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'maintenance_required':
        return <Tool className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getResultColor = (result: Event['result']) => {
    switch (result) {
      case 'normal':
        return 'bg-green-100 text-green-800';
      case 'overflow':
        return 'bg-red-100 text-red-800';
      case 'maintenance_required':
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getFillLevelColor = (fillLevel: number) => {
    if (fillLevel >= 90) return 'text-red-600';
    if (fillLevel >= 70) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Event Monitoring</h1>
          <p className="text-gray-600 mt-1">Track sensor data and waste collection events</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={resultFilter}
              onChange={(e) => setResultFilter(e.target.value as typeof resultFilter)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Results</option>
              <option value="normal">Normal</option>
              <option value="overflow">Overflow</option>
              <option value="maintenance_required">Maintenance Required</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </Card>

      {/* Events Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-600">Normal</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {events.filter(e => e.result === 'normal').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-sm text-gray-600">Overflow</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {events.filter(e => e.result === 'overflow').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <Tool className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-gray-600">Maintenance</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {events.filter(e => e.result === 'maintenance_required').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">Total Events</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-2">{events.length}</p>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.map(event => (
          <Card key={event.id} className="hover:shadow-md transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  {getResultIcon(event.result)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{event.societyName}</h3>
                    <p className="text-sm text-gray-500">{event.inletType}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getResultColor(event.result)}`}>
                    {event.result.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(event.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Sensor Data */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <BarChart3 className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium text-gray-900">Fill Level</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          event.sensorData.fillLevel >= 90 ? 'bg-red-500' :
                          event.sensorData.fillLevel >= 70 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${event.sensorData.fillLevel}%` }}
                      />
                    </div>
                    <span className={`text-sm font-bold ${getFillLevelColor(event.sensorData.fillLevel)}`}>
                      {event.sensorData.fillLevel}%
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Thermometer className="w-4 h-4 text-red-400" />
                    <span className="text-sm font-medium text-gray-900">Temperature</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">
                    {event.sensorData.temperature}°C
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Droplets className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-medium text-gray-900">Humidity</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">
                    {event.sensorData.humidity}%
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">{event.description}</p>
              </div>

              {/* Image and Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                {event.image && (
                  <button
                    onClick={() => setSelectedEvent(event)}
                    className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Image</span>
                  </button>
                )}
                
                <div className="flex space-x-2">
                  {event.result === 'overflow' && (
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                      Schedule Immediate Collection
                    </button>
                  )}
                  {event.result === 'maintenance_required' && (
                    <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
                      Schedule Maintenance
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

      {filteredEvents.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-500">
              No events match the selected filters.
            </p>
          </div>
        </Card>
      )}

      {/* Image Modal */}
      {selectedEvent && selectedEvent.image && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Event Image</h3>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              <img
                src={selectedEvent.image}
                alt="Event"
                className="w-full h-auto rounded-lg"
              />
              <div className="mt-4 text-sm text-gray-600">
                <p><strong>Society:</strong> {selectedEvent.societyName}</p>
                <p><strong>Type:</strong> {selectedEvent.inletType}</p>
                <p><strong>Time:</strong> {new Date(selectedEvent.timestamp).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};