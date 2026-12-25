import { RouterProvider } from "react-router-dom";
import { ErrorBoundary } from "@/components/feedback/ErrorBoundary";
import { Providers } from "@/contexts/Providers";
import { router } from "@/Router";

export const App = () => (
  <ErrorBoundary>
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </ErrorBoundary>
);
