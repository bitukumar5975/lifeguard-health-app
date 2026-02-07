import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import PatientDashboard from "./pages/PatientDashboard";
import EmergencyScreen from "./pages/EmergencyScreen";
import OPDBooking from "./pages/OPDBooking";
import MedicineReminder from "./pages/MedicineReminder";
import HealthRecords from "./pages/HealthRecords";
import LoginScreen from "./pages/LoginScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginScreen />} />
          <Route element={<AppShell />}>
            <Route path="/" element={<PatientDashboard />} />
            <Route path="/emergency" element={<EmergencyScreen />} />
            <Route path="/opd" element={<OPDBooking />} />
            <Route path="/medicine" element={<MedicineReminder />} />
            <Route path="/records" element={<HealthRecords />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
