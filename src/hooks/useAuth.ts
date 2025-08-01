
import { useState, useEffect, useCallback } from 'react';
import { useAuth as useAuthContext } from '@/contexts/AuthContext';
import { authService } from '@/services/auth';
import { UserRole } from '@/contexts/AuthContext';

export const useAuth = () => {
  const { user, token, login: contextLogin, logout: contextLogout, isLoading, isAuthenticated } = useAuthContext();
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      if (isAuthenticated) {
        // Check if the token is still valid
        // In a real app, you might make an API call to validate the token
        // For demo purposes, we'll just assume it's valid if it exists
        setIsInitialized(true);
      } else {
        setIsInitialized(true);
      }
    };

    initializeAuth();
  }, [isAuthenticated]);

  // Login function
  const login = useCallback(async (email: string, password: string) => {
    try {
      const authResponse = await authService.login({ email, password });

      // Update context with auth response
      contextLogin(email, password);

      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  }, [contextLogin]);

  // Logout function
  const logout = useCallback(() => {
    authService.logout();
    contextLogout();
  }, [contextLogout]);

  // Check if user has a specific role
  const hasRole = useCallback((role: UserRole): boolean => {
    return user?.role === role;
  }, [user]);

  // Check if user has any of the specified roles
  const hasAnyRole = useCallback((roles: UserRole[]): boolean => {
    return user ? roles.includes(user.role) : false;
  }, [user]);

  return {
    user,
    token,
    login,
    logout,
    isLoading,
    isAuthenticated,
    isInitialized,
    hasRole,
    hasAnyRole
  };
};

export default useAuth;
