import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Wifi, BarChart3, Activity, Settings,
  Users, Globe, LogOut, ChevronLeft, ChevronRight,
  ChevronDown, X, Send, LayoutDashboard, Building,
} from 'lucide-react';
import logo from '../../images/logo.png';

const Sidebar = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen, darkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const subPaths = ['/telegram', '/users', '/countries'];
  const [settingsOpen, setSettingsOpen] = useState(
    subPaths.includes(location.pathname) || location.pathname === '/settings'
  );

  const user = { name: 'Boroth', role: 'System Administrator', avatar: 'B' };

  /* ── Theme ── */
  const dm = darkMode;
  const sidebarBg = dm ? '#0d1b2e' : '#0a1931';
  const borderClr = 'rgba(255,255,255,0.07)';
  const activeBg = '#2563eb';
  const hoverBg = 'rgba(255,255,255,0.07)';
  const labelClr = 'rgba(255,255,255,0.3)';
  const iconClr = 'rgba(255,255,255,0.45)';
  const textClr = 'rgba(255,255,255,0.62)';
  const subBg = 'rgba(0,0,0,0.22)';
  const dotBorder = sidebarBg;

  const mainItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'connections', label: 'Connections', icon: Wifi, path: '/connections' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/analytics' },
    { id: 'activity', label: 'Activity Log', icon: Activity, path: '/activity-log', badge: '5' },
  ];

  // Only Buildings menu item - no Floors or Rooms
  const buildingItems = [
    { id: 'buildings', label: 'Buildings', icon: Building, path: '/buildings' },
  ];

  const subItems = [
    { id: 'telegram', label: 'Telegram', icon: Send, path: '/telegram' },
    { id: 'users', label: 'Users', icon: Users, path: '/users' },
    { id: 'countries', label: 'Countries', icon: Globe, path: '/countries' },
  ];

  const handleNav = (path) => { navigate(path); if (mobileOpen) setMobileOpen(false); };

  const isSettingsActive = location.pathname === '/settings' || subPaths.includes(location.pathname);
  const show = (isMobile) => !collapsed || isMobile;

  /* ── Single nav button ── */
  const NavBtn = ({ item, active, indent = false, isMobile }) => {
    const Icon = item.icon;
    return (
      <button
        onClick={() => handleNav(item.path)}
        title={!show(isMobile) ? item.label : undefined}
        style={{
          width: '100%', display: 'flex', alignItems: 'center',
          gap: 9,
          padding: indent ? '8px 10px 8px 28px' : '8px 10px',
          borderRadius: 8, border: 'none', cursor: 'pointer', marginBottom: 2,
          justifyContent: !show(isMobile) ? 'center' : 'flex-start',
          background: active ? activeBg : 'transparent',
          transition: 'background 0.15s', position: 'relative',
        }}
        onMouseEnter={e => { if (!active) e.currentTarget.style.background = hoverBg; }}
        onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
      >
        <Icon size={17} style={{ color: active ? '#fff' : iconClr, flexShrink: 0 }} />
        {show(isMobile) && (
          <>
            <span style={{
              fontSize: 13, fontWeight: active ? 500 : 400,
              color: active ? '#fff' : textClr,
              flex: 1, textAlign: 'left', whiteSpace: 'nowrap',
            }}>
              {item.label}
            </span>
            {item.badge && (
              <span style={{
                fontSize: 10, padding: '2px 7px', borderRadius: 20,
                background: active ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.1)',
                color: active ? '#fff' : 'rgba(255,255,255,0.55)', fontWeight: 500,
              }}>
                {item.badge}
              </span>
            )}
          </>
        )}
        {!show(isMobile) && item.badge && (
          <span style={{
            position: 'absolute', top: 7, right: 7, width: 6, height: 6,
            borderRadius: '50%', background: '#60a5fa', border: `1.5px solid ${dotBorder}`,
          }} />
        )}
      </button>
    );
  };

  const SidebarContent = ({ isMobile = false }) => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

      {/* Logo */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: !show(isMobile) ? 'center' : 'space-between',
        padding: '18px 14px 16px',
        borderBottom: `1px solid ${borderClr}`,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 9, overflow: 'hidden',
            flexShrink: 0, background: '#1e3a6e',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img
              src={logo}
              alt="Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentNode.innerHTML =
                  '<span style="color:#fff;font-size:15px;font-weight:700">P</span>';
              }}
            />
          </div>
          {show(isMobile) && (
            <div>
              <div style={{ color: '#fff', fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em' }}>PPTMS</div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10.5, marginTop: 1 }}>Management System</div>
            </div>
          )}
        </div>

        {!isMobile ? (
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 7,
              width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'rgba(255,255,255,0.45)', flexShrink: 0,
              marginLeft: collapsed ? 0 : 6, transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        ) : (
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 7,
              width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'rgba(255,255,255,0.5)',
            }}
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Nav with modern scrollbar */}
      <nav style={{ 
        flex: 1, 
        padding: '12px 10px', 
        overflowY: 'auto',
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(255,255,255,0.2) transparent',
      }}>

        {show(isMobile) && (
          <div style={{ fontSize: 10, color: labelClr, textTransform: 'uppercase', letterSpacing: '0.09em', padding: '4px 8px 6px', fontWeight: 500 }}>
            Main
          </div>
        )}

        {mainItems.map(item => (
          <NavBtn key={item.id} item={item} active={location.pathname === item.path} isMobile={isMobile} />
        ))}

        {/* Buildings section */}
        {show(isMobile) && (
          <div style={{ fontSize: 10, color: labelClr, textTransform: 'uppercase', letterSpacing: '0.09em', padding: '4px 8px 6px', fontWeight: 500, marginTop: 10 }}>
            Facilities
          </div>
        )}

        {buildingItems.map(item => (
          <NavBtn key={item.id} item={item} active={location.pathname === item.path} isMobile={isMobile} />
        ))}

        {/* Settings group */}
        <div style={{ marginTop: 10 }}>
          {show(isMobile) && (
            <div style={{ fontSize: 10, color: labelClr, textTransform: 'uppercase', letterSpacing: '0.09em', padding: '4px 8px 6px', fontWeight: 500 }}>
              Settings
            </div>
          )}

          {/* Settings parent button */}
          <button
            onClick={() => {
              if (!show(isMobile)) { setCollapsed(false); setTimeout(() => setSettingsOpen(true), 260); }
              else setSettingsOpen(v => !v);
            }}
            title={!show(isMobile) ? 'Settings' : undefined}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 9,
              padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer',
              marginBottom: 2,
              justifyContent: !show(isMobile) ? 'center' : 'flex-start',
              background: isSettingsActive ? activeBg : 'transparent',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => { if (!isSettingsActive) e.currentTarget.style.background = hoverBg; }}
            onMouseLeave={e => { if (!isSettingsActive) e.currentTarget.style.background = 'transparent'; }}
          >
            <Settings size={17} style={{ color: isSettingsActive ? '#fff' : iconClr, flexShrink: 0 }} />
            {show(isMobile) && (
              <>
                <span style={{
                  fontSize: 13, fontWeight: isSettingsActive ? 500 : 400,
                  color: isSettingsActive ? '#fff' : textClr,
                  flex: 1, textAlign: 'left', whiteSpace: 'nowrap',
                }}>
                  Settings
                </span>
                <ChevronDown
                  size={14}
                  style={{
                    color: isSettingsActive ? 'rgba(255,255,255,0.7)' : iconClr,
                    transform: settingsOpen ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s', flexShrink: 0,
                  }}
                />
              </>
            )}
          </button>

          {/* Submenu */}
          {settingsOpen && show(isMobile) && (
            <div style={{
              background: subBg, borderRadius: 8,
              margin: '2px 0 4px', overflow: 'hidden',
              animation: 'fadeSlide 0.18s ease',
            }}>
              {subItems.map(sub => (
                <NavBtn key={sub.id} item={sub} active={location.pathname === sub.path} indent isMobile={isMobile} />
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* User footer */}
      <div style={{ padding: '12px 10px', borderTop: `1px solid ${borderClr}`, flexShrink: 0 }}>
        {show(isMobile) ? (
          <>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 10px', borderRadius: 10,
              background: 'rgba(255,255,255,0.05)', marginBottom: 6,
            }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{
                  width: 32, height: 32, background: '#2563eb', borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: 13, fontWeight: 600,
                }}>
                  {user.avatar}
                </div>
                <div style={{
                  position: 'absolute', bottom: -2, right: -2,
                  width: 8, height: 8, background: '#22c55e',
                  borderRadius: '50%', border: `2px solid ${sidebarBg}`,
                }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' }}>{user.name}</div>
                <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.38)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.role}</div>
              </div>
            </div>
            <button
              onClick={() => { localStorage.removeItem('ppt_token'); navigate('/login'); }}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 9,
                padding: '7px 10px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: 'transparent', color: 'rgba(239,68,68,0.72)', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.12)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <LogOut size={15} />
              <span style={{ fontSize: 13 }}>Log out</span>
            </button>
          </>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 32, height: 32, background: '#2563eb', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 13, fontWeight: 600,
              }}>
                {user.avatar}
              </div>
              <div style={{
                position: 'absolute', bottom: -2, right: -2,
                width: 8, height: 8, background: '#22c55e',
                borderRadius: '50%', border: `2px solid ${sidebarBg}`,
              }} />
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity:0; transform:translateY(-5px); }
          to   { opacity:1; transform:translateY(0); }
        }
        
        /* Modern scrollbar styling */
        nav::-webkit-scrollbar {
          width: 4px;
        }
        
        nav::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 10px;
        }
        
        nav::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          transition: background 0.2s;
        }
        
        nav::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        
        /* Hide scrollbar when not hovering (optional) */
        nav {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
        }
      `}</style>
    </div>
  );

  return (
    <>
      <aside className="lg-sidebar" style={{
        display: 'none', position: 'fixed', left: 0, top: 0,
        height: '100vh', width: collapsed ? 68 : 240,
        background: sidebarBg,
        borderRight: `1px solid ${borderClr}`,
        transition: 'width 0.25s cubic-bezier(0.4,0,0.2,1)',
        zIndex: 30, flexDirection: 'column', overflow: 'hidden',
      }}>
        <SidebarContent isMobile={false} />
      </aside>

      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(3px)', zIndex: 40,
            }}
          />
          <aside style={{
            position: 'fixed', left: 0, top: 0,
            height: '100vh', width: 255,
            background: sidebarBg, zIndex: 50,
            overflow: 'hidden', animation: 'slideIn 0.22s ease',
          }}>
            <SidebarContent isMobile />
          </aside>
        </>
      )}

      <style>{`
        @media (min-width:1024px) { .lg-sidebar { display:flex !important; } }
        @keyframes slideIn {
          from { transform:translateX(-100%); opacity:0; }
          to   { transform:translateX(0);     opacity:1; }
        }
      `}</style>
    </>
  );
};

export default Sidebar;