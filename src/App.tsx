import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import CardEditor from "./pages/CardEditor";
import Templates from "./pages/Templates";
import Leaderboards from "./pages/Leaderboards";
import Admin from "./pages/Admin";
import AdminTemplates from "./pages/AdminTemplates";
import RLSTest from "./pages/RLSTest";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/guild/:id/editor" element={<CardEditor />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/leaderboards/:guildId" element={<Leaderboards />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/templates" element={<AdminTemplates />} />
          <Route path="/admin/rls-test" element={<RLSTest />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
