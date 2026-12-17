/* 04-01 Adapter (and the introduction to structural patterns): the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 04-08) can load it too.
   The page has no scene: the numbers 1 to 9 are the lesson's parts in reading order (the list under the picture). */
GofLab.onePicture.define("04-01", {
  title: "Adapter: make an existing class fit the interface the client expects",
  label: "Structural patterns compose classes or objects; Adapter: a client calls a Target; the Adapter converts, forwards and adds, using an Adaptee that cannot change; class form and object form; issues, today's uses, look-alikes",
  page: "04-01-adapter.html",
  legend: { client: "client: the caller", abstract: "Target: the interface the client expects", message: "the adapter: forwards", concrete: "concrete classes", plumbing: "the adaptee: existing, not yours", fail: "what breaks" },
  root: { gap: 24, items: [
    { id: "intro", label: "Structural patterns: how classes and objects are put together", n: 1, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Class patterns", sub: ["compose classes by inheritance", "fixed when compiled", "Adapter (class form)"], kind: "abstract", icon: "tree" },
      { label: "Object patterns", sub: ["compose objects by reference", "can change while the program runs", "Adapter (object form), Bridge, Composite, Decorator, Façade, Flyweight, Proxy"], kind: "message", icon: "object" },
    ] },
    { plain: true, gap: 56, narrow: { cols: 1, gap: 34 }, items: [
      { id: "client", label: "Client", sub: ["DrawingEditor", "calls Shape only"], kind: "client", icon: "client", n: 2 },
      { id: "adapter", label: "Adapter: TextShape", sub: ["is a Target (Shape)", "converts boundingBox()", "forwards isEmpty()", "adds createManipulator()"], kind: "message", icon: "adapter", n: 3, flex: 2 },
      { id: "adaptee", label: "Adaptee: TextView", sub: ["origin() extent() isEmpty()", "a toolkit class: no drag, cannot change"], kind: "plumbing", icon: "lock", n: 2 },
    ] },
    { id: "forms", label: "Two forms, same four roles", n: [4, 5], cols: 2, narrow: { cols: 1 }, items: [
      { label: "Class adapter", sub: ["public Target + private Adaptee", "one object, no pointer", "overrides the adaptee easily", "fits exactly one adaptee class"], kind: "concrete", icon: "tree" },
      { label: "Object adapter", sub: ["is a Target, holds an Adaptee", "two objects, one extra pointer", "overriding is harder", "fits the adaptee and all its subclasses"], kind: "concrete", icon: "object" },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "Three issues", wrap: 44, lines: [
        { n: 6, text: "How much adapting: rename → repackage → convert → add → emulate." },
        "Pluggable adapter: find the narrow interface, then abstract operations, a delegate, or functions.",
        "Two-way adapter: one object, both interfaces (StateVariable + ConstraintVariable).",
      ] },
      { label: "Today", wrap: 44, lines: [
        { n: 8, text: "Arrays.asList · InputStreamReader · std::stack · util.promisify" },
        "Ports and adapters: one adapter class per database, queue or vendor SDK.",
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 7, tag: "problem", text: "The book's slip (p. 166): width goes with x, height with y. (2,1) + 10x2 = (2,1)-(12,3)." },
        "Public inheritance from the adaptee: clients reach around the adapter.",
        "An adapter around code you own: a layer for nothing. Rename the method.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        "The adapter changes the plug, not the power.",
        { n: 9, text: "Only Adapter changes the interface. Decorator and Proxy keep it." },
        "Bridge has the same shape, planned up front. Adapter is the fix afterwards.",
        "Test conversions with unequal values.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "adapter", label: "request()" },
    { from: "adapter", to: "adaptee", label: "specificRequest()", kind: "message" },
  ],
  flow: [
    "<b>Structural patterns</b> compose classes (inheritance) or objects (composition); seven patterns.",
    { tag: "problem", html: "<b>The problem.</b> The editor needs Shapes; the toolkit's <code>TextView</code> has other operations and cannot change." },
    { tag: "fix", html: "<b>The fix.</b> <code>TextShape</code> converts <code>boundingBox()</code>, forwards <code>isEmpty()</code>, adds <code>createManipulator()</code>." },
    "<b>Two forms.</b> Class adapter: inherits both. Object adapter: inherits Target, holds an Adaptee.",
    "<b>Trade-offs.</b> One class or all subclasses; easy or hard override; one object or one extra pointer.",
    "<b>Issues.</b> How much adapting; pluggable adapters; two-way adapters.",
    { tag: "problem", html: "<b>The book's slip.</b> Width belongs to x and height to y." },
    "<b>Today.</b> <code>Arrays.asList</code>, <code>InputStreamReader</code>, <code>std::stack</code>, <code>util.promisify</code>, ports and adapters.",
    "<b>Look-alikes.</b> Bridge, Decorator, Proxy: only Adapter changes the interface.",
  ],
});
