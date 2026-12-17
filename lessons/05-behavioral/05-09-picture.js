/* 05-09 Strategy: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 05-12) can load it too.
   This lesson has no 2.5D scene: the numbers 1 to 8 are the lesson's parts in reading order (the list under the picture).
   Numbers in the screens: examples/05-09/backoff and examples/05-09/compositors (expected.txt). */
GofLab.onePicture.define("05-09", {
  title: "Strategy: the algorithm is an object the client picks",
  label: "Strategy: a client hands one concrete strategy to a context; the context forwards to it through the Strategy interface; the retry run and the book's compositors; what you get, what breaks, three implementation issues",
  page: "05-09-strategy.html",
  legend: { client: "client: picks the strategy", abstract: "Strategy: the shared interface", concrete: "context and concrete strategies", plumbing: "program output", fail: "what breaks" },
  root: { gap: 24, items: [
    { id: "roles", label: "The structure", n: 2, gap: 56, narrow: { cols: 1, gap: 34 }, mid: { cols: 2, gap: 40 }, items: [
      { id: "client", label: "Client", sub: ["creates one concrete strategy", "hands it to the context"], kind: "client", icon: "client" },
      { id: "context", label: "Context", sub: ["RetryingCaller · Composition", "holds one strategy, forwards to it"], kind: "concrete", icon: "concrete" },
      { id: "strategy", label: "Strategy", sub: ["Backoff · Compositor", "algorithmInterface()"], kind: "abstract", icon: "interface" },
      { id: "concrete", label: "ConcreteStrategy A, B, C", sub: ["Fixed, Linear, Exponential", "Simple, TeX, Array", "a new one = 1 class"], kind: "concrete", icon: "switch" },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "The retry run", n: 3, kind: "plumbing", icon: "terminal",
        pre: ["delayMs(1) -> 100", "delayMs(2) -> 200", "delayMs(3) -> 400", "ok after 4 calls, 700 ms"] },
      { label: "The book: linebreaking", n: 4, kind: "plumbing", icon: "text", sub: "Repair() calls Compose(natural, stretch, shrink, count, width, breaks)",
        pre: ["Simple    4 lines", "TeX       3 lines", "Array(4)  2 lines"] },
      { label: "You get", n: 5, wrap: 36, lines: [
        "Families of related algorithms.",
        "An alternative to subclassing the context.",
        "No conditionals that pick behavior.",
        "A choice of implementations (time vs space).",
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 2 }, items: [
      { label: "What breaks", tone: "fail", wrap: 40, lines: [
        { n: 1, tag: "problem", text: "Before: a switch on a kind inside every caller." },
        "Clients must know the strategies to pick one.",
        "One interface for all: simple strategies get unused parameters.",
        "More objects, unless stateless ones are shared.",
        "A shared strategy that keeps state: callers see each other.",
      ] },
      { label: "Three issues", n: 6, wrap: 40, lines: [
        "Data: pass the values, or pass the context and let the strategy ask.",
        "A template parameter: chosen at compile time, no virtual call.",
        "Optional strategy: none set = the context's default behavior.",
      ] },
      { label: "Remember", wrap: 40, lines: [
        { n: 7, text: "One operation, no state: a lambda (Comparator, std::sort, sort(compareFn))." },
        { n: 8, text: "Not State: there the object switches itself." },
        "Not Template Method: steps by inheritance; here the whole algorithm by delegation.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "context", label: "hands over", kind: "creation", narrow: { label: "" } },
    { from: "context", to: "strategy", label: "delegates", kind: "message", narrow: { label: "" } },
    { from: "concrete", to: "strategy", label: "implement", dashed: true, kind: "abstract", narrow: { label: "" }, mid: { label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> A <code>switch</code> on a kind inside the caller: every algorithm ships in every caller." },
    "<b>The structure.</b> Context → Strategy ← ConcreteStrategy A, B, C; the client creates one and hands it over.",
    "<b>Collaborations.</b> The caller asks <code>delayMs(1…3)</code>: 100, 200, 400; ok after 4 calls, 700 ms.",
    "<b>The book's example.</b> <code>Composition::Repair</code> calls <code>Compositor::Compose</code>: Simple 4 lines, TeX 3, Array(4) 2.",
    "<b>Consequences.</b> Four gains; three costs: clients must know, unused parameters, more objects.",
    "<b>Three issues.</b> How the strategy gets its data, a template parameter, an optional strategy.",
    "<b>Across languages.</b> A strategy with one operation and no state is usually a function.",
    "<b>Not</b> State (who chooses) and not Template Method (whole algorithm vs steps).",
  ],
});
