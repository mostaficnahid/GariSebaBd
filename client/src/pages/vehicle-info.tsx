import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { 
  InfoIcon
} from "@/lib/icons";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function VehicleInfo() {
  const { toast } = useToast();
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const [registrationNumber, setRegistrationNumber] = useState(searchParams.get("reg") || "");
  const [isSubmitted, setIsSubmitted] = useState(!!searchParams.get("reg"));

  const { data: vehicle, isLoading, isError, error } = useQuery({
    queryKey: [isSubmitted ? `/api/vehicles/${registrationNumber}` : null],
    enabled: isSubmitted && !!registrationNumber
  }) as { data: any, isLoading: boolean, isError: boolean, error: any };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registrationNumber) {
      toast({
        title: "Error",
        description: "Please enter a registration number",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">BRTA Vehicle Information</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Check registration status, owner details, fitness certificate validity, and tax token expiry for any vehicle registered with BRTA.
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Vehicle Registration Lookup</CardTitle>
          <CardDescription>Enter a vehicle registration number to retrieve details from the BRTA database</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="registrationNumber">Registration Number</Label>
              <div className="flex mt-1">
                <Input
                  id="registrationNumber"
                  placeholder="e.g. DHK-GA-11-5021"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  type="submit" 
                  className="ml-2 bg-primary text-white"
                  disabled={isLoading}
                >
                  {isLoading ? "Searching..." : "Search"}
                </Button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Format: Division-Type-Number (e.g. DHK-GA-11-5021)
              </p>
            </div>
          </form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="p-6">
            <div className="space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
                <Skeleton className="h-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {isError && (
        <Card className="border-error">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 text-error">
              <InfoIcon className="h-6 w-6" />
              <h3 className="font-semibold">Error Finding Vehicle</h3>
            </div>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {error instanceof Error ? error.message : "The specified registration number could not be found. Please check the number and try again."}
            </p>
          </CardContent>
        </Card>
      )}

      {vehicle && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>{vehicle.registrationNumber}</span>
              <Badge className="ml-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                {vehicle.insuranceStatus}
              </Badge>
            </CardTitle>
            <CardDescription>{vehicle.makeModel}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <VehicleInfoItem label="Owner Name" value={`${vehicle.ownerName.charAt(0)}*****`} />
              <VehicleInfoItem label="Registration Date" value={formatDate(vehicle.registrationDate)} />
              <VehicleInfoItem 
                label="Engine Number" 
                value={maskValue(vehicle.engineNumber)} 
              />
              <VehicleInfoItem 
                label="Chassis Number" 
                value={maskValue(vehicle.chassisNumber)} 
              />
              <VehicleInfoItem label="Vehicle Class" value={vehicle.vehicleClass} />
              <VehicleInfoItem 
                label="Fitness Expiry" 
                value={formatDate(vehicle.fitnessExpiry)}
                isExpired={isDateExpired(vehicle.fitnessExpiry)} 
              />
              <VehicleInfoItem 
                label="Tax Token Expiry" 
                value={formatDate(vehicle.taxTokenExpiry)}
                isExpired={isDateExpired(vehicle.taxTokenExpiry)} 
              />
            </div>

            <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <div className="flex items-start space-x-2">
                <InfoIcon className="h-5 w-5 text-primary dark:text-blue-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">Privacy Notice:</span> Some information has been partially hidden to protect privacy. For full details, please visit your nearest BRTA office with proper identification.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {isSubmitted && !isLoading && !isError && !vehicle && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400">
              <InfoIcon className="h-6 w-6" />
              <h3 className="font-semibold">No Results Found</h3>
            </div>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              No vehicle information found for registration number "{registrationNumber}". 
              Please check the number and try again.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

interface VehicleInfoItemProps {
  label: string;
  value: string;
  isExpired?: boolean;
}

function VehicleInfoItem({ label, value, isExpired }: VehicleInfoItemProps) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className={`font-medium ${isExpired ? 'text-error dark:text-red-400' : 'text-gray-900 dark:text-gray-100'}`}>
        {value}
        {isExpired && <span className="ml-2 text-xs">(Expired)</span>}
      </p>
    </div>
  );
}

function formatDate(dateString: string): string {
  // Check if dateString is already in DD Month YYYY format
  if (/^\d{1,2}\s[A-Za-z]+\s\d{4}$/.test(dateString)) {
    return dateString;
  }
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch (error) {
    return dateString;
  }
}

function isDateExpired(dateString: string): boolean {
  try {
    const today = new Date();
    const date = new Date(dateString);
    return date < today;
  } catch (error) {
    return false;
  }
}

function maskValue(value: string): string {
  if (!value) return '';
  
  // Keep first 3 and last 3 characters, mask the rest
  if (value.length > 6) {
    return `${value.slice(0, 3)}***${value.slice(-3)}`;
  }
  
  // For shorter strings, just keep first and last character
  return `${value.charAt(0)}***${value.charAt(value.length - 1)}`;
}
