import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, StatCard } from '../components/ui/Card';
import { Chart } from '../components/ui/Chart';
import { 
  Building, 
  Route, 
  AlertTriangle, 
  TrendingUp,
  Clock,
  Recycle,
  Users,
  MapPin,
  QrCode,
  CheckCircle
} from 'lucide-react';
import { mockStats, mockSocieties, mockVisits, mockPenalties, mockEvents } from '../data/mockData';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const penaltyData = [
    { name: 'Green Valley', value: 5, color: 'bg-green-500' },
    { name: 'Sunshine', value: 12, color: 'bg-yellow-500' },
    { name: 'Eco Gardens', value: 2, color: 'bg-green-500' },
    { name: 'Others', value: 28, color: 'bg-red-500' }
  ];

  const collectionData = [
    { name: 'Jan', value: 2.1 },
    { name: 'Feb', value: 2.3 },
    { name: 'Mar', value: 2.0 },
    { name: 'Apr', value: 2.8 },
    { name: 'May', value: 2.5 },
    { name: 'Jun', value: 3.1 }
  ];

  if (user?.role === 'admin') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">System Overview</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Real-time monitoring and management dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <StatCard
            title="Registered Societies"
            value={mockStats.totalSocieties}
            change="+2 new this month"
            changeType="positive"
            icon={<Building className="w-6 h-6" />}
            color="blue"
          />
          <StatCard
            title="Active Collections"
            value={mockStats.activeVisits}
            change="Currently in progress"
            changeType="neutral"
            icon={<Route className="w-6 h-6" />}
            color="green"
          />
          <StatCard
            title="Completed Today"
            value={mockStats.todayCollections}
            change="+15% vs yesterday"
            changeType="positive"
            icon={<Recycle className="w-6 h-6" />}
            color="green"
          />
          <StatCard
            title="Active Penalties"
            value={mockStats.totalPenalties}
            change="-5 resolved this week"
            changeType="positive"
            icon={<AlertTriangle className="w-6 h-6" />}
            color="red"
          />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Monthly Waste Collected</p>
                <p className="text-3xl font-bold text-green-900 mt-2">{mockStats.monthlyWaste} tons</p>
                <p className="text-sm text-green-600 mt-1">+12% from last month</p>
              </div>
              <div className="p-3 bg-green-200 rounded-lg">
                <Recycle className="w-8 h-8 text-green-700" />
              </div>
            </div>
          </Card>
          
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Average Response Time</p>
                <p className="text-3xl font-bold text-blue-900 mt-2">{mockStats.avgResponseTime} min</p>
                <p className="text-sm text-blue-600 mt-1">-3 min improvement</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-lg">
                <Clock className="w-8 h-8 text-blue-700" />
              </div>
            </div>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">System Efficiency</p>
                <p className="text-3xl font-bold text-purple-900 mt-2">94.2%</p>
                <p className="text-sm text-purple-600 mt-1">+2.1% this month</p>
              </div>
              <div className="p-3 bg-purple-200 rounded-lg">
                <TrendingUp className="w-8 h-8 text-purple-700" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <Card title="Penalty Points by Society" subtitle="Current active penalties across societies" className="h-fit">
            <Chart data={penaltyData} type="bar" />
          </Card>
          <Card title="Waste Collection Trend" subtitle="Monthly collection volume in tons" className="h-fit">
            <Chart data={collectionData} type="line" />
          </Card>
        </div>

        {/* Recent Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <Card title="Latest Collection Activities" subtitle="Real-time visit updates" action={
            <button className="text-sm text-green-600 hover:text-green-700 font-medium">
              View All
            </button>
          }>
            <div className="space-y-4">
              {mockVisits.slice(0, 3).map(visit => (
                <div key={visit.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-gray-50 rounded-lg space-y-2 sm:space-y-0">
                  <div>
                    <p className="font-medium text-gray-900 text-sm sm:text-base">{visit.societyName}</p>
                    <p className="text-xs sm:text-sm text-gray-500">Driver: {visit.driverName} • Vehicle: {visit.vehicleId}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      visit.status === 'completed' ? 'bg-green-100 text-green-800' :
                      visit.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {visit.status === 'completed' ? 'Completed' : 
                       visit.status === 'ongoing' ? 'In Progress' : 'Scheduled'}
                    </span>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {new Date(visit.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="System Alerts & Notifications" subtitle="Important system events" action={
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
              2 Critical
            </span>
          }>
            <div className="space-y-4">
              {mockEvents.slice(0, 3).map(event => (
                <div key={event.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-3 h-3 rounded-full ${
                    event.result === 'normal' ? 'bg-green-500' :
                    event.result === 'overflow' ? 'bg-red-500' :
                    'bg-yellow-500'
                  } mt-1 flex-shrink-0`} />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm sm:text-base">{event.societyName}</p>
                    <p className="text-xs sm:text-sm text-gray-500">{event.description}</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        event.result === 'normal' ? 'bg-green-100 text-green-800' :
                        event.result === 'overflow' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {event.result === 'normal' ? 'Normal' :
                         event.result === 'overflow' ? 'Critical' : 'Warning'}
                      </span>
                    <p className="text-xs text-gray-400">
                      {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • 
                      Fill Level: {event.sensorData.fillLevel}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card title="Quick Actions" subtitle="Common administrative tasks">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-center">
              <Building className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-green-700">Add Society</span>
            </button>
            <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-center">
              <Route className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-blue-700">Schedule Visit</span>
            </button>
            <button className="p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors text-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-yellow-700">View Penalties</span>
            </button>
            <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-center">
              <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-purple-700">Generate Report</span>
            </button>
          </div>
        </Card>
      </div>
    );
  }

  if (user?.role === 'driver') {
    const driverVisits = mockVisits.filter(v => v.driverName === 'Tom Wilson');
    
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Driver Dashboard</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Manage your collection routes and visits</p>
        </div>

        {/* Driver Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
          <StatCard
            title="Today's Routes"
            value={driverVisits.length}
            change="2 completed, 1 ongoing"
            changeType="neutral"
            icon={<MapPin className="w-6 h-6" />}
            color="blue"
          />
          <StatCard
            title="Total Collections"
            value="45 kg"
            change="Today's total"
            changeType="positive"
            icon={<Recycle className="w-6 h-6" />}
            color="green"
          />
          <StatCard
            title="Avg. Time per Visit"
            value="32 min"
            change="-5 min from last week"
            changeType="positive"
            icon={<Clock className="w-6 h-6" />}
            color="green"
          />
        </div>

        {/* Today's Routes */}
        <Card title="Today's Collection Schedule" subtitle="Your assigned routes for today">
          <div className="space-y-4">
            {driverVisits.map(visit => (
              <div key={visit.id} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 space-y-2 sm:space-y-0">
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{visit.societyName}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    visit.status === 'completed' ? 'bg-green-100 text-green-800' :
                    visit.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {visit.status}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
                  <div>
                    <p><span className="font-medium">Vehicle:</span> {visit.vehicleId}</p>
                    <p><span className="font-medium">Start Time:</span> {new Date(visit.startTime).toLocaleTimeString()}</p>
                  </div>
                  <div>
                    <p><span className="font-medium">Collected:</span> {visit.wasteCollected} kg</p>
                    {visit.endTime && (
                      <p><span className="font-medium">End Time:</span> {new Date(visit.endTime).toLocaleTimeString()}</p>
                    )}
                  </div>
                </div>
                {visit.status === 'ongoing' && (
                  <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm touch-manipulation">
                      Mark Complete
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm touch-manipulation">
                      <QrCode className="w-4 h-4 mr-2 inline" />
                      Scan QR
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // Society Dashboard
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Society Dashboard</h1>
        <p className="text-sm sm:text-base text-gray-600 mt-1">Track your waste collection and penalties</p>
      </div>

      {/* Society Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
        <StatCard
          title="Penalty Points"
          value={mockSocieties[0].penaltyPoints}
          change="No new penalties this week"
          changeType="positive"
          icon={<AlertTriangle className="w-6 h-6" />}
          color="yellow"
        />
        <StatCard
          title="Last Collection"
          value="2 days ago"
          change="Next: Tomorrow"
          changeType="neutral"
          icon={<Recycle className="w-6 h-6" />}
          color="green"
        />
        <StatCard
          title="Compliance Rate"
          value="92%"
          change="+3% this month"
          changeType="positive"
          icon={<CheckCircle className="w-6 h-6" />}
          color="green"
        />
      </div>

      {/* QR Code Section */}
      <Card title="Society QR Code" subtitle="Use this QR code for waste collection verification">
        <div className="flex items-center justify-center p-4 sm:p-8">
          <div className="w-32 h-32 sm:w-48 sm:h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <QrCode className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-gray-400 mb-2" />
              <p className="text-xs sm:text-sm text-gray-500">QR Code: {mockSocieties[0].qrCode}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Recent Collections */}
      <Card title="Recent Collections" subtitle="Your waste collection history">
        <div className="space-y-4">
          {mockEvents.map(event => (
            <div key={event.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg space-y-2 sm:space-y-0">
              <div>
                <p className="font-medium text-gray-900 text-sm sm:text-base">{event.inletType}</p>
                <p className="text-xs sm:text-sm text-gray-500">
                  Fill Level: {event.sensorData.fillLevel}% | Temp: {event.sensorData.temperature}°C
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(event.timestamp).toLocaleString()}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                event.result === 'normal' ? 'bg-green-100 text-green-800' :
                event.result === 'overflow' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {event.result.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};