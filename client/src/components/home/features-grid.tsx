import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { 
  CarIcon, 
  MoneyIcon, 
  ShieldIcon, 
  ShoppingIcon, 
  ClockIcon, 
  FuelIcon
} from "@/lib/icons";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function FeaturesGrid() {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">Key Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <VehicleInfoCard />
        <TrafficFinesCard />
        <InsuranceCard />
        <MarketplaceCard />
        <ServiceHistoryCard />
        <FuelPricesCard />
      </div>
    </div>
  );
}

function VehicleInfoCard() {
  const [registrationNumber, setRegistrationNumber] = useState("");
  const { toast } = useToast();
  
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
    
    // Navigate to the vehicle info page with the registration number as a query parameter
    window.location.href = `/vehicle-info?reg=${encodeURIComponent(registrationNumber)}`;
  };
  
  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <CardHeader className="pb-2">
        <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
          <CarIcon className="h-6 w-6 text-primary dark:text-blue-400" />
        </div>
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">BRTA Vehicle Information</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">
          Check registration status, owner details, fitness certificate validity, and tax token expiry.
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-3 bg-neutral-100 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200">Registration Check</h4>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <Label htmlFor="registrationNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Registration Number</Label>
                <Input 
                  type="text" 
                  id="registrationNumber" 
                  placeholder="e.g., DHK-M-11-5021" 
                  className="w-full px-3 py-2"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full bg-primary text-white dark:bg-blue-600">Check Now</Button>
            </form>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TrafficFinesCard() {
  const [lookupValue, setLookupValue] = useState("");
  const { toast } = useToast();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupValue) {
      toast({
        title: "Error",
        description: "Please enter a registration or license number",
        variant: "destructive"
      });
      return;
    }
    
    window.location.href = `/traffic-fines?lookup=${encodeURIComponent(lookupValue)}`;
  };
  
  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <CardHeader className="pb-2">
        <div className="h-12 w-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
          <MoneyIcon className="h-6 w-6 text-error dark:text-red-400" />
        </div>
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">Traffic Fine (Challan) Check</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">
          Check and pay outstanding traffic fines issued by Bangladesh traffic police.
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-3 bg-neutral-100 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200">Check Fines</h4>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <Label htmlFor="challanVehicle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Vehicle Registration or Driving License</Label>
                <Input 
                  type="text" 
                  id="challanVehicle" 
                  placeholder="Enter registration or license number" 
                  className="w-full px-3 py-2"
                  value={lookupValue}
                  onChange={(e) => setLookupValue(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full bg-error text-white dark:bg-red-600">Check Fines</Button>
            </form>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function InsuranceCard() {
  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <CardHeader className="pb-2">
        <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
          <ShieldIcon className="h-6 w-6 text-secondary dark:text-green-400" />
        </div>
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">Vehicle Insurance</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">
          Compare, purchase and renew insurance policies from leading Bangladeshi providers.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex flex-col space-y-4">
        <img 
          src="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300" 
          alt="Vehicle insurance document" 
          className="w-full h-40 object-cover object-center rounded-md"
        />
        
        <div className="flex space-x-2">
          <Link href="/insurance">
            <Button className="flex-1 py-2 bg-secondary text-white dark:bg-green-600">Compare Plans</Button>
          </Link>
          <Link href="/insurance/renew">
            <Button variant="outline" className="flex-1 py-2 border-secondary text-secondary dark:border-green-500 dark:text-green-400">Renew</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function MarketplaceCard() {
  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <CardHeader className="pb-2">
        <div className="h-12 w-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mb-4">
          <ShoppingIcon className="h-6 w-6 text-accent dark:text-yellow-400" />
        </div>
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">Buy & Sell Cars</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">
          Marketplace for new and used vehicles with robust listing and search capabilities.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200" 
            alt="Luxury car for sale" 
            className="w-full h-24 object-cover rounded-md"
          />
          <img 
            src="https://images.unsplash.com/photo-1567818735868-e71b99932e29?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200" 
            alt="Sedan car for sale" 
            className="w-full h-24 object-cover rounded-md"
          />
        </div>
        
        <div className="flex space-x-2">
          <Link href="/marketplace">
            <Button className="flex-1 py-2 bg-accent text-white dark:bg-yellow-600">Browse Cars</Button>
          </Link>
          <Link href="/marketplace/sell">
            <Button variant="outline" className="flex-1 py-2 border-accent text-accent dark:border-yellow-500 dark:text-yellow-400">Sell Your Car</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function ServiceHistoryCard() {
  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <CardHeader className="pb-2">
        <div className="h-12 w-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4">
          <ClockIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
        </div>
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">Service History</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">
          Track and manage your vehicle's service records, maintenance schedules, and repair history.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <img 
          src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300" 
          alt="Car service center" 
          className="w-full h-40 object-cover object-center rounded-md"
        />
        
        <Link href="/service-history">
          <Button className="w-full py-2 bg-purple-600 text-white dark:bg-purple-700">Manage Service Records</Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function FuelPricesCard() {
  // Fetch fuel price data from API
  const { data: fuelPrices, isLoading, isError } = useQuery({
    queryKey: ['/api/fuel-prices/Dhaka']
  });
  
  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <CardHeader className="pb-2">
        <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
          <FuelIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        </div>
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">Fuel Prices</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">
          Stay updated with the latest fuel prices for petrol, diesel, and CNG across Bangladesh.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-3 bg-neutral-100 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200">Current Prices (Dhaka)</h4>
          </div>
          <div className="p-3">
            {isLoading && <p className="text-center py-2 text-gray-500 dark:text-gray-400">Loading prices...</p>}
            
            {isError && <p className="text-center py-2 text-red-500 dark:text-red-400">Error loading prices</p>}
            
            {!isLoading && !isError && (
              <>
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="flex items-center text-gray-800 dark:text-gray-200">
                    <span className="h-3 w-3 rounded-full bg-green-500 mr-2"></span>
                    Petrol
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">৳130.00/liter</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="flex items-center text-gray-800 dark:text-gray-200">
                    <span className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></span>
                    Diesel
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">৳110.00/liter</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="flex items-center text-gray-800 dark:text-gray-200">
                    <span className="h-3 w-3 rounded-full bg-blue-500 mr-2"></span>
                    CNG
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">৳43.00/m³</span>
                </div>
              </>
            )}
          </div>
        </div>
        
        <Link href="/fuel-prices">
          <Button variant="outline" className="w-full py-2 border-blue-600 text-blue-600 dark:border-blue-500 dark:text-blue-400">View All Regions</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
