import { useState, useEffect, ReactNode } from "react";
import { useTheme } from "@/contexts/vehicle-context";
import DesktopSidebar from "@/components/ui/desktop-sidebar";
import MobileNavigation from "@/components/ui/mobile-navigation";
import SiteHeader from "@/components/shared/site-header";
import SiteFooter from "@/components/shared/site-footer";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { isMobile, isSidebarOpen, toggleSidebar } = useTheme();
  
  return (
    <div className="flex min-h-screen bg-neutral-100 dark:bg-gray-900">
      {/* Desktop Sidebar */}
      <DesktopSidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Site Header */}
        <SiteHeader />
        
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          {children}
        </main>
        
        {/* Site Footer */}
        <SiteFooter />
        
        {/* Mobile Navigation */}
        <MobileNavigation />
      </div>
    </div>
  );
}
