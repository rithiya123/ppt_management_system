// src/pages/Unauthorized.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertCircle } from 'lucide-react';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0a1931 0%, #0a1929 100%)',
    }}>
      <div style={{
        textAlign: 'center',
        background: 'white',
        padding: '48px',
        borderRadius: '24px',
        maxWidth: '400px',
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: '#fee2e2',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px',
        }}>
          <Shield size={40} color="#ef4444" />
        </div>
        <h1 style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#0a1931',
          marginBottom: '12px',
        }}>
          Access Denied
        </h1>
        <p style={{
          color: '#64748b',
          marginBottom: '24px',
        }}>
          You don't have permission to access this page.
        </p>
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            padding: '12px 24px',
            background: '#0a1931',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            marginRight: '12px',
          }}
        >
          Go to Dashboard
        </button>
        <button
          onClick={() => navigate('/login')}
          style={{
            padding: '12px 24px',
            background: 'transparent',
            color: '#0a1931',
            border: '1px solid #0a1931',
            borderRadius: '12px',
            cursor: 'pointer',
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;