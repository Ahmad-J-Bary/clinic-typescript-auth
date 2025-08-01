import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useAppointments } from '@/hooks/useAppointments';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  FileText, 
  Pill, 
  CreditCard, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus
} from 'lucide-react';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialization: 'Cardiology',
      date: '2024-01-15',
      time: '10:00 AM',
      status: 'confirmed'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialization: 'General Practice',
      date: '2024-01-20',
      time: '2:30 PM',
      status: 'pending'
    }
  ];

  const recentRecords = [
    {
      id: 1,
      date: '2024-01-10',
      doctor: 'Dr. Sarah Johnson',
      diagnosis: 'Routine Checkup',
      type: 'General Consultation'
    },
    {
      id: 2,
      date: '2024-01-05',
      doctor: 'Dr. Michael Chen',
      diagnosis: 'Blood Pressure Check',
      type: 'Follow-up'
    }
  ];

  const activePrescriptions = [
    {
      id: 1,
      medication: 'Lisinopril 10mg',
      prescribedBy: 'Dr. Sarah Johnson',
      dosage: 'Once daily',
      status: 'active',
      remaining: 15
    },
    {
      id: 2,
      medication: 'Metformin 500mg',
      prescribedBy: 'Dr. Michael Chen',
      dosage: 'Twice daily',
      status: 'refill_needed',
      remaining: 3
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge variant="secondary" className="bg-secondary/20 text-secondary"><CheckCircle className="w-3 h-3 mr-1" />Confirmed</Badge>;
      case 'pending':
        return <Badge variant="outline" className="border-accent text-accent"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'active':
        return <Badge variant="secondary" className="bg-secondary/20 text-secondary">Active</Badge>;
      case 'refill_needed':
        return <Badge variant="outline" className="border-accent text-accent"><AlertCircle className="w-3 h-3 mr-1" />Refill Needed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-lg text-primary-foreground">
        <h1 className="text-2xl font-bold mb-2">Welcome back, {user?.firstName}!</h1>
        <p className="opacity-90">Here's an overview of your health information and upcoming appointments.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-2xl font-bold text-primary">2</p>
                <p className="text-xs text-muted-foreground">Appointments</p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recent</p>
                <p className="text-2xl font-bold text-secondary">2</p>
                <p className="text-xs text-muted-foreground">Records</p>
              </div>
              <FileText className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-accent">2</p>
                <p className="text-xs text-muted-foreground">Prescriptions</p>
              </div>
              <Pill className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Outstanding</p>
                <p className="text-2xl font-bold text-destructive">$250</p>
                <p className="text-xs text-muted-foreground">Balance</p>
              </div>
              <CreditCard className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card className="card-medical">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
              <CardDescription>Your scheduled visits</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" className="btn-medical" asChild>
                <a href="/patient/book-appointment">
                  <Plus className="w-4 h-4 mr-2" />
                  Book New
                </a>
              </Button>
              <Button size="sm" variant="outline" asChild>
                <a href="/patient/appointments">
                  View All
                </a>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{appointment.doctor}</p>
                  <p className="text-sm text-muted-foreground">{appointment.specialization}</p>
                  <p className="text-sm">{appointment.date} at {appointment.time}</p>
                </div>
                {getStatusBadge(appointment.status)}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Medical Records */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="text-lg">Recent Medical Records</CardTitle>
            <CardDescription>Your latest medical visits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentRecords.map((record) => (
              <div key={record.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{record.diagnosis}</p>
                  <p className="text-sm text-muted-foreground">Dr. {record.doctor}</p>
                  <p className="text-sm">{record.date} • {record.type}</p>
                </div>
                <Button variant="ghost" size="sm">
                  <FileText className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Active Prescriptions */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="text-lg">Active Prescriptions</CardTitle>
          <CardDescription>Your current medications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activePrescriptions.map((prescription) => (
              <div key={prescription.id} className="p-4 bg-muted/50 rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{prescription.medication}</p>
                    <p className="text-sm text-muted-foreground">Prescribed by {prescription.prescribedBy}</p>
                  </div>
                  {getStatusBadge(prescription.status)}
                </div>
                <div className="space-y-1">
                  <p className="text-sm"><span className="font-medium">Dosage:</span> {prescription.dosage}</p>
                  <p className="text-sm"><span className="font-medium">Remaining:</span> {prescription.remaining} days</p>
                </div>
                {prescription.status === 'refill_needed' && (
                  <Button size="sm" variant="outline" className="w-full">
                    Request Refill
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientDashboard;