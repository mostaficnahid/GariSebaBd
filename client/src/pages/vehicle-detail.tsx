import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  LocationIcon, 
  YearIcon, 
  MileageIcon, 
  LightningIcon,
  TransmissionIcon,
  PhoneIcon,
  EmailIcon 
} from "@/lib/icons";

export default function VehicleDetail() {
  const { id } = useParams();
  
  const { data: vehicle, isLoading, isError } = useQuery({
    queryKey: [`/api/vehicle-listings/${id}`],
    enabled: !!id
  });

  // Function to format price in BDT
  const formatPrice = (amount: number) => {
    return "৳" + amount.toLocaleString('en-IN');
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Skeleton className="h-8 w-1/3 mb-2" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <Skeleton className="w-full h-80 rounded-lg" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <div className="grid grid-cols-2 gap-4">
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !vehicle) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Vehicle Not Found
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              The vehicle listing you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => window.history.back()}>
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">
          {vehicle.title}
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Vehicle details and seller information
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Vehicle Images */}
        <div>
          <Card>
            <CardContent className="p-0">
              <img 
                src={vehicle.imageUrls?.[0] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
                alt={vehicle.title}
                className="w-full h-80 object-cover rounded-lg"
              />
            </CardContent>
          </Card>
        </div>

        {/* Vehicle Details */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{vehicle.makeModel}</CardTitle>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {formatPrice(vehicle.price)}
                  </div>
                  {vehicle.condition && (
                    <Badge variant="secondary" className="mt-1">
                      {vehicle.condition}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <YearIcon className="h-4 w-4 mr-2" />
                  <span className="font-medium">Year:</span>
                  <span className="ml-1">{vehicle.year}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <MileageIcon className="h-4 w-4 mr-2" />
                  <span className="font-medium">Mileage:</span>
                  <span className="ml-1">{vehicle.mileage?.toLocaleString()} km</span>
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <LightningIcon className="h-4 w-4 mr-2" />
                  <span className="font-medium">Fuel:</span>
                  <span className="ml-1">{vehicle.fuelType}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <TransmissionIcon className="h-4 w-4 mr-2" />
                  <span className="font-medium">Transmission:</span>
                  <span className="ml-1">{vehicle.transmission}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300 col-span-2">
                  <LocationIcon className="h-4 w-4 mr-2" />
                  <span className="font-medium">Location:</span>
                  <span className="ml-1">{vehicle.location}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Seller</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {vehicle.contactPhone && (
                  <div className="flex items-center text-sm">
                    <PhoneIcon className="h-4 w-4 mr-2 text-primary dark:text-blue-400" />
                    <span className="font-medium mr-2">Phone:</span>
                    <a 
                      href={`tel:${vehicle.contactPhone}`}
                      className="text-primary dark:text-blue-400 hover:underline"
                    >
                      {vehicle.contactPhone}
                    </a>
                  </div>
                )}
                {vehicle.contactEmail && (
                  <div className="flex items-center text-sm">
                    <EmailIcon className="h-4 w-4 mr-2 text-primary dark:text-blue-400" />
                    <span className="font-medium mr-2">Email:</span>
                    <a 
                      href={`mailto:${vehicle.contactEmail}`}
                      className="text-primary dark:text-blue-400 hover:underline"
                    >
                      {vehicle.contactEmail}
                    </a>
                  </div>
                )}
                <div className="flex gap-2 mt-4">
                  <Button className="flex-1" size="sm">
                    Call Seller
                  </Button>
                  <Button variant="outline" className="flex-1" size="sm">
                    Send Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Description */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {vehicle.description}
          </p>
        </CardContent>
      </Card>

      {/* Features */}
      {vehicle.features && vehicle.features.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {vehicle.features.map((feature: string, index: number) => (
                <div key={index} className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-primary dark:bg-blue-400 rounded-full mr-2"></div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={() => window.history.back()}>
          ← Back to Listings
        </Button>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Listed on {vehicle.listingDate ? new Date(vehicle.listingDate).toLocaleDateString() : 'N/A'}
        </div>
      </div>
    </div>
  );
}