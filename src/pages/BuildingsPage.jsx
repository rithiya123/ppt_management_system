// src/pages/BuildingsPage.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ExportModal from '../components/ExportModal';
import { ToastContainer } from '../components/Toast';
import useToast from '../hooks/useToast';
import exportService from '../services/export.service';
import {
  Building, Plus, Edit2, Trash2, Search, Download, Upload,
  Wifi, Activity, Server, Globe, MapPin, FileText, AlertCircle,
  ChevronDown, Eye, RefreshCw, X, Link, Database, Shield,
  CheckCircle, HardDrive, TrendingUp, Zap, Cloud, ChevronUp,
  Menu
} from 'lucide-react';

const BuildingsPage = () => {
  const { darkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('asset');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [showAddBuilding, setShowAddBuilding] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const { toasts, removeToast, showSuccess, showError, showInfo } = useToast();

  // Buildings data
  const [buildings, setBuildings] = useState([
    { 
      id: 1, 
      name: '20F Building', 
      location: 'Phnom Penh, Cambodia', 
      connections: 22, 
      activeConnections: 22, 
      bandwidth: 1000, 
      devices: 29, 
      assetInventory: 29, 
      publicIP: 13, 
      localIP: 8, 
      vlan: 8, 
      vpn: 1, 
      status: 'active', 
      floors: 20,
      uptime: '99.9%',
      notes: 'Main data center building with redundant power supply',
      latitude: 11.5564,
      longitude: 104.9282
    },
    { 
      id: 2, 
      name: '11F Building', 
      location: 'Phnom Penh, Cambodia', 
      connections: 33, 
      activeConnections: 30, 
      bandwidth: 500, 
      devices: 33, 
      assetInventory: 33, 
      publicIP: 10, 
      localIP: 6, 
      vlan: 5, 
      vpn: 2, 
      status: 'active', 
      floors: 11,
      uptime: '99.8%',
      notes: 'Office building with high-speed connectivity',
      latitude: 11.5584,
      longitude: 104.9302
    },
    { 
      id: 3, 
      name: '7 Tower Building', 
      location: 'Phnom Penh, Cambodia', 
      connections: 12, 
      activeConnections: 12, 
      bandwidth: 300, 
      devices: 12, 
      assetInventory: 12, 
      publicIP: 5, 
      localIP: 3, 
      vlan: 4, 
      vpn: 1, 
      status: 'active', 
      floors: 7,
      uptime: '99.7%',
      notes: 'Mixed-use commercial building',
      latitude: 11.5604,
      longitude: 104.9322
    },
  ]);

  // Asset inventory data
  const assetInventory = [
    { id: 1, deviceName: '20FBD_09F_MCR_01', model: 'Mikrotik CCR2116-12G-4S+', type: 'Core Router', ipMgmt: '172.16.1.1', username: 'admin01', password: '••••••••', notes: 'winbox:168, www:800', status: 'active', lastSeen: '2024-01-15 10:30:00' },
    { id: 2, deviceName: '20FBD_09F_EDGE_SW_01', model: 'HUAWEI S5720-52X-SI-AC', type: 'Manage Switch', ipMgmt: '172.16.1.2', username: 'ppbd2025', password: '••••••••', notes: 'Edge switch for building', status: 'active', lastSeen: '2024-01-15 10:28:00' },
    { id: 3, deviceName: '20FBD_09F_SVR_SW_01', model: 'HUAWEI eKitEngine S220', type: 'Server Switch', ipMgmt: '172.16.1.3', username: 'ppbd2025', password: '••••••••', notes: 'Server rack switch', status: 'active', lastSeen: '2024-01-15 10:25:00' },
    { id: 4, deviceName: '20FBD_09F_CSW_01', model: 'HUAWEI S5720-52X-SI-AC', type: 'Core Switch', ipMgmt: '172.16.1.4', username: 'ppbd2025', password: '••••••••', notes: 'Core distribution', status: 'active', lastSeen: '2024-01-15 10:22:00' },
  ];

  const publicIPs = [
    { id: 1, ip: '203.0.113.1', type: 'Static', bandwidth: '100 Mbps', assignedTo: 'Core Router', status: 'active' },
    { id: 2, ip: '203.0.113.2', type: 'Static', bandwidth: '100 Mbps', assignedTo: 'Backup Router', status: 'active' },
    { id: 3, ip: '203.0.113.3', type: 'DHCP', bandwidth: '50 Mbps', assignedTo: 'VPN Gateway', status: 'inactive' },
  ];

  const localIPs = [
    { id: 1, network: '172.16.0.0/16', vlan: 'Default', gateway: '172.16.1.1', usage: 'Internal Network', status: 'active', dhcp: 'Enabled' },
    { id: 2, network: '10.0.0.0/8', vlan: 'Guest', gateway: '10.0.0.1', usage: 'Guest Network', status: 'active', dhcp: 'Enabled' },
    { id: 3, network: '192.168.1.0/24', vlan: 'Management', gateway: '192.168.1.1', usage: 'Management', status: 'active', dhcp: 'Disabled' },
  ];

  const connections = [
    { id: 1, name: 'ISP-1', type: 'Fiber', bandwidth: '500 Mbps', status: 'active', provider: 'SINET' },
    { id: 2, name: 'ISP-2', type: 'Fiber', bandwidth: '500 Mbps', status: 'active', provider: 'EZCom' },
    { id: 3, name: 'Backup Link', type: '4G LTE', bandwidth: '100 Mbps', status: 'standby', provider: 'Smart' },
  ];

  const statsCards = [
    { label: 'Total Connections', value: '22', change: '+2', icon: Wifi, color: '#3b82f6' },
    { label: 'Bandwidth', value: '1,000', unit: 'Mbps', icon: Activity, color: '#10b981' },
    { label: 'Active Devices', value: '29', change: '+5', icon: Server, color: '#8b5cf6' },
    { label: 'ISP Links', value: '13', active: '12', icon: Globe, color: '#f59e0b' },
    { label: 'Network Uptime', value: '99.9', unit: '%', icon: TrendingUp, color: '#06b6d4' },
  ];

  // Prepare export data
  const exportData = buildings.map(building => ({
    'Building Name': building.name,
    'Location': building.location,
    'Connections': building.connections,
    'Active Connections': building.activeConnections,
    'Bandwidth (Mbps)': building.bandwidth,
    'Devices': building.devices,
    'Status': building.status,
    'Floors': building.floors,
    'Uptime': building.uptime,
    'VPN': building.vpn,
    'Notes': building.notes
  }));

  // Responsive tabs configuration
  const tabs = [
    { id: 'asset', label: 'Asset Inventory', shortLabel: 'Assets', icon: Database, count: assetInventory.length },
    { id: 'connections', label: 'Connections', shortLabel: 'Conn', icon: Wifi, count: connections.length },
    { id: 'public-ip', label: 'Public IP', shortLabel: 'Public', icon: Globe, count: publicIPs.length },
    { id: 'local-ip', label: 'Local IP', shortLabel: 'Local', icon: Link, count: localIPs.length },
    { id: 'vpn', label: 'VPN', shortLabel: 'VPN', icon: Shield, count: selectedBuilding?.vpn || 1 },
    { id: 'location', label: 'Location', shortLabel: 'Loc', icon: MapPin, count: null },
    { id: 'notes', label: 'Notes', shortLabel: 'Notes', icon: FileText, count: null },
  ];

  useEffect(() => {
    if (!selectedBuilding && buildings.length > 0) {
      setSelectedBuilding(buildings[0]);
    }
  }, [buildings, selectedBuilding]);

  const handleAddBuilding = () => setShowAddBuilding(true);
  const handleEditBuilding = () => setShowAddBuilding(true);
  const handleDeleteBuilding = () => setShowDeleteConfirm(true);
  
  const confirmDelete = () => {
    setBuildings(buildings.filter(b => b.id !== selectedBuilding.id));
    setShowDeleteConfirm(false);
    showSuccess('Building deleted successfully');
    if (buildings.length > 1) {
      setSelectedBuilding(buildings[0]);
    } else {
      setSelectedBuilding(null);
    }
  };

  const handleSyncBandwidth = () => {
    showInfo('Syncing real bandwidth data...');
    setTimeout(() => {
      showSuccess('Bandwidth data synced successfully!');
    }, 1500);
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

  const handleImportCSV = () => {
    showInfo('Import CSV functionality - Coming soon');
  };

  const handleAddDevice = () => {
    showInfo('Add device functionality - Coming soon');
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showSuccess('Buildings data refreshed successfully!');
    }, 1000);
  };

  const toggleCardExpand = (id) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const ThemeStyles = {
    background: darkMode ? '#0f172a' : '#f8fafc',
    cardBg: darkMode ? '#1e293b' : '#ffffff',
    borderColor: darkMode ? '#334155' : '#e2e8f0',
    textPrimary: darkMode ? '#f1f5f9' : '#1e293b',
    textSecondary: darkMode ? '#94a3b8' : '#64748b',
    inputBg: darkMode ? '#334155' : '#ffffff',
    inputBorder: darkMode ? '#475569' : '#cbd5e1',
    hoverBg: darkMode ? '#334155' : '#f1f5f9',
  };

  // Get responsive label based on screen size
  const getTabLabel = (tab) => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) return tab.shortLabel;
      if (window.innerWidth < 768) return tab.label.length > 8 ? tab.shortLabel : tab.label;
    }
    return tab.label;
  };

  const BuildingSelector = () => (
    <div className="relative">
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all duration-200 hover:shadow-md"
        style={{
          backgroundColor: ThemeStyles.cardBg,
          border: `1px solid ${ThemeStyles.borderColor}`,
        }}
      >
        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
          <Building size={14} className="sm:text-base text-white" />
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-xs sm:text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>
            {selectedBuilding?.name || 'Select Building'}
          </p>
          <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>
            {selectedBuilding?.devices || 0} devices • {selectedBuilding?.connections || 0} connections
          </p>
        </div>
        <div className="text-left sm:hidden">
          <p className="text-xs font-semibold" style={{ color: ThemeStyles.textPrimary }}>
            {selectedBuilding?.name?.substring(0, 12) || 'Select'}
          </p>
        </div>
        <ChevronDown size={14} className="sm:text-base transition-transform duration-300" style={{ color: ThemeStyles.textSecondary }} />
      </button>

      {isDropdownOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
          <div className="absolute top-full left-0 mt-2 w-64 sm:w-80 rounded-xl shadow-lg border z-20 max-h-96 overflow-y-auto animate-fadeIn"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              boxShadow: darkMode ? '0 10px 25px -5px rgba(0,0,0,0.5)' : '0 10px 25px -5px rgba(0,0,0,0.1)'
            }}>
            <div className="p-2">
              {buildings.map(building => (
                <button
                  key={building.id}
                  onClick={() => {
                    setSelectedBuilding(building);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left p-2 sm:p-3 rounded-lg transition-all duration-200 ${
                    selectedBuilding?.id === building.id
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500'
                      : 'hover:bg-opacity-50'
                  }`}
                  style={{
                    backgroundColor: selectedBuilding?.id === building.id ? (darkMode ? '#1e3a5f' : '#dbeafe') : 'transparent'
                  }}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building size={12} className="sm:text-sm text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium truncate" style={{ color: ThemeStyles.textPrimary }}>{building.name}</p>
                      <p className="text-xs hidden sm:block truncate" style={{ color: ThemeStyles.textSecondary }}>{building.location}</p>
                    </div>
                    {selectedBuilding?.id === building.id && (
                      <CheckCircle size={14} className="text-blue-500 flex-shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  const StatCard = ({ stat, index }) => (
    <div 
      className="rounded-xl p-3 sm:p-5 shadow-sm border transition-all duration-300 hover:shadow-lg"
      style={{ 
        backgroundColor: ThemeStyles.cardBg, 
        borderColor: ThemeStyles.borderColor,
        animation: `slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s both`
      }}
    >
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all duration-200" 
          style={{ backgroundColor: `${stat.color}15` }}>
          <stat.icon size={16} className="sm:text-xl" style={{ color: stat.color }} />
        </div>
        {stat.change && (
          <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
            +{stat.change}
          </span>
        )}
      </div>
      <div className="space-y-0.5 sm:space-y-1">
        <p className="text-lg sm:text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>
          {stat.value}{stat.unit && <span className="text-xs sm:text-sm font-normal ml-0.5 sm:ml-1" style={{ color: ThemeStyles.textSecondary }}>{stat.unit}</span>}
        </p>
        <p className="text-xs sm:text-sm" style={{ color: ThemeStyles.textSecondary }}>{stat.label}</p>
        {stat.active && (
          <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{stat.active} active</p>
        )}
      </div>
    </div>
  );

  if (!selectedBuilding) {
    return (
      <div style={{ backgroundColor: ThemeStyles.background, minHeight: '100vh' }} className="p-4 sm:p-6">
        <ToastContainer toasts={toasts} onRemove={removeToast} />
        <div className="text-center py-12 sm:py-20 animate-fadeIn">
          <Building size={48} className="sm:text-6xl mx-auto mb-4" style={{ color: ThemeStyles.textSecondary }} />
          <h3 className="text-base sm:text-lg font-medium mb-1" style={{ color: ThemeStyles.textPrimary }}>No Buildings Found</h3>
          <p className="text-xs sm:text-sm mb-4" style={{ color: ThemeStyles.textSecondary }}>Click the button below to add your first building</p>
          <button
            onClick={handleAddBuilding}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 inline-flex items-center gap-1 sm:gap-2 font-medium shadow-sm text-sm sm:text-base"
          >
            <Plus size={14} className="sm:text-base" /> Add Building
          </button>
        </div>
        {showAddBuilding && <AddBuildingModal />}
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: ThemeStyles.background, minHeight: '100vh' }} className="p-4 sm:p-6 transition-colors duration-300">
      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
        data={exportData}
        title="Export Buildings Data"
        options={{
          formats: [
            { id: 'csv', label: 'CSV', icon: 'FileText', description: 'Comma separated values' },
            { id: 'excel', label: 'Excel', icon: 'FileSpreadsheet', description: 'Microsoft Excel format' },
            { id: 'json', label: 'JSON', icon: 'FileJson', description: 'JavaScript Object Notation' },
          ],
          filename: `buildings_export_${new Date().toISOString().split('T')[0]}`
        }}
      />

      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 animate-fadeIn">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold transition-colors duration-300" style={{ color: ThemeStyles.textPrimary }}>
              🏢 Buildings Management
            </h1>
            <p className="text-xs sm:text-sm mt-0.5 sm:mt-1 transition-colors duration-300" style={{ color: ThemeStyles.textSecondary }}>
              Manage all buildings, view statistics, and configure network assets
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSyncBandwidth}
              className="px-2 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-1 sm:gap-2 shadow-sm text-xs sm:text-sm"
            >
              <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">Sync Bandwidth</span>
              <span className="sm:hidden">Sync</span>
            </button>
            <button
              onClick={handleExportClick}
              className="px-2 sm:px-4 py-1.5 sm:py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 flex items-center gap-1 sm:gap-2 shadow-sm text-xs sm:text-sm"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Export All</span>
              <span className="sm:hidden">Export</span>
            </button>
          </div>
        </div>

        {/* Building Selector & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 animate-fadeIn" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-2 sm:gap-4">
            <BuildingSelector />
            <button
              onClick={handleAddBuilding}
              className="px-2 sm:px-3 py-1.5 sm:py-2.5 text-xs sm:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-1 sm:gap-2 font-medium shadow-sm"
            >
              <Plus size={12} className="sm:text-sm" /> 
              <span className="hidden sm:inline">New Building</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleEditBuilding}
              className="p-1.5 sm:p-2.5 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                border: `1px solid ${ThemeStyles.borderColor}`,
                color: ThemeStyles.textSecondary
              }}
            >
              <Edit2 size={14} className="sm:text-base" />
            </button>
            <button
              onClick={handleDeleteBuilding}
              className="p-1.5 sm:p-2.5 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                border: `1px solid ${ThemeStyles.borderColor}`,
                color: '#ef4444'
              }}
            >
              <Trash2 size={14} className="sm:text-base" />
            </button>
          </div>
        </div>

        {/* Building Header Card */}
        <div 
          className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-950 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white animate-slideUp"
          style={{ animationDelay: '200ms' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Building size={20} className="sm:text-3xl text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold">{selectedBuilding.name}</h1>
                <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
                  <MapPin size={10} className="sm:text-sm text-blue-200" />
                  <p className="text-xs sm:text-sm text-blue-100">{selectedBuilding.location}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-1 sm:gap-2">
              <div className="px-2 sm:px-3 py-0.5 sm:py-1.5 bg-white/20 rounded-lg backdrop-blur-sm text-xs sm:text-sm font-medium">
                🏢 {selectedBuilding.floors}
              </div>
              <div className="px-2 sm:px-3 py-0.5 sm:py-1.5 bg-green-500/20 rounded-lg backdrop-blur-sm text-xs sm:text-sm font-medium">
                {selectedBuilding.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
              </div>
              <div className="hidden sm:block px-3 py-1.5 bg-blue-500/20 rounded-lg backdrop-blur-sm text-sm font-medium">
                📡 Uptime {selectedBuilding.uptime}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {statsCards.map((stat, idx) => (
            <StatCard key={idx} stat={stat} index={idx} />
          ))}
        </div>

        {/* Tabs Section */}
        <div 
          className="rounded-xl border overflow-hidden transition-all duration-300"
          style={{ 
            backgroundColor: ThemeStyles.cardBg, 
            borderColor: ThemeStyles.borderColor,
            boxShadow: darkMode ? '0 1px 3px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.05)'
          }}
        >
          <div 
            className="border-b transition-colors duration-300 cursor-pointer"
            style={{ borderColor: ThemeStyles.borderColor }}
            onClick={() => setShowFilters(!showFilters)}
          >
            <div className="p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Database size={16} className="sm:text-lg" style={{ color: ThemeStyles.textSecondary }} />
                <span className="text-sm sm:text-base font-medium transition-colors duration-300" style={{ color: ThemeStyles.textPrimary }}>Building Details</span>
              </div>
              <button className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 transition-all">
                {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                {showFilters ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div
            className="overflow-hidden transition-all duration-300 ease-in-out"
            style={{
              maxHeight: showFilters ? '800px' : '0px',
              opacity: showFilters ? 1 : 0
            }}
          >
            {/* Responsive Tabs */}
            <div className="border-b overflow-x-auto" style={{ borderColor: ThemeStyles.borderColor }}>
              <div className="flex min-w-max sm:min-w-0">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium transition-all duration-200 relative whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                    style={{ color: activeTab === tab.id ? undefined : ThemeStyles.textSecondary }}
                  >
                    <tab.icon size={12} className="sm:text-sm" />
                    <span className="hidden xs:inline">{getTabLabel(tab)}</span>
                    <span className="xs:hidden">{tab.shortLabel}</span>
                    {tab.count !== null && (
                      <span className="ml-0.5 sm:ml-1 px-1 sm:px-1.5 py-0.5 text-xs rounded-full" style={{
                        backgroundColor: darkMode ? '#334155' : '#e2e8f0',
                        color: ThemeStyles.textSecondary
                      }}>
                        {tab.count}
                      </span>
                    )}
                    {activeTab === tab.id && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content - Same as before but with animation */}
            <div className="p-3 sm:p-6">
              {activeTab === 'asset' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="relative flex-1 max-w-full sm:max-w-sm">
                      <Search size={14} className="sm:text-base absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                      <input
                        type="text"
                        placeholder="Search devices..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-8 sm:pl-9 pr-3 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                        style={{
                          backgroundColor: ThemeStyles.inputBg,
                          border: `1px solid ${ThemeStyles.inputBorder}`,
                          color: ThemeStyles.textPrimary
                        }}
                      />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={handleImportCSV} className="px-2 sm:px-3 py-1.5 text-xs sm:text-sm rounded-lg transition-all duration-200 flex items-center gap-1"
                        style={{
                          border: `1px solid ${ThemeStyles.borderColor}`,
                          backgroundColor: 'transparent',
                          color: ThemeStyles.textSecondary
                        }}>
                        <Upload size={12} className="sm:text-sm" /> 
                        <span className="hidden sm:inline">Import CSV</span>
                      </button>
                      <button onClick={handleAddDevice} className="px-2 sm:px-3 py-1.5 text-xs sm:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-1">
                        <Plus size={12} className="sm:text-sm" /> 
                        <span className="hidden sm:inline">Add Device</span>
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs sm:text-sm">
                      <thead className="border-b" style={{ borderColor: ThemeStyles.borderColor }}>
                        <tr>
                          <th className="text-left p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textSecondary }}>Device</th>
                          <th className="text-left p-2 sm:p-3 font-medium hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>Model</th>
                          <th className="text-left p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textSecondary }}>Type</th>
                          <th className="text-left p-2 sm:p-3 font-medium hidden md:table-cell" style={{ color: ThemeStyles.textSecondary }}>IP Address</th>
                          <th className="text-left p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textSecondary }}>Status</th>
                          <th className="text-center p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textSecondary }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {assetInventory.filter(item => 
                          item.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.model.toLowerCase().includes(searchTerm.toLowerCase())
                        ).map((item, idx) => (
                          <tr key={item.id} className="border-b transition-all duration-200 hover:bg-opacity-50"
                            style={{ borderColor: ThemeStyles.borderColor, animation: `slideUp 0.4s ease-out ${idx * 0.05}s both` }}>
                            <td className="p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textPrimary }}>{item.deviceName}</td>
                            <td className="p-2 sm:p-3 hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>{item.model}</td>
                            <td className="p-2 sm:p-3">
                              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs rounded-full" style={{
                                backgroundColor: darkMode ? '#1e3a5f' : '#dbeafe',
                                color: darkMode ? '#60a5fa' : '#1e40af'
                              }}>
                                {item.type}
                              </span>
                            </td>
                            <td className="p-2 sm:p-3 font-mono hidden md:table-cell" style={{ color: ThemeStyles.textSecondary }}>{item.ipMgmt}</td>
                            <td className="p-2 sm:p-3">
                              <span className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></span>
                                <span className="hidden sm:inline" style={{ color: ThemeStyles.textSecondary }}>{item.status}</span>
                              </span>
                            </td>
                            <td className="p-2 sm:p-3 text-center">
                              <button className="p-1 rounded transition-all duration-200">
                                <Eye size={12} className="sm:text-sm" style={{ color: ThemeStyles.textSecondary }} />
                              </button>
                             </td>
                           </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {/* Other tabs remain the same as before */}
              {activeTab === 'connections' && (
                <div className="space-y-2 sm:space-y-3">
                  {connections.map((conn, idx) => (
                    <div key={conn.id} className="flex items-center justify-between p-3 sm:p-4 rounded-lg border transition-all duration-200"
                      style={{ 
                        backgroundColor: darkMode ? '#1e293b' : '#f8fafc',
                        borderColor: ThemeStyles.borderColor,
                        animation: `slideUp 0.4s ease-out ${idx * 0.1}s both`
                      }}>
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: darkMode ? '#1e3a5f' : '#dbeafe' }}>
                          <Wifi size={14} className="sm:text-lg text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>{conn.name}</p>
                          <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{conn.provider} • {conn.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs sm:text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>{conn.bandwidth}</p>
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{conn.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'public-ip' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="border-b" style={{ borderColor: ThemeStyles.borderColor }}>
                      <tr>
                        <th className="text-left p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textSecondary }}>IP Address</th>
                        <th className="text-left p-2 sm:p-3 font-medium hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>Type</th>
                        <th className="text-left p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textSecondary }}>Bandwidth</th>
                        <th className="text-left p-2 sm:p-3 font-medium hidden md:table-cell" style={{ color: ThemeStyles.textSecondary }}>Assigned To</th>
                        <th className="text-left p-2 sm:p-3 font-medium" style={{ color: ThemeStyles.textSecondary }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {publicIPs.map((ip, idx) => (
                        <tr key={ip.id} className="border-b" style={{ borderColor: ThemeStyles.borderColor, animation: `slideUp 0.4s ease-out ${idx * 0.05}s both` }}>
                          <td className="p-2 sm:p-3 font-mono" style={{ color: ThemeStyles.textPrimary }}>{ip.ip}</td>
                          <td className="p-2 sm:p-3 hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>{ip.type}</td>
                          <td className="p-2 sm:p-3" style={{ color: ThemeStyles.textSecondary }}>{ip.bandwidth}</td>
                          <td className="p-2 sm:p-3 hidden md:table-cell" style={{ color: ThemeStyles.textSecondary }}>{ip.assignedTo}</td>
                          <td className="p-2 sm:p-3">
                            <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs rounded-full ${
                              ip.status === 'active' 
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' 
                                : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
                            }`}>
                              {ip.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'local-ip' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="border-b" style={{ borderColor: ThemeStyles.borderColor }}>
                      <tr>
                        <th className="text-left p-2 sm:p-3 font-medium">Network</th>
                        <th className="text-left p-2 sm:p-3 font-medium hidden sm:table-cell">VLAN</th>
                        <th className="text-left p-2 sm:p-3 font-medium hidden md:table-cell">Gateway</th>
                        <th className="text-left p-2 sm:p-3 font-medium">Usage</th>
                        <th className="text-left p-2 sm:p-3 font-medium">DHCP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {localIPs.map((network, idx) => (
                        <tr key={network.id} className="border-b" style={{ borderColor: ThemeStyles.borderColor, animation: `slideUp 0.4s ease-out ${idx * 0.05}s both` }}>
                          <td className="p-2 sm:p-3 font-mono text-xs" style={{ color: ThemeStyles.textPrimary }}>{network.network}</td>
                          <td className="p-2 sm:p-3 hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>{network.vlan}</td>
                          <td className="p-2 sm:p-3 hidden md:table-cell font-mono text-xs" style={{ color: ThemeStyles.textSecondary }}>{network.gateway}</td>
                          <td className="p-2 sm:p-3" style={{ color: ThemeStyles.textSecondary }}>{network.usage}</td>
                          <td className="p-2 sm:p-3">
                            <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs rounded-full bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                              {network.dhcp}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showAddBuilding && <AddBuildingModal />}
      {showDeleteConfirm && <DeleteConfirmModal />}
    </div>
  );

  // Modal Components
  function AddBuildingModal() {
    const [formData, setFormData] = useState({
      name: '',
      location: '',
      floors: '',
      status: 'active',
      notes: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const newBuilding = {
        id: buildings.length + 1,
        ...formData,
        connections: 0,
        activeConnections: 0,
        bandwidth: 0,
        devices: 0,
        assetInventory: 0,
        publicIP: 0,
        localIP: 0,
        vlan: 0,
        vpn: 0,
        floors: parseInt(formData.floors),
        notes: formData.notes,
        uptime: '100%',
        latitude: 11.5564,
        longitude: 104.9282
      };
      setBuildings([...buildings, newBuilding]);
      setShowAddBuilding(false);
      setSelectedBuilding(newBuilding);
      showSuccess('Building created successfully!');
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
        <div className="rounded-2xl w-full max-w-md shadow-2xl animate-slideUp" style={{ backgroundColor: ThemeStyles.cardBg }}>
          <div className="p-4 sm:p-6 border-b flex items-center justify-between" style={{ borderColor: ThemeStyles.borderColor }}>
            <h3 className="text-lg sm:text-xl font-bold" style={{ color: ThemeStyles.textPrimary }}>Add New Building</h3>
            <button onClick={() => setShowAddBuilding(false)} className="p-1 rounded-lg transition-all duration-200">
              <X size={18} className="sm:text-xl" style={{ color: ThemeStyles.textSecondary }} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3 sm:space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Building Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                style={{
                  backgroundColor: ThemeStyles.inputBg,
                  borderColor: ThemeStyles.inputBorder,
                  color: ThemeStyles.textPrimary
                }}
                placeholder="e.g., 20F Building"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Location</label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                style={{
                  backgroundColor: ThemeStyles.inputBg,
                  borderColor: ThemeStyles.inputBorder,
                  color: ThemeStyles.textPrimary
                }}
                placeholder="e.g., Phnom Penh, Cambodia"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Number of Floors</label>
              <input
                type="number"
                required
                value={formData.floors}
                onChange={(e) => setFormData({ ...formData, floors: e.target.value })}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                style={{
                  backgroundColor: ThemeStyles.inputBg,
                  borderColor: ThemeStyles.inputBorder,
                  color: ThemeStyles.textPrimary
                }}
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={2}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                style={{
                  backgroundColor: ThemeStyles.inputBg,
                  borderColor: ThemeStyles.inputBorder,
                  color: ThemeStyles.textPrimary
                }}
                placeholder="Additional notes..."
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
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
            <div className="flex gap-3 pt-3 sm:pt-4">
              <button type="submit" className="flex-1 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium text-sm">
                Create Building
              </button>
              <button type="button" onClick={() => setShowAddBuilding(false)} className="flex-1 px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg transition-all duration-200 font-medium text-sm"
                style={{ borderColor: ThemeStyles.borderColor, color: ThemeStyles.textSecondary }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  function DeleteConfirmModal() {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
        <div className="rounded-2xl w-full max-w-md shadow-2xl animate-slideUp" style={{ backgroundColor: ThemeStyles.cardBg }}>
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-center mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                <AlertCircle size={20} className="sm:text-2xl text-red-600 dark:text-red-400" />
              </div>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-center mb-2" style={{ color: ThemeStyles.textPrimary }}>Delete Building</h3>
            <p className="text-xs sm:text-sm text-center mb-5 sm:mb-6" style={{ color: ThemeStyles.textSecondary }}>
              Are you sure you want to delete "{selectedBuilding?.name}"? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={confirmDelete} className="flex-1 px-3 sm:px-4 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium text-sm">
                Delete
              </button>
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg transition-all duration-200 font-medium text-sm"
                style={{ borderColor: ThemeStyles.borderColor, color: ThemeStyles.textSecondary }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default BuildingsPage;