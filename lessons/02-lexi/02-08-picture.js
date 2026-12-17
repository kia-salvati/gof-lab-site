/* 02-08 Lexi 8, analysis: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in this same lesson) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("02-08", {
  title: "Lexi 8: the glyph tells the visitor what it is",
  label: "Traversal against actions; the two rejected designs; CheckMe; Visitor and accept; the discretionary glyph; which hierarchy changes most; and the eight patterns of the case study",
  page: "02-08-analysis.html",
  legend: { client: "the driver loop", abstract: "abstract types: Visitor, Glyph", concrete: "concrete visitors and glyphs", message: "the two calls: accept, visit…", creation: "the Discretionary glyph", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Traversal ≠ action", n: 1, wrap: 42, lines: [
        "Iterators walk (02-07); an analysis object rides along and accumulates.",
        "One preorder walk serves spelling, hyphenation, search, word count.",
      ] },
      { label: "Rejected", n: 2, tone: "fail", wrap: 42, lines: [
        "An operation per analysis in Glyph: its interface grows forever.",
        "dynamic_cast chains: edited whenever a glyph class is added.",
      ] },
    ] },
    { label: "Two calls instead of a cast", dir: "col", gap: 34, items: [
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "Driver loop", sub: "glyph->accept(visitor)", kind: "client" },
        { id: "glyph", label: "Glyph", sub: ["accept(Visitor&)", "book step 1: CheckMe"], kind: "abstract", n: 3 },
        { label: "Glyph classes", sub: ["Character, Rectangle, Row", "Discretionary"], kind: "concrete" },
      ] },
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "State", sub: ["currentWord", "misspellings: chek"], kind: "state" },
        { id: "visitor", label: "Visitor", sub: ["visitCharacter, visitRow, …", "empty defaults"], kind: "abstract", icon: "eye", n: 4 },
        { label: "Concrete visitors", sub: ["Spelling, Hyphenation", "WordCount, GlyphFacts"], kind: "concrete" },
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Discretionary", n: 5, kind: "creation", wrap: 42, lines: [
        "A possible hyphenation point: win|dows.",
        "Last in its row: a hyphen. Anywhere else: nothing.",
        "The compositor may end a line there: pattern in win-",
      ] },
      { label: "Which hierarchy changes most?", n: 6, wrap: 42, lines: [
        "New analysis: one new visitor, no glyph changes.",
        "New glyph class: visitFoo in Visitor and its subclasses.",
        "Visitor (lesson 05-11) fits stable elements.",
      ] },
    ] },
    { label: "The case study: encapsulate the concept that varies", n: 7, cols: 4, gap: 10, narrow: { cols: 2 }, items: [
      { label: "Composite", sub: "structure: Glyph", kind: "concrete" },
      { label: "Strategy", sub: "algorithm: Compositor", kind: "concrete" },
      { label: "Decorator", sub: "embellishment: MonoGlyph", kind: "concrete" },
      { label: "Abstract Factory", sub: "creation: GUIFactory", kind: "concrete" },
      { label: "Bridge", sub: "implementation: WindowImp", kind: "concrete" },
      { label: "Command", sub: "request: Command", kind: "concrete" },
      { label: "Iterator", sub: "traversal: Iterator", kind: "concrete" },
      { label: "Visitor", sub: "analysis: Visitor", kind: "concrete" },
    ] },
  ] },
  links: [{ from: "glyph", to: "visitor", kind: "message", label: "visit…(*this)" }],
  flow: [
    "<b>Traversal ≠ action.</b> The iterator carries an analysis object.",
    { tag: "problem", html: "<b>Rejected.</b> Analyses inside Glyph; cast chains." },
    "<b>accept.</b> The glyph is handed the visitor (the book's first step: <code>CheckMe</code>).",
    "<b>visit….</b> It calls the operation named after its own class.",
    "<b>Discretionary.</b> A hyphen only at the end of a line.",
    "<b>The question.</b> Which hierarchy changes most often?",
    "<b>Eight patterns.</b> Each encapsulates what varies.",
  ],
});
