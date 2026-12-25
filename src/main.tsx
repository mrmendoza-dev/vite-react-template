import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@/App";
import { reloadStalePage } from "@/lib/reload-stale-page";
import "@/styles/index.css";

window.addEventListener("vite:preloadError", reloadStalePage);

// To report errors to a service, pass onCaughtError and onUncaughtError here.
createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
