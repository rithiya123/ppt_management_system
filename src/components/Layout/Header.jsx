// src/components/Header/Header.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Search, ChevronDown, Download, Plus, ClipboardList, Sun, Moon, LogOut, User, Settings, HelpCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import authService from '../../services/auth.service';

const Header = ({ collapsed, setMobileMenuOpen }) => {
  const navigate = useNavigate();
  const { darkMode, setDarkMode } = useTheme();
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const notifRef = useRef(null);
  const userRef = useRef(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get current user from auth service
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  }, []);

  const notifications = [
    { id: 1, message: 'New connection added by Admin', time: '5 min ago', read: false, type: 'connection' },
    { id: 2, message: 'Connection #CUST1590 went offline', time: '1 hour ago', read: false, type: 'alert' },
    { id: 3, message: 'System update completed successfully', time: '2 hours ago', read: true, type: 'system' },
    { id: 4, message: 'Backup completed successfully', time: '5 hours ago', read: true, type: 'system' },
  ];
  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false);
      if (userRef.current && !userRef.current.contains(e.target)) setShowUser(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/connections?search=${searchTerm}`);
    setSearchTerm('');
  };

  const handleNotificationClick = (notification) => {
    setShowNotif(false);
    if (notification.type === 'connection') {
      navigate('/connections');
    } else if (notification.type === 'alert') {
      navigate('/activity-log');
    }
  };

  const handleViewAllNotifications = () => {
    setShowNotif(false);
    navigate('/activity-log');
  };

  const handleProfile = () => {
    setShowUser(false);
    navigate('/profile');
  };

  const handleSettings = () => {
    setShowUser(false);
    navigate('/settings');
  };

  const handleHelp = () => {
    setShowUser(false);
    navigate('/help');
  };

  const handleLogout = async () => {
    setShowUser(false);
    await authService.logout();
    navigate('/login');
  };

  const handleExport = () => {
    alert('Exporting data...');
  };

  const handleAddConnection = () => {
    navigate('/connections/add');
  };

  const handleActivityLog = () => {
    navigate('/activity-log');
  };

  // Theme tokens
  const dm = darkMode;
  const headerBg = dm ? '#111c2d' : '#ffffff';
  const borderClr = dm ? '#1e2d42' : '#e8ecf4';
  const textPrimary = dm ? '#e2e8f0' : '#1e293b';
  const textMuted = dm ? '#64748b' : '#64748b';
  const searchBg = dm ? '#1a2840' : '#f4f6fb';
  const searchBorder = dm ? '#1e2d42' : '#e8ecf4';
  const iconClr = dm ? '#94a3b8' : '#64748b';
  const btnBorder = dm ? '#1e2d42' : '#e8ecf4';
  const btnHoverBg = dm ? '#1a2840' : '#f4f6fb';
  const btnTextClr = dm ? '#94a3b8' : '#475569';
  const dropBg = dm ? '#142035' : '#ffffff';
  const dropBorder = dm ? '#1e2d42' : '#e8ecf4';
  const dropHoverBg = dm ? '#1a2840' : '#f4f6fb';
  const notifUnread = dm ? '#1a2840' : '#f8faff';
  const dividerClr = dm ? '#1e2d42' : '#e8ecf4';

  const IconBtn = ({ children, active, onClick, badge }) => (
    <button
      onClick={onClick}
      style={{
        width: 36, height: 36,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: active ? (dm ? '#1a2840' : '#f0f4ff') : 'transparent',
        border: 'none', borderRadius: 9, cursor: 'pointer',
        color: iconClr, transition: 'background 0.15s', position: 'relative',
      }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.background = dm ? '#1a2840' : '#f4f6fb'; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
    >
      {children}
      {badge > 0 && (
        <span style={{
          position: 'absolute', top: 7, right: 7,
          width: 8, height: 8, background: '#ef4444',
          borderRadius: '50%', border: `1.5px solid ${headerBg}`,
        }} />
      )}
    </button>
  );

  const userName = user?.name || 'Boroth';
  const userEmail = user?.email || 'boroth@pptms.com';
  const userRole = user?.role || 'System Administrator';
  const userAvatar = userName.charAt(0).toUpperCase();

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 20,
      background: headerBg,
      borderBottom: `1px solid ${borderClr}`,
      transition: 'background 0.2s, border-color 0.2s',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', height: 56,
      }}>
        {/* Left section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="mobile-only"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: 6, borderRadius: 8, display: 'flex', alignItems: 'center',
              color: iconClr, transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = dm ? '#1a2840' : '#f4f6fb'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}
          >
            <Menu size={20} />
          </button>

          <form onSubmit={handleSearch} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: searchBg, border: `1px solid ${searchBorder}`,
            borderRadius: 9, padding: '7px 14px', width: 280,
            transition: 'background 0.2s',
          }}>
            <Search size={15} style={{ color: textMuted, flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search connections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                border: 'none', background: 'none', outline: 'none',
                fontSize: 13, color: textPrimary, width: '100%',
              }}
            />
          </form>
        </div>

        {/* Right section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            onClick={handleActivityLog}
            className="hide-sm"
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 12px', background: 'none',
              border: `1px solid ${btnBorder}`, borderRadius: 9, cursor: 'pointer',
              color: btnTextClr, fontSize: 13, transition: 'all 0.15s',
            }}
            onMouseEnter={e => { 
              e.currentTarget.style.background = btnHoverBg; 
              e.currentTarget.style.borderColor = dm ? '#2563eb' : '#0a1931'; 
              e.currentTarget.style.color = dm ? '#e2e8f0' : '#0a1931'; 
            }}
            onMouseLeave={e => { 
              e.currentTarget.style.background = 'none'; 
              e.currentTarget.style.borderColor = btnBorder; 
              e.currentTarget.style.color = btnTextClr; 
            }}
          >
            <ClipboardList size={15} />
            <span>Activity Log</span>
          </button>

          <button
            onClick={handleExport}
            className="hide-sm"
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 12px', background: 'none',
              border: `1px solid ${btnBorder}`, borderRadius: 9, cursor: 'pointer',
              color: btnTextClr, fontSize: 13, transition: 'all 0.15s',
            }}
            onMouseEnter={e => { 
              e.currentTarget.style.background = btnHoverBg; 
              e.currentTarget.style.borderColor = dm ? '#2563eb' : '#0a1931'; 
              e.currentTarget.style.color = dm ? '#e2e8f0' : '#0a1931'; 
            }}
            onMouseLeave={e => { 
              e.currentTarget.style.background = 'none'; 
              e.currentTarget.style.borderColor = btnBorder; 
              e.currentTarget.style.color = btnTextClr; 
            }}
          >
            <Download size={15} />
            <span>Export Data</span>
          </button>

          <button
            onClick={handleAddConnection}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px',
              background: '#0a1931', border: 'none',
              borderRadius: 9, cursor: 'pointer',
              color: '#fff', fontSize: 13, fontWeight: 500, transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#162d56'}
            onMouseLeave={e => e.currentTarget.style.background = '#0a1931'}
          >
            <Plus size={15} />
            <span className="hide-sm">Add New Connection</span>
            <span className="show-sm">Add</span>
          </button>

          <div style={{ width: 1, height: 22, background: dividerClr, margin: '0 4px' }} />

          <IconBtn onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun size={17} style={{ color: '#fbbf24' }} /> : <Moon size={17} />}
          </IconBtn>

          {/* Notifications */}
          <div style={{ position: 'relative' }} ref={notifRef}>
            <IconBtn
              active={showNotif}
              onClick={() => { setShowNotif(v => !v); setShowUser(false); }}
              badge={unread}
            >
              <Bell size={17} />
            </IconBtn>

            {showNotif && (
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                width: 340, background: dropBg,
                border: `1px solid ${dropBorder}`,
                borderRadius: 12, zIndex: 50, overflow: 'hidden',
                boxShadow: dm ? '0 8px 32px rgba(0,0,0,0.5)' : '0 8px 32px rgba(10,25,49,0.10)',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 16px', borderBottom: `1px solid ${dropBorder}`,
                }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: textPrimary }}>Notifications</span>
                  {unread > 0 && (
                    <span style={{
                      fontSize: 11, padding: '2px 8px',
                      background: dm ? '#1a3060' : '#eff3ff',
                      color: '#3b82f6', borderRadius: 20, fontWeight: 500,
                    }}>
                      {unread} new
                    </span>
                  )}
                </div>
                <div style={{ maxHeight: 400, overflowY: 'auto' }}>
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => handleNotificationClick(n)}
                      style={{
                        padding: '11px 16px',
                        background: n.read ? dropBg : notifUnread,
                        borderBottom: `1px solid ${dropBorder}`,
                        cursor: 'pointer', transition: 'background 0.12s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = dropHoverBg}
                      onMouseLeave={e => e.currentTarget.style.background = n.read ? dropBg : notifUnread}
                    >
                      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                        {!n.read && (
                          <div style={{
                            width: 6, height: 6, borderRadius: '50%',
                            background: '#2563eb', flexShrink: 0, marginTop: 5,
                          }} />
                        )}
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 13, color: textPrimary, lineHeight: 1.4 }}>{n.message}</p>
                          <p style={{ fontSize: 11, color: textMuted, marginTop: 3 }}>{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '10px 16px', textAlign: 'center', borderTop: `1px solid ${dropBorder}` }}>
                  <button
                    onClick={handleViewAllNotifications}
                    style={{
                      fontSize: 12, color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer',
                      padding: '6px 12px', borderRadius: 6, transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = dm ? '#1a2840' : '#f4f6fb'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div style={{ position: 'relative' }} ref={userRef}>
            <button
              onClick={() => { setShowUser(v => !v); setShowNotif(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '5px 8px 5px 5px',
                background: showUser ? (dm ? '#1a2840' : '#f0f4ff') : 'transparent',
                border: 'none', borderRadius: 9, cursor: 'pointer', transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (!showUser) e.currentTarget.style.background = dm ? '#1a2840' : '#f4f6fb'; }}
              onMouseLeave={e => { if (!showUser) e.currentTarget.style.background = 'transparent'; }}
            >
              <div style={{
                width: 30, height: 30, background: '#0a1931', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 12, fontWeight: 600,
              }}>
                {userAvatar}
              </div>
              <span className="hide-sm" style={{ fontSize: 13, fontWeight: 500, color: textPrimary }}>{userName}</span>
              <ChevronDown size={14} style={{ color: textMuted }} className="hide-sm" />
            </button>

            {showUser && (
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                width: 220, background: dropBg,
                border: `1px solid ${dropBorder}`,
                borderRadius: 12, zIndex: 50, overflow: 'hidden',
                boxShadow: dm ? '0 8px 32px rgba(0,0,0,0.5)' : '0 8px 32px rgba(10,25,49,0.10)',
                padding: 6,
              }}>
                <div style={{ padding: '10px 12px', borderBottom: `1px solid ${dropBorder}`, marginBottom: 4 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: textPrimary }}>{userName}</p>
                  <p style={{ fontSize: 11, color: textMuted, marginTop: 2 }}>{userEmail}</p>
                  <p style={{ fontSize: 11, color: '#3b82f6', marginTop: 4 }}>{userRole}</p>
                </div>
                
                <button 
                  onClick={handleProfile}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px',
                    background: 'none', border: 'none', textAlign: 'left',
                    fontSize: 13, color: textPrimary, borderRadius: 7, cursor: 'pointer',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = dropHoverBg}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <User size={14} />
                  Profile
                </button>
                
                <button 
                  onClick={handleSettings}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px',
                    background: 'none', border: 'none', textAlign: 'left',
                    fontSize: 13, color: textPrimary, borderRadius: 7, cursor: 'pointer',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = dropHoverBg}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <Settings size={14} />
                  Settings
                </button>
                
                <button 
                  onClick={handleHelp}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px',
                    background: 'none', border: 'none', textAlign: 'left',
                    fontSize: 13, color: textPrimary, borderRadius: 7, cursor: 'pointer',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = dropHoverBg}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <HelpCircle size={14} />
                  Help
                </button>
                
                <div style={{ borderTop: `1px solid ${dropBorder}`, marginTop: 4, paddingTop: 4 }}>
                  <button 
                    onClick={handleLogout}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 12px',
                      background: 'none', border: 'none', textAlign: 'left',
                      fontSize: 13, color: '#ef4444', borderRadius: 7, cursor: 'pointer',
                      transition: 'background 0.12s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = dm ? 'rgba(239,68,68,0.15)' : '#fef2f2'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    <LogOut size={14} />
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width:640px) { 
          .hide-sm { display:none !important; } 
        }
        @media (min-width:641px) { 
          .show-sm { display:none !important; } 
        }
        @media (min-width:1024px) { 
          .mobile-only { display:none !important; } 
        }
        
        div::-webkit-scrollbar {
          width: 4px;
        }
        
        div::-webkit-scrollbar-track {
          background: transparent;
        }
        
        div::-webkit-scrollbar-thumb {
          background: rgba(100, 116, 139, 0.3);
          border-radius: 10px;
        }
        
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(100, 116, 139, 0.5);
        }
      `}</style>
    </header>
  );
};

export default Header;