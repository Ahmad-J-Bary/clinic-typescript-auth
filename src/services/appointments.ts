
import { apiService } from './api';

// Define types for appointments
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  type: 'general' | 'follow-up' | 'emergency';
  notes?: string;
  diagnosis?: string;
  prescriptionId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAppointmentData {
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  type: 'general' | 'follow-up' | 'emergency';
  notes?: string;
}

export interface UpdateAppointmentData {
  status?: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  notes?: string;
  diagnosis?: string;
  prescriptionId?: string;
}

// Appointment API service
export const appointmentService = {
  // Get all appointments for the current user
  getAppointments: async (): Promise<Appointment[]> => {
    // In a real application, this would make an API call
    // For demo purposes, we'll return mock data
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
      {
        id: '1',
        patientId: '1',
        doctorId: '2',
        date: '2024-01-15',
        time: '10:00',
        status: 'confirmed',
        type: 'general',
        notes: 'Regular checkup',
        createdAt: '2024-01-10T10:00:00Z',
        updatedAt: '2024-01-10T10:00:00Z'
      },
      {
        id: '2',
        patientId: '1',
        doctorId: '3',
        date: '2024-01-20',
        time: '14:30',
        status: 'scheduled',
        type: 'follow-up',
        notes: 'Follow-up on previous condition',
        createdAt: '2024-01-12T09:30:00Z',
        updatedAt: '2024-01-12T09:30:00Z'
      }
    ];
  },

  // Get appointment by ID
  getAppointment: async (id: string): Promise<Appointment> => {
    // In a real application, this would make an API call
    // For demo purposes, we'll return mock data
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
      id,
      patientId: '1',
      doctorId: '2',
      date: '2024-01-15',
      time: '10:00',
      status: 'confirmed',
      type: 'general',
      notes: 'Regular checkup',
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-01-10T10:00:00Z'
    };
  },

  // Create a new appointment
  createAppointment: async (data: CreateAppointmentData): Promise<Appointment> => {
    // In a real application, this would make an API call
    // For demo purposes, we'll simulate an API call
    await new Promise(resolve => setTimeout(resolve, 800));

    return {
      id: `new-${Date.now()}`,
      ...data,
      status: 'scheduled',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  },

  // Update an existing appointment
  updateAppointment: async (id: string, data: UpdateAppointmentData): Promise<Appointment> => {
    // In a real application, this would make an API call
    // For demo purposes, we'll simulate an API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const existingAppointment = await appointmentService.getAppointment(id);

    return {
      ...existingAppointment,
      ...data,
      updatedAt: new Date().toISOString()
    };
  },

  // Cancel an appointment
  cancelAppointment: async (id: string): Promise<Appointment> => {
    return appointmentService.updateAppointment(id, { status: 'cancelled' });
  },

  // Get available time slots for a doctor on a specific date
  getAvailableTimeSlots: async (doctorId: string, date: string): Promise<string[]> => {
    // In a real application, this would make an API call
    // For demo purposes, we'll return mock available slots
    await new Promise(resolve => setTimeout(resolve, 300));

    // Mock available time slots
    return [
      '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
      '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
    ].filter(time => time !== '10:00'); // 10:00 is already booked
  }
};

export default appointmentService;
