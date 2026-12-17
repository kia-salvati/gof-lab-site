/* 01-05 Designing for change: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 01-06) can load it too. The page has no scene: the numbers are the eight causes of redesign, in the book's order. */
GofLab.onePicture.define("01-05", {
  title: "Designing for change: eight welds, eight cuts",
  label: "The eight causes of redesign, each with its fix and patterns; applications, toolkits and frameworks; inversion of control; three differences between patterns and frameworks",
  page: "01-05-designing-for-change.html",
  legend: { concrete: "the cut (fix) and its patterns", client: "my code", plumbing: "library / framework code", message: "who calls whom", fail: "what breaks" },
  root: { gap: 22, items: [
    { id: "causes", label: "Eight causes of redesign → the fix", sub: "each pattern lets one aspect vary independently", cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "Naming a class to create", n: 1, sub: ["→ create indirectly", "Abstract Factory, Factory Method, Prototype"], kind: "concrete", icon: "factory" },
      { label: "Specific operations", n: 2, sub: ["→ no hard-coded requests", "Chain of Responsibility, Command"], kind: "concrete", icon: "message" },
      { label: "Platform", n: 3, sub: ["→ limit platform dependencies", "Abstract Factory, Bridge"], kind: "concrete", icon: "server" },
      { label: "Representation", n: 4, sub: ["→ hide it from clients", "Abstract Factory, Bridge, Memento, Proxy"], kind: "concrete", icon: "lock" },
      { label: "Algorithms", n: 5, sub: ["→ isolate what will change", "Builder, Iterator, Strategy, Template Method, Visitor"], kind: "concrete", icon: "loop" },
      { label: "Tight coupling", n: 6, sub: ["→ abstract coupling, layering", "Abstract Factory, Bridge, Chain of Responsibility, Command, Facade, Mediator, Observer"], kind: "concrete", icon: "layers" },
      { label: "Subclassing to extend", n: 7, sub: ["→ composition and delegation", "2^n subclasses vs n decorators", "Bridge, Chain of Responsibility, Composite, Decorator, Observer, Strategy"], kind: "concrete", icon: "tree" },
      { label: "Classes you can't alter", n: 8, sub: ["→ wrap, or add from outside", "Adapter, Decorator, Visitor"], kind: "concrete", icon: "wrapper" },
    ] },
    { id: "kinds", label: "What you build decides how much flexibility", sub: "hard → harder → hardest to design", cols: 3, narrow: { cols: 1 }, items: [
      { label: "Application", sub: "internal reuse, maintainability, extension", kind: "client", icon: "window" },
      { label: "Toolkit", sub: "code reuse: general-purpose classes, no design imposed", kind: "plumbing", icon: "tool" },
      { label: "Framework", sub: "design reuse: it dictates the architecture", kind: "plumbing", icon: "layers" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { id: "ioc", label: "Inversion of control", gap: 46, flex: 2, narrow: { cols: 1, gap: 30 }, items: [
        { id: "mine", label: "My code", sub: ["calls a toolkit: wordCount(…) = 6", "is called by a framework: onStart(), onTick(1), onTick(2)"], kind: "client", icon: "client" },
        { id: "theirs", label: "Library code", sub: ["toolkit: waits to be called", "framework: owns the main loop"], kind: "plumbing", icon: "runtime" },
      ] },
      { label: "Pattern vs framework", wrap: 40, lines: [
        "More abstract: a pattern is not code.",
        "Smaller: a framework contains several patterns.",
        "Less specialized: no application domain.",
      ] },
    ] },
    { label: "What breaks", tone: "fail", wrap: 90, lines: [
      "Ignoring change: classes redefined, clients modified, everything retested.",
      "Making everything flexible: each fix adds an interface, an object, an indirection.",
    ] },
  ] },
  links: [
    { from: "mine", to: "theirs", both: true, kind: "message", label: "calls" },
  ],
  flow: [
    "<b>Naming a class.</b> Create objects indirectly.",
    "<b>Specific operations.</b> Turn the request into something replaceable.",
    "<b>Platform.</b> Keep platform code behind one interface.",
    "<b>Representation.</b> Clients must not know how or where an object is stored.",
    "<b>Algorithms.</b> Isolate the ones likely to change.",
    "<b>Tight coupling.</b> Couple to abstractions; layer the system.",
    "<b>Subclassing.</b> Compose objects instead of a class per combination.",
    "<b>Unalterable classes.</b> Wrap them or visit them.",
  ],
});
