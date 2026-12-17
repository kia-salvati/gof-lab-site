/* 05-04 Iterator: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   This lesson has no 2.5D scene: the numbers follow the lesson's reading order.
   Every output in it is a line of examples/05-04 (employees, native, robust, tree-walks). */
GofLab.onePicture.define("05-04", {
  title: "Iterator: the collection keeps the data, the iterator keeps the place",
  label: "Iterator: a client asks an aggregate for an iterator and walks it with first, isDone, currentItem and next; the concrete iterator keeps the position; around it the kinds of iterators, what happens on a change during a walk, tree walks and the languages' own protocols",
  page: "05-04-iterator.html",
  legend: { client: "client: holds the loop", abstract: "abstract types: Aggregate, Iterator", concrete: "concrete collections", instance: "a live iterator: one walk", state: "the position",
    creation: "createIterator", fail: "what breaks" },
  root: { gap: 26, items: [
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "Before: the walk lives in the list", tone: "fail", n: 1, wrap: 44, lines: [
        "One \"current\" marker: two clients collide.",
        "A new method for every kind of walk.",
        "Clients tied to one collection class.",
      ] },
      { label: "After: every walk is an object", n: 2, kind: "instance", icon: "object", sub: ["forward, backward, filtering:", "each iterator has its own position;", "the list has none"] },
    ] },
    { id: "structure", label: "Structure", n: 3, gap: 30, dir: "col", items: [
      { plain: true, gap: 60, narrow: { cols: 1, gap: 30 }, items: [
        { id: "aggregate", label: "Aggregate", sub: ["AbstractList", "createIterator()"], kind: "abstract", icon: "interface" },
        { id: "client", label: "Client", sub: ["printEmployees", "knows only the two abstract types"], kind: "client", icon: "client", n: 4 },
        { id: "iterator", label: "Iterator", sub: ["first()  next()", "isDone()  currentItem()"], kind: "abstract", icon: "interface" },
      ] },
      { plain: true, gap: 110, narrow: { cols: 1, gap: 40 }, items: [
        { id: "concreteAggregate", label: "ConcreteAggregate", sub: ["List, LinkedList", "makes the iterator that fits it"], kind: "concrete", icon: "concrete" },
        { id: "concreteIterator", label: "ConcreteIterator", sub: ["ListIterator, NodeIterator", "keeps the position: index, node, path"], kind: "instance", icon: "object" },
      ] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The loop", n: 4, kind: "client", wrap: 44, lines: [
        "createIterator(), then first().",
        "Until isDone(): currentItem(), use it, next().",
        "The client never sees an index or a node.",
      ] },
      { label: "Who holds the loop", n: 5, wrap: 44, lines: [
        "External: the client steps. Two walks at once: 6 pairs.",
        "Internal: the iterator applies your operation. A lazy search read 2 of 4.",
        "Generator: written like internal, used like external.",
      ] },
      { label: "A removal during the walk", n: 6, tone: "fail", wrap: 44, lines: [
        "Plain index: visited a b d (c was skipped).",
        "Fail-fast: a b, then an error.",
        "Robust: a b c d. The list adjusts its registered iterators.",
      ] },
      { label: "One tree, five walks", n: 7, kind: "state", pre: ["preorder   * - a b + c d", "inorder    (a - b) * (c + d)", "postorder  a b - c d + *", "breadth    * - + a b c d"],
        sub: "external: keeps a path (3 deep) · internal: the call stack · cursor: parent links · leaves: a NullIterator" },
      { label: "C++ clean-up", n: 8, wrap: 44, lines: [
        "A polymorphic iterator lives on the heap.",
        "A stack proxy deletes it: IteratorPtr, today std::unique_ptr (RAII).",
      ] },
      { label: "Built into the language", n: 9, wrap: 44, lines: [
        "C++: begin() / end(), range-for.",
        "Java: Iterable, for-each.",
        "JavaScript: [Symbol.iterator](), for…of.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "aggregate", kind: "message" },
    { from: "client", to: "iterator", kind: "message" },
    { from: "concreteAggregate", to: "concreteIterator", label: "creates", kind: "creation", dashed: true },
    { from: "concreteAggregate", to: "aggregate", arrow: true, narrow: false },
    { from: "concreteIterator", to: "iterator", arrow: true, narrow: false },
  ],
  flow: [
    { tag: "problem", html: "<b>Problem.</b> A list with one \"current\" marker and a method per kind of walk: clients collide and are tied to the class." },
    { tag: "fix", html: "<b>Solution.</b> The position moves into iterator objects: forward, backward, filtering." },
    "<b>Structure.</b> <code>createIterator()</code> on the aggregate is a factory method; the concrete iterator refers back to its aggregate.",
    "<b>The loop.</b> first · isDone? · currentItem · next, driven by the client.",
    "<b>Control.</b> External (the client steps), internal (the iterator applies your operation), generators (the language builds the iterator).",
    { tag: "problem", html: "<b>Robustness.</b> Removing an element during a walk skips one, unless the iterator fails fast or the list adjusts it." },
    "<b>Composites.</b> A tree needs a path, the call stack or parent links; the order is the iterator's choice.",
    "<b>Clean-up.</b> In C++ a heap iterator is owned by a stack object that deletes it.",
    "<b>Today.</b> Every loop over a collection in C++, Java and JavaScript is this pattern under its syntax.",
  ],
});
