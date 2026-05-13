// src/pages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, Building2, Shield, AlertCircle, Sun, Moon, Loader, Mail } from 'lucide-react';
import authService from '../services/auth.service';
import logo from '../images/logo.png';

const LoginPage = ({ setDarkMode, darkMode, onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (authService.isAuthenticated()) {
        const result = await authService.verifySession();
        if (result.success) {
          navigate('/dashboard');
        }
      }
    };
    checkAuth();
  }, [navigate]);

  const getBackground = () => {
    return darkMode 
      ? 'linear-gradient(135deg, #0a1929 0%, #0a1931 100%)'
      : 'linear-gradient(135deg, #0a1931 0%, #0a1929 100%)';
  };

  const getCardBackground = () => {
    return darkMode ? 'rgba(10, 25, 49, 0.98)' : '#ffffff';
  };

  const getTextColor = () => {
    return darkMode ? '#ffffff' : '#0a1931';
  };

  const getSubtextColor = () => {
    return darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(10, 25, 49, 0.7)';
  };

  const getInputBackground = () => {
    return darkMode ? 'rgba(255, 255, 255, 0.05)' : '#f8fafc';
  };

  const getInputBorder = () => {
    return darkMode ? 'rgba(255, 255, 255, 0.1)' : '#e2e8f0';
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!email || !password) {
    setError('Please enter both email and password');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setError('Please enter a valid email address');
    return;
  }

  setLoading(true);
  setError('');

  try {
    const result = await onLogin(email, password, rememberMe);
    
    if (result && result.success) {
      // Redirect to dashboard on successful login
      navigate('/dashboard', { replace: true });
    } else {
      setError(result?.message || 'Login failed');
      setLoading(false);
    }
  } catch (err) {
    setError('An unexpected error occurred');
    setLoading(false);
  }
};
  return (
    <div className="login-container" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: getBackground(),
      padding: '16px',
      position: 'relative',
      overflow: 'hidden',
      transition: 'background 0.3s ease',
    }}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          zIndex: 10,
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
          border: darkMode ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(10,25,49,0.1)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease',
        }}
      >
        {darkMode ? <Sun size={20} color="#fbbf24" /> : <Moon size={20} color="#0a1931" />}
      </button>

      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        animation: 'moveBackground 20s linear infinite',
        opacity: 0.5,
      }} />

      <div className="login-card" style={{
        width: '100%',
        maxWidth: '440px',
        background: getCardBackground(),
        borderRadius: '24px',
        boxShadow: darkMode 
          ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          : '0 25px 50px -12px rgba(10, 25, 49, 0.25)',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1,
        transition: 'all 0.3s ease',
        border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(10,25,49,0.08)',
      }}>
        <div style={{
          height: '4px',
          background: 'linear-gradient(90deg, #0a1931, #1e3a6e, #0a1931)',
          backgroundSize: '200% 100%',
          animation: 'gradientShift 3s ease infinite',
        }} />

        <div style={{ padding: '40px 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #0a1931 0%, #1e3a6e 100%)',
              borderRadius: '20px',
              marginBottom: '20px',
              boxShadow: '0 10px 25px -5px rgba(10, 25, 49, 0.3)',
            }}>
              <img
                src={logo}
                alt="PPTMS Logo"
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<span style="color:white;font-size:32px;font-weight:700">P</span>';
                }}
              />
            </div>
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: getTextColor(),
              marginBottom: '8px',
            }}>
              PPT Management System
            </h1>
            <p style={{
              fontSize: '14px',
              color: getSubtextColor(),
              marginTop: '8px',
            }}>
              Sign in to access the dashboard
            </p>
          </div>

          {error && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px',
              background: darkMode ? '#7f1d1d' : '#fee2e2',
              borderLeft: '4px solid #ef4444',
              borderRadius: '8px',
              marginBottom: '24px',
              animation: 'shake 0.5s ease',
            }}>
              <AlertCircle size={18} style={{ color: '#ef4444', flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: darkMode ? '#fca5a5' : '#991b1b', flex: 1 }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: getTextColor(),
                marginBottom: '8px',
              }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  style={{
                    width: '100%',
                    padding: '12px 16px 12px 40px',
                    fontSize: '14px',
                    border: `2px solid ${error ? '#ef4444' : getInputBorder()}`,
                    borderRadius: '12px',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    background: getInputBackground(),
                    color: getTextColor(),
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#1e3a6e'; }}
                  onBlur={(e) => { if (!error) e.target.style.borderColor = getInputBorder(); }}
                />
                <div style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                }}>
                  <Mail size={16} style={{ color: getSubtextColor() }} />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: getTextColor(),
                marginBottom: '8px',
              }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  style={{
                    width: '100%',
                    padding: '12px 40px 12px 40px',
                    fontSize: '14px',
                    border: `2px solid ${error ? '#ef4444' : getInputBorder()}`,
                    borderRadius: '12px',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    background: getInputBackground(),
                    color: getTextColor(),
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#1e3a6e'; }}
                  onBlur={(e) => { if (!error) e.target.style.borderColor = getInputBorder(); }}
                />
                <div style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                }}>
                  <Shield size={16} style={{ color: getSubtextColor() }} />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    color: getSubtextColor(),
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '28px',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                color: getSubtextColor(),
              }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer',
                    accentColor: '#0a1931',
                  }}
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => alert('Please contact administrator to reset password')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#1e3a6e',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #0a1931 0%, #1e3a6e 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px -5px rgba(10, 25, 49, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {loading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div style={{
            marginTop: '32px',
            padding: '16px',
            background: darkMode ? 'rgba(255,255,255,0.05)' : '#f8fafc',
            borderRadius: '12px',
            textAlign: 'center',
            border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(10,25,49,0.08)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginBottom: '8px',
            }}>
              <Shield size={14} style={{ color: getSubtextColor() }} />
              <span style={{ fontSize: '12px', fontWeight: '500', color: getSubtextColor() }}>
                Secure Connection
              </span>
            </div>
            <div style={{ fontSize: '11px', color: getSubtextColor() }}>
              Your data is encrypted using AES-256
            </div>
          </div>

          <div style={{
            textAlign: 'center',
            marginTop: '32px',
            fontSize: '12px',
            color: getSubtextColor(),
          }}>
            © 2024 PPT Management System. All rights reserved.
          </div>
        </div>
      </div>

      <style>{`
        @keyframes moveBackground {
          0% { transform: translate(0, 0) rotate(0deg); }
          100% { transform: translate(50px, 50px) rotate(360deg); }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        @media (max-width: 640px) {
          .login-card { max-width: 100%; border-radius: 20px; }
          .login-card > div { padding: 24px 20px; }
          h1 { font-size: 22px; }
        }
        
        @media (max-width: 480px) {
          .login-card > div { padding: 20px 16px; }
          .login-container { padding: 12px; }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;