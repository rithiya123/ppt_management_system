// src/pages/Analytics.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ExportModal from '../components/ExportModal';
import { ToastContainer } from '../components/Toast';
import useToast from '../hooks/useToast';
import exportService from '../services/export.service';
import {
  Wifi, Activity, Server, Globe, TrendingUp, Download, 
  RefreshCw, ArrowUp, ArrowDown, Clock, Calendar,
  PieChart, BarChart3, LineChart, Users, Zap,
  Cpu, HardDrive, Database, Cloud, Shield, AlertCircle
} from 'lucide-react';

const Analytics = () => {
  const { darkMode } = useTheme();
  const [timeRange, setTimeRange] = useState('week');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [animatedValues, setAnimatedValues] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const { toasts, removeToast, showSuccess, showError, showInfo } = useToast();
  
  // Safe data initialization with default values
  const [chartData, setChartData] = useState({
    bandwidth: {
      week: [120, 145, 132, 168, 189, 210, 245],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    connections: {
      labels: ['Active', 'Inactive', 'Maintenance'],
      values: [847, 123, 45],
      colors: ['#3b82f6', '#ef4444', '#f59e0b']
    },
    buildings: {
      labels: ['20F Building', '11F Building', '7 Tower', 'Other'],
      values: [22, 33, 12, 18],
      colors: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b']
    },
    traffic: {
      labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
      download: [45, 32, 156, 245, 278, 312, 189],
      upload: [23, 18, 89, 134, 156, 178, 98]
    },
    devices: {
      labels: ['Routers', 'Switches', 'Access Points', 'Firewalls', 'Servers'],
      values: [245, 423, 189, 67, 156],
      colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
    }
  });

  const stats = [
    { 
      title: 'Total Connections', 
      key: 'connections',
      value: '1,015', 
      change: '+12.5%', 
      trend: 'up',
      icon: Wifi, 
      color: '#3b82f6',
      period: 'vs last month'
    },
    { 
      title: 'Active Bandwidth', 
      key: 'bandwidth',
      value: '2.4', 
      unit: 'Gbps', 
      change: '+8.2%', 
      trend: 'up',
      icon: Activity, 
      color: '#10b981',
      period: 'vs last month'
    },
    { 
      title: 'Active Devices', 
      key: 'devices',
      value: '1,284', 
      change: '+5.3%', 
      trend: 'up',
      icon: Server, 
      color: '#8b5cf6',
      period: 'vs last month'
    },
    { 
      title: 'ISP Uptime', 
      key: 'uptime',
      value: '99.97', 
      unit: '%', 
      change: '+0.12%', 
      trend: 'up',
      icon: Globe, 
      color: '#f59e0b',
      period: 'vs last month'
    },
  ];

  const topBuildings = [
    { name: '11F Building', connections: 33, bandwidth: '500 Mbps', growth: '+8%', trend: 'up' },
    { name: '20F Building', connections: 22, bandwidth: '1,000 Mbps', growth: '+12%', trend: 'up' },
    { name: '13F Building', connections: 21, bandwidth: '400 Mbps', growth: '+5%', trend: 'up' },
    { name: '7 Tower Building', connections: 12, bandwidth: '300 Mbps', growth: '-2%', trend: 'down' },
  ];

  const recentAlerts = [
    { type: 'warning', message: 'High bandwidth usage on 11F Building', time: '10 min ago', severity: 'high' },
    { type: 'info', message: 'Backup completed successfully', time: '1 hour ago', severity: 'low' },
    { type: 'success', message: 'New device added to 20F Building', time: '2 hours ago', severity: 'low' },
    { type: 'critical', message: 'Link failure detected on backup connection', time: '3 hours ago', severity: 'high' },
  ];

  // Prepare export data
  const exportData = [
    { 
      building: '20F Building', 
      connections: 22, 
      bandwidth: '1000 Mbps', 
      status: 'Active',
      uptime: '99.9%',
      devices: 29
    },
    { 
      building: '11F Building', 
      connections: 33, 
      bandwidth: '500 Mbps', 
      status: 'Active',
      uptime: '99.8%',
      devices: 33
    },
    { 
      building: '7 Tower Building', 
      connections: 12, 
      bandwidth: '300 Mbps', 
      status: 'Active',
      uptime: '99.7%',
      devices: 12
    },
    { 
      building: '13F Building', 
      connections: 21, 
      bandwidth: '400 Mbps', 
      status: 'Active',
      uptime: '99.9%',
      devices: 21
    },
  ];

  // Animated counter effect
  useEffect(() => {
    const targets = {
      connections: 1015,
      bandwidth: 2.4,
      devices: 1284,
      uptime: 99.97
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
    
    setTimeout(() => setIsLoaded(true), 500);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showSuccess('Data refreshed successfully!');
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

  // Bar Chart Component with safe data handling
  const BarChart = ({ data = [], labels = [], colors = [], height = 200 }) => {
    if (!data || data.length === 0) {
      return (
        <div className="flex items-center justify-center" style={{ height }}>
          <p className="text-sm" style={{ color: ThemeStyles.textSecondary }}>No data available</p>
        </div>
      );
    }
    
    const maxValue = Math.max(...data);
    
    return (
      <div className="relative" style={{ height }}>
        <div className="flex items-end justify-around h-full gap-2">
          {data.map((value, index) => {
            const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full">
                  <div 
                    className="w-full rounded-t-lg"
                    style={{ 
                      height: `${percentage}%`,
                      minHeight: '4px',
                      backgroundColor: colors?.[index] || '#3b82f6',
                      animation: `growBar 0.8s ease-out ${index * 0.1}s both`
                    }}
                  />
                </div>
                <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>
                  {labels[index] || ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Line Chart Component with safe data handling
  const LineChartComponent = ({ data = [], labels = [], height = 200 }) => {
    if (!data || data.length === 0) {
      return (
        <div className="flex items-center justify-center" style={{ height }}>
          <p className="text-sm" style={{ color: ThemeStyles.textSecondary }}>No data available</p>
        </div>
      );
    }
    
    const maxValue = Math.max(...data);
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = maxValue > 0 ? 100 - ((value / maxValue) * 100) : 50;
      return `${x},${y}`;
    }).join(' ');
    
    return (
      <div className="relative" style={{ height }}>
        <svg width="100%" height={height} preserveAspectRatio="none" className="overflow-visible">
          {[0, 25, 50, 75, 100].map((line, idx) => (
            <line
              key={line}
              x1="0"
              y1={`${line}%`}
              x2="100%"
              y2={`${line}%`}
              stroke={ThemeStyles.borderColor}
              strokeWidth="1"
              strokeDasharray="4"
              style={{ animation: `fadeInLine 0.5s ease-out ${idx * 0.1}s both` }}
            />
          ))}
          
          <polygon
            points={`0,100 ${points} 100,100`}
            fill="rgba(59, 130, 246, 0.1)"
            style={{ animation: 'fadeIn 0.8s ease-out both' }}
          />
          
          <polyline
            points={points}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ 
              strokeDasharray: '1000',
              strokeDashoffset: '1000',
              animation: 'drawLine 1.5s ease-out forwards'
            }}
          />
          
          {data.map((value, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = maxValue > 0 ? 100 - ((value / maxValue) * 100) : 50;
            return (
              <circle
                key={index}
                cx={`${x}%`}
                cy={`${y}%`}
                r="4"
                fill="#3b82f6"
                stroke={ThemeStyles.cardBg}
                strokeWidth="2"
                style={{ animation: `popIn 0.4s ease-out ${index * 0.1}s both` }}
              />
            );
          })}
        </svg>
        
        <div className="flex justify-between mt-2">
          {labels.map((label, index) => (
            <div key={index} className="text-xs" style={{ color: ThemeStyles.textSecondary, animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both` }}>
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Donut Chart Component with safe data handling
  const DonutChart = ({ data = { labels: [], values: [], colors: [] }, size = 180 }) => {
    const total = data.values?.reduce((a, b) => a + b, 0) || 0;
    if (total === 0) {
      return (
        <div className="flex items-center justify-center" style={{ width: size, height: size }}>
          <p className="text-sm" style={{ color: ThemeStyles.textSecondary }}>No data</p>
        </div>
      );
    }
    
    let currentAngle = 0;
    const radius = size / 2 - 20;
    const center = size / 2;
    
    const getPathCoordinates = (angle) => {
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return { x, y };
    };
    
    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {data.values.map((value, index) => {
            const percentage = (value / total) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + percentage;
            currentAngle = endAngle;
            
            const startRad = (startAngle - 90) * Math.PI / 180;
            const endRad = (endAngle - 90) * Math.PI / 180;
            
            const startX = center + radius * Math.cos(startRad);
            const startY = center + radius * Math.sin(startRad);
            const endX = center + radius * Math.cos(endRad);
            const endY = center + radius * Math.sin(endRad);
            
            const largeArcFlag = percentage > 180 ? 1 : 0;
            
            const pathData = [
              `M ${center} ${center}`,
              `L ${startX} ${startY}`,
              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
              'Z'
            ].join(' ');
            
            return (
              <path
                key={index}
                d={pathData}
                fill={data.colors?.[index] || '#3b82f6'}
                stroke={ThemeStyles.cardBg}
                strokeWidth="2"
                style={{ animation: `pieSlice 0.8s ease-out ${index * 0.1}s both` }}
              />
            );
          })}
          <circle cx={center} cy={center} r={radius * 0.6} fill={ThemeStyles.cardBg} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>{total}</div>
            <div className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Total</div>
          </div>
        </div>
      </div>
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
        title="Export Analytics Data"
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
          filename: `analytics_export_${new Date().toISOString().split('T')[0]}`
        }}
      />

      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className={isLoaded ? 'animate-slideInRight' : 'opacity-0'}>
            <h1 className="text-xl sm:text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>
              📊 Analytics Dashboard
            </h1>
            <p className="text-xs sm:text-sm mt-0.5" style={{ color: ThemeStyles.textSecondary }}>
              Real-time network performance monitoring and analytics
            </p>
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-1 sm:gap-2 rounded-lg p-0.5" style={{ backgroundColor: `${ThemeStyles.borderColor}40` }}>
              {['day', 'week', 'month', 'year'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm rounded-md transition-all duration-200 ${
                    timeRange === range ? 'bg-blue-600 text-white' : ''
                  }`}
                  style={timeRange !== range ? { color: ThemeStyles.textSecondary } : {}}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </button>
              ))}
            </div>
            <button
              onClick={handleRefresh}
              className="p-1.5 sm:p-2 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                border: `1px solid ${ThemeStyles.borderColor}`,
              }}
            >
              <RefreshCw size={14} className={`sm:text-base ${isRefreshing ? 'animate-spin' : ''}`} style={{ color: ThemeStyles.textSecondary }} />
            </button>
            <button
              onClick={() => setShowExportModal(true)}
              className="px-2 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-1 sm:gap-2 shadow-sm text-xs sm:text-sm"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Export Report</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-xl p-3 sm:p-4 border transition-colors duration-300"
              style={{
                backgroundColor: ThemeStyles.cardBg,
                borderColor: ThemeStyles.borderColor,
                animation: `scaleIn 0.4s ease-out ${index * 100}ms both`
              }}
            >
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                  <stat.icon size={16} className="sm:text-xl" style={{ color: stat.color }} />
                </div>
                <div className={`flex items-center gap-0.5 text-xs font-medium ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>
                  {animatedValues[stat.key] !== undefined ? 
                    (stat.key === 'bandwidth' ? animatedValues[stat.key] : Math.round(animatedValues[stat.key]).toLocaleString()) 
                    : stat.value}
                  {stat.unit && <span className="text-xs sm:text-sm font-normal ml-0.5" style={{ color: ThemeStyles.textSecondary }}>{stat.unit}</span>}
                </p>
                <p className="text-xs sm:text-sm mt-0.5" style={{ color: ThemeStyles.textSecondary }}>{stat.title}</p>
                <p className="text-xs mt-1 opacity-60" style={{ color: ThemeStyles.textSecondary }}>{stat.period}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Bandwidth Usage Line Chart */}
          <div
            className="rounded-xl border p-4 sm:p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 200ms both`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <LineChart size={16} className="text-blue-500" />
                  Bandwidth Usage Trend
                </h3>
                <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Daily bandwidth consumption over time</p>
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
            <LineChartComponent 
              data={chartData.bandwidth.week} 
              labels={chartData.bandwidth.labels}
              height={280}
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

          {/* Connection Status Donut Chart */}
          <div
            className="rounded-xl border p-4 sm:p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 300ms both`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <PieChart size={16} className="text-purple-500" />
                  Connection Health
                </h3>
                <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Current connection status distribution</p>
              </div>
              <button className="text-xs text-blue-600 hover:underline">View Details →</button>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <DonutChart data={chartData.connections} size={200} />
              <div className="space-y-3">
                {chartData.connections.labels.map((label, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: chartData.connections.colors[index] }}></div>
                    <span className="text-sm" style={{ color: ThemeStyles.textSecondary }}>{label}</span>
                    <span className="text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>{chartData.connections.values[index]}</span>
                    <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>
                      ({Math.round((chartData.connections.values[index] / chartData.connections.values.reduce((a, b) => a + b, 0)) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Second Row Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Traffic Distribution */}
          <div
            className="rounded-xl border p-4 sm:p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 400ms both`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <BarChart3 size={16} className="text-green-500" />
                  Traffic Distribution
                </h3>
                <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Download vs Upload traffic by hour</p>
              </div>
            </div>
            <div className="space-y-4">
              {chartData.traffic.labels.map((label, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: ThemeStyles.textSecondary }}>{label}</span>
                    <span className="font-semibold" style={{ color: ThemeStyles.textPrimary }}>
                      {chartData.traffic.download[idx] + chartData.traffic.upload[idx]} Mbps
                    </span>
                  </div>
                  <div className="flex h-6 rounded-lg overflow-hidden">
                    <div 
                      className="bg-blue-500"
                      style={{ 
                        width: `${(chartData.traffic.download[idx] / (chartData.traffic.download[idx] + chartData.traffic.upload[idx])) * 100}%`,
                        animation: `growWidth 0.8s ease-out ${idx * 0.1}s both`
                      }}
                    >
                      <div className="text-xs text-white text-center leading-6">{chartData.traffic.download[idx]}</div>
                    </div>
                    <div 
                      className="bg-green-500"
                      style={{ 
                        width: `${(chartData.traffic.upload[idx] / (chartData.traffic.download[idx] + chartData.traffic.upload[idx])) * 100}%`,
                        animation: `growWidth 0.8s ease-out ${idx * 0.1 + 0.3}s both`
                      }}
                    >
                      <div className="text-xs text-white text-center leading-6">{chartData.traffic.upload[idx]}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Device Distribution */}
          <div
            className="rounded-xl border p-4 sm:p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 500ms both`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <Cpu size={16} className="text-orange-500" />
                  Device Distribution
                </h3>
                <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Network devices by type</p>
              </div>
            </div>
            <div className="space-y-4">
              {chartData.devices.labels.map((label, index) => {
                const total = chartData.devices.values.reduce((a, b) => a + b, 0);
                const percentage = total > 0 ? (chartData.devices.values[index] / total) * 100 : 0;
                return (
                  <div key={index}>
                    <div className="flex justify-between text-xs mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: chartData.devices.colors[index] }}></div>
                        <span style={{ color: ThemeStyles.textSecondary }}>{label}</span>
                      </div>
                      <span className="font-semibold" style={{ color: ThemeStyles.textPrimary }}>{chartData.devices.values[index]}</span>
                    </div>
                    <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: `${chartData.devices.colors[index]}20` }}>
                      <div 
                        className="h-full rounded-full"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: chartData.devices.colors[index],
                          animation: `growWidth 1s ease-out ${index * 0.15}s both`
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Building Distribution & Top Performers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Building Distribution */}
          <div
            className="rounded-xl border p-4 sm:p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 600ms both`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                  <Building size={16} className="text-indigo-500" />
                  Building Distribution
                </h3>
                <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Connections by building</p>
              </div>
            </div>
            <div className="space-y-4">
              {chartData.buildings.labels.map((label, index) => {
                const total = chartData.buildings.values.reduce((a, b) => a + b, 0);
                const percentage = total > 0 ? (chartData.buildings.values[index] / total) * 100 : 0;
                return (
                  <div key={index}>
                    <div className="flex justify-between text-xs sm:text-sm mb-1">
                      <span style={{ color: ThemeStyles.textSecondary }}>{label}</span>
                      <span className="font-semibold" style={{ color: ThemeStyles.textPrimary }}>{chartData.buildings.values[index]} connections</span>
                    </div>
                    <div className="w-full h-3 rounded-full overflow-hidden" style={{ backgroundColor: `${chartData.buildings.colors[index]}20` }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: chartData.buildings.colors[index],
                          animation: `growWidth 1s ease-out ${index * 0.15}s both`
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Performing Buildings */}
          <div
            className="rounded-xl border transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 700ms both`
            }}
          >
            <div className="p-4 sm:p-5 border-b" style={{ borderColor: ThemeStyles.borderColor }}>
              <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                <Trophy size={16} className="text-yellow-500" />
                Top Performing Buildings
              </h3>
              <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Highest connection counts and growth</p>
            </div>
            <div className="divide-y" style={{ borderColor: ThemeStyles.borderColor }}>
              {topBuildings.map((building, index) => (
                <div 
                  key={index} 
                  className="p-3 sm:p-4 flex items-center justify-between"
                  style={{ backgroundColor: index % 2 === 0 ? 'transparent' : `${ThemeStyles.borderColor}20` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${ThemeStyles.borderColor}40` }}>
                      <span className="text-sm font-bold" style={{ color: ThemeStyles.textPrimary }}>{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>{building.name}</p>
                      <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{building.bandwidth}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold" style={{ color: ThemeStyles.textPrimary }}>{building.connections} conn</p>
                    <p className={`text-xs flex items-center gap-1 justify-end ${building.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {building.trend === 'up' ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                      {building.growth}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Alerts & System Health */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Recent Alerts */}
          <div
            className="rounded-xl border transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 800ms both`
            }}
          >
            <div className="p-4 sm:p-5 border-b" style={{ borderColor: ThemeStyles.borderColor }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
                    <AlertCircle size={16} className="text-red-500" />
                    Recent Alerts
                  </h3>
                  <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Latest system notifications and warnings</p>
                </div>
                <button className="text-xs text-blue-600 hover:underline">View All →</button>
              </div>
            </div>
            <div className="divide-y" style={{ borderColor: ThemeStyles.borderColor }}>
              {recentAlerts.map((alert, index) => (
                <div key={index} className="p-3 sm:p-4 flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    alert.severity === 'high' ? 'bg-red-500' : alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm" style={{ color: ThemeStyles.textPrimary }}>{alert.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock size={10} style={{ color: ThemeStyles.textSecondary }} />
                      <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{alert.time}</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    alert.type === 'warning' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400' :
                    alert.type === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                    alert.type === 'critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                    'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                  }`}>
                    {alert.type}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Health Metrics */}
          <div
            className="rounded-xl border p-4 sm:p-5 transition-colors duration-300"
            style={{
              backgroundColor: ThemeStyles.cardBg,
              borderColor: ThemeStyles.borderColor,
              animation: `slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 900ms both`
            }}
          >
            <h3 className="text-sm sm:text-base font-semibold flex items-center gap-2 mb-4" style={{ color: ThemeStyles.textPrimary }}>
              <Shield size={16} className="text-green-500" />
              System Health Overview
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'CPU Usage', value: 45, unit: '%', color: '#3b82f6' },
                { label: 'Memory Usage', value: 62, unit: '%', color: '#10b981' },
                { label: 'Disk Usage', value: 58, unit: '%', color: '#f59e0b' },
                { label: 'Network Load', value: 38, unit: '%', color: '#8b5cf6' },
              ].map((metric, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: ThemeStyles.textSecondary }}>{metric.label}</span>
                    <span className="font-semibold" style={{ color: ThemeStyles.textPrimary }}>{metric.value}{metric.unit}</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: `${metric.color}20` }}>
                    <div 
                      className="h-full rounded-full"
                      style={{ 
                        width: `${metric.value}%`,
                        backgroundColor: metric.color,
                        animation: `growWidth 1s ease-out ${idx * 0.1}s both`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t" style={{ borderColor: ThemeStyles.borderColor }}>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Overall System Status</span>
                <span className="text-xs font-semibold text-green-500 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Healthy
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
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
        
        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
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
        
        @keyframes growWidth {
          from {
            width: 0%;
          }
          to {
            width: var(--final-width);
          }
        }
        
        @keyframes popIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          70% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes fadeInLine {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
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

// Missing icons
const Building = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="9" y1="22" x2="9" y2="18" />
    <line x1="15" y1="22" x2="15" y2="18" />
    <line x1="8" y1="6" x2="16" y2="6" />
    <line x1="8" y1="10" x2="16" y2="10" />
    <line x1="8" y1="14" x2="12" y2="14" />
  </svg>
);

const Trophy = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

export default Analytics;