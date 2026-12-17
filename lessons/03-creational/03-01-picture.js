/* 03-01 The maze + Abstract Factory: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 03) can load it too.
   This lesson has no scene: the numbers are the reading order (the list under the picture). */
GofLab.onePicture.define("03-01", {
  title: "The maze + Abstract Factory: one object decides the whole family",
  label: "createMaze asks a MazeFactory for every part; a concrete factory creates one family of maze parts; the maze classes are MapSite, Room, Wall, Door and Maze",
  page: "03-01-abstract-factory.html",
  legend: { client: "client: createMaze", abstract: "abstract types: the factory's interface, the part types", concrete: "concrete classes: factories, parts", creation: "creation: a factory at work", fail: "what breaks" },
  root: { gap: 26, items: [
    { plain: true, gap: 20, narrow: { cols: 1 }, items: [
      { label: "Creational patterns", wrap: 40, n: 1, lines: [
        "Theme 1: hide which concrete classes are used.",
        "Theme 2: hide how instances are made and put together.",
        "Class creational: a subclass decides (03-03).",
        "Object creational: another object decides.",
      ] },
      { id: "mazebox", label: "The maze", sub: "the shared example of module 03", gap: 12, cols: 2, n: 2, items: [
        { label: "MapSite", sub: "enter(): Room, Wall, Door", kind: "abstract", icon: "interface" },
        { label: "Maze", sub: "owns its rooms", kind: "concrete", icon: "concrete" },
        { label: "Room", sub: "4 sides, a number", kind: "concrete", icon: "concrete" },
        { label: "Door", sub: "shared by 2 rooms", kind: "concrete", icon: "concrete" },
      ] },
    ] },
    { id: "client", label: "Client", sub: ["MazeGame::createMaze(factory)", "the layout; names no class"], kind: "client", icon: "client", n: 6 },
    { id: "af", label: "Abstract Factory", sub: "one factory object = one family", gap: 70, n: 5, narrow: { cols: 1, gap: 40 }, items: [
      { id: "facts", label: "Factories", dir: "col", gap: 22, items: [
        { id: "afactory", label: "AbstractFactory", sub: ["MazeFactory", "makeMaze() makeRoom() makeWall() makeDoor()"], kind: "abstract", icon: "interface" },
        { id: "cfactory", label: "ConcreteFactory", sub: ["EnchantedMazeFactory, BombedMazeFactory", "override what differs"], kind: "creation", icon: "factory" },
      ] },
      { id: "prods", label: "Products", dir: "col", gap: 22, items: [
        { id: "aproduct", label: "AbstractProduct", sub: ["Room, Wall, Door", "all the client sees"], kind: "abstract", icon: "interface" },
        { id: "cproduct", label: "ConcreteProduct", sub: ["EnchantedRoom, DoorNeedingSpell", "RoomWithABomb, BombedWall"], kind: "concrete", icon: "concrete" },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 3, tag: "problem", text: "createMaze names Maze, Room, Door, Wall: 10 creations fixed in one function." },
        "Two factories in one client: a mixed maze. The bomb finds 0 bombed walls.",
        { n: 7, tag: "problem", text: "A new kind of product: a new operation in every factory." },
        { n: 8, tag: "problem", text: "One make(kind) returns the base type: the downcast can fail." },
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 4, text: "Five ways out: subclass (03-03), factory (here), builder (03-02), prototypes (03-04), one instance (03-05)." },
        { n: 6, text: "One createMaze, three factories: room 1, enchanted room 1, room 1 with a bomb." },
        { n: 7, tag: "fix", text: "Classes isolated, families swapped in one line, parts consistent." },
        { n: 8, text: "Factories: often singletons; built from factory methods, prototypes or stored classes." },
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "afactory", label: "make…()", narrow: { to: "af", label: "" } },
    { from: "cfactory", to: "cproduct", label: "creates", kind: "creation", dashed: true, narrow: { from: "facts", to: "prods" } },
  ],
  flow: [
    "<b>Creational patterns</b> hide which classes are created and how.",
    "<b>The maze.</b> Map sites with one operation, <code>enter</code>; a maze owns rooms.",
    { tag: "problem", html: "<b>Hard-coded.</b> <code>createMaze</code> names every class it creates." },
    "<b>Five ways out.</b> One per creational pattern.",
    "<b>The structure.</b> Factories and products, each abstract and concrete.",
    "<b>The maze factories.</b> One layout, three factories, three mazes.",
    "<b>Consequences.</b> Three gains; new kinds of product are hard.",
    "<b>Issues.</b> Singleton factories; how products get made; <code>make(kind)</code>.",
  ],
});
