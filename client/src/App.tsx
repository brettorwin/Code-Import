import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import NotFound from "@/pages/not-found";
import AssessmentPage from "@/pages/assessment";
import DashboardPage from "@/pages/dashboard";
import HistoryPage from "@/pages/history";
import PremiumPage from "@/pages/premium";

function Router() {
  return (
    <Switch>
      <Route path="/" component={AssessmentPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/history" component={HistoryPage} />
      <Route path="/premium" component={PremiumPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen flex flex-col bg-background">
            <Header />
            <main className="flex-1 flex flex-col">
              <Router />
            </main>
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
