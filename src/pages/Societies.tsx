import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  MapPin, 
  Phone, 
  AlertTriangle,
  CheckCircle,
  User
} from 'lucide-react';
import { mockSocieties } from '../data/mockData';
import { Society } from '../types';

export const Societies: React.FC = () => {
  const [societies, setSocieties] = useState<Society[]>(mockSocieties);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSociety, setEditingSociety] = useState<Society | null>(null);

  const filteredSocieties = societies.filter(society => {
    const matchesSearch = society.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         society.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || society.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddSociety = (societyData: Partial<Society>) => {
    const newSociety: Society = {
      id: Date.now().toString(),
      name: societyData.name || '',
      address: societyData.address || '',
      qrCode: `QR${Date.now()}`,
      penaltyPoints: 0,
      contactPerson: societyData.contactPerson || '',
      phone: societyData.phone || '',
      lastCollection: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    setSocieties([...societies, newSociety]);
    setShowAddModal(false);
  };

  const handleEditSociety = (societyData: Partial<Society>) => {
    if (!editingSociety) return;
    
    setSocieties(societies.map(society => 
      society.id === editingSociety.id 
        ? { ...society, ...societyData }
        : society
    ));
    setEditingSociety(null);
  };

  const handleDeleteSociety = (id: string) => {
    if (window.confirm('Are you sure you want to delete this society?')) {
      setSocieties(societies.filter(society => society.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Society Management</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Manage registered societies and their information</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base touch-manipulation"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Society</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search societies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base touch-manipulation"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm touch-manipulation"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Societies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredSocieties.map(society => (
          <Card key={society.id} className="hover:shadow-md transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">{society.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      society.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {society.status}
                    </span>
                    <span className="text-xs text-gray-500">QR: {society.qrCode}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setEditingSociety(society)}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors touch-manipulation"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteSociety(society.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors touch-manipulation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Society Image */}
              {society.image && (
                <div className="w-full h-24 sm:h-32 bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    src={society.image} 
                    alt={society.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Details */}
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                  <span className="text-gray-600 line-clamp-2">{society.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{society.contactPerson}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{society.phone}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  <span className="text-xs sm:text-sm font-medium text-gray-900">
                    {society.penaltyPoints} penalties
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Last Collection</p>
                  <p className="text-xs sm:text-sm font-medium text-gray-900">
                    {new Date(society.lastCollection).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || editingSociety) && (
        <SocietyModal
          society={editingSociety}
          onSave={editingSociety ? handleEditSociety : handleAddSociety}
          onClose={() => {
            setShowAddModal(false);
            setEditingSociety(null);
          }}
        />
      )}
    </div>
  );
};

// Society Modal Component
const SocietyModal: React.FC<{
  society?: Society | null;
  onSave: (data: Partial<Society>) => void;
  onClose: () => void;
}> = ({ society, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: society?.name || '',
    address: society?.address || '',
    contactPerson: society?.contactPerson || '',
    phone: society?.phone || '',
    status: society?.status || 'active'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {society ? 'Edit Society' : 'Add New Society'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Society Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Person
              </label>
              <input
                type="text"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="submit"
                className="flex-1 py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                {society ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};