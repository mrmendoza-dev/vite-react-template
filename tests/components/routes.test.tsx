import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { site } from "@/config/site";
import { renderApp } from "../render-app";

it("opens each page by URL", async () => {
  for (const [path, heading] of [
    ["/", site.name],
    ["/chat", "Chat"],
    ["/detail/demo-id", "Detail"],
    ["/profile", "Profile"],
  ] as const) {
    const { unmount } = renderApp(path);
    expect(
      await screen.findByRole("heading", { level: 1, name: heading }),
    ).toBeInTheDocument();
    unmount();
  }
});

it("moves between pages and marks the current one", async () => {
  renderApp("/");
  const nav = within(screen.getByRole("navigation", { name: "Main" }));

  await userEvent.click(nav.getByRole("link", { name: "Chat" }));

  expect(
    await screen.findByRole("heading", { level: 1, name: "Chat" }),
  ).toBeInTheDocument();
  expect(nav.getByRole("link", { name: "Chat" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(nav.getByRole("link", { name: "Home" })).not.toHaveAttribute(
    "aria-current",
  );
  expect(document.title).toBe(`Chat · ${site.name}`);
});

it("lets keyboard users skip to the content", () => {
  renderApp("/");
  const skipLink = screen.getByRole("link", { name: "Skip to content" });
  const main = screen.getByRole("main");
  expect(skipLink).toHaveAttribute("href", `#${main.id}`);
});
