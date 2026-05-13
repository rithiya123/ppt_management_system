// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import authService from './services/auth.service';
import Unauthorized from './pages/Unauthorized';

import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import ActivityLog from './pages/ActivityLog';
import Settings from './pages/Settings';
import BuildingsPage from './pages/BuildingsPage';
import LoginPage from './pages/LoginPage';
import Telegram from './pages/Telegram';
import Users from './pages/Users';
import Countries from './pages/Countries';

function AppContent() {
  const { darkMode, setDarkMode } = useTheme();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      if (authService.isAuthenticated()) {
        const result = await authService.verifySession();
        if (result.success) {
          setIsAuthenticated(true);
          setUser(result.user);
        } else {
          await authService.logout();
          setIsAuthenticated(false);
          setUser(null);
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogin = async (email, password, rememberMe) => {
    const result = await authService.login(email, password, rememberMe);
    if (result.success) {
      setIsAuthenticated(true);
      setUser(result.user);
      return { success: true };
    }
    return { success: false, message: result.message };
  };

  const handleLogout = async () => {
    await authService.logout();
    setIsAuthenticated(false);
    setUser(null);
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: darkMode ? '#0f172a' : '#f8fafc',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{
            width: '40px',
            height: '40px',
            border: `3px solid ${darkMode ? '#1e293b' : '#e2e8f0'}`,
            borderTopColor: '#3b82f6',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
            margin: '0 auto 16px',
          }} />
          <p style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>Loading application...</p>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            <LoginPage 
              setDarkMode={setDarkMode} 
              darkMode={darkMode} 
              onLogin={handleLogin}
            />
          } 
        />
        
        <Route path="/unauthorized" element={<Unauthorized />} />
        
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <Navigate to="/dashboard" replace />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/activity-log"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <ActivityLog />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <Settings />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/buildings"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <BuildingsPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/telegram"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <Telegram />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <Users />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/countries"
          element={
            <ProtectedRoute>
              <Layout darkMode={darkMode} setDarkMode={setDarkMode} onLogout={handleLogout} user={user}>
                <Countries />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;