import { Elysia } from "elysia";
import { examplesRoutes } from "./examples";

export const apiRoutes = new Elysia({ prefix: "/api" })
  .get("/health", () => ({ status: "ok" as const }))
  .use(examplesRoutes);
