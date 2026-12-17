/* 03-05 Singleton: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (03-06, the last lesson of module 03) can load it too.
   This lesson has no scene: the numbers are the picture's own reading order (the list under it). */
GofLab.onePicture.define("03-05", {
  title: "Singleton: one instance, one well-known way to reach it",
  label: "Singleton: a class hides its constructor and hands out its only instance through a static instance() operation; the first call creates it; the cost is a hidden dependency, fixed by injection",
  page: "03-05-singleton.html",
  legend: { client: "clients: the callers", concrete: "the Singleton class", instance: "the one object", creation: "creation: first call only", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "The problem: a global variable", tone: "fail", n: 1, wrap: 40, lines: [
        "Everyone can reach theSpooler. Nobody is stopped from making another.",
        "spoolers created: 2" ] },
      { label: "The first call creates", n: 3, kind: "creation", wrap: 40, lines: [
        "report: instance() creates spooler #1. jobs waiting: 1",
        "photo: instance() returns the same one. jobs waiting: 2",
        "spoolers created: 1 · same object: true" ] },
    ] },
    { id: "row", plain: true, gap: 90, narrow: { cols: 1, gap: 36 }, items: [
      { id: "client", label: "Client", sub: ["only through instance()", "no variable, no new"], kind: "client", icon: "client" },
      { id: "cls", label: "Singleton", sub: ["static instance()", "hidden constructor", "holds its only instance"], kind: "concrete", icon: "lock", n: 2 },
      { id: "sub", label: "Subclass", sub: ["MazeFactory::instance()", "is a BombedMazeFactory"], kind: "concrete", icon: "factory", optional: true, n: 7 },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, mid: { cols: 1 }, items: [
      { label: "Three C++ ways", n: 4, wrap: 34, lines: [
        "Static pointer + if: lazy, not thread-safe.",
        "Global object: before main, order unknown across files.",
        "Magic static: lazy, once, thread-safe since C++11." ] },
      { label: "Java and JavaScript", n: 5, wrap: 32, lines: [
        "Java: an enum with one constant, or a holder class.",
        "JS: a module that exports one object, not its class." ] },
      { label: "Which subclass?", n: 6, wrap: 32, lines: [
        "An if-chain in instance().",
        "At link time.",
        "A registry of singletons, by name." ] },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "The cost", tone: "fail", n: 8, wrap: 42, lines: [
        "A hidden dependency: no signature shows it.",
        "Tests share state: score 20 (expected 10) FAIL.",
        "Hard to replace; lifetime and locking are yours." ] },
      { label: "The fix: inject it", n: 9, wrap: 42, lines: [
        "Game(ScoreBoard scores): the dependency is in the constructor.",
        "The startup code still shares ONE board: score 20.",
        "A DI container's singleton scope is this wiring." ] },
    ] },
  ] },
  links: [
    { from: "client", to: "cls", label: "instance()", kind: "message" },
    { from: "sub", to: "cls", label: "is a", dashed: true },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> A global variable is reachable, not unique: <code>spoolers created: 2</code>." },
    { tag: "fix", html: "<b>The class.</b> A hidden constructor and a static <code>instance()</code>: <code>spoolers created: 1</code>." },
    "<b>In time.</b> The first call creates the object; every later call returns the same one.",
    "<b>C++.</b> The book's pointer is not thread-safe, a global has no defined order, a function-local static is built once.",
    "<b>Java, JS.</b> An enum or a holder class; a module that exports one object.",
    "<b>Subclassing.</b> The choice is made in <code>instance()</code>, at link time, or through a registry.",
    "<b>Sample.</b> <code>MazeFactory::instance()</code> returns a <code>BombedMazeFactory</code>; clients do not know.",
    { tag: "problem", html: "<b>The cost.</b> Hidden dependencies, and tests that leak state into each other." },
    { tag: "fix", html: "<b>Inject.</b> Pass the object in; let the startup code decide to share one." },
  ],
});
