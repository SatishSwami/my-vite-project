import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { USE_MOCK } from '../services/api';

interface SocketHookReturn {
  socket: Socket | null;
  isConnected: boolean;
  emit: (event: string, data: any) => void;
  on: (event: string, callback: (data: any) => void) => void;
  off: (event: string, callback?: (data: any) => void) => void;
}

export const useSocket = (serverUrl?: string): SocketHookReturn => {
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Don't connect in mock mode
    if (USE_MOCK) {
      return;
    }

    const url = serverUrl || import.meta.env.VITE_API_URL || 'http://localhost:3000';
    
    socketRef.current = io(url, {
      transports: ['websocket', 'polling'],
      timeout: 5000,
    });

    const socket = socketRef.current;

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      setIsConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      setIsConnected(false);
    });

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [serverUrl]);

  const emit = (event: string, data: any) => {
    if (USE_MOCK) {
      console.log('Mock socket emit:', event, data);
      return;
    }
    
    if (socketRef.current?.connected) {
      socketRef.current.emit(event, data);
    } else {
      console.warn('Socket not connected, cannot emit:', event);
    }
  };

  const on = (event: string, callback: (data: any) => void) => {
    if (USE_MOCK) {
      // Simulate events in mock mode
      if (event === 'event:non_compliant') {
        setTimeout(() => {
          callback({
            event_id: 'mock_event_123',
            society_name: 'Mock Society',
            inlet_type: 'wet',
            sensor_data: { moisture: 85, metal_detected: true },
            timestamp: new Date().toISOString()
          });
        }, 2000);
      }
      return;
    }

    if (socketRef.current) {
      socketRef.current.on(event, callback);
    }
  };

  const off = (event: string, callback?: (data: any) => void) => {
    if (USE_MOCK) return;
    
    if (socketRef.current) {
      if (callback) {
        socketRef.current.off(event, callback);
      } else {
        socketRef.current.off(event);
      }
    }
  };

  return {
    socket: socketRef.current,
    isConnected: USE_MOCK ? true : isConnected, // Always show connected in mock mode
    emit,
    on,
    off
  };
};

export default useSocket;