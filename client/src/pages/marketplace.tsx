import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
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
import { Skeleton } from "@/components/ui/skeleton";
import VehicleCard from "@/components/shared/vehicle-card";
import { ShoppingIcon } from "@/lib/icons";

export default function Marketplace() {
  const [filter, setFilter] = useState({
    location: "",
    priceMin: "",
    priceMax: "",
    makeModel: "",
    vehicleType: "",
  });
  
  const { data: vehicles, isLoading, isError } = useQuery<any[]>({
    queryKey: ['/api/vehicle-listings']
  });

  // Function to filter listings based on filter criteria
  const filteredVehicles = vehicles && Array.isArray(vehicles) ? vehicles.filter((vehicle: any) => {
    // Only apply filters that have values
    if (filter.location && !vehicle.location.toLowerCase().includes(filter.location.toLowerCase())) return false;
    if (filter.priceMin && vehicle.price < parseInt(filter.priceMin, 10)) return false;
    if (filter.priceMax && vehicle.price > parseInt(filter.priceMax, 10)) return false;
    if (filter.makeModel && !vehicle.makeModel.toLowerCase().includes(filter.makeModel.toLowerCase())) return false;
    
    return true;
  }) : [];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Buy & Sell Cars</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Find your perfect car or sell your vehicle in Bangladesh's trusted marketplace.
        </p>
      </div>

      <Tabs defaultValue="buy">
        <TabsList className="mb-6">
          <TabsTrigger value="buy">Buy a Car</TabsTrigger>
          <TabsTrigger value="sell">Sell Your Car</TabsTrigger>
        </TabsList>

        <TabsContent value="buy">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <Card className="sticky top-20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Filters</CardTitle>
                  <CardDescription>Refine your search</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input 
                        id="location" 
                        placeholder="e.g., Dhaka, Uttara" 
                        value={filter.location}
                        onChange={(e) => setFilter({...filter, location: e.target.value})}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="priceMin">Min Price</Label>
                        <Input 
                          id="priceMin" 
                          placeholder="Min BDT" 
                          value={filter.priceMin}
                          onChange={(e) => setFilter({...filter, priceMin: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="priceMax">Max Price</Label>
                        <Input 
                          id="priceMax" 
                          placeholder="Max BDT" 
                          value={filter.priceMax}
                          onChange={(e) => setFilter({...filter, priceMax: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="makeModel">Make/Model</Label>
                      <Input 
                        id="makeModel" 
                        placeholder="e.g., Toyota, Honda" 
                        value={filter.makeModel}
                        onChange={(e) => setFilter({...filter, makeModel: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="vehicleType">Vehicle Type</Label>
                      <Select 
                        value={filter.vehicleType} 
                        onValueChange={(value) => setFilter({...filter, vehicleType: value})}
                      >
                        <SelectTrigger id="vehicleType">
                          <SelectValue placeholder="All Types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="sedan">Sedan</SelectItem>
                          <SelectItem value="suv">SUV</SelectItem>
                          <SelectItem value="hatchback">Hatchback</SelectItem>
                          <SelectItem value="pickup">Pickup</SelectItem>
                          <SelectItem value="luxury">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => setFilter({
                        location: "",
                        priceMin: "",
                        priceMax: "",
                        makeModel: "",
                        vehicleType: "",
                      })}
                    >
                      Clear Filters
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="md:col-span-3">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {isLoading ? 'Loading vehicles...' : (
                    filteredVehicles.length > 0 
                      ? `${filteredVehicles.length} Vehicles Available` 
                      : 'No vehicles match your criteria'
                  )}
                </h2>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="price_low">Price: Low to High</SelectItem>
                    <SelectItem value="price_high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {isLoading && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md">
                      <Skeleton className="w-full h-48" />
                      <div className="p-4 space-y-4">
                        <div className="flex justify-between">
                          <Skeleton className="h-6 w-3/4" />
                          <Skeleton className="h-6 w-1/5" />
                        </div>
                        <Skeleton className="h-4 w-2/3" />
                        <div className="grid grid-cols-2 gap-2">
                          <Skeleton className="h-4" />
                          <Skeleton className="h-4" />
                          <Skeleton className="h-4" />
                          <Skeleton className="h-4" />
                        </div>
                        <div className="flex justify-between items-center">
                          <Skeleton className="h-6 w-1/3" />
                          <Skeleton className="h-8 w-1/4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {isError && (
                <Card className="border-error">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2 text-error">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      <h3 className="font-semibold">Error Loading Listings</h3>
                    </div>
                    <p className="mt-2 text-gray-600 dark:text-gray-300">
                      There was a problem loading the vehicle listings. Please try again later.
                    </p>
                  </CardContent>
                </Card>
              )}

              {!isLoading && !isError && (
                <>
                  {filteredVehicles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredVehicles.map((vehicle: any) => (
                        <VehicleCard
                          key={vehicle.id}
                          id={vehicle.id}
                          title={vehicle.makeModel}
                          badge={
                            vehicle.id === 1 
                              ? { text: "New Listing", type: "new" } 
                              : vehicle.id === 2 
                                ? { text: "Featured", type: "featured" } 
                                : vehicle.id === 3 
                                  ? { text: "Premium", type: "premium" } 
                                  : undefined
                          }
                          location={vehicle.location}
                          year={vehicle.year}
                          mileage={vehicle.mileage}
                          fuelType={vehicle.fuelType}
                          transmission={vehicle.transmission}
                          price={vehicle.price}
                          imageUrl={vehicle.imageUrls[0]}
                        />
                      ))}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="p-6 text-center">
                        <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                          <ShoppingIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">No Vehicles Found</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          No vehicles match your current filter criteria. Try adjusting your filters or check back later.
                        </p>
                        <Button 
                          variant="outline" 
                          onClick={() => setFilter({
                            location: "",
                            priceMin: "",
                            priceMax: "",
                            makeModel: "",
                            vehicleType: "",
                          })}
                        >
                          Clear All Filters
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="sell">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Sell Your Vehicle</CardTitle>
              <CardDescription>Create a listing to sell your car quickly</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Listing Title</Label>
                    <Input id="title" placeholder="e.g., Toyota Corolla Axio 2018 for Sale" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="makeModel">Make & Model</Label>
                    <Input id="makeModel" placeholder="e.g., Toyota Corolla Axio" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="year">Manufacturing Year</Label>
                    <Select>
                      <SelectTrigger id="year">
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 20 }, (_, i) => {
                          const year = new Date().getFullYear() - i;
                          return <SelectItem key={year} value={year.toString()}>{year}</SelectItem>;
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (BDT)</Label>
                    <Input id="price" type="number" placeholder="e.g., 1850000" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="mileage">Mileage (KM)</Label>
                    <Input id="mileage" type="number" placeholder="e.g., 45000" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="fuelType">Fuel Type</Label>
                    <Select>
                      <SelectTrigger id="fuelType">
                        <SelectValue placeholder="Select fuel type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="petrol">Petrol</SelectItem>
                        <SelectItem value="diesel">Diesel</SelectItem>
                        <SelectItem value="cng">CNG</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                        <SelectItem value="electric">Electric</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="transmission">Transmission</Label>
                    <Select>
                      <SelectTrigger id="transmission">
                        <SelectValue placeholder="Select transmission" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="automatic">Automatic</SelectItem>
                        <SelectItem value="manual">Manual</SelectItem>
                        <SelectItem value="cvt">CVT</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="e.g., Dhaka, Uttara" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <textarea 
                    id="description" 
                    className="w-full min-h-[120px] rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" 
                    placeholder="Describe your vehicle, its condition, features, and other important details..."
                  ></textarea>
                </div>
                
                <div className="space-y-2">
                  <Label>Upload Images</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div 
                        key={i}
                        className="border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 text-center"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Upload Image {i}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Upload high-quality images of your vehicle (exterior, interior, engine)
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input id="contactPhone" placeholder="e.g., +8801712345678" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email (Optional)</Label>
                    <Input id="contactEmail" type="email" placeholder="e.g., your.email@example.com" />
                  </div>
                </div>
                
                <Button type="submit" className="w-full bg-accent text-white">Create Listing</Button>
              </form>
            </CardContent>
          </Card>
          
          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Selling Tips</CardTitle>
                <CardDescription>Get the best price for your vehicle</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong className="font-medium text-gray-900 dark:text-gray-100">Clean your car thoroughly</strong> - A clean car will make a better impression and potentially sell faster.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong className="font-medium text-gray-900 dark:text-gray-100">Take quality photos</strong> - Take clear photos in good lighting from multiple angles.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong className="font-medium text-gray-900 dark:text-gray-100">Be detailed</strong> - Include complete information about service history, any accidents, and recent repairs.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success mr-2 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong className="font-medium text-gray-900 dark:text-gray-100">Price competitively</strong> - Research similar vehicles to set a realistic price.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
