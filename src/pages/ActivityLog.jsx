// src/pages/ActivityLog.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ExportModal from '../components/ExportModal';
import { ToastContainer } from '../components/Toast';
import useToast from '../hooks/useToast';
import exportService from '../services/export.service';
import { 
  Activity, Clock, Filter, X, Download, FileText, FileSpreadsheet,
  User, MapPin, RefreshCw, Calendar, Search, ChevronDown, ChevronUp
} from 'lucide-react';

const ActivityLog = () => {
  const { darkMode } = useTheme();
  const [selectedAction, setSelectedAction] = useState('all');
  const [selectedUser, setSelectedUser] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});
  const [showExportModal, setShowExportModal] = useState(false);
  const { toasts, removeToast, showSuccess, showError, showInfo } = useToast();

  const toggleCardExpand = (id) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const activities = [
    {
      id: 1,
      type: 'updated',
      changes: 2,
      timestamp: '2026-04-30T15:49:00',
      formattedDate: 'Apr 30, 2026 - 03:49 PM',
      deviceName: '20FBD_09F_MA_Room_B',
      deviceId: 'SPPT.123520',
      user: 'piseth',
      ipAddress: '175.100.10.186',
      changesList: [
        { field: 'Bandwidth Package', oldValue: '40', newValue: '60' },
        { field: 'Connection Notes', oldValue: 'Change to Ip indo and upgrade from 25M to 40M /28/04/2026', newValue: 'Change to Ip indo and upgrade from 25M to 60M /28/04/2026' }
      ]
    },
    {
      id: 2,
      type: 'updated',
      changes: 2,
      timestamp: '2026-04-30T15:49:00',
      formattedDate: 'Apr 30, 2026 - 03:49 PM',
      deviceName: '20FBD_09F_MA_Room_A',
      deviceId: 'SPPT.123519',
      user: 'piseth',
      ipAddress: '175.100.10.186',
      changesList: [
        { field: 'Bandwidth Package', oldValue: '40', newValue: '60' },
        { field: 'Connection Notes', oldValue: 'Change IP Indo and upgrade from 20M to 40M / 28.04.2026', newValue: 'Change IP Indo and upgrade from 20M to 60M / 28.04.2026' }
      ]
    },
    {
      id: 3,
      type: 'updated',
      changes: 2,
      timestamp: '2026-04-28T23:47:00',
      formattedDate: 'Apr 28, 2026 - 11:47 PM',
      deviceName: '20FBD_09F_MA_Room_C',
      deviceId: 'SPPT.123521',
      user: 'piseth',
      ipAddress: '172.16.39.1',
      changesList: [
        { field: 'Bandwidth Package', oldValue: '20', newValue: '40' },
        { field: 'Real Bandwidth', oldValue: '25', newValue: '45' }
      ]
    },
    {
      id: 4,
      type: 'updated',
      changes: 3,
      timestamp: '2026-04-28T23:47:00',
      formattedDate: 'Apr 28, 2026 - 11:47 PM',
      deviceName: '20FBD_09F_MA_Room_C',
      deviceId: 'SPPT.123521',
      user: 'piseth',
      ipAddress: '172.16.39.1',
      changesList: [
        { field: 'Public IP', oldValue: '115.31.185.100', newValue: '168.110.192.253' },
        { field: 'Country', oldValue: 'Thailand', newValue: 'Indonesia' },
        { field: 'Connection Notes', oldValue: 'upgrade speed to 15M at 11/07/2025', newValue: 'upgrade speed to 15M at 11/07/2025 Change to Ip indo and upgrade from 20M to 40M /28/04/2026' }
      ]
    },
    {
      id: 5,
      type: 'updated',
      changes: 5,
      timestamp: '2026-04-28T23:46:00',
      formattedDate: 'Apr 28, 2026 - 11:46 PM',
      deviceName: '20FBD_09F_MA_Room_B',
      deviceId: 'SPPT.123520',
      user: 'piseth',
      ipAddress: '172.16.39.1',
      changesList: [
        { field: 'Public IP', oldValue: '115.31.185.99', newValue: '168.110.208.76' },
        { field: 'Bandwidth Package', oldValue: '25', newValue: '40' },
        { field: 'Real Bandwidth', oldValue: '27', newValue: '42' },
        { field: 'Country', oldValue: 'Thailand', newValue: 'Indonesia' },
        { field: 'Connection Notes', oldValue: '', newValue: 'Change to Ip indo and upgrade from 25M to 40M /28/04/2026' }
      ]
    }
  ];

  const users = ['all', 'piseth', 'boroth', 'sokha', 'dara'];
  const actions = ['all', 'updated', 'created', 'deleted', 'exported'];

  // Filter activities based on all criteria including date range
  const filteredActivities = activities.filter(activity => {
    // Filter by action type
    if (selectedAction !== 'all' && activity.type !== selectedAction) return false;
    
    // Filter by user
    if (selectedUser !== 'all' && activity.user !== selectedUser) return false;
    
    // Filter by search term
    if (searchTerm && !activity.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !activity.deviceId.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    
    // Filter by date range
    if (startDate || endDate) {
      const activityDate = new Date(activity.timestamp);
      
      if (startDate) {
        const startDateTime = new Date(startDate);
        startDateTime.setHours(0, 0, 0, 0);
        if (activityDate < startDateTime) return false;
      }
      
      if (endDate) {
        const endDateTime = new Date(endDate);
        endDateTime.setHours(23, 59, 59, 999);
        if (activityDate > endDateTime) return false;
      }
    }
    
    return true;
  });

  // Prepare export data
  const exportData = filteredActivities.map(activity => ({
    'Action Type': activity.type,
    'Changes Count': activity.changes,
    'Timestamp': activity.formattedDate,
    'Device Name': activity.deviceName,
    'Device ID': activity.deviceId,
    'User': activity.user,
    'IP Address': activity.ipAddress,
    'Changes': activity.changesList.map(c => `${c.field}: ${c.oldValue} → ${c.newValue}`).join('; ')
  }));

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
    if (filteredActivities.length === 0) {
      showError('No data to export');
      return;
    }
    setShowExportModal(true);
  };

  const handleFilter = () => {
    const filterCount = filteredActivities.length;
    showInfo(`Found ${filterCount} activities matching your filters`);
  };

  const handleClear = () => {
    setSelectedAction('all');
    setSelectedUser('all');
    setStartDate('');
    setEndDate('');
    setSearchTerm('');
    showInfo('All filters cleared');
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showSuccess('Activity log refreshed successfully!');
    }, 1000);
  };

  // Theme styles
  const theme = {
    background: darkMode ? '#0f172a' : '#f8fafc',
    cardBg: darkMode ? '#1e293b' : '#ffffff',
    borderColor: darkMode ? '#334155' : '#e2e8f0',
    textPrimary: darkMode ? '#f1f5f9' : '#1e293b',
    textSecondary: darkMode ? '#94a3b8' : '#64748b',
    inputBg: darkMode ? '#334155' : '#ffffff',
    inputBorder: darkMode ? '#475569' : '#cbd5e1',
    hoverBg: darkMode ? '#334155' : '#f1f5f9',
  };

  return (
    <div 
      style={{ 
        backgroundColor: theme.background, 
        minHeight: '100vh',
        transition: 'background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }} 
      className="p-6"
    >
      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
        data={exportData}
        title="Export Activity Log"
        options={{
          formats: [
            { id: 'csv', label: 'CSV', icon: 'FileText', description: 'Comma separated values' },
            { id: 'excel', label: 'Excel', icon: 'FileSpreadsheet', description: 'Microsoft Excel format' },
            { id: 'json', label: 'JSON', icon: 'FileJson', description: 'JavaScript Object Notation' },
          ],
          filename: `activity_log_${new Date().toISOString().split('T')[0]}`
        }}
      />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 animate-fadeIn">
          <div>
            <h1 
              className="text-2xl font-bold transition-colors duration-300" 
              style={{ color: theme.textPrimary }}
            >
              📋 Activity Log
            </h1>
            <p 
              className="text-sm mt-1 transition-colors duration-300" 
              style={{ color: theme.textSecondary }}
            >
              Track all system changes and user activities
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExportClick}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 flex items-center gap-2 shadow-sm"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        {/* Filters Section */}
        <div 
          className="rounded-xl border overflow-hidden transition-all duration-300 ease-in-out"
          style={{ 
            backgroundColor: theme.cardBg, 
            borderColor: theme.borderColor,
            boxShadow: darkMode ? '0 1px 3px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.05)'
          }}
        >
          <div 
            className="p-4 border-b transition-colors duration-300 cursor-pointer hover:bg-opacity-50"
            style={{ 
              borderColor: theme.borderColor,
              backgroundColor: darkMode ? '#1e293b' : '#f8fafc'
            }}
            onClick={() => setShowFilters(!showFilters)}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Filter size={18} style={{ color: theme.textSecondary }} />
                <span className="font-medium transition-colors duration-300" style={{ color: theme.textPrimary }}>Filters</span>
              </div>
              <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 transition-all">
                {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                {showFilters ? 'Hide' : 'Show'} Filters
              </button>
            </div>
          </div>

          <div
            className="overflow-hidden transition-all duration-300 ease-in-out"
            style={{
              maxHeight: showFilters ? '600px' : '0px',
              opacity: showFilters ? 1 : 0
            }}
          >
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Customer ID/Name Search */}
                <div>
                  <label className="block text-sm font-medium mb-1 transition-colors duration-300" style={{ color: theme.textSecondary }}>
                    Customer ID / Name
                  </label>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-300" style={{ color: theme.textSecondary }} />
                    <input
                      type="text"
                      placeholder="Search by device or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                      style={{
                        backgroundColor: theme.inputBg,
                        border: `1px solid ${theme.inputBorder}`,
                        color: theme.textPrimary
                      }}
                    />
                  </div>
                </div>

                {/* Action Type */}
                <div>
                  <label className="block text-sm font-medium mb-1 transition-colors duration-300" style={{ color: theme.textSecondary }}>
                    All Actions
                  </label>
                  <select
                    value={selectedAction}
                    onChange={(e) => setSelectedAction(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                    style={{
                      backgroundColor: theme.inputBg,
                      border: `1px solid ${theme.inputBorder}`,
                      color: theme.textPrimary
                    }}
                  >
                    {actions.map(action => (
                      <option key={action} value={action}>
                        {action.charAt(0).toUpperCase() + action.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* User Filter */}
                <div>
                  <label className="block text-sm font-medium mb-1 transition-colors duration-300" style={{ color: theme.textSecondary }}>
                    All Users
                  </label>
                  <select
                    value={selectedUser}
                    onChange={(e) => setSelectedUser(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                    style={{
                      backgroundColor: theme.inputBg,
                      border: `1px solid ${theme.inputBorder}`,
                      color: theme.textPrimary
                    }}
                  >
                    {users.map(user => (
                      <option key={user} value={user}>
                        {user === 'all' ? 'All Users' : user.charAt(0).toUpperCase() + user.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date Range - Start Date and End Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 transition-colors duration-300" style={{ color: theme.textSecondary }}>
                    Start Date
                  </label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-300" style={{ color: theme.textSecondary }} />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                      style={{
                        backgroundColor: theme.inputBg,
                        border: `1px solid ${theme.inputBorder}`,
                        color: theme.textPrimary
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1 transition-colors duration-300" style={{ color: theme.textSecondary }}>
                    End Date
                  </label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-300" style={{ color: theme.textSecondary }} />
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                      style={{
                        backgroundColor: theme.inputBg,
                        border: `1px solid ${theme.inputBorder}`,
                        color: theme.textPrimary
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Filter Actions */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={handleClear}
                  className="px-4 py-2 text-sm rounded-lg transition-all duration-200 flex items-center gap-2"
                  style={{
                    border: `1px solid ${theme.borderColor}`,
                    backgroundColor: 'transparent',
                    color: theme.textSecondary
                  }}
                >
                  <X size={14} />
                  Clear
                </button>
                <button
                  onClick={handleFilter}
                  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-2 shadow-sm"
                >
                  <Filter size={14} />
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between animate-fadeIn">
          <p 
            className="text-sm transition-colors duration-300" 
            style={{ color: theme.textSecondary }}
          >
            Showing {filteredActivities.length} of {activities.length} activities
            {(startDate || endDate) && (
              <span className="ml-2 text-blue-500">
                {startDate && ` from ${startDate}`}
                {endDate && ` to ${endDate}`}
              </span>
            )}
          </p>
          <button 
            onClick={handleRefresh}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 transition-all duration-200"
            disabled={isRefreshing}
          >
            <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Activity List */}
        <div className="space-y-4">
          {filteredActivities.map((activity, index) => (
            <div
              key={activity.id}
              className="rounded-xl border overflow-hidden transition-all duration-300"
              style={{ 
                backgroundColor: theme.cardBg, 
                borderColor: theme.borderColor,
                animation: `slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s both`
              }}
            >
              {/* Activity Header */}
              <div 
                className="p-4 border-b transition-all duration-300 cursor-pointer"
                style={{ 
                  borderColor: theme.borderColor,
                  backgroundColor: darkMode ? '#1a2744' : '#f8fafc'
                }}
                onClick={() => toggleCardExpand(activity.id)}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div 
                      className="px-2 py-1 rounded-lg"
                      style={{ 
                        backgroundColor: darkMode ? '#1e3a5f' : '#dbeafe'
                      }}
                    >
                      <span className="text-xs font-medium" style={{ 
                        color: darkMode ? '#60a5fa' : '#1e40af'
                      }}>
                        ✏️ {activity.type.toUpperCase()} ({activity.changes} changes)
                      </span>
                    </div>
                    <span className="text-sm flex items-center gap-1" style={{ color: theme.textSecondary }}>
                      <Clock size={12} />
                      {activity.formattedDate}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium" style={{ color: theme.textPrimary }}>
                      {activity.deviceName}
                    </span>
                    <span className="text-xs font-mono" style={{ color: theme.textSecondary }}>
                      ({activity.deviceId})
                    </span>
                    <ChevronDown 
                      size={16} 
                      style={{ 
                        color: theme.textSecondary,
                        transform: expandedCards[activity.id] ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform 0.3s ease'
                      }} 
                    />
                  </div>
                </div>
              </div>

              {/* Expandable Content */}
              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: expandedCards[activity.id] ? '500px' : '0px',
                  opacity: expandedCards[activity.id] ? 1 : 0
                }}
              >
                {/* User Info */}
                <div className="px-4 py-2 border-b" style={{ 
                  borderColor: theme.borderColor,
                  backgroundColor: darkMode ? '#0f172a' : '#f9fafb'
                }}>
                  <div className="flex items-center gap-4 text-sm flex-wrap">
                    <span className="flex items-center gap-1" style={{ color: theme.textSecondary }}>
                      <User size={14} />
                      👤 {activity.user}
                    </span>
                    <span className="flex items-center gap-1" style={{ color: theme.textSecondary }}>
                      <MapPin size={14} />
                      from {activity.ipAddress}
                    </span>
                  </div>
                </div>

                {/* Changes List */}
                <div className="p-4 space-y-3">
                  {activity.changesList.map((change, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="text-sm font-medium" style={{ color: theme.textPrimary }}>
                        {change.field}:
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span 
                          className="px-2 py-1 rounded line-through"
                          style={{ 
                            backgroundColor: darkMode ? '#7f1d1d' : '#fee2e2',
                            color: darkMode ? '#fca5a5' : '#991b1b'
                          }}
                        >
                          {change.oldValue || '(empty)'}
                        </span>
                        <span className="text-gray-400">→</span>
                        <span 
                          className="px-2 py-1 rounded font-medium"
                          style={{ 
                            backgroundColor: darkMode ? '#14532d' : '#dcfce7',
                            color: darkMode ? '#86efac' : '#166534'
                          }}
                        >
                          {change.newValue || '(empty)'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {filteredActivities.length === 0 && (
            <div 
              className="rounded-xl border p-12 text-center"
              style={{ 
                backgroundColor: theme.cardBg, 
                borderColor: theme.borderColor 
              }}
            >
              <Activity size={48} className="mx-auto mb-4" style={{ color: theme.textSecondary }} />
              <h3 className="text-lg font-medium mb-1" style={{ color: theme.textPrimary }}>No activities found</h3>
              <p className="text-sm" style={{ color: theme.textSecondary }}>
                Try adjusting your filters or search criteria
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
        
        .animate-fadeIn {
          animation: fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        .animate-slideUp {
          animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
        }
        
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        
        /* Smooth scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: ${darkMode ? '#1e293b' : '#f1f5f9'};
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: ${darkMode ? '#475569' : '#cbd5e1'};
          border-radius: 10px;
          transition: background 0.2s;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: ${darkMode ? '#64748b' : '#94a3b8'};
        }
      `}</style>
    </div>
  );
};

export default ActivityLog;