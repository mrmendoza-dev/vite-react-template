import { afterEach, describe, expect, it, spyOn } from "bun:test";
import { createApp } from "../../server/app";
import { closeDb } from "../../server/db";
import { parsePort } from "../../server/env";

const request = (path: string, init?: RequestInit) =>
  createApp().handle(new Request(`http://localhost${path}`, init));

afterEach(closeDb);

describe("API defaults", () => {
  it("reports health", async () => {
    const res = await request("/api/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok" });
  });

  it("answers unknown paths with JSON", async () => {
    const res = await request("/api/nope");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ message: "Not found" });
  });

  it("allows no other origin by default", async () => {
    const res = await request("/api/health", {
      headers: { Origin: "https://evil.example" },
    });
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("hides internal errors from the client", async () => {
    const log = spyOn(console, "error").mockImplementation(() => {});
    closeDb(); // Any route that needs the database now throws.
    const res = await request("/api/examples");
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ message: "Internal server error" });
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });

  it("rejects an invalid port", () => {
    expect(() => parsePort("abc")).toThrow("Invalid SERVER_PORT/PORT");
  });
});
