import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function VehicleInfoSection() {
  return (
    <section className="mb-6 bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md">
      <div className="md:flex">
        <div className="md:w-1/2 p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">Vehicle Information Lookup</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Check registration status, owner details, fitness and tax information for any vehicle registered with BRTA.
          </p>
          
          <div className="bg-neutral-100 dark:bg-gray-700/30 rounded-lg p-5 mb-6">
            <h3 className="font-semibold mb-3 text-gray-800 dark:text-gray-200">Sample Vehicle Information</h3>
            <div className="space-y-3">
              <VehicleInfoItem label="Registration No:" value="DHK-GA-11-5021" />
              <VehicleInfoItem label="Vehicle Make:" value="Toyota" />
              <VehicleInfoItem label="Model:" value="Corolla Axio" />
              <VehicleInfoItem label="Registration Date:" value="05 June 2018" />
              <VehicleInfoItem 
                label="Tax Token Expires:" 
                value="23 Dec 2023" 
                valueClassName="text-error dark:text-red-400" 
              />
              <VehicleInfoItem 
                label="Fitness Certificate:" 
                value="Valid until 10 Mar 2024" 
                valueClassName="text-success dark:text-green-400" 
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary dark:text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>Personal information is partially hidden to protect privacy.</span>
          </div>
          
          <Link href="/vehicle-info">
            <Button className="w-full py-3 bg-primary text-white dark:bg-blue-600">Check Your Vehicle</Button>
          </Link>
        </div>
        <div className="md:w-1/2 bg-primary">
          <img 
            src="https://pixabay.com/get/g67231b84d6611f1bf592eed4c9c13741e4d055e58530039fc9caf241279b186658d6ec99190a8f5d6734451e33967f87ccf2d3134d90fa14b5561bb57ae91e6a_1280.jpg" 
            alt="Vehicle document verification" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

interface VehicleInfoItemProps {
  label: string;
  value: string;
  valueClassName?: string;
}

function VehicleInfoItem({ label, value, valueClassName }: VehicleInfoItemProps) {
  return (
    <div className="flex justify-between text-gray-800 dark:text-gray-200">
      <span className="text-gray-600 dark:text-gray-400">{label}</span>
      <span className={`font-medium ${valueClassName || ''}`}>{value}</span>
    </div>
  );
}
