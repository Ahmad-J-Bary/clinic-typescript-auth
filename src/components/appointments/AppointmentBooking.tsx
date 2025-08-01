
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAppointments } from '@/hooks/useAppointments';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Stethoscope,
  AlertCircle
} from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
}

const AppointmentBooking: React.FC = () => {
  const { user, hasRole } = useAuth();
  const { createAppointment, getAvailableTimeSlots, isLoading } = useAppointments();
  const navigate = useNavigate();

  // Form state
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [appointmentType, setAppointmentType] = useState<'general' | 'follow-up' | 'emergency'>('general');
  const [notes, setNotes] = useState('');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  // Mock doctors data
  useEffect(() => {
    const mockDoctors: Doctor[] = [
      { id: '1', name: 'Dr. Sarah Johnson', specialization: 'Cardiology' },
      { id: '2', name: 'Dr. Michael Chen', specialization: 'General Practice' },
      { id: '3', name: 'Dr. Emily Rodriguez', specialization: 'Pediatrics' },
      { id: '4', name: 'Dr. James Wilson', specialization: 'Orthopedics' },
    ];
    setDoctors(mockDoctors);
  }, []);

  // Load available time slots when date or doctor changes
  useEffect(() => {
    const loadAvailableSlots = async () => {
      if (selectedDate && selectedDoctor) {
        try {
          const dateStr = format(selectedDate, 'yyyy-MM-dd');
          const slots = await getAvailableTimeSlots(selectedDoctor, dateStr);
          setAvailableSlots(slots);
          setSelectedTime(''); // Reset selected time when slots change
        } catch (err) {
          setError('Failed to load available time slots');
        }
      }
    };

    loadAvailableSlots();
  }, [selectedDate, selectedDoctor, getAvailableSlots]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime || !selectedDoctor) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');

      await createAppointment({
        patientId: user?.id || '',
        doctorId: selectedDoctor,
        date: dateStr,
        time: selectedTime,
        type: appointmentType,
        notes: notes || undefined
      });

      // Redirect to appointments page after successful booking
      navigate(`/${user?.role}/appointments`);
    } catch (err) {
      setError('Failed to book appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="flex items-center">
            <CalendarIcon className="mr-2 h-5 w-5" />
            Book Appointment
          </CardTitle>
          <CardDescription>
            Schedule a new appointment with a healthcare provider
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="flex items-center p-3 bg-destructive/10 text-destructive rounded-md">
                <AlertCircle className="mr-2 h-4 w-4" />
                {error}
              </div>
            )}

            {/* Doctor Selection */}
            <div className="space-y-2">
              <Label htmlFor="doctor">Select Doctor</Label>
              <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a doctor" />
                </SelectTrigger>
                <SelectContent>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.id}>
                      <div className="flex items-center">
                        <Stethoscope className="mr-2 h-4 w-4" />
                        {doctor.name} - {doctor.specialization}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Appointment Type */}
            <div className="space-y-2">
              <Label htmlFor="type">Appointment Type</Label>
              <Select value={appointmentType} onValueChange={(value: 'general' | 'follow-up' | 'emergency') => setAppointmentType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Consultation</SelectItem>
                  <SelectItem value="follow-up">Follow-up Visit</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <Label>Select Date</Label>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                initialFocus
              />
            </div>

            {/* Time Selection */}
            <div className="space-y-2">
              <Label>Select Time</Label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a time slot" />
                </SelectTrigger>
                <SelectContent>
                  {availableSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      <div className="flex items-center">
                        <Clock className="mr-2 h-4 w-4" />
                        {time}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <textarea
                id="notes"
                className="w-full p-2 border border-border rounded-md bg-background"
                rows={3}
                placeholder="Any additional information for the doctor..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting || isLoading}>
                {isSubmitting ? 'Booking...' : 'Book Appointment'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AppointmentBooking;
