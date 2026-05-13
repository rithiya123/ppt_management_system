// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import authService from '../services/auth.service';

const ProtectedRoute = ({ children, requiredRoles = [] }) => {
  const isAuthenticated = authService.isAuthenticated();
  
  // Check if user is authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // Check for required roles (optional)
  if (requiredRoles.length > 0) {
    const user = authService.getCurrentUser();
    const hasRequiredRole = requiredRoles.includes(user?.role);
    if (!hasRequiredRole) {
      return <Navigate to="/unauthorized" replace />;
    }
  }
  
  return children;
};

export default ProtectedRoute;