import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import { renderApp } from "../render-app";

type Example = { id: number; label: string };

/** Stands in for the API, one request at a time. */
const fakeApi = (rows: Example[]) =>
  vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const method = init?.method?.toUpperCase() ?? "GET";
    if (method === "POST") {
      const { label } = JSON.parse(String(init?.body));
      rows.unshift({ id: rows.length + 1, label });
      return Response.json(rows[0], { status: 201 });
    }
    if (method === "DELETE") {
      const id = Number(String(input).split("/").pop());
      rows.splice(
        rows.findIndex((row) => row.id === id),
        1,
      );
    }
    return Response.json(rows);
  });

beforeEach(() => {
  vi.stubGlobal("fetch", fakeApi([{ id: 1, label: "First" }]));
});

it("adds and deletes an example", async () => {
  renderApp("/");
  expect(await screen.findByText("First")).toBeInTheDocument();

  const input = screen.getByRole("textbox", { name: "New example" });
  await userEvent.type(input, "Second{Enter}");
  expect(await screen.findByText("Second")).toBeInTheDocument();
  expect(input).toHaveValue("");

  await userEvent.click(screen.getByRole("button", { name: "Delete First" }));
  await vi.waitFor(() => {
    expect(screen.queryByText("First")).not.toBeInTheDocument();
  });
});

it("says so when the API can't be reached", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(null, { status: 404 })),
  );
  renderApp("/");
  expect(
    await screen.findByText(/couldn't load the list/i, {}, { timeout: 3000 }),
  ).toBeInTheDocument();
});
