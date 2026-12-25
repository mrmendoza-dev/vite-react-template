import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { env } from "./server/env.ts";
import { site } from "./src/config/site.ts";

/** Fills in the %SITE_…% placeholders in index.html. */
const siteHtml = {
  name: "site-html",
  transformIndexHtml: {
    order: "pre" as const,
    handler: (html: string) =>
      html
        .replaceAll("%SITE_NAME%", site.name)
        .replaceAll("%SITE_DESCRIPTION%", site.description),
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), siteHtml],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./tests/setup-tests.ts",
    include: ["tests/**/*.test.{ts,tsx}"],
    exclude: ["node_modules", "dist", "tests/server"],
  },
  server: {
    // Listens on this machine only. Use `bun run dev:host` to test from a phone.
    port: 3000,
    proxy: {
      "/api": `http://127.0.0.1:${env.port}`,
    },
    // Browser logs also show in the terminal, where agents can read them.
    forwardConsole: true,
  },
  build: {
    target: "esnext",
    rolldownOptions: {
      output: {
        // React rarely changes, so browsers can keep it between your deploys.
        codeSplitting: {
          groups: [
            {
              name: "react",
              test: /node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//,
            },
          ],
        },
      },
    },
  },
  resolve: { tsconfigPaths: true },
});
