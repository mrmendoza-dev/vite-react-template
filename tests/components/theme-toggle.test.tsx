import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it } from "vitest";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { ThemeProvider } from "@/contexts/ThemeContext";

beforeEach(() => {
  localStorage.clear();
});

it("switches the theme and remembers it", async () => {
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
  expect(document.documentElement).toHaveClass("dark");

  await userEvent.click(screen.getByRole("button", { name: "Toggle theme" }));

  expect(document.documentElement).toHaveClass("light");
  expect(localStorage.getItem("theme")).toBe("light");
});

it("follows the system when asked to", async () => {
  // The fake matchMedia in setup-tests.ts reports a light system.
  localStorage.setItem("theme", "system");
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
  expect(document.documentElement).toHaveClass("light");

  await userEvent.click(screen.getByRole("button", { name: "Toggle theme" }));
  expect(document.documentElement).toHaveClass("dark");
});
