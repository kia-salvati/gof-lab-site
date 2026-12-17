/* 06-03 Over-use, anti-patterns, and patterns that became language features: the lesson in one picture.
   Format: ONE PICTURE in assets/lab.js. Its own file, so the module's cheat sheet (on the same page) can load it like the others.
   The page has no scene: the numbers 1 to 7 are the lesson's parts in reading order (the list under the picture).
   The counts: the two C++ files of examples/06-03 (23 and 8 class / struct definitions, 237 and 131 lines, the same 16 output lines). */
GofLab.onePicture.define("06-03", {
  title: "Keep the idea, drop the scaffolding, and apply neither “in case”",
  label: "The order desk with 23 types in 237 lines and with 8 types in 131 lines, same output; five over-use themes; four anti-patterns; Norvig's count of 16 of 23; the patterns that became language features in C++, Java and JavaScript; what the features do not replace; what still holds",
  page: "06-03-overuse-and-language-features.html",
  legend: { abstract: "a pattern's scaffolding: interfaces and classes", plumbing: "a language feature", message: "a function passed", concrete: "what still holds", fail: "over-use and anti-patterns" },
  root: { gap: 22, items: [
    { label: "One order desk, eight patterns, written twice", n: 1, gap: 44, narrow: { dir: "col", gap: 26 }, items: [
      { id: "before", label: "The book's way", kind: "abstract", icon: "layers", sub: ["23 types · 237 lines of C++", "a class per role"] },
      { id: "after", label: "Today's C++", kind: "plumbing", icon: "bolt", sub: ["8 types · 131 lines", "lambdas, a view, a variant, a copy, a local static"] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Five ways to over-use", n: 2, tone: "fail", lines: [
        "“In case”: speculative generality.",
        "One object knows everything.",
        "Hidden flow.",
        "Shared mutable state.",
        "Layers that add nothing.",
      ] },
      { label: "Anti-patterns: they only look like solutions", n: 3, tone: "fail", lines: [
        "Koenig, 1995: the word.",
        "The Blob (God Object), Lava Flow, Golden Hammer (AntiPatterns, 1998).",
        "“Singletonitis” → Inline Singleton, pass the object in.",
      ] },
    ] },
    { label: "Patterns that became language features", n: [4, 5], sub: "Norvig, 1996: 16 of 23 invisible or simpler in Lisp / Dylan", cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "Strategy", kind: "message", sub: "a lambda, a function" },
      { label: "Command", kind: "message", sub: "a closure, a Runnable" },
      { label: "Template Method", kind: "message", sub: "a function that takes a function" },
      { label: "Factory Method", kind: "message", sub: "Supplier, constructor reference, the class itself" },
      { label: "Iterator", kind: "plumbing", sub: "range-for, views, for...of, generators" },
      { label: "Observer", kind: "plumbing", sub: "std::function lists, EventTarget; Observable deprecated since Java 9" },
      { label: "Visitor", kind: "plumbing", sub: "variant + visit; sealed + switch; JS: an unchecked switch" },
      { label: "Prototype", kind: "plumbing", sub: "copy constructors, structuredClone" },
      { label: "Singleton", kind: "plumbing", sub: "local static, enum, module" },
      { label: "Proxy", kind: "plumbing", sub: "Proxy in JS, reflect.Proxy in Java" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What the features don't replace", n: 6, kind: "abstract", lines: [
        "Command: undo, logging, replay need an object.",
        "Observer: handles and lifetimes.",
        "Visitor: open sets of element classes.",
        "Singleton: it is still a global.",
      ] },
      { label: "Criticism, and what still holds", n: 7, kind: "concrete", lines: [
        "Norvig 1996, Graham 2002: patterns as missing language features.",
        "It targets scaffolding and over-use, not the problems.",
        "Program to an interface. Favor composition. Keep the vocabulary.",
      ] },
    ] },
  ] },
  links: [{ from: "before", to: "after", label: "same 16 lines", narrow: { label: "same output" } }],
  flow: [
    "<b>The desk:</b> 23 types in 237 lines, or 8 in 131, for the same 16 lines of output.",
    "<b>Over-use:</b> the 🚫 lists of 23 lessons repeat five mistakes.",
    "<b>Anti-patterns:</b> wrong answers that recur; ours each end with a way out.",
    "<b>Norvig's count:</b> 16 of 23, thanks to first-class types and functions, macros, method combination, multimethods, modules.",
    "<b>The feature table:</b> ten patterns in C++, Java and JavaScript today.",
    "<b>What stays:</b> the pattern's idea and its Consequences.",
    "<b>Criticism since 1994,</b> and the two principles that outlive it.",
  ],
});
