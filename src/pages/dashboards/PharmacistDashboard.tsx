import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Pill, 
  Package, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  TrendingDown,
  Users,
  FileText,
  Search,
  Plus,
  Truck
} from 'lucide-react';

const PharmacistDashboard: React.FC = () => {
  const { user } = useAuth();

  const pharmacyStats = {
    pendingPrescriptions: 12,
    readyForPickup: 8,
    lowStockItems: 15,
    totalInventory: 1847,
    dailyDispensed: 45
  };

  const pendingPrescriptions = [
    {
      id: 1,
      patient: 'Sarah Johnson',
      doctor: 'Dr. Smith',
      medication: 'Lisinopril 10mg',
      quantity: 30,
      status: 'pending',
      priority: 'routine',
      prescribedDate: '2024-01-15',
      instructions: 'Take once daily with food'
    },
    {
      id: 2,
      patient: 'Michael Brown',
      doctor: 'Dr. Chen',
      medication: 'Metformin 500mg',
      quantity: 60,
      status: 'in_progress',
      priority: 'urgent',
      prescribedDate: '2024-01-15',
      instructions: 'Take twice daily before meals'
    },
    {
      id: 3,
      patient: 'Emily Davis',
      doctor: 'Dr. Johnson',
      medication: 'Amoxicillin 250mg',
      quantity: 21,
      status: 'ready',
      priority: 'routine',
      prescribedDate: '2024-01-14',
      instructions: 'Take three times daily for 7 days'
    }
  ];

  const lowStockItems = [
    { name: 'Ibuprofen 200mg', current: 45, minimum: 100, supplier: 'PharmaCorp' },
    { name: 'Acetaminophen 500mg', current: 23, minimum: 75, supplier: 'MedSupply' },
    { name: 'Lisinopril 10mg', current: 12, minimum: 50, supplier: 'DrugSource' },
    { name: 'Metformin 500mg', current: 8, minimum: 40, supplier: 'PharmaCorp' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="border-accent text-accent"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'in_progress':
        return <Badge className="bg-primary/20 text-primary border-primary"><Package className="w-3 h-3 mr-1" />Processing</Badge>;
      case 'ready':
        return <Badge className="bg-secondary/20 text-secondary border-secondary"><CheckCircle className="w-3 h-3 mr-1" />Ready</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    return priority === 'urgent' 
      ? <Badge variant="destructive" className="text-xs">Urgent</Badge>
      : <Badge variant="secondary" className="text-xs">Routine</Badge>;
  };

  const getStockLevel = (current: number, minimum: number) => {
    const percentage = (current / minimum) * 100;
    if (percentage < 50) return 'critical';
    if (percentage < 80) return 'low';
    return 'normal';
  };

  const getStockColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-destructive';
      case 'low': return 'text-accent';
      default: return 'text-secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-lg text-primary-foreground">
        <h1 className="text-2xl font-bold mb-2">Pharmacy Dashboard</h1>
        <p className="opacity-90">Good morning, {user?.firstName}! You have {pharmacyStats.pendingPrescriptions} prescriptions pending and {pharmacyStats.lowStockItems} items need restocking.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-accent">{pharmacyStats.pendingPrescriptions}</p>
                <p className="text-xs text-muted-foreground">Prescriptions</p>
              </div>
              <Clock className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ready</p>
                <p className="text-2xl font-bold text-secondary">{pharmacyStats.readyForPickup}</p>
                <p className="text-xs text-muted-foreground">For Pickup</p>
              </div>
              <CheckCircle className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
                <p className="text-2xl font-bold text-destructive">{pharmacyStats.lowStockItems}</p>
                <p className="text-xs text-muted-foreground">Items</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-primary">{pharmacyStats.totalInventory}</p>
                <p className="text-xs text-muted-foreground">Inventory</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today</p>
                <p className="text-2xl font-bold text-secondary">{pharmacyStats.dailyDispensed}</p>
                <p className="text-xs text-muted-foreground">Dispensed</p>
              </div>
              <Pill className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Prescriptions */}
        <Card className="card-medical">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Prescription Queue</CardTitle>
              <CardDescription>Prescriptions awaiting processing</CardDescription>
            </div>
            <Button size="sm" variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingPrescriptions.map((prescription) => (
              <div key={prescription.id} className="p-4 bg-muted/50 rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">{prescription.patient}</p>
                      {getPriorityBadge(prescription.priority)}
                    </div>
                    <p className="text-sm text-muted-foreground">Prescribed by {prescription.doctor}</p>
                    <p className="text-sm text-muted-foreground">{prescription.prescribedDate}</p>
                  </div>
                  {getStatusBadge(prescription.status)}
                </div>
                
                <div className="bg-background p-3 rounded border-l-4 border-l-primary">
                  <p className="font-medium text-primary">{prescription.medication}</p>
                  <p className="text-sm text-muted-foreground">Quantity: {prescription.quantity}</p>
                  <p className="text-sm">{prescription.instructions}</p>
                </div>
                
                <div className="flex space-x-2">
                  {prescription.status === 'pending' && (
                    <Button size="sm" className="btn-medical">
                      Start Processing
                    </Button>
                  )}
                  {prescription.status === 'in_progress' && (
                    <Button size="sm" className="btn-medical-secondary">
                      Mark Ready
                    </Button>
                  )}
                  {prescription.status === 'ready' && (
                    <Button size="sm" variant="outline">
                      Dispense
                    </Button>
                  )}
                  <Button size="sm" variant="ghost">
                    <FileText className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card className="card-medical">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Inventory Alerts</CardTitle>
              <CardDescription>Items requiring attention</CardDescription>
            </div>
            <Button size="sm" className="btn-medical">
              <Plus className="w-4 h-4 mr-2" />
              Order Stock
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {lowStockItems.map((item, index) => {
              const stockLevel = getStockLevel(item.current, item.minimum);
              return (
                <div key={index} className="p-4 bg-muted/50 rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Supplier: {item.supplier}</p>
                    </div>
                    <Badge variant={stockLevel === 'critical' ? 'destructive' : 'outline'}>
                      {stockLevel === 'critical' ? 'Critical' : 'Low Stock'}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Current: {item.current}</span>
                      <span>Minimum: {item.minimum}</span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full medical-transition ${
                          stockLevel === 'critical' ? 'bg-destructive' : 'bg-accent'
                        }`}
                        style={{ width: `${Math.max((item.current / item.minimum) * 100, 5)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Truck className="w-4 h-4 mr-2" />
                      Order Now
                    </Button>
                    <Button size="sm" variant="ghost">
                      View Details
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
          <CardDescription>Common pharmacy tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Pill className="h-6 w-6" />
              <span className="text-sm">Dispense Rx</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Package className="h-6 w-6" />
              <span className="text-sm">Check Inventory</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Truck className="h-6 w-6" />
              <span className="text-sm">Order Stock</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span className="text-sm">Patient Lookup</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PharmacistDashboard;