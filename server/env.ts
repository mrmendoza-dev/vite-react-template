/** Every server setting, read and checked once at start. */
const read = (name: string): string | undefined =>
  process.env[name]?.trim() || undefined;

export const parsePort = (raw = "3030"): number => {
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error(`Invalid SERVER_PORT/PORT: ${raw}`);
  }
  return port;
};

export const env = {
  /** This machine only by default. Containers usually need 0.0.0.0. */
  host: read("HOST") ?? "127.0.0.1",
  port: parsePort(read("SERVER_PORT") ?? read("PORT")),
  databasePath: read("DATABASE_PATH") ?? "data/dev.db",
  /** Other origins allowed to call the API, comma separated. None by default. */
  corsOrigins:
    read("CORS_ORIGIN")
      ?.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean) ?? [],
};
