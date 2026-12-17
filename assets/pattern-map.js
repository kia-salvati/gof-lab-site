/* GoF Lab — the catalog as data: the 23 patterns and the 23 references of the book's Figure 1.1 (our own redraw; the example
 * 01-03/relationship-map prints the same graph). One object for every page that shows the catalog: lesson 01-03 (catalog cards,
 * Table 1.1, the pattern map) and the course map on index.html. Load it after lab.js:
 *     <script src="…/assets/lab.js"></script> <script src="…/assets/pattern-map.js"></script>
 *
 *   GofLab.patternMap.purposes        { creational: { label, kind (its color), folder }, structural, behavioral }
 *   GofLab.patternMap.patterns        [ { id, name, short, purpose, scope ("class" / "object" / "both"), lesson: "03-01", page (in the book),
 *                                         icon, starter, at: [column, row], intent } ]
 *                                     at = its cell on the map's 3-column grid: every arrow joins two neighboring cells, so no arrow
 *                                     crosses a pattern
 *   GofLab.patternMap.references      [ { from, to, why, both } ]     the book's lines; arrow directions copy the book's drawing
 *   .byId(id) · .ofPurpose(purpose) · .ofScope(scope)
 *   .href(pattern, base = "../")      the pattern's lesson page, from a page in lessons/NN-module/ ("../03-creational/03-01-abstract-factory.html").
 *                                     From index.html: base = "lessons/"
 *   .graph({ base, …more })           the spec for GofLab.graph: the map as nodes (each links to its lesson), numbered edges and the color
 *                                     key. Everything you add (id, title, sub, steps, hint) is merged in:
 *                                       GofLab.graph($("course-map"), GofLab.patternMap.graph({ base: "lessons/", title: "The course map" }));
 */
