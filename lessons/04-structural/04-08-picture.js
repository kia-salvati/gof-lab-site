/* 04-08 Discussion of structural patterns: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (on the same page) can load it like the others.
   The page has no scene: the numbers 1 to 8 are the lesson's parts in reading order (the list under the picture). */
GofLab.onePicture.define("04-08", {
  title: "Structural patterns: the same shape, seven different reasons",
  label: "Why the structural patterns look alike, and what tells them apart: Adapter versus Bridge, Facade versus Adapter, Composite versus Decorator, Decorator versus Proxy, hybrids, and four questions that pick a pattern",
  page: "04-08-structural-discussion.html",
  legend: { client: "client: the caller", abstract: "the interface the client sees", message: "forwarding", concrete: "the object behind", fail: "what goes wrong" },
  root: { gap: 24, items: [
    { id: "shape", label: "Why they look alike: two mechanisms, one shape", n: 1, gap: 50, narrow: { cols: 1, gap: 34 }, items: [
      { id: "client", label: "Client", sub: "calls the front object", kind: "client", icon: "client" },
      { id: "front", label: "Front object", sub: ["inherits the interface the client expects", "holds a reference and forwards"], kind: "message", icon: "wrapper", flex: 2 },
      { id: "back", label: "Object(s) behind", sub: "do the work, or most of it", kind: "concrete", icon: "object" },
    ] },
    { id: "pairs", label: "Same structure, different intent", cols: 2, narrow: { cols: 1 }, items: [
      { label: "Adapter vs Bridge", n: 2, kind: "abstract", icon: "adapter", sub: ["both: indirection, forwarding from another interface", "Adapter: two existing interfaces, after design, not foreseen", "Bridge: one abstraction, many implementations, planned before"] },
      { label: "Façade vs Adapter", n: 3, kind: "abstract", icon: "layers", sub: ["Façade defines a NEW, simpler interface for a subsystem", "Adapter reuses an OLD interface that already exists"] },
      { label: "Composite vs Decorator", n: 4, kind: "abstract", icon: "tree", sub: ["both: recursive composition", "Composite: representation, many as one", "Decorator: embellishment, no subclass per combination", "together: a composite is a ConcreteComponent, a decorator is a Leaf"] },
      { label: "Decorator vs Proxy", n: 5, kind: "abstract", icon: "proxy", sub: ["both: one reference, the same interface", "Decorator: adds open-ended responsibilities, nests", "Proxy: stands in for a subject that has the key functionality; a static relationship"] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "Four questions", wrap: 46, lines: [
        { n: 7, text: "Another interface than the wrapped object's? Existing: Adapter. New and simpler: Façade." },
        "Holds many of its own type? Composite.",
        "Same interface, one object: adds a responsibility? Decorator. Controls access? Proxy.",
        "Two hierarchies planned to vary? Bridge. Sharing to save memory? Flyweight.",
      ] },
      { label: "The running code prints", n: 8, kind: "plumbing", icon: "terminal",
        pre: ["legacy log [2] disk almost full", "sms   <- !! disk almost full", "email <- daily: disk almost full", "mailed: 3 rows", "  (loading map.png)"] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What goes wrong", tone: "fail", wrap: 46, lines: [
        "Naming a pattern by its boxes and arrows: five of them draw the same picture.",
        "Trusting a class name: a …Bridge or …Wrapper can be any of them.",
        "Reading the comparison as a ranking: Adapter is not a lesser Bridge.",
      ] },
      { label: "Remember", wrap: 46, lines: [
        "Don't read the boxes. Ask what the object is for.",
        "Adapter: once the classes exist. Bridge: while you design them.",
        { n: 6, text: "Hybrids (decorator-proxy, proxy-decorator) are allowed, and split into their patterns." },
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "front", label: "request" },
    { from: "front", to: "back", label: "forwards", kind: "message" },
  ],
  flow: [
    "<b>Why alike.</b> Two mechanisms, inheritance and composition; the intents differ.",
    "<b>Adapter vs Bridge.</b> Existing interfaces after design; planned implementations before.",
    "<b>Façade vs Adapter.</b> A new interface; a reused one.",
    "<b>Composite vs Decorator.</b> Representation; embellishment. Often used together.",
    "<b>Decorator vs Proxy.</b> Adds responsibilities and nests; stands in and controls access.",
    "<b>Hybrids.</b> Possible, and each splits into patterns that work alone.",
    "<b>Four questions</b> pick a structural pattern in most cases.",
    "<b>The code.</b> One adapter, one 2 × 2 bridge, one façade; a decorator around a proxy inside a composite.",
  ],
});
