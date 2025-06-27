import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import PropertyManagement from "@/pages/PropertyManagement";
import UserManagement from "@/pages/UserManagement";
import Admin from "@/pages/Admin";
import PropertyDetail from "@/pages/PropertyDetail";
import AdminProperties from "@/pages/AdminProperties";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/admin" component={Admin} />
      <Route path="/property/:id">
        {params => 
          <PropertyDetail 
            propertyId={params.id} 
            onBack={() => window.location.href = '/'}
            onEdit={isAuthenticated ? () => window.location.href = '/dashboard' : undefined}
          />
        }
      </Route>
      <Route path="/admin/properties" component={AdminProperties} />
      <Route path="/admin/new-property">
        {() => <AdminProperties />}
      </Route>
      {isAuthenticated && (
        <>
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/properties" component={PropertyManagement} />
          {(user as any)?.role === 'admin' && (
            <Route path="/users" component={UserManagement} />
          )}
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
