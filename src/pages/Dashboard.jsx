// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ExportModal from '../components/ExportModal';
import { ToastContainer } from '../components/Toast';
import useToast from '../hooks/useToast';
import exportService from '../services/export.service';
import { 
  Wifi, Activity, Server, Globe, TrendingUp, Download, 
  RefreshCw, ArrowUp, ArrowDown, Clock, Calendar,
  BarChart3, PieChart, Users, Zap, CheckCircle,
  AlertCircle, Cpu, HardDrive, Database, Shield,
  Award, Bell, Eye, FileText
} from 'lucide-react';

const Dashboard = () => {
  const { darkMode } = useTheme();
  const [timeRange, setTimeRange] = useState('week');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [animatedValues, setAnimatedValues] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const { toasts, removeToast, showSuccess, showError } = useToast();

  // Animated counter effect - only on first load
  useEffect(() => {
    const targets = {
      connections: 1847,
      uptime: 99.9,
      bandwidth: 5.2,
      devices: 1284,
      buildings: 24,
      ispUptime: 99.7
    };
    
    const duration = 2000;
    const stepTime = 20;
    const steps = duration / stepTime;
    
    Object.entries(targets).forEach(([key, target]) => {
      let current = 0;
      const increment = target / steps;
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(interval);
          setAnimatedValues(prev => ({ ...prev, [key]: target }));
        } else {
          setAnimatedValues(prev => ({ ...prev, [key]: current.toFixed(1) }));
        }
      }, stepTime);
    });
    
    // Set loaded state after animations
    setTimeout(() => setIsLoaded(true), 500);
  }, []);

  // Network stats for PPTMS
  const stats = [
    { title: 'Active Connections', key: 'connections', value: '1,847', icon: Wifi, change: '+12%', color: '#3b82f6', trend: 'up', bgColor: 'rgba(59, 130, 246, 0.1)' },
    { title: 'Network Uptime', key: 'uptime', value: '99.9', unit: '%', icon: Activity, change: '+0.5%', color: '#10b981', trend: 'up', bgColor: 'rgba(16, 185, 129, 0.1)' },
    { title: 'Total Bandwidth', key: 'bandwidth', value: '5.2', unit: 'Gbps', icon: TrendingUp, change: '+8%', color: '#8b5cf6', trend: 'up', bgColor: 'rgba(139, 92, 246, 0.1)' },
    { title: 'Active Devices', key: 'devices', value: '1,284', icon: Server, change: '+5%', color: '#f59e0b', trend: 'up', bgColor: 'rgba(245, 158, 11, 0.1)' },
    { title: 'Buildings', key: 'buildings', value: '24', icon: Globe, change: '+2', color: '#06b6d4', trend: 'up', bgColor: 'rgba(6, 182, 212, 0.1)' },
    { title: 'ISP Uptime', key: 'ispUptime', value: '99.7', unit: '%', icon: Zap, change: '-0.2%', color: '#ef4444', trend: 'down', bgColor: 'rgba(239, 68, 68, 0.1)' },
  ];

  const recentActivity = [
    { id: 1, user: 'Boroth', action: 'added', item: '20F Building', target: 'new connection', time: '5 min ago', type: 'success' },
    { id: 2, user: 'Sokha', action: 'updated', item: 'Bandwidth limit', target: '11F Building', time: '1 hour ago', type: 'info' },
    { id: 3, user: 'Dara', action: 'resolved', item: 'Network alert', target: '7 Tower Building', time: '2 hours ago', type: 'success' },
    { id: 4, user: 'Rithy', action: 'configured', item: 'VLAN settings', target: 'Core Router', time: '3 hours ago', type: 'info' },
    { id: 5, user: 'Sreyneath', action: 'installed', item: 'New device', target: '20F Building', time: '5 hours ago', type: 'success' },
  ];

  const topBuildings = [
    { id: 1, name: '20F Building', connections: 22, bandwidth: 1000, status: 'active', trend: 'up', growth: '+8%' },
    { id: 2, name: '11F Building', connections: 33, bandwidth: 500, status: 'active', trend: 'up', growth: '+12%' },
    { id: 3, name: '7 Tower Building', connections: 12, bandwidth: 300, status: 'active', trend: 'down', growth: '-2%' },
    { id: 4, name: 'Internet-Cafe Building', connections: 5, bandwidth: 100, status: 'active', trend: 'up', growth: '+5%' },
    { id: 5, name: '13F Building', connections: 21, bandwidth: 400, status: 'active', trend: 'up', growth: '+7%' },
  ];

  const alerts = [
    { id: 1, type: 'warning', message: 'High bandwidth usage detected on 11F Building', time: '10 min ago', severity: 'high' },
    { id: 2, type: 'info', message: 'Scheduled maintenance for Core Router', time: '1 hour ago', severity: 'medium' },
    { id: 3, type: 'success', message: 'Backup completed successfully', time: '2 hours ago', severity: 'low' },
    { id: 4, type: 'critical', message: 'Link failure detected on backup connection', time: '3 hours ago', severity: 'high' },
  ];

  const bandwidthData = {
    week: [120, 145, 132, 168, 189, 210, 245],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  };

  const buildingData = {
    labels: ['20F', '11F', '7 Tower', '13F', 'Other'],
    values: [22, 33, 12, 21, 18],
    colors: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444']
  };

  // Prepare export data
  const exportData = topBuildings.map(building => ({
    'Building Name': building.name,
    'Connections': building.connections,
    'Bandwidth (Mbps)': building.bandwidth,
    'Status': building.status,
    'Growth': building.growth,
    'Trend': building.trend === 'up' ? 'Increasing' : 'Decreasing'
  }));

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showSuccess('Dashboard data refreshed successfully!');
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

  const ThemeStyles = {
    background: darkMode ? '#0f172a' : '#f8fafc',
    cardBg: darkMode ? '#1e293b' : '#ffffff',
    borderColor: darkMode ? '#334155' : '#e2e8f0',
    textPrimary: darkMode ? '#f1f5f9' : '#1e293b',
    textSecondary: darkMode ? '#94a3b8' : '#64748b',
  };

  // Simple Bar Chart Component
  const SimpleBarChart = ({ data, labels, colors, height = 200 }) => {
    const maxValue = Math.max(...data);
    
    return (
      <div className="relative" style={{ height }}>
        <div className="flex items-end justify-around h-full gap-2">
          {data.map((value, index) => {
            const percentage = (value / maxValue) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full">
                  <div 
                    className="w-full rounded-t-lg transition-none"
                    style={{ 
                      height: `${percentage}%`,
                      minHeight: '4px',
                      backgroundColor: colors?.[index] || '#3b82f6',
                      animation: `growBar 0.8s ease-out ${index * 0.1}s both`
                    }}
                  />
                </div>
                <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{labels[index]}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Simple Pie Chart Component
  const SimplePieChart = ({ data, size = 180 }) => {
    const total = data.values.reduce((a, b) => a + b, 0);
    let currentAngle = 0;
    const radius = size / 2 - 20;
    const center = size / 2;
    
    const getPathCoordinates = (angle) => {
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return { x, y };
    };
    
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {data.values.map((value, index) => {
          const percentage = (value / total) * 360;
          const startAngle = currentAngle;
          const endAngle = currentAngle + percentage;
          currentAngle = endAngle;
          
          const startRad = (startAngle - 90) * Math.PI / 180;
          const endRad = (endAngle - 90) * Math.PI / 180;
          
          const start = getPathCoordinates(startRad);
          const end = getPathCoordinates(endRad);
          
          const largeArcFlag = percentage > 180 ? 1 : 0;
          
          const pathData = [
            `M ${center} ${center}`,
            `L ${start.x} ${start.y}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
            'Z'
          ].join(' ');
          
          return (
            <path
              key={index}
              d={pathData}
              fill={data.colors[index]}
              stroke={ThemeStyles.cardBg}
              strokeWidth="2"
              style={{ animation: `pieSlice 0.8s ease-out ${index * 0.1}s both` }}
            />
          );
        })}
        <circle cx={center} cy={center} r={radius * 0.6} fill={ThemeStyles.cardBg} />
      </svg>
    );
  };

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
        title="Export Dashboard Data"
        options={{
          formats: [
            { id: 'csv', label: 'CSV', icon: 'FileText', description: 'Comma separated values' },
            { id: 'excel', label: 'Excel', icon: 'FileSpreadsheet', description: 'Microsoft Excel format' },
            { id: 'json', label: 'JSON', icon: 'FileJson', description: 'JavaScript Object Notation' },
          ],
          ranges: [
            { id: 'all', label: 'All Data' },
            { id: 'today', label: 'Today' },
            { id: 'week', label: 'Last 7 Days' },
            { id: 'month', label: 'Last 30 Days' },
          ],
          filename: `dashboard_export_${new Date().toISOString().split('T')[0]}`
        }}
      />

      <div className="space-y-4 sm:space-y-6">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className={isLoaded ? 'animate-slideInRight' : 'opacity-0'}>
            <h1 className="text-2xl font-bold transition-colors duration-300" style={{ color: ThemeStyles.textPrimary }}>
              📊 Dashboard
            </h1>
            <p className="text-sm mt-1 transition-colors duration-300" style={{ color: ThemeStyles.textSecondary }}>
              Network monitoring and management overview
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg p-1" style={{ backgroundColor: `${ThemeStyles.borderColor}40` }}>
              {['day', 'week', 'month'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                    timeRange === range 
                      ? 'bg-blue-600 text-white' 
                      : ''
                  }`}
                  style={timeRange !== range ? { color: ThemeStyles.textSecondary } : {}}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </button>
              ))}
            </div>
            <button
              onClick={handleRefresh}
              className="p-2 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                border: `1px solid ${ThemeStyles.borderColor}`,
              }}
            >
              <RefreshCw size={18} className={`${isRefreshing ? 'animate-spin' : ''}`} style={{ color: ThemeStyles.textSecondary }} />
            </button>
            <button
              onClick={() => setShowExportModal(true)}
              className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-2 shadow-sm text-sm"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Export Data</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const animatedValue = animatedValues[stat.key];
            const displayValue = animatedValue !== undefined 
              ? (stat.key === 'bandwidth' ? animatedValue : Math.round(animatedValue).toLocaleString())
              : stat.value;
            
            return (
              <div
                key={index}
                className="rounded-xl p-4 border transition-colors duration-300"
                style={{
                  backgroundColor: ThemeStyles.cardBg,
                  borderColor: ThemeStyles.borderColor,
                  animation: `scaleIn 0.4s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: stat.bgColor }}
                  >
                    <Icon size={20} style={{ color: stat.color }} />
                  </div>
                  <span className={`text-xs font-medium flex items-center gap-0.5 ${
                    stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                    {stat.change}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>
                    {displayValue}{stat.unit && <span className="text-sm font-normal ml-1" style={{ color: ThemeStyles.textSecondary }}>{stat.unit}</span>}
                  </h3>
                  <p className="text-sm mt-1" style={{ color: ThemeStyles.textSecondary }}>{stat.title}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bandwidth Usage Chart */}
          <div
            className="rounded-xl border p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 200ms both`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <BarChart3 size={18} className="text-blue-500" />
                  Bandwidth Usage
                </h3>
                <p className="text-xs mt-0.5" style={{ color: ThemeStyles.textSecondary }}>Real-time network traffic</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Download</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Upload</span>
                </div>
              </div>
            </div>
            <SimpleBarChart 
              data={bandwidthData.week} 
              labels={bandwidthData.labels}
              colors={['#3b82f6', '#3b82f6', '#3b82f6', '#3b82f6', '#3b82f6', '#3b82f6', '#3b82f6']}
              height={250}
            />
            <div className="mt-4 pt-3 border-t" style={{ borderColor: ThemeStyles.borderColor }}>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Peak Usage</p>
                  <p className="text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>245 Mbps</p>
                  <p className="text-xs text-green-500">+12%</p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Average Usage</p>
                  <p className="text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>172 Mbps</p>
                  <p className="text-xs text-green-500">+8%</p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Total Transfer</p>
                  <p className="text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>1.2 TB</p>
                  <p className="text-xs text-green-500">+15%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Connection Distribution - Pie Chart */}
          <div
            className="rounded-xl border p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 300ms both`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <PieChart size={18} className="text-purple-500" />
                  Connection Distribution
                </h3>
                <p className="text-xs mt-0.5" style={{ color: ThemeStyles.textSecondary }}>By building</p>
              </div>
              <button className="text-xs text-blue-600 hover:underline">View Details →</button>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <SimplePieChart data={buildingData} size={200} />
              <div className="space-y-2">
                {buildingData.labels.map((label, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: buildingData.colors[index] }}></div>
                    <span className="text-sm" style={{ color: ThemeStyles.textSecondary }}>{label}</span>
                    <span className="text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>{buildingData.values[index]}</span>
                    <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>
                      ({Math.round((buildingData.values[index] / buildingData.values.reduce((a, b) => a + b, 0)) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 pt-3 border-t" style={{ borderColor: ThemeStyles.borderColor }}>
              <div className="flex justify-between text-xs">
                <div>
                  <p className="text-gray-500">Top Building</p>
                  <p className="font-semibold" style={{ color: ThemeStyles.textPrimary }}>11F Building</p>
                </div>
                <div>
                  <p className="text-gray-500">Total Connections</p>
                  <p className="font-semibold" style={{ color: ThemeStyles.textPrimary }}>{buildingData.values.reduce((a, b) => a + b, 0)}</p>
                </div>
                <div>
                  <p className="text-gray-500">Active Buildings</p>
                  <p className="font-semibold text-green-500">24/24</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div
            className="lg:col-span-2 rounded-xl border overflow-hidden transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 400ms both`
            }}
          >
            <div className="px-5 py-4 border-b" style={{ borderColor: ThemeStyles.borderColor }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                    <Activity size={16} className="text-blue-500" />
                    Recent Activity
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: ThemeStyles.textSecondary }}>Latest network operations</p>
                </div>
                <button className="text-sm text-blue-600 hover:underline">View All →</button>
              </div>
            </div>
            <div className="divide-y" style={{ borderColor: ThemeStyles.borderColor }}>
              {recentActivity.map((activity) => (
                <div 
                  key={activity.id} 
                  className="px-5 py-3 flex items-center gap-3"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'success' 
                      ? 'bg-green-100 dark:bg-green-900/20' 
                      : 'bg-blue-100 dark:bg-blue-900/20'
                  }`}>
                    {activity.type === 'success' 
                      ? <CheckCircle size={14} className="text-green-600 dark:text-green-400" />
                      : <Activity size={14} className="text-blue-600 dark:text-blue-400" />
                    }
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium" style={{ color: ThemeStyles.textPrimary }}>{activity.user}</span>
                      <span className="text-gray-500 dark:text-gray-400"> {activity.action} </span>
                      <span className="font-medium" style={{ color: ThemeStyles.textPrimary }}>{activity.item}</span>
                      <span className="text-gray-500 dark:text-gray-400"> {activity.target}</span>
                    </p>
                    <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: ThemeStyles.textSecondary }}>
                      <Clock size={10} /> {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts & Notifications */}
          <div
            className="rounded-xl border overflow-hidden transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 500ms both`
            }}
          >
            <div className="px-5 py-4 border-b" style={{ borderColor: ThemeStyles.borderColor }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                    <Bell size={16} className="text-red-500" />
                    Alerts
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: ThemeStyles.textSecondary }}>System notifications</p>
                </div>
                <div className="w-6 h-6 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-red-600 dark:text-red-400">{alerts.length}</span>
                </div>
              </div>
            </div>
            <div className="divide-y" style={{ borderColor: ThemeStyles.borderColor }}>
              {alerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className="px-5 py-3"
                >
                  <div className="flex items-start gap-2">
                    {alert.type === 'warning' && <AlertCircle size={14} className="text-yellow-500 mt-0.5 flex-shrink-0" />}
                    {alert.type === 'info' && <Activity size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />}
                    {alert.type === 'success' && <CheckCircle size={14} className="text-green-500 mt-0.5 flex-shrink-0" />}
                    {alert.type === 'critical' && <AlertCircle size={14} className="text-red-500 mt-0.5 flex-shrink-0" />}
                    <div className="flex-1">
                      <p className="text-sm" style={{ color: ThemeStyles.textPrimary }}>{alert.message}</p>
                      <p className="text-xs mt-1" style={{ color: ThemeStyles.textSecondary }}>{alert.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t" style={{ backgroundColor: `${ThemeStyles.borderColor}20`, borderColor: ThemeStyles.borderColor }}>
              <button className="w-full text-center text-sm text-blue-600 hover:underline">
                View All Alerts →
              </button>
            </div>
          </div>
        </div>

        {/* Top Buildings Table */}
        <div
          className="rounded-xl border overflow-hidden transition-colors duration-300"
          style={{
            backgroundColor: ThemeStyles.cardBg,
            borderColor: ThemeStyles.borderColor,
            animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 600ms both`
          }}
        >
          <div className="px-5 py-4 border-b" style={{ borderColor: ThemeStyles.borderColor }}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <Award size={16} className="text-yellow-500" />
                  Top Buildings by Connections
                </h3>
                <p className="text-xs mt-0.5" style={{ color: ThemeStyles.textSecondary }}>Real-time network statistics</p>
              </div>
              <button className="text-sm text-blue-600 hover:underline">View All Buildings →</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b" style={{ backgroundColor: `${ThemeStyles.borderColor}20`, borderColor: ThemeStyles.borderColor }}>
                <tr>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Building Name</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Connections</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Bandwidth (Mbps)</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Status</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: ThemeStyles.borderColor }}>
                {topBuildings.map((building) => (
                  <tr key={building.id}>
                    <td className="p-3 text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>{building.name}</td>
                    <td className="p-3 text-sm" style={{ color: ThemeStyles.textSecondary }}>{building.connections}</td>
                    <td className="p-3 text-sm" style={{ color: ThemeStyles.textSecondary }}>{building.bandwidth}</td>
                    <td className="p-3 text-sm">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        <span style={{ color: ThemeStyles.textSecondary }}>{building.status}</span>
                      </span>
                    </td>
                    <td className="p-3 text-sm">
                      <span className={`flex items-center gap-1 ${building.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                        {building.trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                        {building.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: CheckCircle, title: 'Overall System Status', value: 'Healthy', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.1)' },
            { icon: Server, title: 'Active Devices', value: '1,284 / 1,350', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.1)' },
            { icon: Activity, title: 'Last Backup', value: '2 hours ago', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.1)' },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-xl p-4 border transition-colors duration-300"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                borderColor: ThemeStyles.borderColor,
                animation: `scaleIn 0.4s ease-out ${700 + index * 100}ms both`
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.bgColor }}>
                  <item.icon size={20} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{item.title}</p>
                  <p className="font-semibold" style={{ color: item.title === 'Overall System Status' ? item.color : ThemeStyles.textPrimary }}>
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(20px);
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
        
        @keyframes growBar {
          from {
            height: 0%;
          }
          to {
            height: var(--final-height);
          }
        }
        
        @keyframes pieSlice {
          from {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          to {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-slideInRight { animation: slideInRight 0.5s ease-out forwards; opacity: 0; }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default Dashboard;