(function (root) {
  const G = typeof GofLab !== "undefined" ? GofLab : root.GofLab || null;
  const map = {
    purposes: { creational: { label: "Creational", kind: "creation", folder: "03-creational" }, structural: { label: "Structural", kind: "instance", folder: "04-structural" }, behavioral: { label: "Behavioral", kind: "state", folder: "05-behavioral" } },
    patterns: [
      { id: "abstract-factory", name: "Abstract Factory", purpose: "creational", scope: "object", lesson: "03-01", page: 99, icon: "factory", starter: true, at: [2, 6], intent: "Create families of related or dependent objects through one interface, without naming their concrete classes." },
      { id: "builder", name: "Builder", purpose: "creational", scope: "object", lesson: "03-02", page: 110, icon: "layers", at: [1, 4], intent: "Split the steps that put a complex object together from the form it ends up in (its representation), so that one unchanged building process can turn out different representations." },
      { id: "factory-method", name: "Factory Method", purpose: "creational", scope: "class", lesson: "03-03", page: 121, icon: "gear", starter: true, at: [1, 6], intent: "Declare an operation that makes an object, and leave the choice of its concrete class to subclasses: the class hands the act of instantiation over to them." },
      { id: "prototype", name: "Prototype", purpose: "creational", scope: "object", lesson: "03-04", page: 133, icon: "copy", at: [3, 6], intent: "Show which kind of object to make with an example instance, the prototype, and make each new object as a copy of that example." },
      { id: "singleton", name: "Singleton", purpose: "creational", scope: "object", lesson: "03-05", page: 144, icon: "circle", at: [2, 7], intent: "Allow exactly one instance of a class to exist, enforced by the class itself, and make that instance reachable from anywhere through one well-known access point." },
      { id: "adapter", name: "Adapter", purpose: "structural", scope: "both", lesson: "04-01", page: 157, icon: "plug", starter: true, at: [1, 10], intent: "Turn the interface of a class into the one clients expect, so classes with mismatched interfaces can work together." },
      { id: "bridge", name: "Bridge", purpose: "structural", scope: "object", lesson: "04-02", page: 171, icon: "line", at: [2, 10], intent: "Split an abstraction from its implementation so each can vary on its own." },
      { id: "composite", name: "Composite", purpose: "structural", scope: "object", lesson: "04-03", page: 183, icon: "tree", starter: true, at: [2, 3], intent: "Build part-whole trees of objects and let clients treat one object and a group the same way." },
      { id: "decorator", name: "Decorator", purpose: "structural", scope: "object", lesson: "04-04", page: 196, icon: "gift", starter: true, at: [2, 4], intent: "Add responsibilities to one object at run time; a flexible alternative to subclassing for extending what objects can do." },
      { id: "facade", name: "Facade", purpose: "structural", scope: "object", lesson: "04-05", page: 208, icon: "home", at: [3, 7], intent: "Put one unified, higher-level interface in front of a subsystem's many interfaces, so the subsystem is easier to use." },
      { id: "flyweight", name: "Flyweight", purpose: "structural", scope: "object", lesson: "04-06", page: 218, icon: "chip", at: [3, 4], intent: "Share objects so a program can afford very large numbers of small, fine-grained objects." },
      { id: "proxy", name: "Proxy", purpose: "structural", scope: "object", lesson: "04-07", page: 233, icon: "shield", at: [3, 10], intent: "Put a stand-in in front of an object to control access to it." },
      { id: "chain-of-responsibility", name: "Chain of Responsibility", short: "Chain of Resp.", purpose: "behavioral", scope: "object", lesson: "05-01", page: 251, icon: "rank", at: [1, 3], intent: "Let several objects get a chance at a request, so that whoever sends it is not tied to whoever handles it. To do that, link the possible receivers into a chain and hand the request from one to the next until one of them deals with it." },
      { id: "command", name: "Command", purpose: "behavioral", scope: "object", lesson: "05-02", page: 263, icon: "envelope", at: [1, 2], intent: "Turn a request into an object of its own. Then clients can be configured with different requests, requests can wait in a queue or be written to a log, and operations can be undone." },
      { id: "interpreter", name: "Interpreter", purpose: "behavioral", scope: "class", lesson: "05-03", page: 274, icon: "text", at: [3, 3], intent: "Start with a language. Model its grammar in a form a program can hold, and pair that model with an interpreter, which relies on the model to work out what each sentence of the language means." },
      { id: "iterator", name: "Iterator", purpose: "behavioral", scope: "object", lesson: "05-04", page: 289, icon: "list", at: [2, 2], intent: "Hand clients an object that steps through a collection's elements one after another, while the collection keeps how it stores them to itself." },
      { id: "mediator", name: "Mediator", purpose: "behavioral", scope: "object", lesson: "05-05", page: 305, icon: "team", at: [2, 8], intent: "Put the rules of how a group of objects works together into one object of its own. The members then hold no references to each other, which keeps them loosely coupled, and the way they cooperate can be changed on its own, without touching them." },
      { id: "memento", name: "Memento", purpose: "behavioral", scope: "object", lesson: "05-06", page: 316, icon: "undo", at: [1, 1], intent: "Let an object hand out a sealed snapshot of its private state for others to keep, and later rebuild itself from it, with its internals closed to everyone else the whole time." },
      { id: "observer", name: "Observer", purpose: "behavioral", scope: "object", lesson: "05-07", page: 326, icon: "bell", starter: true, at: [1, 8], intent: "Let any number of objects depend on one object (a one-to-many dependency), so that a change in that object's state is announced to all of its dependents and each of them updates itself automatically." },
      { id: "state", name: "State", purpose: "behavioral", scope: "object", lesson: "05-08", page: 338, icon: "lock", at: [3, 5], intent: "When an object's internal state changes, let its behavior change with it, so completely that, seen from outside, the object seems to have switched to a different class." },
      { id: "strategy", name: "Strategy", purpose: "behavioral", scope: "object", lesson: "05-09", page: 349, icon: "branch", starter: true, at: [2, 5], intent: "When several algorithms do the same job, give each one its own class and a shared interface, so that one can stand in for another. The algorithm can then change on its own, without changing the clients that use it." },
      { id: "template-method", name: "Template Method", purpose: "behavioral", scope: "class", lesson: "05-10", page: 360, icon: "file", starter: true, at: [1, 5], intent: "Write the outline of an algorithm once, as one operation of a base class, and leave some of its steps for subclasses to supply. A subclass can then change what those steps do, but not the shape of the algorithm: which steps run, and in what order." },
      { id: "visitor", name: "Visitor", purpose: "behavioral", scope: "object", lesson: "05-11", page: 366, icon: "person", at: [3, 2], intent: "Take an operation that works on the elements of an object structure and make it an object of its own. A new operation is then a new class, and the classes of the elements it works on stay as they are." },
    ],
    references: [
      { from: "iterator", to: "memento", why: "saving state of iteration" },
      { from: "composite", to: "builder", why: "creating composites" },
      { from: "composite", to: "iterator", why: "enumerating children" },
      { from: "composite", to: "decorator", why: "adding responsibilities to objects" },
      { from: "composite", to: "flyweight", why: "sharing composites" },
      { from: "composite", to: "visitor", why: "adding operations" },
      { from: "command", to: "composite", why: "composed using" },
      { from: "command", to: "memento", why: "avoiding hysteresis" },
      { from: "visitor", to: "iterator", why: "defining traversals" },
      { from: "chain-of-responsibility", to: "composite", why: "defining the chain" },
      { from: "interpreter", to: "composite", why: "defining grammar" },
      { from: "interpreter", to: "flyweight", why: "sharing terminal symbols" },
      { from: "interpreter", to: "visitor", why: "adding operations" },
      { from: "decorator", to: "strategy", why: "changing skin versus guts", both: true },
      { from: "strategy", to: "flyweight", why: "sharing strategies" },
      { from: "state", to: "flyweight", why: "sharing states" },
      { from: "observer", to: "mediator", why: "complex dependency management" },
      { from: "template-method", to: "strategy", why: "defining algorithm's steps" },
      { from: "template-method", to: "factory-method", why: "often uses" },
      { from: "abstract-factory", to: "prototype", why: "configure factory dynamically" },
      { from: "abstract-factory", to: "factory-method", why: "implement using" },
      { from: "abstract-factory", to: "singleton", why: "single instance" },
      { from: "facade", to: "singleton", why: "single instance" },
    ],
    href: (pattern, base = "../") => `${base}${map.purposes[pattern.purpose].folder}/${pattern.lesson}-${pattern.id}.html`,
    byId: (id) => map.patterns.find((pattern) => pattern.id === id),
    ofPurpose: (purpose) => map.patterns.filter((pattern) => pattern.purpose === purpose),
    ofScope: (scope) => map.patterns.filter((pattern) => pattern.scope === scope || pattern.scope === "both"),
    graph: ({ base = "../", ...more } = {}) => ({
      cols: 3,
      nodes: map.patterns.map((pattern) => ({
        id: pattern.id, label: pattern.name, short: pattern.short, kind: map.purposes[pattern.purpose].kind, at: pattern.at,
        meta: `${pattern.purpose} · ${pattern.scope === "both" ? "class and object" : pattern.scope} scope${pattern.starter ? " · ★ starter set" : ""}`,
        info: pattern.intent.replace(/&/g, "&amp;").replace(/</g, "&lt;"),
        link: { href: map.href(pattern, base), label: `${pattern.lesson} ${pattern.name}` },
      })),
      edges: map.references.map((ref) => ({ from: ref.from, to: ref.to, both: ref.both, label: ref.why })),
      captions: [{ row: 9, label: "No arrows in the figure" }],
      legend: [...Object.values(map.purposes).map((info) => ({ kind: info.kind, label: info.label.toLowerCase() })), { kind: "message", label: 'A → B: A\'s "Related Patterns" names B' }],
      words: { out: "Refers to", in: "Referred to by", none: "No arrows in the book's figure." },
      hint: "Tap a pattern: its arrows light up, and its intent, its references and its lesson show here.",
      ...more,
    }),
  };
  if (G) G.patternMap = map;
  if (typeof module !== "undefined") module.exports = map;
})(typeof globalThis !== "undefined" ? globalThis : this);
