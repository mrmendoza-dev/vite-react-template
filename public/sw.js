// Only for the old demo site. Safe to delete in a new project.
// Versions before v3 saved the whole site in the browser with a service worker
// at this address. This one replaces it, clears that copy and removes itself.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) await caches.delete(name);
      await self.registration.unregister();
      const tabs = await self.clients.matchAll({ type: "window" });
      for (const tab of tabs) tab.navigate(tab.url);
    })(),
  );
});
