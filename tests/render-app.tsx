import { render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { Providers } from "@/contexts/Providers";
import { queryClient } from "@/lib/query-client";
import { appRoutes } from "@/Router";

/** Renders the whole app at a path. */
export const renderApp = (path = "/") => {
  queryClient.clear();
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] });
  return render(
    <Providers>
      <RouterProvider router={router} />
    </Providers>,
  );
};
