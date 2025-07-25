import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ChevronRightIcon } from "@/lib/icons";
import VehicleCard from "@/components/shared/vehicle-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function MarketplacePreview() {
  const { data: vehicles, isLoading, isError } = useQuery<any[]>({
    queryKey: ['/api/vehicle-listings']
  });
  
  return (
    <section className="mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Featured Vehicles</h2>
        <Link href="/marketplace">
          <div className="text-primary dark:text-blue-400 font-medium flex items-center cursor-pointer">
            View All
            <ChevronRightIcon className="h-5 w-5 ml-1" />
          </div>
        </Link>
      </div>
      
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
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
        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-lg">
          Error loading vehicle listings. Please try again later.
        </div>
      )}
      
      {!isLoading && !isError && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles && Array.isArray(vehicles) && vehicles.length > 0 ? (
            vehicles.slice(0, 3).map((vehicle: any) => (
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
            ))
          ) : (
            <p className="col-span-3 text-center py-8 text-gray-500 dark:text-gray-400">
              No vehicle listings available.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
