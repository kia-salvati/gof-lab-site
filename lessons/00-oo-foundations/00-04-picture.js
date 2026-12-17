/* 00-04 Composition and delegation: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in 00-05) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("00-04", {
  title: "Two ways to reuse: inherit it, or hold it",
  label: "White-box reuse by inheritance against black-box reuse by composition; delegation from a window to a swappable shape; three ways to parameterize; compile-time classes against run-time objects; owning against knowing",
  page: "00-04-composition-and-delegation.html",
  legend: { client: "the receiver / the caller", abstract: "abstract type", concrete: "concrete class", message: "forwarding, delegation", instance: "a live object", state: "parts and data", plumbing: "the reused class", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Inheritance: white box", sub: ["CountingBag is a Bag: it sees inside", "Bag.addAll calls this.add → counter 6 for 3 items"], tone: "fail", icon: "box", n: 1 },
      { label: "Composition: black box", sub: ["the wrapper has a Bag: interface only", "counter 3 for 3 items"], kind: "concrete", icon: "wrapper", n: 1 },
      { label: "The trade-off", n: 2, wrap: 40, lines: [
        "Inheritance: fixed at compile time · easy · breaks encapsulation.",
        "Composition: swappable at run time · more forwarding code · more, smaller objects.",
      ] },
    ] },
    { id: "deleg", label: "Delegation: forward the request and pass yourself along", n: 3, gap: 70, narrow: { cols: 1, gap: 34 }, items: [
      { id: "window", label: "Window", sub: ["the receiver", "area() → shape.area()", "frame() → shape.frame(this)"], kind: "client", icon: "window" },
      { id: "shape", label: "Shape", sub: ["the delegate: an abstract type", "Rectangle: area 12.0", "reshape() → Circle: area 12.6"], kind: "abstract", icon: "interface" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Three ways to vary a sort", n: 4, wrap: 44, lines: [
        "1 Inheritance (Template Method): a subclass. Run time: no.",
        "2 Composition (Strategy): pass an object. Run time: yes.",
        "3 Parameterized type (template, generic): a type. Run time: no.",
      ] },
      { label: "Two structures", n: 5, wrap: 44, lines: [
        "Compile time: classes and inheritance, frozen in the code.",
        "Run time: a changing network of objects.",
        "You cannot read the second from the first.",
      ] },
    ] },
    { id: "has", label: "Three strengths of \"has\"", n: 6, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Aggregation: owns", sub: ["filled diamond · a member, unique_ptr", "copied and destroyed with its owner"], kind: "state", icon: "data" },
      { label: "Acquaintance: knows", sub: ["plain arrow · a raw pointer / reference", "shared; outlives the object"], kind: "instance", icon: "object" },
      { label: "Parameter: uses", sub: ["dashed arrow · no field", "known for one call"], kind: "plumbing", icon: "runtime" },
    ] },
    { label: "What breaks", tone: "fail", wrap: 90, lines: [
      "A subclass that depends on how its parent calls its own operations (the fragile base class).",
      "Owning what you only know: a copy of a shared object per owner, so one source of truth becomes many.",
      "Delegation everywhere: behavior hidden in how objects are wired, hard to read from the code.",
    ] },
  ] },
  links: [{ from: "window", to: "shape", label: "shape", kind: "message" }],
  flow: [
    { tag: "problem", html: "<b>White box:</b> inheriting from <code>Bag</code> counts 6 for 3 items. <b>Black box:</b> holding a <code>Bag</code> counts 3." },
    "<b>Trade-off.</b> Inheritance is static and easy; composition is dynamic and keeps encapsulation.",
    "<b>Delegation.</b> The receiver forwards and passes <code>this</code>; the delegate can be swapped: 12.0 → 12.6.",
    "<b>Parameterize</b> by subclass, by object or by type; only the object changes at run time.",
    "<b>Two structures.</b> Classes are fixed at compile time; the object network changes while it runs.",
    "<b>Owns / knows / uses:</b> diamond, plain arrow, dashed arrow.",
  ],
});
