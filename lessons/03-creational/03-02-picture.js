/* 03-02 Builder: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 03) can load it too.
   This lesson has no scene: the numbers are the reading order (the list under the picture). */
GofLab.onePicture.define("03-02", {
  title: "Builder: the director knows the steps, the builder knows the parts",
  label: "A client creates a ConcreteBuilder and gives it to a Director; the Director calls the Builder's steps; the ConcreteBuilder creates the Product and the client collects it from the builder",
  page: "03-02-builder.html",
  legend: { client: "client and director: the callers", abstract: "Builder: the interface of the steps", concrete: "concrete builders", state: "the product", fail: "what breaks" },
  root: { gap: 26, items: [
    { id: "client", label: "Client", sub: ["main", "creates the builder, collects the product"], kind: "client", icon: "client", n: 4 },
    { plain: true, gap: 70, narrow: { cols: 1, gap: 40 }, items: [
      { id: "director", label: "Director", sub: ["RTFReader · MazeGame", "construct(): for each piece, buildPart()"], kind: "client", icon: "loop", n: 3 },
      { id: "builder", label: "Builder", sub: ["TextConverter · MazeBuilder", "one step per kind of part; empty defaults"], kind: "abstract", icon: "interface", n: 2 },
    ] },
    { plain: true, gap: 70, narrow: { cols: 1, gap: 40 }, items: [
      { id: "cb", label: "ConcreteBuilder", sub: ["ASCII, TeX, TextWidget converters", "StandardMazeBuilder, CountingMazeBuilder"], kind: "concrete", icon: "concrete", n: 7 },
      { id: "product", label: "Product", sub: ["ASCII text, TeX text, a widget", "a Maze · 2 rooms and 1 doors"], kind: "state", icon: "data", n: 2 },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "One parser with an if per output in every branch: a new format edits them all." },
        { n: 7, tag: "problem", text: "A step before buildMaze(): no maze yet (book slip S10). Check and fail loudly." },
        "A step the builder ignores is ignored silently.",
        "getMaze() twice: the second time it is empty, the maze was handed over.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 5, tag: "fix", text: "Vary the representation; isolate construction code; control each step." },
        { n: 6, text: "Append, or refer to earlier parts. No Product base class. Empty default steps." },
        { n: 8, text: "Fluent builder (today): chained setters, build(), no director, one representation." },
        "Collect the product from the builder, at the end.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "director", label: "builder", narrow: { label: "" } },
    { from: "director", to: "builder", label: "buildPart()", kind: "message", narrow: { label: "" } },
    { from: "cb", to: "builder", label: "is a", narrow: false },
    { from: "cb", to: "product", label: "creates", kind: "creation", dashed: true, narrow: { label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>Tangled.</b> The parser asks \"which output?\" at every token." },
    { tag: "fix", html: "<b>Split.</b> The reader sends steps; a converter builds its own product." },
    "<b>The structure.</b> Director, Builder, ConcreteBuilder, Product.",
    "<b>The conversation.</b> Create the builder, direct it, collect the product.",
    "<b>Consequences.</b> Three gains, and a step interface that must suit every builder.",
    "<b>Issues.</b> How parts are assembled; no common product class; empty defaults.",
    "<b>The maze.</b> One <code>createMaze</code>: a real maze, or only its counts.",
    "<b>Fluent builders.</b> Today's meaning of the word; a different idea.",
  ],
});
