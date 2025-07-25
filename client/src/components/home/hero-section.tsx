import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { InfoIcon, ShoppingIcon } from "@/lib/icons";

export default function HeroSection() {
  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md mb-6">
      <div className="md:flex">
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100">All Your Vehicle Needs in One Place</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">Check registration info, traffic fines, insurance, service history, and more for your vehicle in Bangladesh.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/vehicle-info">
              <Button className="px-6 py-3 bg-primary text-white dark:bg-blue-600 dark:text-white flex items-center justify-center">
                <InfoIcon className="h-5 w-5 mr-2" />
                Check Vehicle Info
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button variant="outline" className="px-6 py-3 border-primary text-primary dark:border-blue-500 dark:text-blue-400 flex items-center justify-center">
                <ShoppingIcon className="h-5 w-5 mr-2" />
                Buy & Sell Vehicles
              </Button>
            </Link>
          </div>
        </div>
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
            alt="Modern car on a Bangladesh road" 
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
