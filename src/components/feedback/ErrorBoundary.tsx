import type { ReactNode } from "react";
import { ErrorBoundary as LibErrorBoundary } from "react-error-boundary";
import { ErrorScreen } from "@/components/feedback/ErrorScreen";

/**
 * Last resort for errors outside the router. Errors inside a page are handled
 * by `errorElement` in `src/Router.tsx`, which keeps the sidebar on screen.
 */
export const ErrorBoundary = ({ children }: { children: ReactNode }) => (
  <LibErrorBoundary
    fallbackRender={({ error }) => <ErrorScreen error={error} />}
  >
    {children}
  </LibErrorBoundary>
);
