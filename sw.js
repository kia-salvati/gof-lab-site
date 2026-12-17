/* Service worker template. tools/build-site.mjs fills in VERSION and FILES and writes the result to <site root>/sw.js,
 * so its scope is the whole site (lessons/ too). Not copied to the site from here.
 *
 *   install   download every site file into a cache named after this build
 *   fetch     answer from that cache; only if a file is not in it, ask the network
 *   activate  delete the caches of older builds
 * A new build has a new VERSION, so the browser sees a changed sw.js, installs it next to the old one,
 * and it waits until the page says "skip-waiting" (the Reload button in pwa.js). */
const VERSION = "dfcf7262795affc0";
const FILES = ["404.html","assets/lab.js","assets/pattern-map.js","assets/pwa/apple-touch-icon.png","assets/pwa/icon-192.png","assets/pwa/icon-512.png","assets/pwa/icon-maskable-512.png","assets/pwa/icon-maskable.svg","assets/pwa/icon.svg","assets/pwa/pwa.css","assets/pwa/pwa.js","assets/style.css","index.html","lessons/00-oo-foundations/00-01-objects-interfaces-dispatch.html","lessons/00-oo-foundations/00-01-picture.js","lessons/00-oo-foundations/00-02-classes-and-class-diagrams.html","lessons/00-oo-foundations/00-02-picture.js","lessons/00-oo-foundations/00-03-class-vs-interface-inheritance.html","lessons/00-oo-foundations/00-03-picture.js","lessons/00-oo-foundations/00-04-composition-and-delegation.html","lessons/00-oo-foundations/00-04-picture.js","lessons/00-oo-foundations/00-05-object-and-sequence-diagrams.html","lessons/00-oo-foundations/00-05-picture.js","lessons/01-introduction/01-01-picture.js","lessons/01-introduction/01-01-what-is-a-pattern.html","lessons/01-introduction/01-02-mvc.html","lessons/01-introduction/01-02-picture.js","lessons/01-introduction/01-03-picture.js","lessons/01-introduction/01-03-template-and-catalog.html","lessons/01-introduction/01-04-picture.js","lessons/01-introduction/01-04-program-to-an-interface.html","lessons/01-introduction/01-05-designing-for-change.html","lessons/01-introduction/01-05-picture.js","lessons/01-introduction/01-06-picture.js","lessons/01-introduction/01-06-select-and-use.html","lessons/02-lexi/02-01-document-structure.html","lessons/02-lexi/02-01-picture.js","lessons/02-lexi/02-02-formatting.html","lessons/02-lexi/02-02-picture.js","lessons/02-lexi/02-03-embellishment.html","lessons/02-lexi/02-03-picture.js","lessons/02-lexi/02-04-look-and-feel.html","lessons/02-lexi/02-04-picture.js","lessons/02-lexi/02-05-picture.js","lessons/02-lexi/02-05-window-systems.html","lessons/02-lexi/02-06-picture.js","lessons/02-lexi/02-06-user-operations.html","lessons/02-lexi/02-07-picture.js","lessons/02-lexi/02-07-traversal.html","lessons/02-lexi/02-08-analysis.html","lessons/02-lexi/02-08-picture.js","lessons/03-creational/03-01-abstract-factory.html","lessons/03-creational/03-01-picture.js","lessons/03-creational/03-02-builder.html","lessons/03-creational/03-02-picture.js","lessons/03-creational/03-03-factory-method.html","lessons/03-creational/03-03-picture.js","lessons/03-creational/03-04-picture.js","lessons/03-creational/03-04-prototype.html","lessons/03-creational/03-05-picture.js","lessons/03-creational/03-05-singleton.html","lessons/03-creational/03-06-creational-discussion.html","lessons/03-creational/03-06-picture.js","lessons/04-structural/04-01-adapter.html","lessons/04-structural/04-01-picture.js","lessons/04-structural/04-02-bridge.html","lessons/04-structural/04-02-picture.js","lessons/04-structural/04-03-composite.html","lessons/04-structural/04-03-picture.js","lessons/04-structural/04-04-decorator.html","lessons/04-structural/04-04-picture.js","lessons/04-structural/04-05-facade.html","lessons/04-structural/04-05-picture.js","lessons/04-structural/04-06-flyweight.html","lessons/04-structural/04-06-picture.js","lessons/04-structural/04-07-picture.js","lessons/04-structural/04-07-proxy.html","lessons/04-structural/04-08-picture.js","lessons/04-structural/04-08-structural-discussion.html","lessons/05-behavioral/05-01-chain-of-responsibility.html","lessons/05-behavioral/05-01-picture.js","lessons/05-behavioral/05-02-command.html","lessons/05-behavioral/05-02-picture.js","lessons/05-behavioral/05-03-interpreter.html","lessons/05-behavioral/05-03-picture.js","lessons/05-behavioral/05-04-iterator.html","lessons/05-behavioral/05-04-picture.js","lessons/05-behavioral/05-05-mediator.html","lessons/05-behavioral/05-05-picture.js","lessons/05-behavioral/05-06-memento.html","lessons/05-behavioral/05-06-picture.js","lessons/05-behavioral/05-07-observer.html","lessons/05-behavioral/05-07-picture.js","lessons/05-behavioral/05-08-picture.js","lessons/05-behavioral/05-08-state.html","lessons/05-behavioral/05-09-picture.js","lessons/05-behavioral/05-09-strategy.html","lessons/05-behavioral/05-10-picture.js","lessons/05-behavioral/05-10-template-method.html","lessons/05-behavioral/05-11-picture.js","lessons/05-behavioral/05-11-visitor.html","lessons/05-behavioral/05-12-behavioral-discussion.html","lessons/05-behavioral/05-12-picture.js","lessons/06-conclusion/06-01-picture.js","lessons/06-conclusion/06-01-what-to-expect.html","lessons/06-conclusion/06-02-history-and-community.html","lessons/06-conclusion/06-02-picture.js","lessons/06-conclusion/06-03-overuse-and-language-features.html","lessons/06-conclusion/06-03-picture.js","lessons/07-games-and-modern-cpp/07-01-game-loop.html","lessons/07-games-and-modern-cpp/07-01-picture.js","lessons/07-games-and-modern-cpp/07-02-picture.js","lessons/07-games-and-modern-cpp/07-02-update-method.html","lessons/07-games-and-modern-cpp/07-03-component-ecs.html","lessons/07-games-and-modern-cpp/07-03-picture.js","lessons/07-games-and-modern-cpp/07-04-object-pool.html","lessons/07-games-and-modern-cpp/07-04-picture.js","lessons/07-games-and-modern-cpp/07-05-event-queue.html","lessons/07-games-and-modern-cpp/07-05-picture.js","lessons/07-games-and-modern-cpp/07-06-picture.js","lessons/07-games-and-modern-cpp/07-06-raii-and-ownership.html","lessons/07-games-and-modern-cpp/07-07-crtp-and-policies.html","lessons/07-games-and-modern-cpp/07-07-picture.js","lessons/07-games-and-modern-cpp/07-08-picture.js","lessons/07-games-and-modern-cpp/07-08-type-erasure.html","lessons/07-games-and-modern-cpp/07-09-delegates-and-signals.html","lessons/07-games-and-modern-cpp/07-09-picture.js","lessons/08-backend/08-01-dependency-injection.html","lessons/08-backend/08-01-picture.js","lessons/08-backend/08-02-picture.js","lessons/08-backend/08-02-repository.html","lessons/08-backend/08-03-picture.js","lessons/08-backend/08-03-unit-of-work.html","lessons/08-backend/08-04-null-object.html","lessons/08-backend/08-04-picture.js","lessons/08-backend/08-05-middleware-pipelines.html","lessons/08-backend/08-05-picture.js","lessons/08-backend/08-06-mvc-mvvm.html","lessons/08-backend/08-06-picture.js","lessons/08-backend/08-07-circuit-breaker.html","lessons/08-backend/08-07-picture.js","lessons/08-backend/08-08-picture.js","lessons/08-backend/08-08-retry-backoff.html","lessons/08-backend/08-09-outbox-and-reactive.html","lessons/08-backend/08-09-picture.js","lessons/09-capstone/09-01-finish-lexi.html","lessons/09-capstone/09-01-picture.js","lessons/09-capstone/09-02-pattern-hunt.html","lessons/09-capstone/09-02-picture.js","lessons/glossary.html","manifest.webmanifest"];

const SCOPE = self.registration.scope;                 // https://host/sub-path/
const PREFIX = `gof-lab ${SCOPE} `;                  // other sites on the same host keep their own caches
const CACHE = PREFIX + VERSION;

self.addEventListener("install", (event) => {
  /* cache: "reload" = skip the browser's HTTP cache, so every file really is from this build. All or nothing. */
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(new URL(file, SCOPE), { cache: "reload" })))));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    await self.clients.claim();                        // the first visit is controlled (and offline-ready) without a reload
  })());
});

self.addEventListener("message", (event) => { if (event.data === "skip-waiting") self.skipWaiting(); });

self.addEventListener("fetch", (event) => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== "GET" || !url.href.startsWith(SCOPE)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    let key = url.origin + url.pathname;               // no ?query, no #hash
    if (key.endsWith("/")) key += "index.html";
    const hit = await cache.match(key);
    if (hit) return hit;
    try { return await fetch(request); } catch (error) {
      const page = request.mode === "navigate" && await cache.match(`${SCOPE}404.html`);
      if (page) return new Response(page.body, { status: 404, headers: page.headers });
      throw error;
    }
  })());
});
