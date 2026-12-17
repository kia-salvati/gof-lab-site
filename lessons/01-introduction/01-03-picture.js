/* 01-03 The template and the catalog: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 01-06) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("01-03", {
  title: "One template, one table, one map: how the catalog is organized",
  label: "The thirteen template sections and the four lesson steps; Table 1.1 with its counts; the relationship map's hub, shared pattern and loners; the starter set and the reading routes",
  page: "01-03-template-and-catalog.html",
  legend: { creation: "creational", instance: "structural", state: "behavioral", client: "① See it", abstract: "② Why", plumbing: "③ Check it", concrete: "④ Do it" },
  root: { gap: 22, items: [
    { id: "template", label: "The template: 13 sections → 4 steps", n: 1, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "① See it", sub: "Motivation · Structure · Participants · Collaborations", kind: "client", icon: "eye" },
      { label: "② Why", sub: "Name and Classification · Intent · Also Known As · Applicability · Consequences · Known Uses", kind: "abstract", icon: "search" },
      { label: "③ Check it", sub: "the quiz: ours, no book section", kind: "plumbing", icon: "target" },
      { label: "④ Do it", sub: "Implementation · Sample Code · Related Patterns", kind: "concrete", icon: "tool" },
    ] },
    { id: "table", label: "Table 1.1: purpose × scope", sub: "class scope 4 (inheritance, compile time) · object scope 20 (run time) · Adapter in both", n: 2, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Creational · 5", sub: ["class: Factory Method", "object: Abstract Factory, Builder, Prototype, Singleton"], kind: "creation", icon: "factory" },
      { label: "Structural · 7", sub: ["class: Adapter (class)", "object: Adapter (object), Bridge, Composite, Decorator, Facade, Flyweight, Proxy"], kind: "instance", icon: "layers" },
      { label: "Behavioral · 11", sub: ["class: Interpreter, Template Method", "object: Chain of Responsibility, Command, Iterator, Mediator, Memento, Observer, State, Strategy, Visitor"], kind: "state", icon: "message" },
    ] },
    { id: "map", label: "Figure 1.1: 23 references between 23 patterns", n: 3, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Composite: the hub", sub: ["8 links", "→ Builder, Decorator, Flyweight, Iterator, Visitor", "← Chain of Responsibility, Command, Interpreter"], kind: "instance", icon: "tree" },
      { label: "Flyweight: shared by 4", sub: "← Composite, Interpreter, Strategy, State", kind: "instance", icon: "copy" },
      { label: "No arrows", sub: "Adapter, Bridge, Proxy", kind: "instance", icon: "adapter", optional: true },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "★ Starter set: eight to learn first", n: 4, wrap: 46, lines: [
        "Abstract Factory · Adapter · Composite · Decorator",
        "Factory Method · Observer · Strategy · Template Method",
      ] },
      { label: "Five reading routes", n: 5, wrap: 46, lines: [
        "Start to finish · browse · one chapter at a time",
        "Follow the references · problem first",
      ] },
      { label: "What breaks", tone: "fail", wrap: 40, lines: [
        "Reading the table as a decision tree.",
        "Reading \"class scope\" as \"no objects\".",
      ] },
    ] },
  ] },
  flow: [
    "<b>The template.</b> 13 sections, the same for every pattern, spread over this course's four steps.",
    "<b>Table 1.1.</b> Purpose (create · compose · interact) × scope (class · object).",
    "<b>Figure 1.1.</b> How the patterns refer to each other; Composite is the hub.",
    "<b>Starter set.</b> The eight simplest and most common patterns.",
    "<b>Reading routes.</b> Five ways through the catalog and this course.",
  ],
});
