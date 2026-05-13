// src/pages/Users.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ExportModal from '../components/ExportModal';
import { ToastContainer } from '../components/Toast';
import useToast from '../hooks/useToast';
import exportService from '../services/export.service';
import {
  Users, Plus, Edit2, Trash2, Search, Download, Upload,
  User, Mail, Phone, MapPin, Calendar, Clock, CheckCircle,
  AlertCircle, Shield, Key, Lock, Unlock, RefreshCw,
  Filter, X, ChevronDown, ChevronUp, Globe, Eye, Settings,
  Award, Activity, Server, Wifi
} from 'lucide-react';

const UsersPage = () => {
  const { darkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showPassword, setShowPassword] = useState({});
  const { toasts, removeToast, showSuccess, showError, showInfo } = useToast();

  // Users data
  const [users, setUsers] = useState([
    {
      id: 1,
      username: 'admin',
      email: 'admin@pptms.com',
      firstName: 'Administrator',
      lastName: 'System',
      fullName: 'Administrator System',
      role: 'super_admin',
      roleLabel: 'Super Administrator',
      status: 'active',
      department: 'IT Management',
      position: 'System Administrator',
      phone: '+855 12 345 678',
      address: 'Phnom Penh, Cambodia',
      lastLogin: '2026-05-04T10:30:00',
      createdAt: '2024-01-15',
      updatedAt: '2026-05-04',
      permissions: ['all'],
      avatar: null,
      twoFactorEnabled: true,
      loginAttempts: 0
    },
    {
      id: 2,
      username: 'network_ops',
      email: 'network@pptms.com',
      firstName: 'Network',
      lastName: 'Operator',
      fullName: 'Network Operator',
      role: 'network_admin',
      roleLabel: 'Network Administrator',
      status: 'active',
      department: 'Network Operations',
      position: 'Network Engineer',
      phone: '+855 23 456 789',
      address: 'Phnom Penh, Cambodia',
      lastLogin: '2026-05-04T09:15:00',
      createdAt: '2024-02-20',
      updatedAt: '2026-05-03',
      permissions: ['view_connections', 'edit_bandwidth', 'view_buildings'],
      avatar: null,
      twoFactorEnabled: false,
      loginAttempts: 0
    },
    {
      id: 3,
      username: 'support_team',
      email: 'support@pptms.com',
      firstName: 'Support',
      lastName: 'Team',
      fullName: 'Support Team',
      role: 'support',
      roleLabel: 'Support Agent',
      status: 'active',
      department: 'Customer Support',
      position: 'Support Specialist',
      phone: '+855 89 123 456',
      address: 'Phnom Penh, Cambodia',
      lastLogin: '2026-05-03T16:20:00',
      createdAt: '2024-03-10',
      updatedAt: '2026-05-02',
      permissions: ['view_tickets', 'reply_tickets', 'view_customers'],
      avatar: null,
      twoFactorEnabled: false,
      loginAttempts: 1
    },
    {
      id: 4,
      username: 'viewer',
      email: 'viewer@pptms.com',
      firstName: 'View',
      lastName: 'Only',
      fullName: 'View Only',
      role: 'viewer',
      roleLabel: 'Viewer',
      status: 'inactive',
      department: 'Guest',
      position: 'Read Only User',
      phone: '+855 12 987 654',
      address: 'Phnom Penh, Cambodia',
      lastLogin: '2026-04-28T14:30:00',
      createdAt: '2024-04-05',
      updatedAt: '2026-04-28',
      permissions: ['view_dashboard', 'view_reports'],
      avatar: null,
      twoFactorEnabled: false,
      loginAttempts: 3
    },
    {
      id: 5,
      username: 'tech_lead',
      email: 'techlead@pptms.com',
      firstName: 'Technical',
      lastName: 'Lead',
      fullName: 'Technical Lead',
      role: 'tech_admin',
      roleLabel: 'Technical Administrator',
      status: 'active',
      department: 'Technical Operations',
      position: 'Technical Lead',
      phone: '+855 16 543 210',
      address: 'Phnom Penh, Cambodia',
      lastLogin: '2026-05-04T08:00:00',
      createdAt: '2024-03-15',
      updatedAt: '2026-05-04',
      permissions: ['all_technical', 'server_access', 'database_view'],
      avatar: null,
      twoFactorEnabled: true,
      loginAttempts: 0
    }
  ]);

  // Role options
  const roleOptions = [
    { value: 'super_admin', label: 'Super Administrator', color: '#ef4444', icon: Shield },
    { value: 'tech_admin', label: 'Technical Administrator', color: '#f59e0b', icon: Server },
    { value: 'network_admin', label: 'Network Administrator', color: '#3b82f6', icon: Wifi },
    { value: 'support', label: 'Support Agent', color: '#10b981', icon: Activity },
    { value: 'viewer', label: 'Viewer', color: '#8b5cf6', icon: Eye }
  ];

  // Status options
  const statusOptions = [
    { value: 'active', label: 'Active', color: '#10b981' },
    { value: 'inactive', label: 'Inactive', color: '#6b7280' },
    { value: 'suspended', label: 'Suspended', color: '#ef4444' }
  ];

  // Stats cards
  const statsCards = [
    { label: 'Total Users', value: users.length, icon: Users, color: '#3b82f6', change: '+2' },
    { label: 'Active Users', value: users.filter(u => u.status === 'active').length, icon: CheckCircle, color: '#10b981', change: '+1' },
    { label: 'Admins', value: users.filter(u => u.role === 'super_admin' || u.role === 'tech_admin').length, icon: Shield, color: '#8b5cf6', change: '0' },
    { label: '2FA Enabled', value: users.filter(u => u.twoFactorEnabled).length, icon: Lock, color: '#f59e0b', change: '+2' },
    { label: 'Last 7 Days', value: users.filter(u => new Date(u.lastLogin) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length, icon: Activity, color: '#06b6d4', change: '+5' }
  ];

  // Prepare export data
  const exportData = users.map(user => ({
    'Username': user.username,
    'Full Name': user.fullName,
    'Email': user.email,
    'Role': user.roleLabel,
    'Status': user.status,
    'Department': user.department,
    'Position': user.position,
    'Phone': user.phone,
    'Address': user.address,
    '2FA Enabled': user.twoFactorEnabled ? 'Yes' : 'No',
    'Last Login': new Date(user.lastLogin).toLocaleString(),
    'Created At': new Date(user.createdAt).toLocaleDateString(),
    'Permissions': user.permissions.join(', ')
  }));

  const handleAddUser = () => {
    setSelectedUser(null);
    setShowAddUser(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowAddUser(true);
  };

  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setUsers(users.filter(u => u.id !== selectedUser.id));
    setShowDeleteConfirm(false);
    setSelectedUser(null);
    showSuccess(`${selectedUser?.fullName} deleted successfully`);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showSuccess('Users data refreshed successfully!');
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

  const toggleUserStatus = (user) => {
    const newStatus = user.status === 'active' ? 'inactive' : 'active';
    setUsers(users.map(u => 
      u.id === user.id ? { ...u, status: newStatus } : u
    ));
    showSuccess(`${user.fullName} status updated to ${newStatus}`);
  };

  const filteredUsers = users.filter(user =>
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.department.toLowerCase().includes(searchTerm.toLowerCase())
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
          {stat.value}
        </p>
        <p className="text-sm mt-1" style={{ color: ThemeStyles.textSecondary }}>{stat.label}</p>
      </div>
    </div>
  );

  const AddUserModal = () => {
    const [formData, setFormData] = useState({
      username: '',
      email: '',
      firstName: '',
      lastName: '',
      role: 'viewer',
      status: 'active',
      department: '',
      position: '',
      phone: '',
      address: '',
      password: '',
      confirmPassword: '',
      twoFactorEnabled: false
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      
      if (formData.password !== formData.confirmPassword) {
        showError('Passwords do not match');
        return;
      }

      const newUser = {
        id: users.length + 1,
        username: formData.username,
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        fullName: `${formData.firstName} ${formData.lastName}`,
        role: formData.role,
        roleLabel: roleOptions.find(r => r.value === formData.role)?.label || formData.role,
        status: formData.status,
        department: formData.department,
        position: formData.position,
        phone: formData.phone,
        address: formData.address,
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        permissions: ['view_dashboard'],
        avatar: null,
        twoFactorEnabled: formData.twoFactorEnabled,
        loginAttempts: 0
      };

      setUsers([...users, newUser]);
      setShowAddUser(false);
      showSuccess(`${newUser.fullName} added successfully`);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
        <div className="rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp" 
          style={{ backgroundColor: ThemeStyles.cardBg }}>
          <div className="sticky top-0 p-6 border-b flex items-center justify-between" style={{ borderColor: ThemeStyles.borderColor, backgroundColor: ThemeStyles.cardBg }}>
            <h3 className="text-xl font-bold" style={{ color: ThemeStyles.textPrimary }}>
              {selectedUser ? 'Edit User' : 'Add New User'}
            </h3>
            <button onClick={() => { setShowAddUser(false); setSelectedUser(null); }} className="p-1 rounded-lg transition-all duration-200">
              <X size={20} style={{ color: ThemeStyles.textSecondary }} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                  Username *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  Email *
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                  Last Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                  Role *
                </label>
                <select
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}
                >
                  {roleOptions.map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}
                >
                  {statusOptions.map(status => (
                    <option key={status.value} value={status.value}>{status.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                  Department
                </label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                  Position
                </label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>
                  Phone
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  Address
                </label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  Password {!selectedUser && '*'}
                </label>
                <div className="relative">
                  <Key size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                  <input
                    type="password"
                    required={!selectedUser}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  Confirm Password {!selectedUser && '*'}
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: ThemeStyles.textSecondary }} />
                  <input
                    type="password"
                    required={!selectedUser}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    style={{
                      backgroundColor: ThemeStyles.inputBg,
                      border: `1px solid ${ThemeStyles.inputBorder}`,
                      color: ThemeStyles.textPrimary
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.twoFactorEnabled}
                  onChange={(e) => setFormData({ ...formData, twoFactorEnabled: e.target.checked })}
                  className="w-4 h-4 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm" style={{ color: ThemeStyles.textSecondary }}>Enable Two-Factor Authentication (2FA)</span>
              </label>
            </div>

            <div className="flex gap-3 pt-4 border-t" style={{ borderColor: ThemeStyles.borderColor }}>
              <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium">
                {selectedUser ? 'Update' : 'Create'} User
              </button>
              <button type="button" onClick={() => { setShowAddUser(false); setSelectedUser(null); }} className="flex-1 px-4 py-2 border rounded-lg transition-all duration-200 font-medium"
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
          <h3 className="text-lg font-bold text-center mb-2" style={{ color: ThemeStyles.textPrimary }}>Delete User</h3>
          <p className="text-center text-sm mb-6" style={{ color: ThemeStyles.textSecondary }}>
            Are you sure you want to delete "{selectedUser?.fullName}"? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <button onClick={confirmDelete} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium">
              Delete
            </button>
            <button onClick={() => { setShowDeleteConfirm(false); setSelectedUser(null); }} className="flex-1 px-4 py-2 border rounded-lg transition-all duration-200 font-medium"
              style={{ borderColor: ThemeStyles.borderColor, color: ThemeStyles.textSecondary }}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const getRoleBadge = (role) => {
    const roleConfig = roleOptions.find(r => r.value === role);
    if (!roleConfig) return null;
    
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full"
        style={{ backgroundColor: `${roleConfig.color}15`, color: roleConfig.color }}>
        {roleConfig.label}
      </span>
    );
  };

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
        title="Export Users Data"
        options={{
          formats: [
            { id: 'csv', label: 'CSV', icon: 'FileText', description: 'Comma separated values' },
            { id: 'excel', label: 'Excel', icon: 'FileSpreadsheet', description: 'Microsoft Excel format' },
            { id: 'json', label: 'JSON', icon: 'FileJson', description: 'JavaScript Object Notation' },
          ],
          filename: `users_export_${new Date().toISOString().split('T')[0]}`
        }}
      />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="animate-slideInRight">
            <h1 className="text-2xl font-bold transition-colors duration-300" style={{ color: ThemeStyles.textPrimary }}>
              👥 User Management
            </h1>
            <p className="text-sm mt-1 transition-colors duration-300" style={{ color: ThemeStyles.textSecondary }}>
              Manage system users, roles, and permissions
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
              onClick={handleAddUser}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-2 shadow-sm"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Add User</span>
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
              placeholder="Search users by name, username, email, or department..."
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

        {/* Filters Panel */}
        {showFilters && (
          <div className="rounded-xl border p-4 transition-all duration-300 animate-slideUp"
            style={{ backgroundColor: ThemeStyles.cardBg, borderColor: ThemeStyles.borderColor }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Role</label>
                <select className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}>
                  <option>All Roles</option>
                  {roleOptions.map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>Status</label>
                <select className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}>
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Suspended</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: ThemeStyles.textSecondary }}>2FA Status</label>
                <select className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{
                    backgroundColor: ThemeStyles.inputBg,
                    border: `1px solid ${ThemeStyles.inputBorder}`,
                    color: ThemeStyles.textPrimary
                  }}>
                  <option>All</option>
                  <option>Enabled</option>
                  <option>Disabled</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Users Table */}
        <div className="rounded-xl border overflow-hidden transition-all duration-300"
          style={{ backgroundColor: ThemeStyles.cardBg, borderColor: ThemeStyles.borderColor }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b" style={{ backgroundColor: `${ThemeStyles.borderColor}20`, borderColor: ThemeStyles.borderColor }}>
                <tr>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>User</th>
                  <th className="text-left p-3 text-xs font-medium hidden md:table-cell" style={{ color: ThemeStyles.textSecondary }}>Contact</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Role</th>
                  <th className="text-left p-3 text-xs font-medium hidden sm:table-cell" style={{ color: ThemeStyles.textSecondary }}>Department</th>
                  <th className="text-left p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Status</th>
                  <th className="text-left p-3 text-xs font-medium hidden lg:table-cell" style={{ color: ThemeStyles.textSecondary }}>Last Login</th>
                  <th className="text-center p-3 text-xs font-medium" style={{ color: ThemeStyles.textSecondary }}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: ThemeStyles.borderColor }}>
                {filteredUsers.map((user, index) => (
                  <tr key={user.id} className="transition-all duration-200 hover:bg-opacity-50"
                    style={{ animation: `slideUp 0.4s ease-out ${index * 0.05}s both` }}>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                          {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: ThemeStyles.textPrimary }}>{user.fullName}</p>
                          <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>@{user.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 hidden md:table-cell">
                      <div>
                        <p className="text-sm" style={{ color: ThemeStyles.textSecondary }}>{user.email}</p>
                        <p className="text-xs" style={{ color: ThemeStyles.textSecondary }}>{user.phone}</p>
                      </div>
                    </td>
                    <td className="p-3">
                      {getRoleBadge(user.role)}
                    </td>
                    <td className="p-3 hidden sm:table-cell">
                      <span className="text-sm" style={{ color: ThemeStyles.textSecondary }}>{user.department}</span>
                    </td>
                    <td className="p-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full ${
                        user.status === 'active'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}`} />
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-3 hidden lg:table-cell">
                      <span className="text-sm" style={{ color: ThemeStyles.textSecondary }}>
                        {new Date(user.lastLogin).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="p-1 rounded-lg transition-all duration-200 hover:scale-105"
                          style={{ color: ThemeStyles.textSecondary }}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => toggleUserStatus(user)}
                          className="p-1 rounded-lg transition-all duration-200 hover:scale-105"
                          style={{ color: user.status === 'active' ? '#ef4444' : '#10b981' }}
                        >
                          {user.status === 'active' ? <Lock size={16} /> : <Unlock size={16} />}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user)}
                          className="p-1 rounded-lg transition-all duration-200 hover:scale-105"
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
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users size={48} className="mx-auto mb-4" style={{ color: ThemeStyles.textSecondary }} />
            <h3 className="text-lg font-medium mb-1" style={{ color: ThemeStyles.textPrimary }}>No users found</h3>
            <p className="text-sm" style={{ color: ThemeStyles.textSecondary }}>
              Try adjusting your search or add a new user
            </p>
          </div>
        )}
      </div>

      {showAddUser && <AddUserModal />}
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

export default UsersPage;