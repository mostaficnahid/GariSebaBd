import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MoneyIcon, 
  InfoIcon
} from "@/lib/icons";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function TrafficFines() {
  const { toast } = useToast();
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const [lookupValue, setLookupValue] = useState(searchParams.get("lookup") || "");
  const [lookupType, setLookupType] = useState<"vehicle" | "license">("vehicle");
  const [isSubmitted, setIsSubmitted] = useState(!!searchParams.get("lookup"));

  const { data: fines, isLoading, isError, error } = useQuery({
    queryKey: [isSubmitted ? 
      `/api/traffic-fines/${lookupType}/${lookupValue}` : null],
    enabled: isSubmitted && !!lookupValue
  }) as { data: any, isLoading: boolean, isError: boolean, error: any };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupValue) {
      toast({
        title: "Error",
        description: `Please enter a ${lookupType === "vehicle" ? "registration" : "license"} number`,
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitted(true);
  };

  const payFine = useMutation({
    mutationFn: async (fineId: number) => {
      return await apiRequest('POST', `/api/traffic-fines/${fineId}/pay`, {});
    },
    onSuccess: () => {
      toast({
        title: "Payment Successful",
        description: "Your traffic fine has been paid successfully.",
        variant: "default",
      });
      
      // Invalidate to refresh the fine data
      queryClient.invalidateQueries({ 
        queryKey: [`/api/traffic-fines/${lookupType}/${lookupValue}`] 
      });
    },
    onError: (error) => {
      toast({
        title: "Payment Failed",
        description: error instanceof Error ? error.message : "An error occurred during payment. Please try again.",
        variant: "destructive",
      });
    }
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Traffic Fine (Challan) Check</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Check and pay your outstanding traffic fines issued by Bangladesh Traffic Police (DMP, CMP).
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Fine Lookup</CardTitle>
          <CardDescription>Enter a vehicle registration number or driving license number</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="vehicle" value={lookupType} onValueChange={(value) => setLookupType(value as "vehicle" | "license")}>
            <TabsList className="mb-4">
              <TabsTrigger value="vehicle">Vehicle Registration</TabsTrigger>
              <TabsTrigger value="license">Driving License</TabsTrigger>
            </TabsList>
            <TabsContent value="vehicle">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="vehicleReg">Vehicle Registration Number</Label>
                  <div className="flex mt-1">
                    <Input
                      id="vehicleReg"
                      placeholder="e.g. DHK-GA-11-5021"
                      value={lookupValue}
                      onChange={(e) => setLookupValue(e.target.value)}
                      className="flex-1"
                    />
                    <Button 
                      type="submit" 
                      className="ml-2 bg-error text-white"
                      disabled={isLoading}
                    >
                      {isLoading ? "Searching..." : "Check Fines"}
                    </Button>
                  </div>
                </div>
              </form>
            </TabsContent>
            <TabsContent value="license">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="licenseNumber">Driving License Number</Label>
                  <div className="flex mt-1">
                    <Input
                      id="licenseNumber"
                      placeholder="e.g. DL-123456"
                      value={lookupValue}
                      onChange={(e) => setLookupValue(e.target.value)}
                      className="flex-1"
                    />
                    <Button 
                      type="submit" 
                      className="ml-2 bg-error text-white"
                      disabled={isLoading}
                    >
                      {isLoading ? "Searching..." : "Check Fines"}
                    </Button>
                  </div>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="p-6">
            <div className="space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="space-y-4 mt-4">
                {[1, 2].map((i) => (
                  <div key={i} className="border rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <Skeleton className="h-5 w-1/3" />
                      <Skeleton className="h-5 w-1/4" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                    <div className="flex justify-end mt-4">
                      <Skeleton className="h-9 w-24" />
                    </div>
                  </div>
                ))}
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
              <h3 className="font-semibold">Error Finding Fines</h3>
            </div>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {error instanceof Error ? error.message : "Could not retrieve traffic fines data. Please try again later."}
            </p>
          </CardContent>
        </Card>
      )}

      {isSubmitted && !isLoading && !isError && fines && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Fine Results for {lookupType === "vehicle" ? "Vehicle" : "License"}: <span className="text-primary">{lookupValue}</span>
          </h2>
          
          {fines.length === 0 ? (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 text-success">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <h3 className="font-semibold">No Outstanding Fines</h3>
                </div>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  There are no unpaid traffic fines associated with this {lookupType}. Keep driving safely!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {fines.map((fine: any) => (
                <Card key={fine.id} className={fine.status === 'paid' ? 'border-success' : 'border-error'}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base">
                        {fine.offenseType}
                      </CardTitle>
                      <Badge className={fine.status === 'paid' ? 
                        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 
                        'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                      }>
                        {fine.status === 'paid' ? 'Paid' : 'Unpaid'}
                      </Badge>
                    </div>
                    <CardDescription>
                      {formatDate(fine.offenseDate)} at {fine.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Vehicle Registration</p>
                        <p className="font-medium text-gray-900 dark:text-gray-100">{fine.vehicleRegistration}</p>
                      </div>
                      {fine.driverLicense && (
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Driver License</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">{fine.driverLicense}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Fine Amount</p>
                        <p className="font-medium text-gray-900 dark:text-gray-100">৳{fine.fineAmount.toLocaleString()}</p>
                      </div>
                      {fine.paymentDate && (
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Payment Date</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">{formatDate(fine.paymentDate)}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  {fine.status !== 'paid' && (
                    <CardFooter className="flex justify-end pt-0">
                      <Button 
                        onClick={() => payFine.mutate(fine.id)} 
                        disabled={payFine.isPending}
                        className="bg-success text-white"
                      >
                        <MoneyIcon className="h-4 w-4 mr-2" />
                        {payFine.isPending ? "Processing..." : "Pay Fine"}
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      <Card className="mt-6 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-lg">Payment Methods</CardTitle>
          <CardDescription>We accept the following payment methods for traffic fines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-center">
              <div className="h-12 w-12 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-pink-600" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M15 9H9L12 15L15 9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">bKash</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Mobile Banking</p>
            </div>
            
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-center">
              <div className="h-12 w-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-orange-600" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 5H3C1.89543 5 1 5.89543 1 7V17C1 18.1046 1.89543 19 3 19H21C22.1046 19 23 18.1046 23 17V7C23 5.89543 22.1046 5 21 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M1 10H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Nagad</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Mobile Financial Service</p>
            </div>
            
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-center">
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 10H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Card Payment</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Credit/Debit Cards</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch (error) {
    return dateString;
  }
}
