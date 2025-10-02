export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'driver' | 'society';
  avatar?: string;
}

export interface Society {
  id: string;
  name: string;
  address: string;
  qrCode: string;
  penaltyPoints: number;
  image?: string;
  contactPerson: string;
  phone: string;
  lastCollection: string;
  status: 'active' | 'inactive';
}

export interface Visit {
  id: string;
  vehicleId: string;
  societyId: string;
  societyName: string;
  driverName: string;
  status: 'ongoing' | 'completed' | 'pending';
  startTime: string;
  endTime?: string;
  gpsPoints: Array<{ lat: number; lng: number; timestamp: string }>;
  wasteCollected: number;
}

export interface Event {
  id: string;
  timestamp: string;
  societyId: string;
  societyName: string;
  inletType: string;
  sensorData: {
    fillLevel: number;
    temperature: number;
    humidity: number;
  };
  image?: string;
  result: 'normal' | 'overflow' | 'maintenance_required';
  description: string;
}

export interface Penalty {
  id: string;
  societyId: string;
  societyName: string;
  points: number;
  reason: string;
  date: string;
  status: 'active' | 'resolved';
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}