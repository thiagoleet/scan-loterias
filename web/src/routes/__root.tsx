import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Sidebar } from "../components/layout/sidebar";

const queryClient = new QueryClient();

const RootLayout = () => (
  <QueryClientProvider client={queryClient}>
    <div className="h-screen bg-zinc-900">
      <Sidebar />

      <Outlet />
    </div>
  </QueryClientProvider>
);

export const Route = createRootRoute({ component: RootLayout });
