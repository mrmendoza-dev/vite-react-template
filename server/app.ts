import { cors } from "@elysiajs/cors";
import { Elysia } from "elysia";
import { env } from "./env";
import { apiRoutes } from "./routes";

export const createApp = () =>
  new Elysia()
    .onError(({ code, error, status }) => {
      if (typeof code === "number") {
        return; // Thrown on purpose with status(). Send it as is.
      }
      if (code === "NOT_FOUND") {
        return status(404, { message: "Not found" });
      }
      if (code === "PARSE") {
        return status(400, { message: "Invalid request body" });
      }
      if (code === "VALIDATION") {
        return status(422, { message: "Invalid request" });
      }
      // Log the detail here. Never send it to the client.
      console.error(error);
      return status(500, { message: "Internal server error" });
    })
    .use(cors({ origin: env.corsOrigins }))
    .use(apiRoutes);

export type App = ReturnType<typeof createApp>;
