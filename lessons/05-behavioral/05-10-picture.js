/* 05-10 Template Method: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 05-12) can load it too.
   This lesson has no 2.5D scene: the numbers 1 to 8 are the lesson's parts in reading order (the list under the picture).
   Step names and outputs: examples/05-10/open-document, hook-vs-super, byte-source (expected.txt). */
GofLab.onePicture.define("05-10", {
  title: "Template Method: the parent writes the outline, subclasses fill in steps",
  label: "Template Method: a client calls the template method of an abstract class; it runs its steps in a fixed order and calls down into the concrete class for primitive operations and hooks; five kinds of operations; hooks instead of calls to the parent; three implementation issues",
  page: "05-10-template-method.html",
  legend: { client: "client: calls the template method", abstract: "AbstractClass: the outline", concrete: "ConcreteClass: the steps", plumbing: "the outline, as a list", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 56, narrow: { cols: 1, gap: 34 }, items: [
      { id: "client", label: "Client", sub: "calls openDocument(name), never a step", kind: "client", icon: "client" },
      { id: "roles", label: "The structure", n: 3, dir: "col", gap: 44, flex: 2, items: [
        { id: "abstract", label: "AbstractClass", sub: ["Application · TestCase", "templateMethod(): not overridden", "declares the primitive operations"], kind: "abstract", icon: "interface" },
        { id: "concrete", label: "ConcreteClass", sub: ["DrawApplication, SpreadsheetApplication", "implements the steps; a new variant = 1 subclass"], kind: "concrete", icon: "concrete", n: 4 },
      ] },
      { label: "The skeleton", n: 2, kind: "plumbing", icon: "terminal",
        pre: ["openDocument(name):", "  canOpenDocument?     must", "  doCreateDocument     must", "  addDocument          own", "  aboutToOpenDocument  hook", "  doc.open, doc.doRead"] },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 2 }, items: [
      { label: "Five kinds of operations", n: 5, wrap: 38, lines: [
        "Concrete operations of other classes.",
        "Concrete operations of AbstractClass.",
        "Primitive operations: abstract, must override.",
        "Factory methods: a step that creates.",
        "Hooks: a default body, may override.",
      ] },
      { label: "What breaks", tone: "fail", wrap: 38, lines: [
        { n: 1, tag: "problem", text: "Before: the routine copied into each application; a copy forgets a step." },
        { n: 6, tag: "problem", text: "Extend by calling the parent: Label forgot, and printed [label: Name] with no border." },
        "A subclass overrides the template method: the outline is gone.",
        "Too many primitive operations: tedious subclasses.",
      ] },
      { label: "Remember", wrap: 38, lines: [
        { n: 6, tag: "fix", text: "A hook instead of a parent call: [border] [label: Name]." },
        { n: 7, text: "Protect: nonvirtual / final template, protected steps (NVI)." },
        { n: 7, text: "Few primitives: InputStream needs read() only." },
        { n: 7, text: "Name the steps: Do…, doGet, BeginPlay." },
        { n: 8, text: "Not Strategy: part by inheritance; there the whole by delegation." },
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "abstract", label: "calls", narrow: { label: "" } },
    { from: "abstract", to: "concrete", label: "calls down", kind: "message" },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> The same routine written again in every application; the copies drift." },
    "<b>The skeleton.</b> <code>openDocument</code>: can open? → create → add → hook → open → read, written once in the parent.",
    "<b>The structure.</b> AbstractClass (template method + primitive operations) ← ConcreteClass.",
    "<b>The Hollywood principle.</b> The parent calls the child: “don't call us, we'll call you”.",
    "<b>Five kinds of operations</b> a template method calls; say which are hooks and which are abstract.",
    "<b>Hook, not a call to the parent.</b> <code>[label: Name]</code> lost its border; with a hook: <code>[border] [label: Name]</code>.",
    "<b>Three issues.</b> Protect the template and its steps · few primitive operations · a naming convention.",
    "<b>Not Strategy:</b> part of an algorithm by inheritance, not the whole by delegation.",
  ],
});
