// src/pages/Countries.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ExportModal from '../components/ExportModal';
import { ToastContainer } from '../components/Toast';
import useToast from '../hooks/useToast';
import exportService from '../services/export.service';
import {
  Globe, Plus, Edit2, Trash2, Search, Download, Upload,
  Flag, MapPin, Users, Wifi, Server, Activity,
  ChevronDown, ChevronUp, X, CheckCircle, AlertCircle,
  RefreshCw, Filter, Eye, Clock
} from 'lucide-react';

const CountriesPage = () => {
  const { darkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showAddCountry, setShowAddCountry] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const { toasts, removeToast, showSuccess, showError, showInfo } = useToast();

  // Countries data
  const [countries, setCountries] = useState([
    {
      id: 1,
      name: 'Cambodia',
      code: 'KH',
      dialCode: '+855',
      flag: '🇰🇭',
      capital: 'Phnom Penh',
      region: 'Southeast Asia',
      timezone: 'Asia/Phnom Penh',
      status: 'active',
      connections: 147,
      devices: 234,
      bandwidth: '2.5 Gbps',
      ispCount: 12,
      activeSites: 24,
      createdDate: '2024-01-15',
      lastUpdated: '2026-05-04',
      description: 'Main operational hub with extensive network coverage'
    },
    {
      id: 2,
      name: 'Thailand',
      code: 'TH',
      dialCode: '+66',
      flag: '🇹🇭',
      capital: 'Bangkok',
      region: 'Southeast Asia',
      timezone: 'Asia/Bangkok',
      status: 'active',
      connections: 98,
      devices: 156,
      bandwidth: '1.8 Gbps',
      ispCount: 8,
      activeSites: 15,
      createdDate: '2024-02-20',
      lastUpdated: '2026-05-04',
      description: 'Regional data center and network operations'
    },
    {
      id: 3,
      name: 'Vietnam',
      code: 'VN',
      dialCode: '+84',
      flag: '🇻🇳',
      capital: 'Hanoi',
      region: 'Southeast Asia',
      timezone: 'Asia/Ho_Chi_Minh',
      status: 'active',
      connections: 76,
      devices: 112,
      bandwidth: '1.2 Gbps',
      ispCount: 6,
      activeSites: 11,
      createdDate: '2024-03-10',
      lastUpdated: '2026-05-04',
      description: 'Expanding network infrastructure'
    },
    {
      id: 4,
      name: 'Indonesia',
      code: 'ID',
      dialCode: '+62',
      flag: '🇮🇩',
      capital: 'Jakarta',
      region: 'Southeast Asia',
      timezone: 'Asia/Jakarta',
      status: 'active',
      connections: 112,
      devices: 178,
      bandwidth: '2.1 Gbps',
      ispCount: 10,
      activeSites: 18,
      createdDate: '2024-02-01',
      lastUpdated: '2026-05-04',
      description: 'Major network hub in the region'
    },
    {
      id: 5,
      name: 'Singapore',
      code: 'SG',
      dialCode: '+65',
      flag: '🇸🇬',
      capital: 'Singapore',
      region: 'Southeast Asia',
      timezone: 'Asia/Singapore',
      status: 'active',
      connections: 89,
      devices: 134,
      bandwidth: '3.2 Gbps',
      ispCount: 9,
      activeSites: 13,
      createdDate: '2024-01-25',
      lastUpdated: '2026-05-04',
      description: 'Primary international gateway'
    },
    {
      id: 6,
      name: 'Malaysia',
      code: 'MY',
      dialCode: '+60',
      flag: '🇲🇾',
      capital: 'Kuala Lumpur',
      region: 'Southeast Asia',
      timezone: 'Asia/Kuala_Lumpur',
      status: 'inactive',
      connections: 34,
      devices: 56,
      bandwidth: '0.5 Gbps',
      ispCount: 3,
      activeSites: 5,
      createdDate: '2024-04-15',
      lastUpdated: '2026-05-01',
      description: 'Planned expansion - coming soon'
    }
  ]);

  // Stats cards
  const statsCards = [
    { label: 'Total Countries', value: countries.length, icon: Globe, color: '#3b82f6', change: '+2' },
    { label: 'Active Countries', value: countries.filter(c => c.status === 'active').length, icon: CheckCircle, color: '#10b981', change: '+1' },
    { label: 'Total Connections', value: countries.reduce((sum, c) => sum + c.connections, 0), icon: Wifi, color: '#8b5cf6', change: '+15%' },
    { label: 'Total Devices', value: countries.reduce((sum, c) => sum + c.devices, 0), icon: Server, color: '#f59e0b', change: '+8%' },
    { label: 'Total Bandwidth', value: '11.3', unit: 'Gbps', icon: Activity, color: '#06b6d4', change: '+22%' },
  ];

  // Prepare export data
  const exportData = countries.map(country => ({
    'Country Name': country.name,
    'Code': country.code,
    'Dial Code': country.dialCode,
    'Capital': country.capital,
    'Region': country.region,
    'Time Zone': country.timezone,
    'Status': country.status,
    'Connections': country.connections,
    'Devices': country.devices,
    'Bandwidth': country.bandwidth,
    'ISP Count': country.ispCount,
    'Active Sites': country.activeSites,
    'Created Date': country.createdDate,
    'Last Updated': country.lastUpdated,
    'Description': country.description
  }));

  const handleAddCountry = () => setShowAddCountry(true);
  const handleEditCountry = (country) => {
    setSelectedCountry(country);
    setShowAddCountry(true);
  };
  const handleDeleteCountry = (country) => {
    setSelectedCountry(country);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setCountries(countries.filter(c => c.id !== selectedCountry.id));
    setShowDeleteConfirm(false);
    setSelectedCountry(null);
    showSuccess(`${selectedCountry?.name} deleted successfully`);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showSuccess('Countries data refreshed successfully!');
    }, 1000);
  };

  const handleExport = async (exportConfig) => {
    const { format, data, filename } = exportConfig;
    
    try {
      let result;
      
      switch (format) {
        case 'csv':
          result = await exportService.exportToCSV(data, filename);
          break;
        case 'excel':
          result = await exportService.exportToExcel(data, filename);
          break;
        case 'json':
          result = await exportService.exportToJSON(data, filename);
          break;
        default:
          result = { success: false, message: 'Unsupported format' };
      }
      
      if (result.success) {
        showSuccess(result.message);
      } else {
        showError(result.message);
      }
    } catch (error) {
      showError('Export failed: ' + error.message);
    }
  };

  const handleExportClick = () => {
    setShowExportModal(true);
  };

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.capital.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const ThemeStyles = {
    background: darkMode ? '#0f172a' : '#f8fafc',
    cardBg: darkMode ? '#1e293b' : '#ffffff',
    borderColor: darkMode ? '#334155' : '#e2e8f0',
    textPrimary: darkMode ? '#f1f5f9' : '#1e293b',
    textSecondary: darkMode ? '#94a3b8' : '#64748b',
    inputBg: darkMode ? '#334155' : '#ffffff',
    inputBorder: darkMode ? '#475569' : '#cbd5e1',
  };

  const StatCard = ({ stat, index }) => (
    <div 
      className="rounded-xl p-4 border transition-all duration-300"
      style={{ 
        backgroundColor: ThemeStyles.cardBg, 
        borderColor: ThemeStyles.borderColor,
        animation: `scaleIn 0.4s ease-out ${index * 0.1}s both`
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
          <stat.icon size={20} style={{ color: stat.color }} />
        </div>
        {stat.change && (
          <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
            +{stat.change}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>
          {stat.value}{stat.unit && <span className="text-sm font-normal ml-1" style={{ color: ThemeStyles.textSecondary }}>{stat.unit}</span>}
        </p>
        <p className="text-sm mt-1" style={{ color: ThemeStyles.textSecondary }}>{stat.label}</p>
      </div>
    </div>
  );

  const AddCountryModal = () => {
    const [formData, setFormData] = useState({
      name: '',
      code: '',
      dialCode: '',
      capital: '',
      region: 'Southeast Asia',
      timezone: 'Asia/Phnom_Penh',
      status: 'active',
      description: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const newCountry = {
        id: countries.length + 1,
        ...formData,
        flag: getFlagEmoji(formData.code),
        connections: 0,
        devices: 0,
        bandwidth: '0 Gbps',
        ispCount: 0,
        activeSites: 0,
        createdDate: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setCountries([...countries, newCountry]);
      setShowAddCountry(false);
      showSuccess(`${formData.name} added successfully`);
    };

    const getFlagEmoji = (countryCode) => {
      const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt());
      return String.fromCodePoint(...codePoints);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
        <div className="rounded-2xl w-full max-w-md shadow-2xl animate-slideUp" style={{ backgroundColor: ThemeStyles.cardBg }}>
          <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: ThemeStyles.borderColor }}>
            <h3 className="text-xl font-bold" style={{ color: ThemeStyles.textPrimary }}>
              {selectedCountry ? 'Edit Country' : 'Add New Country'}
            </h3>
            <button onClick={() => { setShowAddCountry(false); setSelectedCountry(null); }} className="p-1 rounded-lg transition-all duration-200">
              <X size={20} style={{ color: ThemeStyles.textSecondary }} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Country Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                style={{
                  backgroundColor: ThemeStyles.inputBg,
                  borderColor: ThemeStyles.inputBorder,
                  color: ThemeStyles.textPrimary
                }}
                placeholder="e.g., Cambodia"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Country Code</label>
                <input
                  type="text"
                  required
                  maxLength="2"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    borderColor: ThemeStyles.inputBorder,
                    color: ThemeStyles.textPrimary
                  }}
                  placeholder="KH"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Dial Code</label>
                <input
                  type="text"
                  required
                  value={formData.dialCode}
                  onChange={(e) => setFormData({ ...formData, dialCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    borderColor: ThemeStyles.inputBorder,
                    color: ThemeStyles.textPrimary
                  }}
                  placeholder="+855"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Capital</label>
              <input
                type="text"
                required
                value={formData.capital}
                onChange={(e) => setFormData({ ...formData, capital: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                style={{
                  backgroundColor: ThemeStyles.inputBg,
                  borderColor: ThemeStyles.inputBorder,
                  color: ThemeStyles.textPrimary
                }}
                placeholder="Phnom Penh"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Region</label>
                <select
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    borderColor: ThemeStyles.inputBorder,
                    color: ThemeStyles.textPrimary
                  }}
                >
                  <option>Southeast Asia</option>
                  <option>East Asia</option>
                  <option>South Asia</option>
                  <option>Europe</option>
                  <option>North America</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    borderColor: ThemeStyles.inputBorder,
                    color: ThemeStyles.textPrimary
                  }}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                style={{
                  backgroundColor: ThemeStyles.inputBg,
                  borderColor: ThemeStyles.inputBorder,
                  color: ThemeStyles.textPrimary
                }}
                placeholder="Additional information about the country..."
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium">
                {selectedCountry ? 'Update' : 'Create'} Country
              </button>
              <button type="button" onClick={() => { setShowAddCountry(false); setSelectedCountry(null); }} className="flex-1 px-4 py-2 border rounded-lg transition-all duration-200 font-medium"
                style={{ borderColor: ThemeStyles.borderColor, color: ThemeStyles.textSecondary }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const DeleteConfirmModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="rounded-2xl w-full max-w-md shadow-2xl animate-slideUp" style={{ backgroundColor: ThemeStyles.cardBg }}>
        <div className="p-6">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
              <AlertCircle size={24} className="text-red-600 dark:text-red-400" />
            </div>
          </div>
          <h3 className="text-lg font-bold text-center mb-2" style={{ color: ThemeStyles.textPrimary }}>Delete Country</h3>
          <p className="text-center text-sm mb-6" style={{ color: ThemeStyles.textSecondary }}>
            Are you sure you want to delete "{selectedCountry?.name}"? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <button onClick={confirmDelete} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium">
              Delete
            </button>
            <button onClick={() => { setShowDeleteConfirm(false); setSelectedCountry(null); }} className="flex-1 px-4 py-2 border rounded-lg transition-all duration-200 font-medium"
              style={{ borderColor: ThemeStyles.borderColor, color: ThemeStyles.textSecondary }}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ backgroundColor: ThemeStyles.background, minHeight: '100vh' }} className="p-6 transition-colors duration-300">
      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
        data={exportData}
        title="Export Countries Data"
        options={{
          formats: [
            { id: 'csv', label: 'CSV', icon: 'FileText', description: 'Comma separated values' },
            { id: 'excel', label: 'Excel', icon: 'FileSpreadsheet', description: 'Microsoft Excel format' },
            { id: 'json', label: 'JSON', icon: 'FileJson', description: 'JavaScript Object Notation' },
          ],
          filename: `countries_export_${new Date().toISOString().split('T')[0]}`
        }}
      />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="animate-slideInRight">
            <h1 className="text-2xl font-bold transition-colors duration-300" style={{ color: ThemeStyles.textPrimary }}>
              🌍 Countries Management
            </h1>
            <p className="text-sm mt-1 transition-colors duration-300" style={{ color: ThemeStyles.textSecondary }}>
              Manage countries, view statistics, and configure regional settings
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleRefresh}
              className="p-2 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                border: `1px solid ${ThemeStyles.borderColor}`,
              }}
            >
              <RefreshCw size={18} className={isRefreshing ? 'animate-spin' : ''} style={{ color: ThemeStyles.textSecondary }} />
            </button>
            <button
              onClick={handleExportClick}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 flex items-center gap-2 shadow-sm"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              onClick={handleAddCountry}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-2 shadow-sm"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Add Country</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {statsCards.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
            <input
              type="text"
              placeholder="Search countries by name, code, or capital..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                border: `1px solid ${ThemeStyles.borderColor}`,
                color: ThemeStyles.textPrimary
              }}
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                border: `1px solid ${ThemeStyles.borderColor}`,
                color: ThemeStyles.textSecondary
              }}
            >
              <Filter size={16} />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="rounded-xl border p-4 transition-all duration-300 animate-slideUp"
            style={{ backgroundColor: ThemeStyles.cardBg, borderColor: ThemeStyles.borderColor }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Status</label>
                <select className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}>
                  <option>All</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Region</label>
                <select className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}>
                  <option>All Regions</option>
                  <option>Southeast Asia</option>
                  <option>East Asia</option>
                  <option>South Asia</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Sort By</label>
                <select className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}>
                  <option>Name (A-Z)</option>
                  <option>Name (Z-A)</option>
                  <option>Connections (High-Low)</option>
                  <option>Devices (High-Low)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Countries Table */}
        <div className="rounded-xl border overflow-hidden transition-all duration-300"
          style={{ backgroundColor: ThemeStyles.cardBg, borderColor: ThemeStyles.borderColor }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b" style={{ backgroundColor: `${ThemeStyles.borderColor}20`, borderColor: ThemeStyles.borderColor }}>
                <tr>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Flag</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Country</th>
                  <th className="text-left p-3 text-xs font-medium hidden md:table-cell" style={{ color: ThemeStyles.textSecondary }}>Code</th>
                  <th className="text-left p-3 text-xs font-medium hidden lg:table-cell" style={{ color: ThemeStyles.textSecondary }}>Capital</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Connections</th>
                  <th className="text-left p-3 text-xs font-medium hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>Devices</th>
                  <th className="text-left p-3 text-xs font-medium hidden xl:table-cell" style={{ color: ThemeStyles.textSecondary }}>Bandwidth</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Status</th>
                  <th className="text-center p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: ThemeStyles.borderColor }}>
                {filteredCountries.map((country, index) => (
                  <tr key={country.id} className="transition-all duration-200 hover:bg-opacity-50"
                    style={{ animation: `slideUp 0.4s ease-out ${index * 0.05}s both` }}>
                    <td className="p-3 text-2xl">{country.flag}</td>
                    <td className="p-3">
                      <div>
                        <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>{country.name}</p>
                        <p className="text-xs hidden sm:block" style={{ color: ThemeStyles.textSecondary }}>{country.timezone}</p>
                      </div>
                    </td>
                    <td className="p-3 text-sm hidden md:table-cell" style={{ color: ThemeStyles.textSecondary }}>{country.code}</td>
                    <td className="p-3 text-sm hidden lg:table-cell" style={{ color: ThemeStyles.textSecondary }}>{country.capital}</td>
                    <td className="p-3 text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>{country.connections}</td>
                    <td className="p-3 text-sm hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>{country.devices}</td>
                    <td className="p-3 text-sm hidden xl:table-cell" style={{ color: ThemeStyles.textSecondary }}>{country.bandwidth}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        country.status === 'active'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}>
                        {country.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEditCountry(country)}
                          className="p-1 rounded-lg transition-all duration-200"
                          style={{ color: ThemeStyles.textSecondary }}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteCountry(country)}
                          className="p-1 rounded-lg transition-all duration-200"
                          style={{ color: '#ef4444' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* No Results */}
        {filteredCountries.length === 0 && (
          <div className="text-center py-12">
            <Globe size={48} className="mx-auto mb-4" style={{ color: ThemeStyles.textSecondary }} />
            <h3 className="text-lg font-medium mb-1" style={{ color: ThemeStyles.textPrimary }}>No countries found</h3>
            <p className="text-sm" style={{ color: ThemeStyles.textSecondary }}>
              Try adjusting your search or add a new country
            </p>
          </div>
        )}
      </div>

      {showAddCountry && <AddCountryModal />}
      {showDeleteConfirm && <DeleteConfirmModal />}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
        .animate-slideUp { animation: slideUp 0.4s ease-out forwards; opacity: 0; }
        .animate-slideInRight { animation: slideInRight 0.5s ease-out forwards; opacity: 0; }
        .animate-scaleIn { animation: scaleIn 0.4s ease-out forwards; opacity: 0; }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default CountriesPage;