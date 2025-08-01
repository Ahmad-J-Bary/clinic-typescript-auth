
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define types for our authentication context
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'patient' | 'doctor' | 'admin' | 'receptionist' | 'pharmacist';
  firstName?: string;
  lastName?: string;
  avatar?: string;
  specialization?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasRole: (role: UserRole) => boolean;
}

// Define UserRole type
export type UserRole = 'patient' | 'doctor' | 'admin' | 'receptionist' | 'pharmacist';

// Create the AuthContext
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Generate a mock JWT token
const generateMockToken = (userId: string, userRole: UserRole): string => {
  // In a real application, this would be a proper JWT
  // For demo purposes, we'll create a simple mock token
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    sub: userId,
    role: userRole,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24 hours
  }));
  return `${header}.${payload}.mocksignature`;
};

// AuthProvider component
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);

  // Login function
  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    try {
      // In a real application, this would be an API call
      // For demo purposes, we'll simulate authentication
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Demo credentials check
      let user: User | null = null;

      if (email === 'patient@demo.com' && password === 'demo123') {
        user = {
          id: '1',
          email: 'patient@demo.com',
          name: 'John Patient',
          role: 'patient',
          firstName: 'John',
          lastName: 'Patient'
        };
      } else if (email === 'doctor@demo.com' && password === 'demo123') {
        user = {
          id: '2',
          email: 'doctor@demo.com',
          name: 'Dr. Jane Smith',
          role: 'doctor',
          firstName: 'Jane',
          lastName: 'Smith',
          specialization: 'Cardiology'
        };
      } else if (email === 'admin@demo.com' && password === 'demo123') {
        user = {
          id: '3',
          email: 'admin@demo.com',
          name: 'Admin User',
          role: 'admin',
          firstName: 'Admin',
          lastName: 'User'
        };
      } else if (email === 'receptionist@demo.com' && password === 'demo123') {
        user = {
          id: '4',
          email: 'receptionist@demo.com',
          name: 'Receptionist',
          role: 'receptionist',
          firstName: 'Sarah',
          lastName: 'Johnson'
        };
      } else if (email === 'pharmacist@demo.com' && password === 'demo123') {
        user = {
          id: '5',
          email: 'pharmacist@demo.com',
          name: 'Pharmacist',
          role: 'pharmacist',
          firstName: 'Michael',
          lastName: 'Chen'
        };
      }

      if (user) {
        const authToken = generateMockToken(user.id, user.role);
        setUser(user);
        setToken(authToken);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', authToken);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // Check if user has a specific role
  const hasRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      login, 
      logout, 
      isLoading,
      isAuthenticated: !!user && !!token,
      hasRole
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
