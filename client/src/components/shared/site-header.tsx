import { useTheme } from "@/contexts/vehicle-context";
import { useAuth } from "@/hooks/useAuth";
import { MenuIcon, SearchIcon, NotificationIcon, SettingsIcon, UserIcon } from "@/lib/icons";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function SiteHeader() {
  const { isMobile, toggleSidebar } = useTheme();
  const { user, logout, isLoggingOut } = useAuth();

  return (
    <>
      {/* Mobile Header */}
      {isMobile && (
        <header className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center justify-between md:hidden">
          <div className="flex items-center space-x-2">
            <span className="h-8 w-8 bg-primary dark:bg-blue-700 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3a1 1 0 001-1v-3a1 1 0 00-.293-.707l-2-2A1 1 0 0012 7H9v-.57A1 1 0 008.43 5.9l-1.5-1.8A1 1 0 006 3.9H3z" />
              </svg>
            </span>
            <h1 className="text-xl font-bold text-primary dark:text-blue-400">GariSeba</h1>
          </div>
          <button 
            className="p-2 rounded-lg bg-neutral-100 dark:bg-gray-700" 
            onClick={toggleSidebar}
          >
            <MenuIcon className="h-6 w-6 text-gray-700 dark:text-gray-200" />
          </button>
        </header>
      )}

      {/* Desktop Header */}
      {!isMobile && (
        <header className="hidden md:flex bg-white dark:bg-gray-800 shadow-sm p-4 items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-blue-500 focus:border-transparent"
              />
              <SearchIcon className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
            </div>
            <button className="p-2 rounded-full bg-neutral-100 dark:bg-gray-700">
              <NotificationIcon className="h-6 w-6 text-gray-700 dark:text-gray-200" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <div className="h-8 w-8 bg-primary dark:bg-blue-700 rounded-full flex items-center justify-center">
                    <UserIcon className="h-5 w-5 text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user?.fullName || user?.username}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => window.location.href = '/settings'}>
                  <SettingsIcon className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} disabled={isLoggingOut}>
                  {isLoggingOut ? 'Signing out...' : 'Sign out'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
      )}
    </>
  );
}
