import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { FuelIcon } from "@/lib/icons";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';

export default function FuelPrices() {
  const [selectedRegion, setSelectedRegion] = useState("Dhaka");
  
  const { data: fuelPrices, isLoading, isError } = useQuery({
    queryKey: [`/api/fuel-prices/${selectedRegion}`]
  });

  const formatPriceInBDT = (price: number) => {
    return `৳${(price / 100).toFixed(2)}`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Fuel Prices</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Stay updated with the latest fuel prices for petrol, diesel, and CNG across Bangladesh.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-lg">Fuel Prices in {selectedRegion}</CardTitle>
                  <CardDescription>Current fuel prices per liter/cubic meter</CardDescription>
                </div>
                <div className="w-[180px]">
                  <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dhaka">Dhaka</SelectItem>
                      <SelectItem value="Chittagong">Chittagong</SelectItem>
                      <SelectItem value="Rajshahi">Rajshahi</SelectItem>
                      <SelectItem value="Khulna">Khulna</SelectItem>
                      <SelectItem value="Sylhet">Sylhet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="space-y-4 p-4">
                  <Skeleton className="h-[250px] w-full rounded-xl" />
                </div>
              )}
              
              {isError && (
                <div className="p-4 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Error Loading Fuel Prices</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Unable to load fuel prices. Please try again later.
                  </p>
                </div>
              )}
              
              {!isLoading && !isError && fuelPrices && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {fuelPrices.map((price: any) => (
                    <FuelPriceCard
                      key={price.id}
                      type={price.fuelType}
                      price={price.price}
                      lastUpdated={price.lastUpdated}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fuel Price Comparison</CardTitle>
              <CardDescription>Compare prices across different regions</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="chart">
                <TabsList className="mb-4">
                  <TabsTrigger value="chart">Chart View</TabsTrigger>
                  <TabsTrigger value="pie">Distribution</TabsTrigger>
                </TabsList>
                
                <TabsContent value="chart">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          { name: 'Dhaka', petrol: 130, diesel: 110, cng: 43 },
                          { name: 'Chittagong', petrol: 130, diesel: 110, cng: 43 },
                          { name: 'Rajshahi', petrol: 131, diesel: 111, cng: 43 },
                          { name: 'Khulna', petrol: 131, diesel: 111, cng: 44 },
                          { name: 'Sylhet', petrol: 130, diesel: 110, cng: 43 }
                        ]}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`৳${value}`, 'Price']} />
                        <Legend />
                        <Bar dataKey="petrol" name="Petrol" fill="#4CAF50" />
                        <Bar dataKey="diesel" name="Diesel" fill="#FFC107" />
                        <Bar dataKey="cng" name="CNG" fill="#2196F3" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
                
                <TabsContent value="pie">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Petrol', value: 130 },
                            { name: 'Diesel', value: 110 },
                            { name: 'CNG', value: 43 }
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          <Cell fill="#4CAF50" />
                          <Cell fill="#FFC107" />
                          <Cell fill="#2196F3" />
                        </Pie>
                        <Tooltip formatter={(value) => [`৳${value}`, 'Price']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Price Trends</CardTitle>
              <CardDescription>Fuel price changes over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={[
                      { month: 'Jan', petrol: 125, diesel: 105 },
                      { month: 'Feb', petrol: 125, diesel: 105 },
                      { month: 'Mar', petrol: 128, diesel: 108 },
                      { month: 'Apr', petrol: 128, diesel: 108 },
                      { month: 'May', petrol: 130, diesel: 110 },
                      { month: 'Jun', petrol: 130, diesel: 110 }
                    ]}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`৳${value}`, 'Price']} />
                    <Legend />
                    <Line type="monotone" dataKey="petrol" name="Petrol" stroke="#4CAF50" activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="diesel" name="Diesel" stroke="#FFC107" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fuel Saving Tips</CardTitle>
              <CardDescription>Optimize your fuel consumption</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">
                    Maintain proper tire pressure
                  </span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">
                    Remove excess weight from your vehicle
                  </span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">
                    Drive at a steady speed and avoid rapid acceleration
                  </span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">
                    Turn off the engine when idling for long periods
                  </span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">
                    Regularly service your vehicle
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface FuelPriceCardProps {
  type: string;
  price: number;
  lastUpdated: string;
}

function FuelPriceCard({ type, price, lastUpdated }: FuelPriceCardProps) {
  const typeColors = {
    petrol: "bg-green-500",
    diesel: "bg-yellow-500",
    cng: "bg-blue-500"
  };
  
  const getDisplayInfo = (type: string) => {
    switch (type.toLowerCase()) {
      case 'petrol':
        return { 
          color: typeColors.petrol, 
          displayName: 'Petrol', 
          unit: 'liter' 
        };
      case 'diesel':
        return { 
          color: typeColors.diesel, 
          displayName: 'Diesel', 
          unit: 'liter' 
        };
      case 'cng':
        return { 
          color: typeColors.cng, 
          displayName: 'CNG', 
          unit: 'm³' 
        };
      default:
        return { 
          color: "bg-gray-500", 
          displayName: type, 
          unit: 'unit' 
        };
    }
  };
  
  const { color, displayName, unit } = getDisplayInfo(type);
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center mb-3">
        <div className={`h-10 w-10 rounded-full flex items-center justify-center mr-3 ${color}`}>
          <FuelIcon className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-medium text-gray-900 dark:text-gray-100">{displayName}</h3>
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
        ৳{(price / 100).toFixed(2)}<span className="text-sm font-normal text-gray-500 dark:text-gray-400">/{unit}</span>
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Last updated: {formatDate(lastUpdated)}
      </div>
    </div>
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
