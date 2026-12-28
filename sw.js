// 28 déc 2026 : SurfSwap a déménagé sur https://jeremstyke.github.io/jdjweb/surfswap/ ; l'ancien service worker se retire.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => { e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll()).then((cs) => cs.forEach((c) => c.navigate(c.url)))); });
