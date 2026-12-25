import { afterEach, expect, it, vi } from "vitest";
import { reloadStalePage } from "@/lib/reload-stale-page";

afterEach(() => {
  sessionStorage.clear();
  vi.unstubAllGlobals();
});

it("reloads once, then lets the error screen show", () => {
  const reload = vi.fn();
  vi.stubGlobal("location", { reload });

  reloadStalePage();
  reloadStalePage();

  expect(reload).toHaveBeenCalledTimes(1);
});
