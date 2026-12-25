import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ErrorBoundary } from "@/components/feedback/ErrorBoundary";
import { Providers } from "@/contexts/Providers";
import { appRoutes } from "@/Router";

const Crash = () => {
  throw new Error("boom");
};

const renderAt = (path: string) =>
  render(
    <Providers>
      <RouterProvider
        router={createMemoryRouter(appRoutes, { initialEntries: [path] })}
      />
    </Providers>,
  );

// React logs every caught error. Keep the test output readable.
beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
});

it("shows the last-resort screen without a router", () => {
  render(
    <ErrorBoundary>
      <Crash />
    </ErrorBoundary>,
  );
  expect(screen.getByRole("alert")).toHaveTextContent("Something broke");
});

it("keeps the navigation when a page crashes", async () => {
  renderAt("/dev/error-boom");
  expect(await screen.findByRole("alert")).toHaveTextContent("Something broke");
  expect(screen.getByRole("navigation")).toBeInTheDocument();
});

it("shows a not-found page inside the app", async () => {
  renderAt("/nope");
  expect(await screen.findByRole("alert")).toHaveTextContent("Page not found");
  expect(screen.getByRole("navigation")).toBeInTheDocument();
});
