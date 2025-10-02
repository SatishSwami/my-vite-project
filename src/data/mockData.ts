import { Society, Visit, Event, Penalty, Notification, User } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'John Admin',
  email: 'admin@wastesystem.com',
  role: 'admin',
  avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
};

export const mockSocieties: Society[] = [
  {
    id: '1',
    name: 'Green Valley Apartments',
    address: '123 Eco Street, Green City, GC 12345',
    qrCode: 'QR001',
    penaltyPoints: 5,
    contactPerson: 'Sarah Johnson',
    phone: '+1 234-567-8901',
    lastCollection: '2024-01-15',
    status: 'active',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: '2',
    name: 'Sunshine Residency',
    address: '456 Solar Avenue, Bright Town, BT 67890',
    qrCode: 'QR002',
    penaltyPoints: 12,
    contactPerson: 'Mike Chen',
    phone: '+1 234-567-8902',
    lastCollection: '2024-01-14',
    status: 'active',
    image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: '3',
    name: 'Eco Gardens',
    address: '789 Nature Lane, Earth City, EC 54321',
    qrCode: 'QR003',
    penaltyPoints: 2,
    contactPerson: 'Lisa Wang',
    phone: '+1 234-567-8903',
    lastCollection: '2024-01-16',
    status: 'active',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

export const mockVisits: Visit[] = [
  {
    id: '1',
    vehicleId: 'WM001',
    societyId: '1',
    societyName: 'Green Valley Apartments',
    driverName: 'Tom Wilson',
    status: 'ongoing',
    startTime: '2024-01-16T09:00:00Z',
    wasteCollected: 0,
    gpsPoints: [
      { lat: 40.7128, lng: -74.0060, timestamp: '2024-01-16T09:00:00Z' }
    ]
  },
  {
    id: '2',
    vehicleId: 'WM002',
    societyId: '2',
    societyName: 'Sunshine Residency',
    driverName: 'Alex Rodriguez',
    status: 'completed',
    startTime: '2024-01-16T08:00:00Z',
    endTime: '2024-01-16T08:45:00Z',
    wasteCollected: 45,
    gpsPoints: [
      { lat: 40.7589, lng: -73.9851, timestamp: '2024-01-16T08:00:00Z' },
      { lat: 40.7589, lng: -73.9851, timestamp: '2024-01-16T08:45:00Z' }
    ]
  },
  {
    id: '3',
    vehicleId: 'WM001',
    societyId: '3',
    societyName: 'Eco Gardens',
    driverName: 'Tom Wilson',
    status: 'pending',
    startTime: '2024-01-16T10:30:00Z',
    wasteCollected: 0,
    gpsPoints: []
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    timestamp: '2024-01-16T08:30:00Z',
    societyId: '1',
    societyName: 'Green Valley Apartments',
    inletType: 'Organic Waste',
    sensorData: {
      fillLevel: 85,
      temperature: 24,
      humidity: 60
    },
    result: 'normal',
    description: 'Regular waste collection completed',
    image: 'https://images.pexels.com/photos/302776/pexels-photo-302776.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: '2',
    timestamp: '2024-01-16T07:15:00Z',
    societyId: '2',
    societyName: 'Sunshine Residency',
    inletType: 'Recyclable Waste',
    sensorData: {
      fillLevel: 95,
      temperature: 22,
      humidity: 55
    },
    result: 'overflow',
    description: 'Bin overflow detected, immediate attention required',
    image: 'https://images.pexels.com/photos/3735196/pexels-photo-3735196.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

export const mockPenalties: Penalty[] = [
  {
    id: '1',
    societyId: '1',
    societyName: 'Green Valley Apartments',
    points: 5,
    reason: 'Improper Waste Segregation',
    date: '2024-01-15',
    status: 'active',
    description: 'Mixed organic and plastic waste found in organic bin'
  },
  {
    id: '2',
    societyId: '2',
    societyName: 'Sunshine Residency',
    points: 7,
    reason: 'Missed Collection Schedule',
    date: '2024-01-14',
    status: 'active',
    description: 'Failed to present bins at designated time'
  },
  {
    id: '3',
    societyId: '2',
    societyName: 'Sunshine Residency',
    points: 5,
    reason: 'Unauthorized Dumping',
    date: '2024-01-12',
    status: 'resolved',
    description: 'Construction debris found in regular waste bin'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Overflow Alert',
    message: 'Bin overflow detected at Sunshine Residency',
    type: 'error',
    timestamp: '2024-01-16T07:15:00Z',
    read: false
  },
  {
    id: '2',
    title: 'Collection Complete',
    message: 'Waste collection completed at Green Valley Apartments',
    type: 'success',
    timestamp: '2024-01-16T08:30:00Z',
    read: true
  },
  {
    id: '3',
    title: 'Penalty Added',
    message: 'New penalty assigned to Sunshine Residency',
    type: 'warning',
    timestamp: '2024-01-15T10:00:00Z',
    read: false
  }
];

export const mockStats = {
  totalSocieties: 25,
  activeVisits: 3,
  todayCollections: 12,
  totalPenalties: 47,
  monthlyWaste: 2.8, // in tons
  avgResponseTime: 15 // in minutes
};