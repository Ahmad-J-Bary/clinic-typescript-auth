import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  UserPlus,
  Stethoscope,
  Building,
  Settings,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const systemStats = {
    totalPatients: 1234,
    totalDoctors: 45,
    todayAppointments: 87,
    monthlyRevenue: 125000,
    patientGrowth: 12,
    revenueGrowth: 8
  };

  const recentActivities = [
    {
      id: 1,
      type: 'user_registration',
      message: 'New patient registered: Sarah Johnson',
      time: '5 minutes ago',
      icon: UserPlus,
      status: 'success'
    },
    {
      id: 2,
      type: 'appointment_scheduled',
      message: 'Appointment scheduled with Dr. Smith',
      time: '15 minutes ago',
      icon: Calendar,
      status: 'info'
    },
    {
      id: 3,
      type: 'system_alert',
      message: 'Server maintenance scheduled for tonight',
      time: '1 hour ago',
      icon: AlertTriangle,
      status: 'warning'
    },
    {
      id: 4,
      type: 'payment_received',
      message: 'Payment received from Michael Brown',
      time: '2 hours ago',
      icon: DollarSign,
      status: 'success'
    }
  ];

  const departmentStats = [
    { name: 'Cardiology', patients: 234, doctors: 8, utilization: 85 },
    { name: 'Neurology', patients: 189, doctors: 6, utilization: 78 },
    { name: 'Orthopedics', patients: 312, doctors: 10, utilization: 92 },
    { name: 'Pediatrics', patients: 267, doctors: 7, utilization: 71 }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_registration': return UserPlus;
      case 'appointment_scheduled': return Calendar;
      case 'system_alert': return AlertTriangle;
      case 'payment_received': return DollarSign;
      default: return CheckCircle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-secondary';
      case 'warning': return 'text-accent';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-lg text-primary-foreground">
        <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
        <p className="opacity-90">Welcome back, {user?.firstName}! Here's your clinic overview.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Patients</p>
                <p className="text-2xl font-bold text-primary">{systemStats.totalPatients.toLocaleString()}</p>
                <p className="text-xs text-secondary flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +{systemStats.patientGrowth}% this month
                </p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Doctors</p>
                <p className="text-2xl font-bold text-secondary">{systemStats.totalDoctors}</p>
                <p className="text-xs text-muted-foreground mt-1">Across all departments</p>
              </div>
              <Stethoscope className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
                <p className="text-2xl font-bold text-accent">{systemStats.todayAppointments}</p>
                <p className="text-xs text-muted-foreground mt-1">Scheduled for today</p>
              </div>
              <Calendar className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold text-primary">${(systemStats.monthlyRevenue / 1000).toFixed(0)}k</p>
                <p className="text-xs text-secondary flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +{systemStats.revenueGrowth}% from last month
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activities</CardTitle>
            <CardDescription>Latest system activities and events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => {
              const IconComponent = getActivityIcon(activity.type);
              return (
                <div key={activity.id} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                  <div className={`p-2 rounded-full bg-background ${getStatusColor(activity.status)}`}>
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Department Overview */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="text-lg">Department Overview</CardTitle>
            <CardDescription>Performance by department</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {departmentStats.map((dept) => (
              <div key={dept.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Building className="h-4 w-4 text-primary" />
                    <span className="font-medium">{dept.name}</span>
                  </div>
                  <Badge variant={dept.utilization > 80 ? "default" : "secondary"}>
                    {dept.utilization}% utilization
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <span>{dept.patients} patients</span>
                  <span>{dept.doctors} doctors</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full medical-transition" 
                    style={{ width: `${dept.utilization}%` }}
                  ></div>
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
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <UserPlus className="h-6 w-6" />
              <span className="text-sm">Add User</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Stethoscope className="h-6 w-6" />
              <span className="text-sm">Manage Doctors</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span className="text-sm">View Reports</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Settings className="h-6 w-6" />
              <span className="text-sm">System Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;