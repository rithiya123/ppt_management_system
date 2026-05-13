// src/pages/Telegram.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ToastContainer } from '../components/Toast';
import useToast from '../hooks/useToast';
import {
  Send, Edit2, RefreshCw, CheckCircle, AlertCircle,
  Lock, Key, User, Clock, Activity, Globe,
  MessageCircle, Users, Bell, Zap, Save, X
} from 'lucide-react';

const TelegramPage = () => {
  const { darkMode } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { toasts, removeToast, showSuccess, showError, showInfo } = useToast();

  // Telegram Account Data
  const [telegramAccount, setTelegramAccount] = useState({
    id: 1,
    username: 'ppt_management_bot',
    botToken: '789456123:ABCdefGHIjklMNOpqrsTUVwxyz',
    tokenPreview: '789456123:ABCde...',
    owner: '@admin',
    firstName: 'PPT Management',
    lastName: 'Bot',
    status: 'active',
    description: 'Main Telegram bot for PPT Management System',
    webhook: 'https://api.pptms.com/webhook/telegram',
    lastActive: '2026-05-04T10:30:00',
    totalMessages: 1247,
    activeChats: 23,
    createdAt: '2024-01-15',
    updatedAt: '2026-05-04',
    notificationTypes: ['alerts', 'backup', 'maintenance', 'system', 'connections'],
    isVerified: true
  });

  const [formData, setFormData] = useState({
    username: '',
    botToken: '',
    owner: '',
    firstName: '',
    lastName: '',
    description: '',
    webhook: '',
    notificationTypes: []
  });

  const notificationOptions = [
    { id: 'alerts', label: 'System Alerts', icon: AlertCircle },
    { id: 'backup', label: 'Backup Status', icon: RefreshCw },
    { id: 'maintenance', label: 'Maintenance', icon: Activity },
    { id: 'system', label: 'System Updates', icon: Globe },
    { id: 'connections', label: 'Connection Changes', icon: MessageCircle }
  ];

  // Load account data into form
  useEffect(() => {
    if (isEditing) {
      setFormData({
        username: telegramAccount.username,
        botToken: telegramAccount.botToken,
        owner: telegramAccount.owner,
        firstName: telegramAccount.firstName,
        lastName: telegramAccount.lastName,
        description: telegramAccount.description,
        webhook: telegramAccount.webhook,
        notificationTypes: telegramAccount.notificationTypes
      });
    }
  }, [isEditing, telegramAccount]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      username: telegramAccount.username,
      botToken: telegramAccount.botToken,
      owner: telegramAccount.owner,
      firstName: telegramAccount.firstName,
      lastName: telegramAccount.lastName,
      description: telegramAccount.description,
      webhook: telegramAccount.webhook,
      notificationTypes: telegramAccount.notificationTypes
    });
  };

  const handleSave = () => {
    // Validate form
    if (!formData.username || !formData.botToken) {
      showError('Username and Bot Token are required');
      return;
    }

    // Update account data
    setTelegramAccount({
      ...telegramAccount,
      username: formData.username,
      botToken: formData.botToken,
      tokenPreview: formData.botToken.substring(0, 15) + '...',
      owner: formData.owner,
      firstName: formData.firstName,
      lastName: formData.lastName,
      description: formData.description,
      webhook: formData.webhook,
      notificationTypes: formData.notificationTypes,
      updatedAt: new Date().toISOString()
    });

    setIsEditing(false);
    showSuccess('Telegram bot configuration saved successfully!');
  };

  const handleTestConnection = () => {
    setIsTesting(true);
    // Simulate API call to test bot connection
    setTimeout(() => {
      setIsTesting(false);
      showSuccess('Connection test successful! Bot is responding.');
    }, 1500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
      showSuccess('Telegram data refreshed successfully!');
    }, 1000);
  };

  const toggleNotification = (notificationId) => {
    setFormData(prev => ({
      ...prev,
      notificationTypes: prev.notificationTypes.includes(notificationId)
        ? prev.notificationTypes.filter(id => id !== notificationId)
        : [...prev.notificationTypes, notificationId]
    }));
  };

  const ThemeStyles = {
    background: darkMode ? '#0f172a' : '#f8fafc',
    cardBg: darkMode ? '#1e293b' : '#ffffff',
    borderColor: darkMode ? '#334155' : '#e2e8f0',
    textPrimary: darkMode ? '#f1f5f9' : '#1e293b',
    textSecondary: darkMode ? '#94a3b8' : '#64748b',
    inputBg: darkMode ? '#334155' : '#ffffff',
    inputBorder: darkMode ? '#475569' : '#cbd5e1',
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
  };

  return (
    <div style={{ backgroundColor: ThemeStyles.background, minHeight: '100vh' }} className="p-6 transition-colors duration-300">
      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="animate-slideInRight">
            <h1 className="text-2xl font-bold transition-colors duration-300" style={{ color: ThemeStyles.textPrimary }}>
              <Send className="inline-block mr-2 mb-1" size={24} />
              Telegram Integration
            </h1>
            <p className="text-sm mt-1 transition-colors duration-300" style={{ color: ThemeStyles.textSecondary }}>
              Configure your Telegram bot for system notifications and alerts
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
            {!isEditing && (
              <button
                onClick={handleEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-2 shadow-sm"
              >
                <Edit2 size={16} />
                Edit Configuration
              </button>
            )}
          </div>
        </div>

        {/* Main Configuration Card */}
        <div className="rounded-xl border overflow-hidden transition-all duration-300"
          style={{ backgroundColor: ThemeStyles.cardBg, borderColor: ThemeStyles.borderColor }}>
          
          {/* Status Bar */}
          <div className="p-4 border-b flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: ThemeStyles.borderColor, backgroundColor: `${ThemeStyles.borderColor}10` }}>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${telegramAccount.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>
                Status: {telegramAccount.status === 'active' ? 'Connected' : 'Disconnected'}
              </span>
              {telegramAccount.isVerified && (
                <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                  <CheckCircle size={12} />
                  Verified
                </span>
              )}
            </div>
            <button
              onClick={handleTestConnection}
              disabled={isTesting}
              className="px-3 py-1 text-sm rounded-lg transition-all duration-200 flex items-center gap-2"
              style={{
                backgroundColor: `${ThemeStyles.borderColor}20`,
                color: ThemeStyles.textSecondary
              }}
            >
              {isTesting ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <Activity size={14} />
                  Test Connection
                </>
              )}
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6">
            {!isEditing ? (
              // View Mode
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: `${ThemeStyles.borderColor}10` }}>
                      <User size={20} style={{ color: ThemeStyles.textSecondary }} />
                      <div>
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Bot Username</p>
                        <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>
                          @{telegramAccount.username}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: `${ThemeStyles.borderColor}10` }}>
                      <Key size={20} style={{ color: ThemeStyles.textSecondary }} />
                      <div>
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Bot Token</p>
                        <p className="text-sm font-mono" style={{ color: ThemeStyles.textPrimary }}>
                          {telegramAccount.tokenPreview}
                        </p>
                        <button className="text-xs text-blue-500 mt-1 hover:underline">
                          Reveal token
                        </button>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: `${ThemeStyles.borderColor}10` }}>
                      <User size={20} style={{ color: ThemeStyles.textSecondary }} />
                      <div>
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Bot Owner</p>
                        <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>
                          {telegramAccount.owner}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: `${ThemeStyles.borderColor}10` }}>
                      <Globe size={20} style={{ color: ThemeStyles.textSecondary }} />
                      <div>
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Webhook URL</p>
                        <p className="text-sm font-mono break-all" style={{ color: ThemeStyles.textPrimary }}>
                          {telegramAccount.webhook}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: `${ThemeStyles.borderColor}10` }}>
                      <MessageCircle size={20} style={{ color: ThemeStyles.textSecondary }} />
                      <div>
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Bot Name</p>
                        <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>
                          {telegramAccount.firstName} {telegramAccount.lastName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: `${ThemeStyles.borderColor}10` }}>
                      <FileText size={20} style={{ color: ThemeStyles.textSecondary }} />
                      <div className="flex-1">
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Description</p>
                        <p className="text-sm" style={{ color: ThemeStyles.textPrimary }}>
                          {telegramAccount.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: `${ThemeStyles.borderColor}10` }}>
                      <Bell size={20} style={{ color: ThemeStyles.textSecondary }} />
                      <div className="flex-1">
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Notification Types</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {telegramAccount.notificationTypes.map(type => (
                            <span key={type} className="px-2 py-0.5 text-xs rounded-full"
                              style={{ backgroundColor: `${ThemeStyles.borderColor}30`, color: ThemeStyles.textSecondary }}>
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t" style={{ borderColor: ThemeStyles.borderColor }}>
                  <div className="text-center">
                    <p className="text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>{telegramAccount.totalMessages}</p>
                    <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Total Messages</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold" style={{ color: ThemeStyles.textPrimary }}>{telegramAccount.activeChats}</p>
                    <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>Active Chats</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>Created</p>
                    <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{new Date(telegramAccount.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>Last Active</p>
                    <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{formatDate(telegramAccount.lastActive)}</p>
                  </div>
                </div>
              </div>
            ) : (
              // Edit Mode
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                      Bot Username *
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                      <input
                        type="text"
                        required
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                        style={{
                          backgroundColor: ThemeStyles.inputBg,
                          border: `1px solid ${ThemeStyles.inputBorder}`,
                          color: ThemeStyles.textPrimary
                        }}
                        placeholder="e.g., ppt_management_bot"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                      Bot Token *
                    </label>
                    <div className="relative">
                      <Key size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                      <input
                        type="text"
                        required
                        value={formData.botToken}
                        onChange={(e) => setFormData({ ...formData, botToken: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                        style={{
                          backgroundColor: ThemeStyles.inputBg,
                          border: `1px solid ${ThemeStyles.inputBorder}`,
                          color: ThemeStyles.textPrimary
                        }}
                        placeholder="Enter bot token from BotFather"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                      Bot Owner
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                      <input
                        type="text"
                        value={formData.owner}
                        onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                        style={{
                          backgroundColor: ThemeStyles.inputBg,
                          border: `1px solid ${ThemeStyles.inputBorder}`,
                          color: ThemeStyles.textPrimary
                        }}
                        placeholder="@username"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                      Webhook URL
                    </label>
                    <div className="relative">
                      <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                      <input
                        type="url"
                        value={formData.webhook}
                        onChange={(e) => setFormData({ ...formData, webhook: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                        style={{
                          backgroundColor: ThemeStyles.inputBg,
                          border: `1px solid ${ThemeStyles.inputBorder}`,
                          color: ThemeStyles.textPrimary
                        }}
                        placeholder="https://your-domain.com/webhook"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                      First Name
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                      style={{
                        backgroundColor: ThemeStyles.inputBg,
                        border: `1px solid ${ThemeStyles.inputBorder}`,
                        color: ThemeStyles.textPrimary
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                      style={{
                        backgroundColor: ThemeStyles.inputBg,
                        border: `1px solid ${ThemeStyles.inputBorder}`,
                        color: ThemeStyles.textPrimary
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                    style={{
                      backgroundColor: ThemeStyles.inputBg,
                      border: `1px solid ${ThemeStyles.inputBorder}`,
                      color: ThemeStyles.textPrimary
                    }}
                    placeholder="Describe what this bot does..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: ThemeStyles.textSecondary }}>
                    Notification Types
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {notificationOptions.map(option => {
                      const Icon = option.icon;
                      const isSelected = formData.notificationTypes.includes(option.id);
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => toggleNotification(option.id)}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 flex items-center gap-2 ${
                            isSelected
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          <Icon size={16} className={isSelected ? 'text-blue-500' : 'text-gray-400'} />
                          <span className={`text-sm ${isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'}`}>
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex gap-3 pt-4 border-t" style={{ borderColor: ThemeStyles.borderColor }}>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                  >
                    <Save size={16} />
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 px-4 py-2 border rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                    style={{ borderColor: ThemeStyles.borderColor, color: ThemeStyles.textSecondary }}
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Instructions Card */}
        <div className="rounded-xl border p-6 transition-all duration-300"
          style={{ backgroundColor: ThemeStyles.cardBg, borderColor: ThemeStyles.borderColor }}>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2" style={{ color: ThemeStyles.textPrimary }}>
            <MessageCircle size={20} />
            How to Set Up Your Telegram Bot
          </h3>
          <div className="space-y-3 text-sm" style={{ color: ThemeStyles.textSecondary }}>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-bold">1</span>
              <p>Open Telegram and search for <strong className="text-blue-600">@BotFather</strong></p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-bold">2</span>
              <p>Send <strong className="text-blue-600">/newbot</strong> command to create a new bot</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-bold">3</span>
              <p>Choose a name and username for your bot (must end with 'bot')</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-bold">4</span>
              <p>Copy the API token provided by BotFather</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-bold">5</span>
              <p>Paste the token in the form above and configure your settings</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-bold">6</span>
              <p>Click "Test Connection" to verify everything works</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-slideInRight { animation: slideInRight 0.5s ease-out forwards; opacity: 0; }
        .animate-pulse { animation: pulse 2s ease-in-out infinite; }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

// Missing FileText icon
const FileText = ({ size, className, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

export default TelegramPage;