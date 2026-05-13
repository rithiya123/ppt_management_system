// src/components/Layout/Layout.jsx
import React, { useState } from 'react';
import Sidebar from '../Layout/Sidebar';
import Header from '../Layout/Header';

const Layout = ({ children, darkMode, setDarkMode, onLogout, user }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = collapsed ? 68 : 240;
  
  const bgColor = darkMode ? '#0f172a' : '#f4f6fb';
  const mainBgColor = darkMode ? '#0f172a' : '#f4f6fb';

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      background: bgColor,
      transition: 'background 0.2s ease',
    }}>
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        darkMode={darkMode}
        onLogout={onLogout}
        user={user}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          transition: 'margin-left 0.25s cubic-bezier(0.4,0,0.2,1)',
          background: mainBgColor,
        }}
        className="main-content"
      >
        <Header
          collapsed={collapsed}
          setMobileMenuOpen={setMobileOpen}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onLogout={onLogout}
          user={user}
        />
        <main style={{ 
          flex: 1, 
          padding: '24px', 
          overflowY: 'auto',
          background: darkMode ? '#0f172a' : '#f4f6fb',
          color: darkMode ? '#e2e8f0' : '#1e293b',
          transition: 'background 0.2s ease, color 0.2s ease',
        }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .main-content {
            margin-left: ${sidebarWidth}px;
          }
        }
        
        main::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        main::-webkit-scrollbar-track {
          background: ${darkMode ? '#1e293b' : '#f1f5f9'};
          border-radius: 10px;
        }
        
        main::-webkit-scrollbar-thumb {
          background: ${darkMode ? '#475569' : '#cbd5e1'};
          border-radius: 10px;
          transition: background 0.2s;
        }
        
        main::-webkit-scrollbar-thumb:hover {
          background: ${darkMode ? '#64748b' : '#94a3b8'};
        }
        
        * {
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
      `}</style>
    </div>
  );
};

export default Layout;