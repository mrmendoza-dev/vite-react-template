import { createBrowserRouter, type RouteObject } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import { AppShell } from "@/layouts/AppShell";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage, RouteErrorPage } from "@/pages/RouteErrorPage";

const pages: RouteObject[] = [
  { index: true, element: <HomePage /> },
  {
    path: "chat",
    lazy: async () => ({
      Component: (await import("@/pages/ChatPage")).ChatPage,
    }),
  },
  {
    path: "detail/:id",
    lazy: async () => ({
      Component: (await import("@/pages/DetailPage")).DetailPage,
    }),
  },
  {
    path: "profile",
    lazy: async () => ({
      Component: (await import("@/pages/ProfilePage")).ProfilePage,
    }),
  },
  { path: "*", element: <NotFoundPage /> },
];

// Visit /dev/error-boom in development to see the page error screen.
if (import.meta.env.DEV) {
  pages.push({
    path: "dev/error-boom",
    lazy: async () => ({
      Component: (await import("@/pages/DevErrorBoom")).DevErrorBoom,
    }),
  });
}

export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <AppShell />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        // Inside the shell, so navigation survives a page that crashes.
        errorElement: <RouteErrorPage />,
        hydrateFallbackElement: <Spinner className="mx-auto mt-24 size-6" />,
        children: pages,
      },
    ],
  },
];

export const router = createBrowserRouter(appRoutes);
