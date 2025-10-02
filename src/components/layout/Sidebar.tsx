import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building, 
  Route, 
  Activity, 
  AlertTriangle, 
  QrCode,
  Settings,
  Recycle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const adminNavItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/societies', icon: Building, label: 'Societies' },
    { to: '/visits', icon: Route, label: 'Visits' },
    { to: '/events', icon: Activity, label: 'Events' },
    { to: '/penalties', icon: AlertTriangle, label: 'Penalties' },
    { to: '/qr-scanner', icon: QrCode, label: 'QR Scanner' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  const driverNavItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/visits', icon: Route, label: 'My Routes' },
    { to: '/qr-scanner', icon: QrCode, label: 'QR Scanner' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  const societyNavItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/penalties', icon: AlertTriangle, label: 'My Penalties' },
    { to: '/events', icon: Activity, label: 'Collection History' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  const getNavItems = () => {
    switch (user?.role) {
      case 'driver':
        return driverNavItems;
      case 'society':
        return societyNavItems;
      default:
        return adminNavItems;
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-sm border-r border-gray-200 
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-4 sm:p-6">
          <div className="flex items-center space-x-2">
            <img 
              src="/NirmalNigraniLogo_V2.png" 
              alt="Nirmal Nigrani" 
             className="h-14"
            />
          </div>
        </div>

        <nav className="px-3 sm:px-4 pb-6">
          <ul className="space-y-1 sm:space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => onClose()}
                    className={({ isActive }) =>
                      `flex items-center space-x-3 px-3 sm:px-4 py-3 sm:py-3 rounded-lg transition-colors touch-manipulation ${
                        isActive
                          ? 'bg-green-50 text-green-700 border-r-2 border-green-600'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium text-sm sm:text-base">{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
};