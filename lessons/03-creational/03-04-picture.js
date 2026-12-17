/* 03-04 Prototype: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (03-06, the last lesson of module 03) can load it too.
   This lesson has no scene: the numbers are the picture's own reading order (the list under it). */
GofLab.onePicture.define("03-04", {
  title: "Prototype: create objects by copying an example",
  label: "Prototype: a client holds a prototype object and calls clone(); concrete prototypes copy themselves; a manager keeps prototypes by name; a copy is shallow or deep; the clone is initialized afterwards",
  page: "03-04-prototype.html",
  legend: { client: "client: GraphicTool, the factory", abstract: "Prototype: declares clone()", concrete: "concrete prototypes", instance: "objects: a prototype, a clone", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "The problem", tone: "fail", n: 1, wrap: 40, lines: [
        "A framework tool cannot name the application's classes.",
        "Fix by subclassing: WholeNoteTool, HalfNoteTool, … one tool class per product." ] },
      { label: "The idea", n: 2, wrap: 40, lines: [
        "Give the tool an example object: its prototype.",
        "A click = prototype.clone(). No class name, no new." ] },
    ] },
    { id: "structure", label: "Structure", sub: "three roles", n: 3, gap: 70, narrow: { cols: 1, gap: 34 }, items: [
      { id: "client", label: "Client", sub: ["GraphicTool", "p = prototype.clone()"], kind: "client", icon: "client" },
      { id: "proto", label: "Prototype", sub: ["Graphic", "declares clone()"], kind: "abstract", icon: "interface" },
      { id: "concrete", label: "ConcretePrototype", sub: ["Staff, MusicalNote", "clone() returns a copy of itself"], kind: "concrete", icon: "copy" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "The palette run", n: 4, kind: "instance", wrap: 40, lines: [
        "click half note at x 2, line 5",
        "The clone: half note (2 beats) at x 2, line 5.",
        "The prototype after 2 clicks: still at x 0, line 0." ] },
      { label: "Prototype manager", n: 5, kind: "plumbing", icon: "registry", wrap: 40, sub: [
        "register(name, prototype) · unregister(name)",
        "create(\"C major chord\") clones by name",
        "new products at run time" ] },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, mid: { cols: 1 }, items: [
      { label: "Shallow, deep, save + load", n: 6, kind: "state", wrap: 34, lines: [
        "Shallow: the copy shares the gates. Prototype becomes [OR, AND].",
        "Deep: own gates. Prototype stays [XOR, AND].",
        "Save + load: a deep copy through half adder|XOR,AND." ] },
      { label: "Initialize after clone()", n: 7, kind: "state", wrap: 30, lines: [
        "clone() takes no parameters.",
        "Then set what differs: moveTo(x, line), Door::initialize(r1, r2)." ] },
      { label: "MazePrototypeFactory", n: 8, kind: "creation", icon: "factory", wrap: 32, sub: [
        "owns 4 prototypes: maze, wall, room, door",
        "makeWall() = prototypeWall.clone()",
        "BombedWall's clone comes back as a Wall" ] },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Across languages", n: 9, wrap: 44, lines: [
        "C++: unique_ptr<Base> clone() const + a protected copy constructor.",
        "Java: copy constructors, not Cloneable.",
        "JS: a clone() method; structuredClone drops the class.",
        "JS prototype chain = delegation (sharing), not copying." ] },
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        "A shallow copy of a prototype with parts: one clone's change ruins the prototype.",
        "Every class must implement clone(): hard with circular references or parts that cannot be copied.",
        "Parameters on clone() end the uniform interface." ] },
    ] },
  ] },
  links: [
    { from: "client", to: "proto", label: "clone()", kind: "message" },
    { from: "concrete", to: "proto", label: "is a", narrow: { label: "is a" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> The framework's tool cannot name your classes; a tool subclass per product doubles the hierarchy." },
    { tag: "fix", html: "<b>The idea.</b> The tool holds a prototype object and asks it for a copy." },
    "<b>Structure.</b> Client → <code>Prototype.clone()</code>; each ConcretePrototype copies itself.",
    "<b>The palette.</b> A half-note clone lands at x 2, line 5; the prototype stays at x 0, line 0.",
    "<b>Manager.</b> A registry of prototypes by name: <code>create(\"C major chord\")</code>.",
    "<b>Copying.</b> Shallow shares the parts, deep copies them; save + load is one way to copy deep.",
    "<b>Initialize.</b> Values that differ are set after cloning, not through <code>clone()</code>'s parameters.",
    "<b>Maze.</b> One factory class with four prototypes replaces a factory subclass per kind of maze.",
    "<b>Languages.</b> <code>unique_ptr</code> clone in C++, copy constructors in Java, a <code>clone()</code> method in JS.",
  ],
});
