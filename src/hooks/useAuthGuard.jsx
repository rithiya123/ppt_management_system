// src/hooks/useAuthGuard.js
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/auth.service';

export const useAuthGuard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const isAuthenticated = authService.isAuthenticated();
      const currentPath = window.location.pathname;
      
      if (!isAuthenticated && currentPath !== '/login') {
        navigate('/login', { replace: true });
      }
    };
    
    checkAuth();
  }, [navigate]);
};

export const useRequireAuth = () => {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();
  
  if (!isAuthenticated) {
    navigate('/login', { replace: true });
    return false;
  }
  
  return true;
};