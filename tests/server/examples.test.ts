import { afterEach, beforeEach, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { createApp } from "../../server/app";
import { closeDb, initDb } from "../../server/db";

// The same typed client the site uses, calling the app without a network.
const { api } = treaty(createApp());

beforeEach(() => initDb(":memory:"));
afterEach(closeDb);

it("adds, lists and deletes an example", async () => {
  const added = await api.examples.post({ label: "First" });
  expect(added.status).toBe(201);
  expect(added.data).toEqual({ id: 1, label: "First" });

  await api.examples.post({ label: "Second" });
  const list = await api.examples.get();
  expect(list.data?.map(({ label }) => label)).toEqual(["Second", "First"]);

  await api.examples({ id: 1 }).delete();
  expect((await api.examples.get()).data).toEqual([{ id: 2, label: "Second" }]);
});

it("rejects a blank label", async () => {
  const { status } = await api.examples.post({ label: "   " });
  expect(status).toBe(422);
});

it("reports an example that doesn't exist", async () => {
  const { status, error } = await api.examples({ id: 99 }).delete();
  expect(status).toBe(404);
  expect(error?.value).toEqual({ message: "Example not found" });
});
