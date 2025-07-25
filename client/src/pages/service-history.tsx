import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ClockIcon, InfoIcon } from "@/lib/icons";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function ServiceHistory() {
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);
  const { toast } = useToast();
  
  // Get vehicles belonging to the user
  const { data: vehicles, isLoading: isLoadingVehicles } = useQuery({
    queryKey: ['/api/vehicles']
  });
  
  // Get service history for the selected vehicle
  const { data: serviceRecords, isLoading: isLoadingRecords } = useQuery({
    queryKey: [selectedVehicle ? `/api/service-history/vehicle/${selectedVehicle}` : null],
    enabled: !!selectedVehicle
  });
  
  // Handle adding a new service record
  const addServiceRecord = useMutation({
    mutationFn: async (formData: any) => {
      return await apiRequest('POST', '/api/service-history', formData);
    },
    onSuccess: () => {
      toast({
        title: "Service Record Added",
        description: "Your vehicle service record has been successfully added.",
        variant: "default",
      });
      
      // Invalidate queries to refresh service history
      if (selectedVehicle) {
        queryClient.invalidateQueries({ 
          queryKey: [`/api/service-history/vehicle/${selectedVehicle}`] 
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to add service record. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSelectVehicle = (vehicleId: string) => {
    setSelectedVehicle(parseInt(vehicleId, 10));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Service History</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Track and manage your vehicle's service records, maintenance schedules, and repair history.
        </p>
      </div>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Select Vehicle</CardTitle>
          <CardDescription>Choose a vehicle to view or add service records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-4">
            <div className="space-y-2 flex-1">
              <Label htmlFor="vehicle">Your Vehicles</Label>
              <Select value={selectedVehicle?.toString()} onValueChange={handleSelectVehicle}>
                <SelectTrigger id="vehicle">
                  <SelectValue placeholder="Select a vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {isLoadingVehicles ? (
                    <SelectItem value="loading" disabled>Loading vehicles...</SelectItem>
                  ) : vehicles && vehicles.length > 0 ? (
                    vehicles.map((vehicle: any) => (
                      <SelectItem key={vehicle.id} value={vehicle.id.toString()}>
                        {vehicle.makeModel} ({vehicle.registrationNumber})
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>No vehicles found</SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
            <AddServiceRecordDialog vehicleId={selectedVehicle} onSubmit={addServiceRecord.mutate} />
          </div>
        </CardContent>
      </Card>
      
      {selectedVehicle && (
        <>
          {isLoadingRecords && (
            <Card>
              <CardContent className="p-6">
                <Skeleton className="h-8 w-1/3 mb-4" />
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex space-x-4">
                      <Skeleton className="h-20 w-4" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-1/3" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
          
          {!isLoadingRecords && serviceRecords && serviceRecords.length === 0 && (
            <Card>
              <CardContent className="p-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4">
                  <ClockIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">No Service Records</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  You haven't added any service records for this vehicle yet. Start tracking your maintenance to keep your vehicle in top condition.
                </p>
              </CardContent>
            </Card>
          )}
          
          {!isLoadingRecords && serviceRecords && serviceRecords.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Service History</CardTitle>
                <CardDescription>Maintenance and repair records for your vehicle</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Service Type</TableHead>
                      <TableHead>KM Reading</TableHead>
                      <TableHead>Service Center</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead>Next Due</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {serviceRecords.map((record: any) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{formatDate(record.serviceDate)}</TableCell>
                        <TableCell>{record.serviceType}</TableCell>
                        <TableCell>{record.kmReading.toLocaleString()} km</TableCell>
                        <TableCell>{record.serviceCenter}</TableCell>
                        <TableCell>৳{record.cost?.toLocaleString() || '-'}</TableCell>
                        <TableCell>
                          {record.nextServiceDue ? (
                            <span className={isServiceDue(record.nextServiceDue) ? 'text-error dark:text-red-400' : ''}>
                              {formatDate(record.nextServiceDue)}
                              {isServiceDue(record.nextServiceDue) && ' (Due)'}
                            </span>
                          ) : (
                            '-'
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </>
      )}
      
      {!selectedVehicle && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
              <InfoIcon className="h-6 w-6" />
              <h3 className="font-semibold">Select a Vehicle</h3>
            </div>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Please select a vehicle from the dropdown above to view or add service records.
            </p>
          </CardContent>
        </Card>
      )}
      
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Service Reminder Tips</CardTitle>
          <CardDescription>Recommended service intervals for optimal vehicle performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Badge className="mt-0.5 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Regular</Badge>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">Engine Oil & Filter Change</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Every 5,000 km or 6 months, whichever comes first</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Badge className="mt-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Periodic</Badge>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">Air Filter Replacement</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Every 15,000 km or 12 months</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Badge className="mt-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Periodic</Badge>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">Brake Fluid Change</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Every 30,000 km or 24 months</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Badge className="mt-0.5 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">Major</Badge>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">Timing Belt Replacement</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Every 60,000-100,000 km (depends on vehicle model)</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="text-sm text-gray-500 dark:text-gray-400">
          Note: Always refer to your vehicle's owner manual for specific maintenance schedules recommended by the manufacturer.
        </CardFooter>
      </Card>
    </div>
  );
}

function AddServiceRecordDialog({ vehicleId, onSubmit }: { vehicleId: number | null, onSubmit: (data: any) => void }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    serviceDate: getCurrentDate(),
    serviceType: '',
    kmReading: '',
    serviceCenter: '',
    description: '',
    cost: '',
    partsReplaced: '',
    nextServiceDue: ''
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert string values to appropriate types
    const processedData = {
      ...formData,
      vehicleId,
      kmReading: parseInt(formData.kmReading, 10),
      cost: formData.cost ? parseInt(formData.cost, 10) : undefined,
      partsReplaced: formData.partsReplaced ? formData.partsReplaced.split(',').map(part => part.trim()) : []
    };
    
    onSubmit(processedData);
    setOpen(false);
    
    // Reset form
    setFormData({
      serviceDate: getCurrentDate(),
      serviceType: '',
      kmReading: '',
      serviceCenter: '',
      description: '',
      cost: '',
      partsReplaced: '',
      nextServiceDue: ''
    });
  };
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className="bg-purple-600 text-white hover:bg-purple-700 dark:bg-purple-700"
          disabled={!vehicleId}
        >
          Add Service Record
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Service Record</DialogTitle>
          <DialogDescription>
            Enter the details of your vehicle's service or maintenance.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="serviceDate">Service Date</Label>
              <Input 
                id="serviceDate" 
                name="serviceDate"
                type="date" 
                value={formData.serviceDate}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="serviceType">Service Type</Label>
              <Select name="serviceType" value={formData.serviceType} onValueChange={(value) => handleChange({ target: { name: 'serviceType', value } } as any)}>
                <SelectTrigger id="serviceType">
                  <SelectValue placeholder="Select service type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Regular Maintenance">Regular Maintenance</SelectItem>
                  <SelectItem value="Oil Change">Oil Change</SelectItem>
                  <SelectItem value="Brake Service">Brake Service</SelectItem>
                  <SelectItem value="Tire Replacement">Tire Replacement</SelectItem>
                  <SelectItem value="Battery Replacement">Battery Replacement</SelectItem>
                  <SelectItem value="Major Repair">Major Repair</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="kmReading">KM Reading</Label>
              <Input 
                id="kmReading" 
                name="kmReading"
                type="number" 
                placeholder="e.g., 45000"
                value={formData.kmReading}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="serviceCenter">Service Center</Label>
              <Input 
                id="serviceCenter" 
                name="serviceCenter"
                placeholder="e.g., Toyota Service Center, Dhaka"
                value={formData.serviceCenter}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="cost">Cost (BDT)</Label>
              <Input 
                id="cost" 
                name="cost"
                type="number" 
                placeholder="e.g., 5000"
                value={formData.cost}
                onChange={handleChange}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="nextServiceDue">Next Service Due</Label>
              <Input 
                id="nextServiceDue" 
                name="nextServiceDue"
                type="date" 
                value={formData.nextServiceDue}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="partsReplaced">Parts Replaced (comma-separated)</Label>
            <Input 
              id="partsReplaced" 
              name="partsReplaced"
              placeholder="e.g., Oil Filter, Air Filter, AC Filter"
              value={formData.partsReplaced}
              onChange={handleChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea 
              id="description" 
              name="description"
              className="w-full min-h-[80px] rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" 
              placeholder="Describe the service or maintenance performed"
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Record</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch (error) {
    return dateString;
  }
}

function isServiceDue(dateString: string): boolean {
  try {
    const today = new Date();
    const dueDate = new Date(dateString);
    return dueDate <= today;
  } catch (error) {
    return false;
  }
}

function getCurrentDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
