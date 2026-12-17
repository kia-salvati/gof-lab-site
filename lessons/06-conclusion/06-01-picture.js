/* 06-01 What to expect from design patterns: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in 06-03) can load it too.
   The page has no scene: the numbers 1 to 8 are the lesson's parts in reading order (the list under the picture).
   The screen lines: examples/06-01/report-refactor (expected.txt, lines 14–17). */
GofLab.onePicture.define("06-01", {
  title: "What to expect from patterns: a name to say, a name to read, a reason to decide, a shape to refactor toward",
  label: "The objection that the book holds nothing new and the authors' answer; the four things patterns change: a common vocabulary, a documentation and learning aid, the missing part of design methods, a target for refactoring; Foote's loop of prototyping, expansion and consolidation; the report refactoring that prints the same lines before and after",
  page: "06-01-what-to-expect.html",
  legend: { abstract: "a pattern: a name and a definition", message: "design talk", client: "a reader of the design", plumbing: "methods, phases, program output", concrete: "consolidated code", fail: "what patterns do not promise" },
  root: { gap: 22, items: [
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The objection", n: 1, sub: ["no new algorithm or technique", "no rigorous method, no new theory", "“it only documents existing designs”"] },
      { label: "The answer", n: 2, kind: "abstract", icon: "interface", sub: ["standard names and definitions", "study the patterns, then improve them", "a start: a movement that records what practitioners know"] },
    ] },
    { label: "Four things patterns change", cols: 2, narrow: { cols: 1 }, items: [
      { label: "A common vocabulary", n: 3, kind: "message", icon: "message", sub: ["experts think in plans and idioms, not syntax", "“Let's use an Observer here”"] },
      { label: "A reading and learning aid", n: 4, kind: "client", icon: "client", sub: ["name the pattern: no reverse-engineering", "a novice acts more like an expert", "the authors: class names, teaching, a design as a sequence of patterns"] },
      { label: "The missing part of methods", n: 5, kind: "plumbing", icon: "tool", sub: ["notation and rules record what; patterns record why", "analysis model → implementation model: objects no analysis had", "methods also need analysis, UI and performance patterns"] },
      { label: "A target for refactoring", n: 7, kind: "concrete", icon: "target", sub: ["used early: one refactoring fewer", "noticed late: it shows what to change the design into"] },
    ] },
    { label: "Foote's lifecycle: the loop cannot be avoided", gap: 44, mid: { gap: 30 }, narrow: { dir: "col", gap: 26 }, items: [
      { id: "proto", label: "Prototyping", n: 6, kind: "plumbing", sub: "hierarchies mirror the domain · white-box reuse" },
      { id: "expand", label: "Expansion", kind: "plumbing", sub: "more classes and operations, until “arthritic”" },
      { id: "consol", label: "Consolidation", kind: "concrete", sub: "refactoring · frameworks · black-box reuse" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "4 subclasses → Report + Format", n: 8, kind: "plumbing", icon: "terminal",
        pre: ["  text          same", "  text + total  same", "  csv           same", "  csv + total   same"] },
      { label: "What patterns do not promise", tone: "fail", wrap: 40, lines: [
        "Not a design method: no order of steps.",
        "Not new technology: the value is the name, the reasons, the trade-offs.",
        "Not a goal: a pattern applied “in case” is over-use (06-03).",
        "Not the code: check that the “Observer” really detaches.",
      ] },
    ] },
  ] },
  links: [{ from: "proto", to: "expand" }, { from: "expand", to: "consol", both: true }],
  flow: [
    "<b>The objection:</b> nothing in the book is new.",
    "<b>The answer:</b> named and defined, the designs can be studied, improved and added to.",
    "<b>Vocabulary:</b> pattern names raise the level of design talk.",
    "<b>Documentation:</b> a design described by its patterns needs no reverse-engineering.",
    "<b>Methods:</b> they record what was decided; patterns add why, and bridge analysis to implementation.",
    "<b>Foote's phases:</b> prototyping → expansion → consolidation → expansion again.",
    "<b>Targets:</b> patterns are the structures consolidation produces.",
    "<b>A refactoring keeps behavior:</b> all four report combinations print the same lines.",
  ],
});
