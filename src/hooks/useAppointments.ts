
import { useState, useEffect, useCallback } from 'react';
import { appointmentService } from '@/services/appointments';
import { Appointment, CreateAppointmentData, UpdateAppointmentData } from '@/services/appointments';

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load appointments
  const loadAppointments = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await appointmentService.getAppointments();
      setAppointments(data);
    } catch (err) {
      setError('Failed to load appointments');
      console.error('Error loading appointments:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load appointment by ID
  const loadAppointment = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await appointmentService.getAppointment(id);
      setSelectedAppointment(data);
      return data;
    } catch (err) {
      setError('Failed to load appointment');
      console.error('Error loading appointment:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create a new appointment
  const createAppointment = useCallback(async (data: CreateAppointmentData) => {
    setIsLoading(true);
    setError(null);

    try {
      const newAppointment = await appointmentService.createAppointment(data);
      setAppointments(prev => [...prev, newAppointment]);
      return newAppointment;
    } catch (err) {
      setError('Failed to create appointment');
      console.error('Error creating appointment:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update an existing appointment
  const updateAppointment = useCallback(async (id: string, data: UpdateAppointmentData) => {
    setIsLoading(true);
    setError(null);

    try {
      const updatedAppointment = await appointmentService.updateAppointment(id, data);
      setAppointments(prev => 
        prev.map(appointment => 
          appointment.id === id ? updatedAppointment : appointment
        )
      );

      if (selectedAppointment && selectedAppointment.id === id) {
        setSelectedAppointment(updatedAppointment);
      }

      return updatedAppointment;
    } catch (err) {
      setError('Failed to update appointment');
      console.error('Error updating appointment:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [selectedAppointment]);

  // Cancel an appointment
  const cancelAppointment = useCallback(async (id: string) => {
    return updateAppointment(id, { status: 'cancelled' });
  }, [updateAppointment]);

  // Get available time slots for a doctor on a specific date
  const getAvailableTimeSlots = useCallback(async (doctorId: string, date: string) => {
    try {
      return await appointmentService.getAvailableTimeSlots(doctorId, date);
    } catch (err) {
      setError('Failed to load available time slots');
      console.error('Error loading available time slots:', err);
      return [];
    }
  }, []);

  // Load appointments on component mount
  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  return {
    appointments,
    selectedAppointment,
    isLoading,
    error,
    loadAppointments,
    loadAppointment,
    createAppointment,
    updateAppointment,
    cancelAppointment,
    getAvailableTimeSlots,
    setSelectedAppointment
  };
};

export default useAppointments;
