import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { type BunSQLiteDatabase, drizzle } from "drizzle-orm/bun-sqlite";
import { migrate } from "drizzle-orm/bun-sqlite/migrator";
import { env } from "../env";
import * as schema from "./schema";

let sqlite: Database | null = null;
let db: BunSQLiteDatabase<typeof schema> | null = null;

/** Opens SQLite and applies pending migrations. Call once before serving. */
export const initDb = (path = env.databasePath) => {
  if (path !== ":memory:") {
    mkdirSync(dirname(path), { recursive: true });
  }
  sqlite = new Database(path);
  sqlite.run("PRAGMA journal_mode = WAL;");
  sqlite.run("PRAGMA foreign_keys = ON;");
  db = drizzle(sqlite, { schema });
  migrate(db, { migrationsFolder: join(import.meta.dir, "migrations") });
};

export const getDb = () => {
  if (!db) {
    throw new Error("Call initDb() before using the database.");
  }
  return db;
};

export const closeDb = (): void => {
  sqlite?.close();
  sqlite = null;
  db = null;
};
