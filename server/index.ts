import { createApp } from "./app";
import { closeDb, initDb } from "./db";
import { env } from "./env";

initDb();

const app = createApp().listen({ hostname: env.host, port: env.port });
console.log(`API ready at http://${env.host}:${env.port}/api/health`);

const shutdown = async () => {
  await app.stop();
  closeDb();
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
