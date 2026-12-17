/* Site-only script (added to every page by tools/build-site.mjs).
 * Registers the service worker at the site root, and shows "New version" when a newer one is waiting.
 * This file is at <root>/assets/pwa/pwa.js, so the root is two folders up: works at any depth and under any sub-path. */
(() => {
  if (!("serviceWorker" in navigator)) return;
  const sw = navigator.serviceWorker;
  const swUrl = new URL("../../sw.js", document.currentScript.src).href;
  let reloadAsked = false;

  function showUpdate(registration) {
    if (document.querySelector(".pwa-update")) return;
    const box = document.createElement("div");
    box.className = "pwa-update";
    box.setAttribute("role", "status");
    box.innerHTML = '<span>New version available</span><button type="button" class="primary pwa-reload">Reload</button>' +
      '<button type="button" class="pwa-later" aria-label="Later">✕</button>';
    box.querySelector(".pwa-reload").addEventListener("click", () => {
      reloadAsked = true;
      if (registration.waiting) registration.waiting.postMessage("skip-waiting"); else location.reload();
    });
    box.querySelector(".pwa-later").addEventListener("click", () => box.remove());
    document.body.append(box);
  }

  /* the waiting worker took over (after "Reload"): load the page again, now from the new cache */
  sw.addEventListener("controllerchange", () => { if (reloadAsked) location.reload(); });

  function start() {
    sw.register(swUrl).then((registration) => {
      /* "installed" + a controller = a new version is ready while an old one still serves this page. No controller = first visit */
      const watch = (worker) => {
        if (!worker) return;
        const check = () => { if (worker.state === "installed" && sw.controller) showUpdate(registration); };
        worker.addEventListener("statechange", check);
        check();
      };
      watch(registration.waiting);
      watch(registration.installing);
      registration.addEventListener("updatefound", () => watch(registration.installing));
    }).catch(() => { /* offline, or not allowed here (file://): the page works without it */ });
  }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
