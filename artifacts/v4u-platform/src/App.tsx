import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import V4UAzure from "@/components/V4UAzure";
import V4UCosmos from "@/components/V4UCosmos";
import V4UAurora from "@/components/V4UAurora";
import V4UNocturne from "@/components/V4UNocturne";
import ThemeSwitcher, { getActiveTheme } from "@/components/ThemeSwitcher";

const queryClient = new QueryClient();

function ThemedHome() {
  const theme = getActiveTheme();
  const Component =
    theme === "cosmos"
      ? V4UCosmos
      : theme === "aurora"
        ? V4UAurora
        : theme === "nocturne"
          ? V4UNocturne
          : V4UAzure;
  return (
    <>
      <Component />
      <ThemeSwitcher />
    </>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={ThemedHome} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
