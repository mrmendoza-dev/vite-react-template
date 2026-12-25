import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vitest/config";
import { env } from "./server/env";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      pwaAssets: { disabled: true },
      includeAssets: ["favicon/favicon.ico", "favicon/apple-touch-icon.png"],
      manifest: {
        name: "Vite_React_Template",
        short_name: "Vite_React_Template",
        description: "Vite_React_Template",
        theme_color: "#ffffff",
        background_color: "#ffffff",
        display: "standalone",
        icons: [
          {
            src: "favicon/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "favicon/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "favicon/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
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
      "/api": {
        target: `http://127.0.0.1:${env.port}`,
      },
    },
    // 2026 Feature: Forward browser logs to your terminal
    forwardConsole: true,
  },
  build: {
    // Rolldown (Vite 8) is 10-30x faster.
    // We keep this thin to let the new Rust engine do the work.
    target: "esnext",
  },
  resolve: {
    tsconfigPaths: true,
  },
});
