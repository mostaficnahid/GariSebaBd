import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/shared/layout";
import Home from "@/pages/home";
import VehicleInfo from "@/pages/vehicle-info";
import TrafficFines from "@/pages/traffic-fines";
import Insurance from "@/pages/insurance";
import Marketplace from "@/pages/marketplace";
import VehicleDetail from "@/pages/vehicle-detail";
import ServiceHistory from "@/pages/service-history";
import FuelPrices from "@/pages/fuel-prices";
import Settings from "@/pages/settings";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Landing from "@/pages/landing";
import NotFound from "@/pages/not-found";
import { useAuth } from "@/hooks/useAuth";
import { ThemeProvider } from "@/contexts/vehicle-context";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      
      {isAuthenticated ? (
        /* Authenticated routes */
        <>
          <Route path="/" component={Home} />
          <Route path="/vehicle-info" component={VehicleInfo} />
          <Route path="/traffic-fines" component={TrafficFines} />
          <Route path="/insurance" component={Insurance} />
          <Route path="/marketplace" component={Marketplace} />
          <Route path="/marketplace/:id" component={VehicleDetail} />
          <Route path="/service-history" component={ServiceHistory} />
          <Route path="/fuel-prices" component={FuelPrices} />
          <Route path="/settings" component={Settings} />
          <Route component={NotFound} />
        </>
      ) : (
        /* Unauthenticated routes */
        <>
          <Route path="/" component={Landing} />
          <Route component={() => { window.location.href = '/'; return null; }} />
        </>
      )}
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Layout>
            <Router />
          </Layout>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
