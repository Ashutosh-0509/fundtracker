import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { ROUTE_PATHS } from "@/lib/index";

// Import Pages
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import Projects from "@/pages/Projects";
import MapPage from "@/pages/MapPage";
import Complaints from "@/pages/Complaints";

// Create a client for TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

/**
 * Root App component managing global providers and routing configuration
 * for the Public Expenditure Transparency & Monitoring System (PETMS).
 */
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* UI Feedback components for notifications and toasts */}
        <Toaster />
        <Sonner position="top-right" closeButton richColors />

        {/* 
          HashRouter is used for compatibility with various hosting environments. 
          Routes are defined using the semantic ROUTE_PATHS constants from the lib layer.
        */}
        <HashRouter>
          <Routes>
            {/* Landing Page - Public Facing */}
            <Route path={ROUTE_PATHS.HOME} element={<Landing />} />

            {/* Protected Dashboard Routes - Internally wrapped with Layout in their respective components */}
            <Route path={ROUTE_PATHS.DASHBOARD} element={<Dashboard />} />
            <Route path={ROUTE_PATHS.PROJECTS} element={<Projects />} />
            <Route path={ROUTE_PATHS.MAP} element={<MapPage />} />
            <Route path={ROUTE_PATHS.COMPLAINTS} element={<Complaints />} />

            {/* Catch-all route for non-existent paths, redirecting to Landing */}
            <Route path="*" element={<Navigate to={ROUTE_PATHS.HOME} replace />} />
          </Routes>
        </HashRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
