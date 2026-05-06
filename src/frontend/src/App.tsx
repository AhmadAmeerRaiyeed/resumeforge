import { AuthGuard } from "@/components/AuthGuard";
import { Layout } from "@/components/Layout";
import { Spinner } from "@/components/shared/Spinner";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const Dashboard = lazy(() =>
  import("@/pages/Dashboard").then((m) => ({ default: m.Dashboard })),
);
const Resumes = lazy(() =>
  import("@/pages/Resumes").then((m) => ({ default: m.Resumes })),
);
const Templates = lazy(() =>
  import("@/pages/Templates").then((m) => ({ default: m.Templates })),
);
const Editor = lazy(() =>
  import("@/pages/Editor").then((m) => ({ default: m.Editor })),
);
const Tailor = lazy(() =>
  import("@/pages/Tailor").then((m) => ({ default: m.Tailor })),
);
const SettingsPage = lazy(() =>
  import("@/pages/SettingsPage").then((m) => ({ default: m.SettingsPage })),
);
const Preview = lazy(() =>
  import("@/pages/Preview").then((m) => ({ default: m.Preview })),
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

const PageLoader = () => (
  <div className="flex items-center justify-center h-full min-h-64">
    <Spinner size="lg" />
  </div>
);

// Root layout route
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// Public preview route (no auth, no sidebar)
const previewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/preview/$shareToken",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Preview />
    </Suspense>
  ),
});

// Protected app shell route
const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app",
  component: () => (
    <ThemeProvider>
      <AuthGuard>
        <Layout>
          <Outlet />
        </Layout>
      </AuthGuard>
    </ThemeProvider>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Dashboard />
    </Suspense>
  ),
});

const resumesRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/resumes",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Resumes />
    </Suspense>
  ),
});

const templatesRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/templates",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Templates />
    </Suspense>
  ),
});

const editorRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/editor/$resumeId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Editor />
    </Suspense>
  ),
});

const tailorRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/tailor/$resumeId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Tailor />
    </Suspense>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/settings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SettingsPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  previewRoute,
  appRoute.addChildren([
    dashboardRoute,
    resumesRoute,
    templatesRoute,
    editorRoute,
    tailorRoute,
    settingsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
