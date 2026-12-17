/* 06-02 History, Alexander and the pattern community: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in 06-03) can load it too.
   The page has no scene: the numbers 1 to 10 are the lesson's parts in reading order (the list under the picture).
   The screen lines: examples/06-02/dense-node (expected.txt, lines 7–10, shortened to fit a phone). */
GofLab.onePicture.define("06-02", {
  title: "Where the catalog came from: one thesis, four authors, an architect's idea, a community, and an invitation",
  label: "The catalog's history from Gamma's thesis in 1991 to the book; four renamings; why entries grew from under two to over ten pages; Alexander's pattern languages compared with the catalog; the community before and after the book; the invitation to use, criticize and write patterns; dense designs",
  page: "06-02-history-and-community.html",
  legend: { plumbing: "dated events, program output", client: "people", abstract: "patterns and catalogs", concrete: "real systems, a dense class", message: "feedback", fail: "what this history does not mean" },
  root: { gap: 22, items: [
    { label: "Spotting a pattern is easy; describing it for a newcomer is hard", n: 1, sub: "all four built systems and saw the patterns; the early entries reached only readers who had used them" },
    { label: "A brief history", n: 2, gap: 34, mid: { cols: 3, gap: 26 }, narrow: { dir: "col", gap: 24 }, items: [
      { id: "h1", label: "1991", kind: "plumbing", sub: "Gamma's thesis: about half the patterns" },
      { id: "h2", label: "OOPSLA '91", kind: "plumbing", sub: "a catalog of its own · Helm, then Vlissides" },
      { id: "h3", label: "OOPSLA '92", kind: "plumbing", sub: "Johnson · the set stable from end of 1992" },
      { id: "h4", label: "ECOOP '93", kind: "plumbing", sub: "90 pages too long; a summary accepted" },
      { id: "h5", label: "The book", kind: "abstract", icon: "doc", sub: "1994" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Four renamings", n: 3, kind: "abstract", sub: ["Wrapper → Decorator · Glue → Facade", "Solitaire → Singleton · Walker → Visitor"] },
      { label: "Learning to write them down", n: 4, kind: "abstract", sub: ["under 2 pages → over 10: example, code, trade-offs, implementations", "the problem first: what is easy to see, why is not"] },
    ] },
    { label: "Alexander's pattern language (1977) and the catalog", n: 5, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Alike", kind: "concrete", sub: ["found by observing existing systems", "a template · natural language · a rationale"] },
      { label: "Different", kind: "message", sub: ["classics: millennia of buildings / few programs", "an order to apply them / none", "the problem / the solution in detail", "complete buildings / no such claim"] },
      { label: "Taken from him", kind: "abstract", sub: "“forces”: trade-offs, so Applicability and Consequences" },
      { label: "Left out, on purpose", kind: "plumbing", sub: ["a formal representation", "a pattern language: this is a collection"] },
    ] },
    { label: "The community", cols: 3, narrow: { cols: 1 }, items: [
      { label: "Around the book", n: 6, kind: "client", icon: "user", sub: ["OOPSLA '91 workshop (Anderson) → first PLoP, August 1994", "before: Knuth, Graphics Gems, DSSA", "influences: Coplien, Beck, Coad", "after: PLoPD, POSA, PoEAA and more"] },
      { label: "Addresses", n: 7, kind: "plumbing", sub: ["then: Illinois e-mail and lists, the Patterns Home Page on hillside.net", "today: the Hillside Group still runs PLoP"] },
      { label: "Booch's Foreword", n: 8, kind: "client", sub: ["a line in computing history", "a language of patterns across domains", "used in the more successful projects"] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The invitation", n: 9, kind: "message", icon: "message", lines: ["Use the patterns and the vocabulary.", "Be a critical consumer: give feedback.", "Write your own, with someone to shape it."] },
      { label: "Dense designs: one Node, four roles", n: 10, kind: "concrete", icon: "tree",
        pre: ["Composite: 5 nodes", "Visitor: 5450 bytes", "Observer: 1 rename heard", "Prototype: a 5-node copy"] },
    ] },
    { label: "What this history does not mean", tone: "fail", lines: [
      "Not “23 and done”: the collection is unfinished.",
      "Not a pattern language, not a formal system.",
      "Not density for its own sake: four roles without a reason are just a large class.",
      "Book slip S37: the quote's citation key reads AIX+77; the bibliography has AIS+77.",
    ] },
  ] },
  links: [{ from: "h1", to: "h2", mid: false }, { from: "h2", to: "h3", mid: false }, { from: "h3", to: "h4", mid: false }, { from: "h4", to: "h5", mid: false }],
  flow: [
    "<b>The puzzle:</b> finding patterns is easy, describing them is hard.",
    "<b>History:</b> thesis → independent catalog → four authors → ECOOP '93 summary → book.",
    "<b>Renamings:</b> Wrapper, Glue, Solitaire, Walker.",
    "<b>Writing:</b> entries grew from under 2 pages to over 10, and the problem moved to the front.",
    "<b>Alexander:</b> four likenesses, four differences; forces taken, formalization left out; not a pattern language.",
    "<b>Patterns in software:</b> the workshop, PLoP, earlier catalogs, influences, the books that followed.",
    "<b>Contacts:</b> then university addresses; today the Hillside Group.",
    "<b>The Foreword:</b> why Booch puts the book on a line of computing history.",
    "<b>The invitation:</b> use, criticize, write your own.",
    "<b>A parting thought:</b> the best designs overlap many patterns in one place.",
  ],
});
