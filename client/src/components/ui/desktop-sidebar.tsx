import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/vehicle-context";
import { 
  CarIcon, 
  HomeIcon, 
  InfoIcon, 
  MoneyIcon, 
  ShieldIcon, 
  ShoppingIcon, 
  ClockIcon, 
  FuelIcon, 
  SettingsIcon 
} from "@/lib/icons";
import { cn } from "@/lib/utils";

export default function DesktopSidebar() {
  const [location] = useLocation();
  const { isMobile } = useTheme();

  if (isMobile) {
    return null;
  }

  return (
    <div className="hidden md:flex md:w-64 bg-white dark:bg-gray-800 shadow-lg flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <span className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
            <CarIcon className="h-5 w-5 text-white" />
          </span>
          <h1 className="text-xl font-bold text-primary dark:text-blue-400">GariSeba</h1>
        </div>
      </div>
      
      <nav className="p-4 flex-grow">
        <div className="space-y-2">
          <NavLink href="/" isActive={location === "/"}>
            <HomeIcon className="h-5 w-5" />
            <span>Home</span>
          </NavLink>
          
          <NavLink href="/vehicle-info" isActive={location === "/vehicle-info"}>
            <InfoIcon className="h-5 w-5" />
            <span>Vehicle Info</span>
          </NavLink>
          
          <NavLink href="/traffic-fines" isActive={location === "/traffic-fines"}>
            <MoneyIcon className="h-5 w-5" />
            <span>Traffic Fines</span>
          </NavLink>
          
          <NavLink href="/insurance" isActive={location === "/insurance"}>
            <ShieldIcon className="h-5 w-5" />
            <span>Insurance</span>
          </NavLink>
          
          <NavLink href="/marketplace" isActive={location === "/marketplace"}>
            <ShoppingIcon className="h-5 w-5" />
            <span>Buy & Sell</span>
          </NavLink>
          
          <NavLink href="/service-history" isActive={location === "/service-history"}>
            <ClockIcon className="h-5 w-5" />
            <span>Service History</span>
          </NavLink>
          
          <NavLink href="/fuel-prices" isActive={location === "/fuel-prices"}>
            <FuelIcon className="h-5 w-5" />
            <span>Fuel Prices</span>
          </NavLink>
        </div>
      </nav>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <Link href="/settings">
          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-gray-700">
            <SettingsIcon className="h-5 w-5" />
            <span>Settings</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

interface NavLinkProps {
  href: string;
  isActive: boolean;
  children: React.ReactNode;
}

function NavLink({ href, isActive, children }: NavLinkProps) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex items-center space-x-3 p-2 rounded-lg",
        isActive 
          ? "bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-400" 
          : "hover:bg-neutral-100 dark:hover:bg-gray-700"
      )}>
        {children}
      </div>
    </Link>
  );
}
