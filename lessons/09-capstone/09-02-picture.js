/* 09-02 Pattern hunt in a real codebase: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (on the same page: 09-02 is the module's last lesson) can load it too.
   The page has no scene: the numbers 1 to 8 are the lesson's parts in reading order (the list under the picture).
   Box colors of the finds = their verdict, as in the page's color key and the tour map: green textbook, pink adapted, gray only resembles it.
   Every name and verdict is the page's (checked there against Godot 4.8-stable and Spring Framework 7.0.11). */
GofLab.onePicture.define("09-02", {
  title: "Pattern hunt: five steps, one test, 15 finds in two codebases, five false friends",
  label: "The hunt in five steps: a problem, names as clues, who holds whom, what varies, one call. The test against the book and its three verdicts. Eight finds in Godot 4.8 and seven in Spring 7.0.11, colored by verdict. Signals and events side by side. Five false friends. Three groups of patterns that need each other. The rules for writing a find up",
  page: "09-02-pattern-hunt.html",
  legend: { client: "you, the hunter", abstract: "the book: its roles are the checklist", concrete: "verdict: textbook", state: "verdict: adapted", plumbing: "verdict: only resembles it · not the pattern · surroundings", message: "a delegated call; one pattern needs the next", fail: "how a hunt goes wrong" },
  root: { gap: 22, items: [
    { label: "Hunt: five steps", n: 1, gap: 34, mid: { cols: 3, gap: 26 }, narrow: { dir: "col", gap: 24 }, items: [
      { id: "h1", label: "A problem", kind: "client", icon: "user", sub: "leads to one folder" },
      { id: "h2", label: "Names", kind: "plumbing", icon: "search", sub: "clues, not proof" },
      { id: "h3", label: "Who holds whom", kind: "plumbing", icon: "layers", sub: "the structure" },
      { id: "h4", label: "What varies", kind: "plumbing", icon: "switch", sub: "what the pattern hides" },
      { id: "h5", label: "One call", kind: "message", icon: "message", sub: "the line that delegates" },
    ] },
    { label: "Test: the book is the checklist", n: 2, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "Fill in the roles", kind: "abstract", icon: "doc", sub: ["intent · participants · relations", "real variation · counter-evidence"] },
      { label: "Textbook", kind: "concrete", sub: "the book's roles and relations" },
      { label: "Adapted", kind: "state", sub: "same intent, changed structure" },
      { label: "Only resembles it", kind: "plumbing", sub: "another structure or intent" },
    ] },
    { label: "Godot 4.8 · C++", n: 3, cols: 4, narrow: { cols: 2 }, items: [
      { label: "G1 Observer", kind: "state", sub: "signals" },
      { label: "G2 Command", kind: "state", sub: "UndoRedo" },
      { label: "G3 Flyweight", kind: "state", sub: "StringName" },
      { label: "G4 Composite", kind: "state", sub: "the Node tree" },
      { id: "g5", label: "G5 Proxy", kind: "concrete", sub: "PhysicsServer2DWrapMT" },
      { id: "g6", label: "G6 Command", kind: "concrete", sub: "CommandQueueMT" },
      { label: "G7 Strategy", kind: "state", sub: "resource loaders" },
      { label: "G8 Singleton", kind: "state", sub: "RenderingServer" },
    ] },
    { label: "Spring 7.0.11 · Java", n: 4, cols: 4, mid: { cols: 3 }, narrow: { cols: 2 }, items: [
      { label: "S1 Factory Method", kind: "state", sub: "createBean" },
      { label: "S2 Proxy", kind: "state", sub: "JdkDynamicAopProxy" },
      { label: "S3 Chain of Resp.", kind: "state", sub: "proceed()" },
      { label: "S4 Observer", kind: "state", sub: "application events" },
      { label: "S5 Adapter", kind: "state", sub: "HandlerAdapter" },
      { label: "S6 Template Method", kind: "concrete", sub: "AbstractHandlerMapping" },
      { label: "S7 JdbcTemplate", kind: "plumbing", sub: "a Strategy, not Template Method" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Events, side by side", n: 5, cols: 2, items: [
        { label: "Godot signal", kind: "state", sub: ["list in each sender", "chosen by signal name"] },
        { label: "Spring event", kind: "state", sub: ["one multicaster per context", "chosen by event type"] },
      ] },
      { label: "How a hunt goes wrong", tone: "fail", wrap: 46, lines: [
        "Names that are missing: no class is called Command.",
        "Names that mislead: a Visitor that is none.",
        "Wishful thinking: everything looks like Strategy.",
        "Scoring: more patterns are not better code.",
      ] },
    ] },
    { label: "Five false friends: the name is not the pattern", n: 6, cols: 5, mid: { cols: 3 }, narrow: { cols: 1 }, items: [
      { label: "JavaScriptBridge", kind: "plumbing", sub: "not Bridge: one class, no implementor" },
      { label: "InstancePlaceholder", kind: "plumbing", sub: "not Proxy: it does not forward" },
      { label: "BeanDefinitionVisitor", kind: "plumbing", sub: "not Visitor: no accept" },
      { label: "“prototype” scope", kind: "plumbing", sub: "not Prototype: a constructor call" },
      { label: "“singleton” scope", kind: "plumbing", sub: "not Singleton: a map entry" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Patterns come in groups", n: 7, kind: "message", lines: [
        "Godot physics call: Proxy (G5) → Command (G6) → queue",
        "Spring bean: Factory Method (S1) → Proxy (S2) → chain (S3)",
        "Spring web request: Template Method (S6) → Adapter (S5)",
      ] },
      { label: "Write it up", n: 8, kind: "abstract", icon: "doc", wrap: 46, lines: [
        "The problem first, before any class name.",
        "Role → class → line, at a fixed release.",
        "A verdict, and one difference from the book.",
        "At least one cost.",
        "Two known uses, or “I found only one”.",
      ] },
    ] },
  ] },
  links: [{ from: "h1", to: "h2", mid: false }, { from: "h2", to: "h3", mid: false }, { from: "h3", to: "h4", mid: false }, { from: "h4", to: "h5", mid: false },
    { from: "g5", to: "g6", kind: "message" }],
  flow: [
    "<b>Hunt:</b> a problem → names as clues → who holds whom → what varies → follow one call.",
    "<b>Test:</b> fill in the book's participants with classes and lines, then give a verdict: textbook, adapted, only resembles it.",
    "<b>Godot:</b> eight finds in C++; two are textbook, and one of them (G5) pushes the other (G6).",
    "<b>Spring:</b> seven finds in Java; one is textbook (S6), five are adapted, and <code>JdbcTemplate</code> is a Strategy.",
    "<b>Side by side:</b> both chose Observer; Godot keeps the list in each sender, Spring in one multicaster.",
    "<b>False friends:</b> five names that promise a pattern the code does not contain.",
    "<b>Groups:</b> each pattern solves what the previous one left open.",
    "<b>Write it up:</b> problem, roles with lines, verdict, cost, known uses.",
  ],
});
