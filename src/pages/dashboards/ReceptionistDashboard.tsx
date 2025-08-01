import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Users, 
  UserCheck, 
  Clock, 
  Phone,
  CheckCircle,
  AlertCircle,
  Plus,
  Search,
  CreditCard,
  FileText
} from 'lucide-react';

const ReceptionistDashboard: React.FC = () => {
  const { user } = useAuth();

  const todayStats = {
    totalAppointments: 24,
    checkedIn: 8,
    pending: 12,
    completed: 4,
    waitingTime: 15
  };

  const appointmentQueue = [
    {
      id: 1,
      patient: 'Sarah Wilson',
      doctor: 'Dr. Johnson',
      time: '9:00 AM',
      status: 'checked_in',
      waitTime: 25,
      phone: '+1234567890'
    },
    {
      id: 2,
      patient: 'Michael Brown',
      doctor: 'Dr. Smith',
      time: '9:30 AM',
      status: 'waiting',
      waitTime: 10,
      phone: '+1234567891'
    },
    {
      id: 3,
      patient: 'Emily Davis',
      doctor: 'Dr. Chen',
      time: '10:00 AM',
      status: 'scheduled',
      waitTime: 0,
      phone: '+1234567892'
    },
    {
      id: 4,
      patient: 'Robert Taylor',
      doctor: 'Dr. Johnson',
      time: '10:30 AM',
      status: 'scheduled',
      waitTime: 0,
      phone: '+1234567893'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Patient checked in',
      patient: 'Sarah Wilson',
      time: '5 minutes ago',
      type: 'checkin'
    },
    {
      id: 2,
      action: 'Payment processed',
      patient: 'John Smith',
      time: '15 minutes ago',
      type: 'payment'
    },
    {
      id: 3,
      action: 'Appointment scheduled',
      patient: 'Mary Johnson',
      time: '30 minutes ago',
      type: 'appointment'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'checked_in':
        return <Badge className="bg-secondary/20 text-secondary border-secondary"><UserCheck className="w-3 h-3 mr-1" />Checked In</Badge>;
      case 'waiting':
        return <Badge className="bg-accent/20 text-accent border-accent"><Clock className="w-3 h-3 mr-1" />Waiting</Badge>;
      case 'scheduled':
        return <Badge variant="outline"><Calendar className="w-3 h-3 mr-1" />Scheduled</Badge>;
      case 'completed':
        return <Badge className="bg-primary/20 text-primary border-primary"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getWaitTimeColor = (waitTime: number) => {
    if (waitTime > 20) return 'text-destructive';
    if (waitTime > 10) return 'text-accent';
    return 'text-secondary';
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-lg text-primary-foreground">
        <h1 className="text-2xl font-bold mb-2">Good morning, {user?.firstName}!</h1>
        <p className="opacity-90">You have {todayStats.totalAppointments} appointments to manage today. {todayStats.pending} patients are still pending check-in.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Today</p>
                <p className="text-2xl font-bold text-primary">{todayStats.totalAppointments}</p>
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
                <p className="text-sm text-muted-foreground">Checked In</p>
                <p className="text-2xl font-bold text-secondary">{todayStats.checkedIn}</p>
                <p className="text-xs text-muted-foreground">Patients</p>
              </div>
              <UserCheck className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-accent">{todayStats.pending}</p>
                <p className="text-xs text-muted-foreground">Check-ins</p>
              </div>
              <Clock className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-primary">{todayStats.completed}</p>
                <p className="text-xs text-muted-foreground">Visits</p>
              </div>
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Wait</p>
                <p className="text-2xl font-bold text-secondary">{todayStats.waitingTime}</p>
                <p className="text-xs text-muted-foreground">Minutes</p>
              </div>
              <Clock className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointment Queue */}
        <Card className="lg:col-span-2 card-medical">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Today's Queue</CardTitle>
              <CardDescription>Patient check-in status</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                <Search className="w-4 h-4 mr-2" />
                Find Patient
              </Button>
              <Button size="sm" className="btn-medical">
                <Plus className="w-4 h-4 mr-2" />
                New Appointment
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {appointmentQueue.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="space-y-1">
                    <p className="font-medium">{appointment.patient}</p>
                    <p className="text-sm text-muted-foreground">with {appointment.doctor}</p>
                    <p className="text-sm font-medium text-primary">{appointment.time}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  {appointment.waitTime > 0 && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Wait time</p>
                      <p className={`text-sm font-medium ${getWaitTimeColor(appointment.waitTime)}`}>
                        {appointment.waitTime} min
                      </p>
                    </div>
                  )}
                  
                  <div className="flex flex-col space-y-2">
                    {getStatusBadge(appointment.status)}
                    <div className="flex space-x-1">
                      {appointment.status === 'scheduled' && (
                        <Button size="sm" variant="outline">
                          Check In
                        </Button>
                      )}
                      <Button size="sm" variant="ghost">
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activities</CardTitle>
            <CardDescription>Latest front desk actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className="p-2 rounded-full bg-primary/10">
                  {activity.type === 'checkin' && <UserCheck className="h-4 w-4 text-primary" />}
                  {activity.type === 'payment' && <CreditCard className="h-4 w-4 text-secondary" />}
                  {activity.type === 'appointment' && <Calendar className="h-4 w-4 text-accent" />}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.patient}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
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
          <CardDescription>Common front desk tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <UserCheck className="h-6 w-6" />
              <span className="text-sm">Check In</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Calendar className="h-6 w-6" />
              <span className="text-sm">Schedule</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span className="text-sm">Find Patient</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <CreditCard className="h-6 w-6" />
              <span className="text-sm">Process Payment</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Phone className="h-6 w-6" />
              <span className="text-sm">Call Patient</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">Print Forms</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceptionistDashboard;