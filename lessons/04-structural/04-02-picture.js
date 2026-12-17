/* 04-02 Bridge: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 04) can load it too.
   The numbers are the steps of the scene "win" in 04-02-bridge.html. */
GofLab.onePicture.define("04-02", {
  title: "Bridge: two hierarchies joined by one reference",
  label: "Bridge: a client uses an Abstraction; the Abstraction holds an Implementor; kinds subclass the Abstraction, platforms subclass the Implementor",
  page: "04-02-bridge.html", scene: "win",
  legend: { client: "client: the caller", abstract: "the two roots: Abstraction, Implementor", concrete: "concrete classes: kinds, platforms", fail: "what breaks" },
  root: { gap: 26, items: [
    { id: "client", label: "Client", sub: "names kinds of window, never a window system", kind: "client", icon: "client", n: 1 },
    { plain: true, gap: 70, narrow: { cols: 1, gap: 40 }, items: [
      { id: "abs", label: "Abstraction side: what it is", gap: 22, dir: "col", items: [
        { id: "abstraction", label: "Abstraction", sub: ["Window: drawRect(), drawText()", "holds imp and forwards to it"], kind: "abstract", icon: "window", n: [3, 4] },
        { id: "refined", label: "RefinedAbstraction", sub: ["IconWindow, ApplicationWindow", "a new kind = 1 class"], kind: "concrete", icon: "concrete", n: [6, 8] },
      ] },
      { id: "impl", label: "Implementation side: how, here", gap: 22, dir: "col", items: [
        { id: "implementor", label: "Implementor", sub: ["WindowImp: deviceRect(), deviceText()", "primitives, in platform terms"], kind: "abstract", icon: "interface", n: 3 },
        { id: "concrete", label: "ConcreteImplementor", sub: ["XWindowImp, PMWindowImp", "a new platform = 1 class"], kind: "concrete", icon: "concrete", n: [4, 5, 7] },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 2, text: "Inheritance only: kinds × platforms classes, and a client that names a platform." },
        "A kind that casts to a concrete implementor welds the two sides together again.",
        "C++ pimpl: default the destructor in the header and clients do not compile.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        "Is-a goes down each tree. Has-a goes across.",
        "kinds + platforms, not kinds × platforms.",
        "Who picks the implementor: the constructor, the object later, or a factory.",
        "One implementor = pimpl. Shared implementor = handle/body (shared_ptr).",
        "Planned up front. Fitting finished classes is Adapter.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "abstraction", label: "drawContents()" },
    { from: "abstraction", to: "implementor", label: "imp", kind: "message", narrow: { from: "abs", to: "impl" } },
  ],
  flow: [
    "<b>Two kinds.</b> An application with an editor window and a trash icon.",
    { tag: "problem", html: "<b>Welded.</b> Inheritance only: every kind once per window system; the client names one." },
    { tag: "fix", html: "<b>Split.</b> Window systems get their own hierarchy; each window holds a <code>WindowImp</code>." },
    "<b>Draw on X.</b> <code>drawRect()</code> crosses the bridge as <code>deviceRect()</code>: one X call.",
    "<b>Same on PM.</b> The same window code; five path calls on the other side.",
    "<b>Icon.</b> The other kind inherited the reference and uses the same bridge.",
    "<b>New system.</b> One <code>WindowImp</code> subclass; every kind runs on it.",
    "<b>New kind.</b> One <code>Window</code> subclass; it runs on every system.",
  ],
});
