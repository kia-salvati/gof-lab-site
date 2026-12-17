/* 01-06 Select and use a pattern: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in this lesson) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("01-06", {
  title: "Select a pattern, use it, and know when not to",
  label: "Six ways to find a pattern; Table 1.2, what each pattern lets you vary; the seven steps to use one, with the layout example's names; how not to use a pattern",
  page: "01-06-select-and-use.html",
  legend: { client: "my design problem", creation: "creational", instance: "structural", state: "behavioral", abstract: "the pattern's roles", fail: "how not to" },
  root: { gap: 22, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Six ways in", n: 1, kind: "client", wrap: 40, lines: [
        "1 How patterns solve design problems (01-04).",
        "2 Scan the intents (01-03, Table 1.1).",
        "3 Follow the relationships (the map).",
        "4 Patterns of like purpose (03-06, 04-08, 05-12).",
        "5 A cause of redesign (01-05): what forces change.",
        "6 What should vary? Encapsulate the concept that varies.",
      ] },
      { label: "Seven steps to use one", n: 3, wrap: 44, lines: [
        "1 Read it once: Applicability, Consequences.",
        "2 Study Structure, Participants, Collaborations.",
        "3 Look at the Sample Code.",
        "4 Names with the role in them: SimpleLayoutStrategy, TeXLayoutStrategy.",
        "5 Define the classes: Composition has a LayoutStrategy.",
        "6 Operation names, one convention: createLayoutStrategy.",
        "7 Implement the operations.",
      ] },
    ] },
    { id: "vary", label: "Table 1.2: what can vary without redesign", n: 2, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Creational", sub: ["Abstract Factory: the family of products", "Builder: how a composite is created", "Factory Method, Prototype: which class is instantiated", "Singleton: the one instance"], kind: "creation", icon: "factory" },
      { label: "Structural", sub: ["Adapter, Facade: an interface", "Bridge: an implementation", "Composite: structure", "Decorator: responsibilities", "Flyweight: storage cost", "Proxy: access, location"], kind: "instance", icon: "layers" },
      { label: "Behavioral", sub: ["Strategy, Template Method: an algorithm, its steps", "Command, Chain of Responsibility: a request", "State: an object's states", "Observer, Mediator: who depends, who interacts", "Iterator, Visitor, Interpreter, Memento: traversal, operations, a grammar, stored state"], kind: "state", icon: "message" },
    ] },
    { label: "How NOT to use a pattern", n: 4, tone: "fail", wrap: 90, lines: [
      "Indirection costs: 1 interface, 1 class, 1 context and a call, for the same answer (120 -> 144).",
      "Apply a pattern only when the flexibility is needed. Read its Consequences first.",
      "Write the simple version; add the pattern when the second variant arrives.",
    ] },
  ] },
  flow: [
    "<b>Six ways in.</b> From a design problem to a short list of patterns.",
    "<b>Table 1.2.</b> Per pattern: the aspect you can change without redesign.",
    "<b>Seven steps.</b> Read, study, look at code, name, define, name operations, implement.",
    { tag: "problem", html: "<b>How not to.</b> A pattern without a need is only cost." },
  ],
});
