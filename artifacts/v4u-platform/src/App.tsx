import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import V4UPlatform from "@/components/V4UPlatform";
import V4UStudio from "@/components/V4UStudio";
import V4UTwilight from "@/components/V4UTwilight";
import V4UAzure from "@/components/V4UAzure";
import ThemeSwitcher, { getActiveTheme } from "@/components/ThemeSwitcher";

const queryClient = new QueryClient();

function ThemedHome() {
  const theme = getActiveTheme();
  const Component =
    theme === "studio"
      ? V4UStudio
      : theme === "twilight"
        ? V4UTwilight
        : theme === "azure"
          ? V4UAzure
          : V4UPlatform;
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
