/* 02-05 Lexi 5, window systems: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 02-08) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("02-05", {
  title: "Lexi 5: two hierarchies and one reference between them",
  label: "The goal; why Abstract Factory does not fit; what Window offers; the rejected kinds times systems grid; the Window and WindowImp hierarchies joined by imp; one drawRect on two devices; the factory that makes the imp; the Bridge pattern",
  page: "02-05-window-systems.html",
  legend: { client: "the client: glyphs", abstract: "abstract types: Window, WindowImp", concrete: "concrete classes", message: "the bridge: forwarding to the imp", creation: "the factory that makes the imp", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "The goal", n: 1, wrap: 40, lines: [
        "Run on many window systems.",
        "Their interfaces are incompatible, written by others, and we can't replace them.",
      ] },
      { label: "Why not Abstract Factory", n: 2, tone: "fail", wrap: 42, lines: [
        "It needs a common abstract product.",
        "Vendors' class hierarchies have none.",
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Window's interface", n: 3, kind: "abstract", wrap: 42, lines: [
        "Between the intersection and the union of what systems offer.",
        "Window management + graphics (Table 2.3), so glyphs can draw themselves.",
      ] },
      { label: "Rejected: a subclass per platform", n: 4, tone: "fail", wrap: 42, lines: [
        "kinds × systems: 3 × 4 = 12 classes.",
        "The system is fixed at compile time.",
      ] },
    ] },
    { label: "The bridge: kinds + systems, 3 + 4 = 7", n: 5, dir: "col", gap: 34, items: [
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "Glyph", sub: "draws on a Window", kind: "client" },
        { id: "window", label: "Window", sub: "drawRect, drawText", kind: "abstract", icon: "window" },
        { label: "Kinds of window", sub: ["ApplicationWindow", "DialogWindow"], kind: "concrete" },
      ] },
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "Imp factory", sub: "createWindowImp()", kind: "creation", n: 7 },
        { id: "imp", label: "WindowImp", sub: "deviceRect, deviceCell", kind: "abstract", icon: "interface" },
        { label: "Window systems", sub: ["BufferWindowImp: a grid", "TerminalWindowImp: ANSI"], kind: "concrete" },
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "One drawRect, two devices", n: 6, kind: "message", wrap: 44, lines: [
        "Window: imp_->deviceRect(0, 1, 13, 5).",
        "Buffer: top-left (0,1), 14 × 5, cells +------------+",
        "Terminal: runs after cursor moves, ␛[2;1H+------------+",
      ] },
      { label: "The pattern", n: 8, wrap: 42, lines: [
        "Bridge (lesson 04-02): two separate hierarchies work together, yet each changes on its own.",
        "The imp comes from an Abstract Factory (02-04), when the window is constructed.",
        "Chosen at run time: the window command (window terminal) swaps the system.",
      ] },
    ] },
  ] },
  links: [{ from: "window", to: "imp", kind: "message", label: "imp" }],
  flow: [
    "<b>The goal.</b> Many window systems, none of them ours.",
    { tag: "problem", html: "<b>Not Abstract Factory.</b> No common abstract products." },
    "<b>Window.</b> What windows do everywhere, plus drawing for glyphs.",
    { tag: "problem", html: "<b>A subclass per platform.</b> kinds × systems, fixed at compile time." },
    "<b>The bridge.</b> <code>Window</code> forwards to its <code>WindowImp</code>.",
    "<b>Two devices.</b> The same request becomes grid cells or escape sequences.",
    "<b>Configuring.</b> A <code>WindowSystemFactory</code> makes the imp.",
    "<b>Bridge.</b> Separate hierarchies that cooperate and change independently, the system chosen even at run time (<code>window terminal</code>), lesson 04-02.",
  ],
});
