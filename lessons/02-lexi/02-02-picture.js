/* 02-02 Lexi 2, formatting: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 02-08) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("02-02", {
  title: "Lexi 2: the composition knows what and when, the compositor knows how",
  label: "Representation is not formatting; two trade-offs; a Composition owns one Compositor with three concrete compositors; the same text under simple and tex; swapping at run time; the open question of character codes",
  page: "02-02-formatting.html",
  legend: { abstract: "the strategy type: Compositor", concrete: "concrete classes", instance: "live objects", state: "data: line sizes, trade-offs", creation: "rows built from the answer", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Representation is not formatting", n: 1, wrap: 42, lines: [
        "Unformatted: 63 glyphs in one sequence, no rows.",
        "Formatted: the same glyphs in 5 rows.",
        "Who decides where the lines break?",
      ] },
      { label: "Trade-offs", n: 2, kind: "state", wrap: 40, lines: [
        "Quality vs speed.",
        "Speed vs storage.",
        "The right choice can change while the user works.",
      ] },
    ] },
    { id: "split", label: "Structure here, algorithms there", n: 3, gap: 60, narrow: { cols: 1, gap: 34 }, items: [
      { id: "comp", label: "Composition", sub: ["context · a Glyph", "content + line width", "builds one Row per line"], kind: "concrete", icon: "text" },
      { id: "strategy", label: "Compositor", sub: ["strategy", "compose(glyphs, lineWidth)", "→ LineSizes"], kind: "abstract", icon: "interface" },
      { id: "kinds", label: "Three compositors", sub: ["Simple: greedy", "TeX: least ragged", "Array: N per line"], kind: "concrete", icon: "concrete" },
    ] },
    { label: "Same text, width 16", n: 4, cols: 2, gap: 22, narrow: { cols: 1 }, items: [
      { label: "simple", sub: ["17 14 11 15 6", "Lexi breaks text / into lines. A / compositor / object decides / where."], kind: "state", wrap: 36 },
      { label: "tex", sub: ["17 12 13 15 6", "Lexi breaks text / into lines. / A compositor / object decides / where."], kind: "state", wrap: 36 },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Swap at run time", n: 5, kind: "creation", wrap: 42, lines: [
        "setCompositor(tex): the old compositor is destroyed.",
        "Take the glyphs out, ask, check (63 placed), build 5 new Rows.",
      ] },
      { label: "Still open", n: 6, wrap: 40, lines: [
        "A compositor needs character codes; Glyph has no operation for that (footnote 7).",
        "The clean answer: Visitor, lesson 02-08.",
      ] },
    ] },
    { label: "What breaks", tone: "fail", wrap: 92, lines: [
      "format() with a switch over the algorithms inside the glyph class: a new algorithm edits the class, no algorithm can be tested alone, and run-time choice is limited to the cases already there.",
    ] },
  ] },
  links: [
    { from: "comp", to: "strategy", kind: "message", label: "owns 1" },
    { from: "kinds", to: "strategy", kind: "plumbing", label: "is a" },
  ],
  flow: [
    "<b>Two jobs.</b> Storing a structure does not say how to arrive at a formatted one.",
    "<b>Trade-offs.</b> Quality, speed, storage: not all known at compile time.",
    "<b>The split.</b> Composition (context) owns one Compositor (strategy).",
    "<b>Two answers.</b> Simple and TeX break the same 63 glyphs differently.",
    "<b>Run time.</b> <code>setCompositor</code> swaps the algorithm and reformats.",
    "<b>Later.</b> Character codes without a new Glyph operation: Visitor.",
  ],
});
