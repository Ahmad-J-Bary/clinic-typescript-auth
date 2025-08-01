
import { apiService } from './api';

// Define types for authentication
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: 'patient' | 'doctor' | 'admin' | 'receptionist' | 'pharmacist';
    firstName?: string;
    lastName?: string;
    avatar?: string;
    specialization?: string;
  };
  token: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'patient' | 'doctor' | 'admin' | 'receptionist' | 'pharmacist';
  // Additional fields based on role
  specialization?: string; // For doctors
  // Add more fields as needed for other roles
}

// Authentication API service
export const authService = {
  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // In a real application, this would make an API call
    // For demo purposes, we'll simulate an API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Demo credentials check
    if (credentials.email === 'patient@demo.com' && credentials.password === 'demo123') {
      return {
        user: {
          id: '1',
          email: 'patient@demo.com',
          name: 'John Patient',
          role: 'patient',
          firstName: 'John',
          lastName: 'Patient'
        },
        token: 'mock.jwt.token.patient'
      };
    } else if (credentials.email === 'doctor@demo.com' && credentials.password === 'demo123') {
      return {
        user: {
          id: '2',
          email: 'doctor@demo.com',
          name: 'Dr. Jane Smith',
          role: 'doctor',
          firstName: 'Jane',
          lastName: 'Smith',
          specialization: 'Cardiology'
        },
        token: 'mock.jwt.token.doctor'
      };
    } else if (credentials.email === 'admin@demo.com' && credentials.password === 'demo123') {
      return {
        user: {
          id: '3',
          email: 'admin@demo.com',
          name: 'Admin User',
          role: 'admin',
          firstName: 'Admin',
          lastName: 'User'
        },
        token: 'mock.jwt.token.admin'
      };
    } else if (credentials.email === 'receptionist@demo.com' && credentials.password === 'demo123') {
      return {
        user: {
          id: '4',
          email: 'receptionist@demo.com',
          name: 'Receptionist',
          role: 'receptionist',
          firstName: 'Sarah',
          lastName: 'Johnson'
        },
        token: 'mock.jwt.token.receptionist'
      };
    } else if (credentials.email === 'pharmacist@demo.com' && credentials.password === 'demo123') {
      return {
        user: {
          id: '5',
          email: 'pharmacist@demo.com',
          name: 'Pharmacist',
          role: 'pharmacist',
          firstName: 'Michael',
          lastName: 'Chen'
        },
        token: 'mock.jwt.token.pharmacist'
      };
    }

    throw new Error('Invalid credentials');
  },

  // Register user
  register: async (data: RegisterData): Promise<AuthResponse> => {
    // In a real application, this would make an API call
    // For demo purposes, we'll simulate an API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock registration response
    return {
      user: {
        id: `new-${Date.now()}`,
        email: data.email,
        name: `${data.firstName} ${data.lastName}`,
        role: data.role,
        firstName: data.firstName,
        lastName: data.lastName,
        specialization: data.specialization
      },
      token: `mock.jwt.token.${data.role}`
    };
  },

  // Logout user
  logout: () => {
    // In a real application, this might make an API call to invalidate the token
    // For demo purposes, we'll just clear local storage
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  // Check if token is valid
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },

  // Get current user
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
};

export default authService;
