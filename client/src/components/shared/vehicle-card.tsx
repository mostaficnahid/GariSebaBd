import { Link } from "wouter";
import { 
  LocationIcon, 
  YearIcon, 
  MileageIcon, 
  LightningIcon,
  TransmissionIcon 
} from "@/lib/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface VehicleCardProps {
  id: number;
  title: string;
  badge?: {
    text: string;
    type: "new" | "featured" | "premium";
  };
  location: string;
  year: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  price: number;
  imageUrl: string;
}

export default function VehicleCard({
  id,
  title,
  badge,
  location,
  year,
  mileage,
  fuelType,
  transmission,
  price,
  imageUrl
}: VehicleCardProps) {
  
  const getBadgeColor = (type: string) => {
    switch (type) {
      case "new":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "featured":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "premium":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };
  
  // Function to format price in BDT
  const formatPrice = (amount: number) => {
    return "৳" + amount.toLocaleString('en-IN');
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200 hover:-translate-y-1">
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">{title}</h3>
          {badge && (
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getBadgeColor(badge.type)}`}>
              {badge.text}
            </span>
          )}
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm mb-3">
          <LocationIcon className="h-4 w-4 mr-1" />
          {location}
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
            <YearIcon className="h-4 w-4 mr-1" />
            {year}
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
            <MileageIcon className="h-4 w-4 mr-1" />
            {mileage.toLocaleString()} km
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
            <LightningIcon className="h-4 w-4 mr-1" />
            {fuelType}
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
            <TransmissionIcon className="h-4 w-4 mr-1" />
            {transmission}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg text-gray-900 dark:text-gray-100">{formatPrice(price)}</span>
          <Link href={`/marketplace/${id}`}>
            <div className="inline-block">
              <Button size="sm" className="px-3 py-1 bg-primary text-white dark:bg-blue-600 dark:text-white">
                View Details
              </Button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
