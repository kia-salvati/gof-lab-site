/* 00-05 Object and sequence diagrams: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in this lesson) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("00-05", {
  title: "Object diagrams, interaction diagrams, and the book's foundation classes",
  label: "An object diagram of a drawing with two shapes that share one color; the interaction that adds a shape, with five reading rules; the Objectory and Booch to UML key; three diagrams for three questions; Appendix C's classes and what replaces them",
  page: "00-05-object-and-sequence-diagrams.html",
  legend: { instance: "an object (instance)", client: "the sender that starts it", message: "a request", abstract: "class diagram", plumbing: "the book's own classes (Appendix C)", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { id: "od", label: "Object diagram: one moment", sub: "instances only, named aSomething after their class", n: 1, gap: 44, flex: 2, narrow: { cols: 1, gap: 30 }, items: [
        { id: "drawing", label: "aDrawing", sub: "shapes → 2 objects", kind: "instance", icon: "object" },
        { id: "shapes", label: "aLineShape, aTextShape", sub: "each: color →", kind: "instance", icon: "object" },
        { id: "color", label: "aColor", sub: "red: one object, two arrows", kind: "instance", icon: "data" },
      ] },
      { label: "A word that moved", n: 2, wrap: 34, lines: [
        "OMT said \"object diagram\" for its class diagrams.",
        "The book, UML and this course: object diagram = instances only.",
      ] },
    ] },
    { id: "sd", label: "Interaction diagram: requests in time (Figure B.3)", sub: "read top to bottom: create · add(aLineShape) · refresh() · draw()", n: 3, gap: 60, narrow: { cols: 1, gap: 34 }, items: [
      { id: "tool", label: "aCreationTool", sub: ["the sender", "① create  ② add(aLineShape)"], kind: "client", icon: "client" },
      { id: "adrawing", label: "aDrawing", sub: ["active while it handles add", "③ refresh() to itself"], kind: "instance", icon: "object" },
      { id: "aline", label: "aLineShape", sub: ["lifeline dashed until created", "④ draw()"], kind: "instance", icon: "object" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Five reading rules", wrap: 44, lines: [
        "1 Time flows from top to bottom.",
        "2 A lifeline per object; dashed until it is created.",
        "3 A vertical bar = active: handling a request.",
        "4 A request = a horizontal arrow, name above; create = dashed.",
        "5 A request to itself points back to its own lifeline.",
      ] },
      { label: "The book (Objectory / Booch) → UML", n: 4, wrap: 44, lines: [
        "Object: aShape on its line → a box aShape : Shape.",
        "Lifeline: solid, dashed until created → dashed; starts at «create».",
        "Return: not drawn → optional dashed arrow back.",
        "Loops, conditions: in the text → frames: loop, alt, opt.",
      ] },
    ] },
    { id: "three", label: "Three diagrams, three questions", n: 5, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Class diagram", sub: "what may exist", kind: "abstract", icon: "interface" },
      { label: "Object diagram", sub: "what exists now", kind: "instance", icon: "object" },
      { label: "Interaction diagram", sub: "what happens, in order", kind: "message", icon: "message" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Appendix C → today", n: 6, kind: "plumbing", wrap: 46, lines: [
        "List, Iterator, ListIterator → std::vector, iterators, range-for.",
        "Point, Rect → small value types (struct, record).",
        "typedef int bool → gone: bool is built in since C++98.",
      ] },
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        "Reading a class diagram as if it showed one run of the program.",
        "An object diagram taken for a rule: it is one moment, not every moment.",
        "A sequence diagram for every call: draw the few exchanges that matter.",
      ] },
    ] },
  ] },
  links: [
    { from: "drawing", to: "shapes", label: "shapes" },
    { from: "shapes", to: "color", label: "color" },
    { from: "tool", to: "adrawing", kind: "message" },
    { from: "adrawing", to: "aline", kind: "message" },
  ],
  flow: [
    "<b>Object diagram.</b> A snapshot: which objects exist and who refers to whom.",
    "<b>A word that moved.</b> In OMT, \"object diagram\" meant a class diagram.",
    "<b>Interaction diagram.</b> Requests in time order; UML's sequence diagram.",
    "<b>The UML key.</b> Same content, slightly different symbols.",
    "<b>Three questions.</b> What may exist, what exists now, what happens in order.",
    "<b>Foundation classes.</b> The book's List, Iterator, Point, Rect are today's standard library and value types.",
  ],
});
