import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/** Used by the example feature. Replace it with your own tables. */
export const examples = sqliteTable("examples", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  label: text("label").notNull(),
});
