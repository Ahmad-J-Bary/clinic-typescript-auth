import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Users, 
  Clock, 
  CheckCircle, 
  User,
  Stethoscope,
  FileText,
  TrendingUp
} from 'lucide-react';

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();

  const todayAppointments = [
    {
      id: 1,
      patient: 'John Smith',
      time: '9:00 AM',
      type: 'Follow-up',
      status: 'completed',
      duration: '30 min'
    },
    {
      id: 2,
      patient: 'Sarah Johnson',
      time: '10:30 AM',
      type: 'Consultation',
      status: 'in_progress',
      duration: '45 min'
    },
    {
      id: 3,
      patient: 'Michael Brown',
      time: '2:00 PM',
      type: 'Check-up',
      status: 'scheduled',
      duration: '30 min'
    },
    {
      id: 4,
      patient: 'Emily Davis',
      time: '3:30 PM',
      type: 'Follow-up',
      status: 'scheduled',
      duration: '30 min'
    }
  ];

  const recentPatients = [
    {
      id: 1,
      name: 'Alice Wilson',
      lastVisit: '2024-01-10',
      condition: 'Hypertension',
      nextAppt: '2024-01-25'
    },
    {
      id: 2,
      name: 'Robert Taylor',
      lastVisit: '2024-01-08',
      condition: 'Diabetes Type 2',
      nextAppt: '2024-01-22'
    },
    {
      id: 3,
      name: 'Maria Garcia',
      lastVisit: '2024-01-05',
      condition: 'Regular Checkup',
      nextAppt: '2024-04-05'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="secondary" className="bg-secondary/20 text-secondary"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>;
      case 'in_progress':
        return <Badge className="bg-accent/20 text-accent border-accent"><Clock className="w-3 h-3 mr-1" />In Progress</Badge>;
      case 'scheduled':
        return <Badge variant="outline"><Clock className="w-3 h-3 mr-1" />Scheduled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-lg text-primary-foreground">
        <h1 className="text-2xl font-bold mb-2">Good morning, {user?.firstName}!</h1>
        <p className="opacity-90">You have 4 appointments scheduled for today in {user?.specialization}.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's</p>
                <p className="text-2xl font-bold text-primary">4</p>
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
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-secondary">127</p>
                <p className="text-xs text-muted-foreground">Patients</p>
              </div>
              <Users className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold text-accent">23</p>
                <p className="text-xs text-muted-foreground">Consultations</p>
              </div>
              <Stethoscope className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rating</p>
                <p className="text-2xl font-bold text-primary">4.8</p>
                <p className="text-xs text-muted-foreground">Patient Feedback</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="text-lg">Today's Schedule</CardTitle>
            <CardDescription>Your appointments for today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {todayAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{appointment.patient}</p>
                  <p className="text-sm text-muted-foreground">{appointment.type} • {appointment.duration}</p>
                  <p className="text-sm font-medium text-primary">{appointment.time}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  {getStatusBadge(appointment.status)}
                  {appointment.status === 'scheduled' && (
                    <Button size="sm" variant="outline">
                      Start
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Patients */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="text-lg">Recent Patients</CardTitle>
            <CardDescription>Patients you've seen recently</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPatients.map((patient) => (
              <div key={patient.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium">{patient.name}</p>
                    <p className="text-sm text-muted-foreground">{patient.condition}</p>
                    <p className="text-xs text-muted-foreground">Last visit: {patient.lastVisit}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-xs text-muted-foreground">Next appointment</p>
                  <p className="text-sm font-medium">{patient.nextAppt}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
          <CardDescription>Common tasks for today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span className="text-sm">View Patients</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Calendar className="h-6 w-6" />
              <span className="text-sm">Schedule</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">Medical Records</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Stethoscope className="h-6 w-6" />
              <span className="text-sm">Prescriptions</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorDashboard;