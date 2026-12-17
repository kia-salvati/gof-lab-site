/* 05-11 Visitor: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   This lesson has no 2.5D scene: the numbers follow the picture's own reading order, one visit from start to end
   (the order of the lanes "accept-lanes" in 05-11-visitor.html). */
GofLab.onePicture.define("05-11", {
  title: "Visitor: an operation in its own class, found by double dispatch",
  label: "Visitor: a client creates a visitor and hands it to an object structure; each element's accept calls the visit operation named after its class; the visitor does the work and keeps the result",
  page: "05-11-visitor.html",
  legend: { client: "client: the caller", plumbing: "the object structure", abstract: "the two roots: Visitor, Element", concrete: "visitor classes: one per operation", instance: "element classes: one per kind of node", fail: "what breaks" },
  root: { gap: 26, items: [
    { id: "client", label: "Client", sub: "creates a visitor, starts the walk, reads the result from the visitor", kind: "client", icon: "client", n: [1, 5] },
    { plain: true, gap: 70, narrow: { cols: 1, gap: 40 }, items: [
      { id: "els", label: "Element side: what the structure is made of", gap: 22, dir: "col", items: [
        { id: "structure", label: "ObjectStructure", sub: ["Program: holds the elements", "passes the visitor to each"], kind: "plumbing", icon: "tree", n: 2 },
        { id: "element", label: "Element", sub: ["Node: accept(visitor)"], kind: "abstract", icon: "interface" },
        { id: "concreteElement", label: "ConcreteElement", sub: ["AssignmentNode, VariableRefNode", "accept: visitor.visitX(this)", "a new one = edit every visitor"], kind: "instance", icon: "object", n: 3 },
      ] },
      { id: "vis", label: "Visitor side: what is done with it", gap: 22, dir: "col", items: [
        { id: "visitor", label: "Visitor", sub: ["NodeVisitor: one visitX per element class"], kind: "abstract", icon: "interface" },
        { id: "concreteVisitor", label: "ConcreteVisitor", sub: ["TypeCheckingVisitor, CodeGeneratingVisitor", "one operation; keeps its state", "a new one = 1 class"], kind: "concrete", icon: "concrete", n: 4 },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        "A new element class: a new operation in every visitor.",
        "Overloading instead of accept: picked from the declared type, not the object.",
        "A default do-nothing visit: a forgotten class is skipped in silence.",
        "Elements must make their state readable from outside.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        "accept says who I am. visit says what to do.",
        "Two virtual calls = two classes found at run time.",
        "Stable classes + many operations: Visitor. Growing classes: methods.",
        "Who walks: the structure, an iterator, or the visitor.",
        "Closed set of plain data: std::variant + std::visit, sealed + switch.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "structure", label: "accept(v)" },
    { from: "concreteElement", to: "concreteVisitor", label: "visitX(this)", kind: "message", mid: { from: "els", to: "vis" }, narrow: { from: "els", to: "vis" } },
  ],
  flow: [
    "<b>Create.</b> The client creates one ConcreteVisitor: that choice is the operation.",
    "<b>Hand over.</b> <code>accept(visitor)</code> on the structure, which passes the visitor to its elements.",
    "<b>Dispatch 1.</b> The element's class picks <code>accept</code>; its one line calls <code>visitor.visitX(this)</code>.",
    "<b>Dispatch 2.</b> The visitor's class picks <code>visitX</code>; it reads the element and adds to its state.",
    "<b>Read.</b> After the walk the client asks the visitor for the result.",
  ],
});
