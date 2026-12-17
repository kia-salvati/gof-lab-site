/* 01-01 What is a design pattern: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 01-06) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("01-01", {
  title: "A design pattern: design experience, written down and named",
  label: "Design déjà vu; Alexander's definition; the four elements; one core in two programs; the level of a pattern; how the language shapes patterns; what a pattern is not; how the book is built",
  page: "01-01-what-is-a-pattern.html",
  legend: { client: "the designer / the context", abstract: "the pattern (abstract)", concrete: "one program that uses it", plumbing: "smaller or larger than a pattern", fail: "what a pattern is not" },
  root: { gap: 22, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { id: "dejavu", label: "Design déjà vu", n: 1, gap: 40, flex: 2, narrow: { cols: 1, gap: 30 }, items: [
        { id: "novice", label: "Novice", sub: "starts from zero, falls back on old habits", kind: "client", icon: "client" },
        { id: "expert", label: "Expert", sub: "reuses what worked; nobody wrote it down", kind: "client", icon: "client" },
      ] },
      { label: "Alexander (1977)", n: 2, wrap: 36, lines: [
        "A problem that occurs over and over + the core of its solution.",
        "Reused a million times, never the same way twice.",
        "The book: objects and interfaces instead of walls and doors.",
      ] },
    ] },
    { id: "four", label: "Four essential elements", n: 3, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "1 Name", sub: "a handle; design vocabulary", kind: "abstract", icon: "interface" },
      { label: "2 Problem", sub: "when to apply it", kind: "plumbing", icon: "search" },
      { label: "3 Solution", sub: "roles and collaborations: a template, not code", kind: "concrete", icon: "concrete" },
      { label: "4 Consequences", sub: "results and trade-offs", kind: "state", icon: "data" },
    ] },
    { id: "core", label: "One core, two programs", sub: "every name differs, every arrow is the same", n: 4, gap: 50, narrow: { cols: 1, gap: 30 }, items: [
      { id: "checkout", label: "Checkout", sub: "holds a ShippingRule: FlatRate, FreeOverFifty", kind: "concrete", icon: "concrete" },
      { id: "strategy", label: "Strategy", sub: "a context delegates one decision to a replaceable object", kind: "abstract", icon: "interface" },
      { id: "enemy", label: "Enemy", sub: "holds a Movement: Patrol, Chase", kind: "concrete", icon: "concrete" },
    ] },
    { id: "level", label: "The level of a pattern", n: 5, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Reusable class", sub: "linked list, hash table: reuse as is", kind: "plumbing", icon: "runtime" },
      { label: "Design pattern", sub: "classes and objects that talk, tailored each time", kind: "abstract", icon: "interface" },
      { label: "Framework", sub: "a whole application's design: too big, too specific", kind: "plumbing", icon: "layers" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "The language shapes the patterns", n: 6, wrap: 46, lines: [
        "C, Pascal: \"Inheritance\" would itself be a pattern.",
        "CLOS multi-methods: less need for Visitor.",
        "Today: lambdas, for-each and generators absorb some patterns.",
      ] },
      { label: "What a pattern is NOT", n: 7, tone: "fail", wrap: 44, lines: [
        "Not code to paste: a template of roles.",
        "Not a goal: each one adds indirection.",
        "Not new or clever: used in real systems first.",
        "Not a library: reused as a design.",
      ] },
    ] },
    { label: "The book", n: 8, wrap: 90, lines: [
      "Part 1 (chapters 1–2): what patterns are, and the Lexi case study.",
      "Part 2 (chapters 3–5): the catalog: creational, structural, behavioral.",
      "A reference: expect the second read to click.",
    ] },
  ] },
  links: [
    { from: "checkout", to: "strategy", label: "uses" },
    { from: "enemy", to: "strategy", label: "uses" },
  ],
  flow: [
    "<b>Déjà vu.</b> Experts reuse solutions that worked; the experience was rarely written down.",
    "<b>Alexander.</b> A recurring problem and the core of its solution.",
    "<b>Four elements.</b> Name, problem, solution, consequences.",
    "<b>One core, two programs.</b> A checkout and an enemy are both Strategy.",
    "<b>Level.</b> Bigger than a reusable class, smaller than a framework.",
    "<b>Language.</b> Which patterns you must write depends on the language.",
    { tag: "problem", html: "<b>Not for.</b> Not code, not a goal, not new, not a library." },
    "<b>The book.</b> Two parts; a reference to return to.",
  ],
});
