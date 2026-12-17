/* 03-03 Factory Method: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 03) can load it too.
   This lesson has no scene: the numbers are the reading order (the list under the picture). */
GofLab.onePicture.define("03-03", {
  title: "Factory Method: the base class knows when, the subclass knows which",
  label: "A Creator calls its own factory method inside an operation; a ConcreteCreator overrides the factory method and creates a ConcreteProduct, which the Creator uses as a Product",
  page: "03-03-factory-method.html",
  legend: { client: "client: the caller", abstract: "abstract types: Creator, Product", concrete: "concrete classes", creation: "the factory method at work", fail: "what breaks" },
  root: { gap: 26, items: [
    { id: "client", label: "Client", sub: ["the user: File > New · main", "calls an operation of the Creator"], kind: "client", icon: "client", n: 2 },
    { plain: true, gap: 70, narrow: { cols: 1, gap: 40 }, items: [
      { id: "creators", label: "Creators", sub: "decide when", dir: "col", gap: 22, n: 3, items: [
        { id: "creator", label: "Creator", sub: ["Application · MazeGame", "anOperation() calls factoryMethod() on itself"], kind: "abstract", icon: "interface" },
        { id: "cc", label: "ConcreteCreator", sub: ["DrawingApplication · BombedMazeGame", "overrides factoryMethod()"], kind: "concrete", icon: "concrete", n: 4 },
      ] },
      { id: "products", label: "Products", sub: "what gets made", dir: "col", gap: 22, items: [
        { id: "product", label: "Product", sub: ["Document · Room, Wall, Door", "all the Creator's code sees"], kind: "abstract", icon: "interface" },
        { id: "cp", label: "ConcreteProduct", sub: ["DrawingDocument", "RoomWithABomb, BombedWall"], kind: "concrete", icon: "concrete" },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "The framework must create a document and knows only the abstract Document." },
        { n: 5, tag: "problem", text: "The cost: a Creator subclass just to change one product." },
        { n: 6, tag: "problem", text: "C++: a factory method called in the Creator's constructor does not reach the override." },
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 4, text: "Maze: createMaze + 4 make…() defaults; the bombed game overrides 2: 3 walls damaged." },
        { n: 5, tag: "fix", text: "Hooks for subclasses (createFileDialog). Connects parallel hierarchies (Figure, Manipulator)." },
        { n: 6, text: "Abstract or default · a parameter picks the product · lazy accessor · StandardCreator<T> · make… / create… names." },
        "Don't call new. Call your own make…(), and let a subclass answer.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "creator", label: "anOperation()", narrow: { to: "creators", label: "" } },
    { from: "cc", to: "cp", label: "creates", kind: "creation", dashed: true, narrow: { from: "creators", to: "products" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The dilemma.</b> The framework knows when to create, not which class." },
    { tag: "fix", html: "<b>The fix.</b> <code>newDocument()</code> calls <code>createDocument()</code> on itself; the subclass answers." },
    "<b>The structure.</b> Creator and ConcreteCreator, Product and ConcreteProduct.",
    "<b>The maze.</b> <code>createMaze</code> calls four <code>make…()</code> of its own class.",
    "<b>Consequences.</b> Hooks, parallel hierarchies; the cost is a subclass per product.",
    "<b>Issues.</b> Two varieties, a parameter, language traps, templates, names.",
  ],
});
