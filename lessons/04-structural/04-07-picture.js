/* 04-07 Proxy: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 04) can load it too.
   The lesson has no scene: the numbers are the reading order of the list under the picture. */
GofLab.onePicture.define("04-07", {
  title: "Proxy: same interface, different door",
  label: "Proxy: a client uses a Subject; the Proxy implements the same interface as the RealSubject, holds the way to it and forwards when appropriate",
  page: "04-07-proxy.html",
  legend: { client: "client: the caller", abstract: "Subject: the shared interface", concrete: "concrete classes: Proxy, RealSubject", plumbing: "the four kinds", fail: "what breaks" },
  root: { gap: 26, items: [
    { id: "client", label: "Client", sub: ["the document editor", "knows only Subject"], kind: "client", icon: "client", n: 3 },
    { id: "subject", label: "Subject: one interface (Graphic)", sub: "a proxy fits wherever the real subject fits", kind: "abstract", gap: 110, narrow: { cols: 1, gap: 44 }, items: [
      { id: "proxy", label: "Proxy", sub: ["ImageProxy: a file name, a cached extent", "creates the image on the first draw", "forwards when appropriate"], kind: "concrete", icon: "proxy", n: [2, 3] },
      { id: "real", label: "RealSubject", sub: ["Image: the real object", "expensive: reads the whole file"], kind: "concrete", icon: "concrete", n: 3 },
    ] },
    { id: "kinds", label: "Four kinds: what happens before the forward", cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, n: 4, items: [
      { label: "Remote", sub: ["encodes and sends", "\"withdraw 30\" → \"ok 120\""], kind: "plumbing" },
      { label: "Virtual", sub: ["creates on demand", "answers sizes from a cache"], kind: "plumbing" },
      { label: "Protection", sub: ["checks the caller's rights", "viewer: deposit refused"], kind: "plumbing" },
      { label: "Smart reference", sub: ["counts, loads, locks", "3 sharers, 0 copies"], kind: "plumbing" },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, text: "Eager loading: opening reads 3 images for 1 that is visible." },
        "proxy != subject: identity tests fail, and a call on this goes around the proxy.",
        "operator-> cannot see which operation runs: a size query loads the image.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 5, text: "Copy-on-write: 3 sharers, 2 copies. The last writer is alone and copies nothing." },
        { n: 6, text: "operator-> · doesNotUnderstand, today Java Proxy and JS Proxy · ids that need no address." },
        { n: 7, text: "Sample: Graphic, Image, ImageProxy with GetImage, a cached extent, Save and Load." },
        { n: 8, text: "Adapter: another interface. Decorator: adds. Proxy: controls." },
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "proxy", label: "request()" },
    { from: "proxy", to: "real", label: "realSubject", kind: "message" },
  ],
  flow: [
    { tag: "problem", html: "<b>Eager.</b> Opening the document loads 3 images; 1 is on screen." },
    { tag: "fix", html: "<b>A stand-in.</b> Same interface; the proxy creates the image on the first draw: 0 loads at opening, 1 after the first screen." },
    "<b>Structure.</b> RealSubject and Proxy implement Subject; the proxy refers to the real subject. At run time: aClient → aProxy → aRealSubject.",
    "<b>Four kinds.</b> Remote, virtual, protection, smart reference: each forwards at a different moment.",
    "<b>Copy-on-write.</b> Copies of the proxy share one counted subject until one of them writes.",
    "<b>Three issues.</b> <code>operator-&gt;</code>; generic forwarding (identity differs); how to refer to a subject that does not exist yet.",
    "<b>Sample code.</b> <code>ImageProxy</code>: <code>GetImage</code>, the cached extent, <code>Save</code>/<code>Load</code> (book slip S18 fixed).",
    "<b>Related.</b> Adapter changes the interface, Decorator adds responsibilities, Proxy controls access.",
  ],
});
