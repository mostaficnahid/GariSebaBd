import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/vehicle-context";
import { 
  HomeIcon, 
  InfoIcon, 
  MoneyIcon, 
  ShoppingIcon,
  UserIcon
} from "@/lib/icons";
import { cn } from "@/lib/utils";

export default function MobileNavigation() {
  const [location] = useLocation();
  const { isMobile } = useTheme();

  if (!isMobile) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-around p-2 z-10">
      <NavLink href="/" isActive={location === "/"}>
        <HomeIcon className="h-6 w-6" />
        <span className="text-xs">Home</span>
      </NavLink>
      
      <NavLink href="/vehicle-info" isActive={location === "/vehicle-info"}>
        <InfoIcon className="h-6 w-6" />
        <span className="text-xs">Info</span>
      </NavLink>
      
      <NavLink href="/traffic-fines" isActive={location === "/traffic-fines"}>
        <MoneyIcon className="h-6 w-6" />
        <span className="text-xs">Fines</span>
      </NavLink>
      
      <NavLink href="/marketplace" isActive={location === "/marketplace"}>
        <ShoppingIcon className="h-6 w-6" />
        <span className="text-xs">Buy & Sell</span>
      </NavLink>
      
      <NavLink href="/profile" isActive={location === "/profile"}>
        <UserIcon className="h-6 w-6" />
        <span className="text-xs">Account</span>
      </NavLink>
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
        "flex flex-col items-center px-3 py-1",
        isActive 
          ? "text-primary dark:text-blue-400" 
          : "text-gray-500 dark:text-gray-400"
      )}>
        {children}
      </div>
    </Link>
  );
}
