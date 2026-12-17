/* 01-04 Program to an interface: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 01-06) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("01-04", {
  title: "Two principles: program to an interface, favor composition",
  label: "Finding objects; the granularity scale; interfaces; principle 1 with the report service; principle 2 with the window and its shape; which patterns delegate; three ways to vary a step; compile-time and run-time structure",
  page: "01-04-program-to-an-interface.html",
  legend: { client: "the client", abstract: "an interface / abstract type", concrete: "a concrete class", instance: "a run-time object", creation: "where objects are created", message: "delegation", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Finding the objects", n: 1, wrap: 42, lines: [
        "Many forces: encapsulation, granularity, dependency, flexibility, performance, evolution, reuse.",
        "Not only real-world objects: an algorithm (Strategy) or a state (State) as an object.",
      ] },
      { label: "Granularity", n: 2, wrap: 42, lines: [
        "Facade: a whole subsystem as one object.",
        "Abstract Factory, Builder: objects that only create.",
        "Command, Visitor: objects that only perform a request.",
        "Flyweight: huge numbers of the finest objects.",
      ] },
      { label: "Interfaces", n: 3, wrap: 40, lines: [
        "Memento: a narrow and a wide interface.",
        "Decorator, Proxy: the same interface as what they wrap.",
      ] },
    ] },
    { id: "p1", label: "Principle 1: program to an interface, not an implementation", sub: "don't declare variables of concrete classes", n: 4, gap: 50, narrow: { cols: 1, gap: 30 }, items: [
      { id: "service", label: "ReportService", sub: "const OrderStore& store_", kind: "client", icon: "client" },
      { id: "store", label: "OrderStore", sub: "the only type the service knows", kind: "abstract", icon: "interface" },
      { id: "impls", label: "PostgresStore, InMemoryStore", sub: "named once, in main: total 60 / total 15", kind: "concrete", icon: "concrete" },
    ] },
    { id: "p2", label: "Principle 2: favor object composition over class inheritance", sub: "delegation: forward the request, pass yourself along", n: 5, gap: 50, narrow: { cols: 1, gap: 30 }, items: [
      { id: "window", label: "Window", sub: "has a Shape; border(*this)", kind: "instance", icon: "window" },
      { id: "shape", label: "Shape", sub: "calls back title()", kind: "abstract", icon: "interface" },
      { id: "shapes", label: "RectangleShape → CircleShape", sub: "swapped at run time: area 12 → 28", kind: "instance", icon: "object" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Which patterns delegate", n: 6, wrap: 42, lines: [
        "Depend on it: State, Strategy, Visitor.",
        "Less: Mediator, Chain of Responsibility, Bridge.",
      ] },
      { label: "Three ways to vary one step", n: 7, wrap: 46, lines: [
        "Inheritance (Template Method): fixed when compiled.",
        "Composition (Strategy): can change at run time.",
        "Parameterized type (template): fixed when compiled.",
      ] },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Compile-time vs run-time structure", n: 8, kind: "instance", wrap: 46, lines: [
        "The code: 3 classes (Text, Border, Scroll).",
        "The runs: 4 object chains, e.g. Border → Scroll → Border → Text.",
        "The chain is decided by data at run time.",
      ] },
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        "A field of a concrete class: no test double, no second implementation.",
        "Inheritance for reuse only: the parent's insides leak, the choice is fixed.",
        "Delegation everywhere: behavior you cannot read off one class.",
      ] },
    ] },
  ] },
  links: [
    { from: "service", to: "store", kind: "message", label: "uses" },
    { from: "impls", to: "store", label: "is a" },
    { from: "window", to: "shape", kind: "message", label: "delegates" },
    { from: "shapes", to: "shape", label: "is a" },
  ],
  flow: [
    "<b>Finding objects.</b> The hard part; patterns reveal the less obvious ones.",
    "<b>Granularity.</b> From a subsystem (Facade) to one character (Flyweight).",
    "<b>Interfaces.</b> Patterns say what goes in an interface and how interfaces relate.",
    "<b>Principle 1.</b> Depend on an abstract type; name concrete classes once.",
    "<b>Principle 2.</b> Compose and delegate; inheritance is fixed when compiled.",
    "<b>Delegating patterns.</b> State, Strategy, Visitor depend on it.",
    "<b>Three ways to vary.</b> Inheritance, composition, parameterized types.",
    "<b>Run time.</b> The object structure is not in the class code.",
  ],
});
