import { desc, eq } from "drizzle-orm";
import { Elysia, t } from "elysia";
import { getDb } from "../db";
import { examples } from "../db/schema";

/** One small resource to copy for your own. AGENTS.md says how to remove it. */
export const examplesRoutes = new Elysia({ prefix: "/examples" })
  .get("/", () => getDb().select().from(examples).orderBy(desc(examples.id)))
  .post(
    "/",
    ({ body, status }) =>
      status(201, getDb().insert(examples).values(body).returning().get()),
    // The pattern rejects a label made only of spaces.
    { body: t.Object({ label: t.String({ pattern: "\\S", maxLength: 100 }) }) },
  )
  .delete(
    "/:id",
    ({ params, status }) =>
      getDb()
        .delete(examples)
        .where(eq(examples.id, params.id))
        .returning()
        .get() ?? status(404, { message: "Example not found" }),
    { params: t.Object({ id: t.Number() }) },
  );
