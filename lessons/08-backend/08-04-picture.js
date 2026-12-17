/* 08-04 Null Object and Optional: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 7 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/08-04 (null-object, optional). */
GofLab.onePicture.define("08-04", {
  title: "Null Object and Optional: null stops at the edge",
  label: "Null checks in every method and one forgotten check that crashes; a null object with the same interface and neutral answers; converting at the edge; the run after; Optional and optional chaining for lookups; how to choose; the family of the pattern",
  page: "08-04-null-object.html",
  legend: { client: "the client", abstract: "the interface", concrete: "a real implementation", plumbing: "the Null Object", state: "maybe a value: Optional", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 60, narrow: { cols: 1, gap: 30 }, items: [
      { id: "client", label: "Checkout", sub: ["total, receipt", "no checks"], kind: "client", icon: "client" },
      { id: "role", label: "DiscountPolicy · AuditLog", n: 2, kind: "abstract", cols: 2, narrow: { cols: 1 }, items: [
        { label: "Real", sub: ["PercentOff(10)", "PrintingAuditLog"], kind: "concrete", wrap: 22 },
        { label: "Null object", sub: ["NoDiscount: apply(p) = p", "NullAuditLog: write nothing", "one shared instance each"], kind: "plumbing", wrap: 30 },
      ] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Convert at the edge", n: 3, wrap: 46, lines: ["Where “absent” comes in: requireNonNullElse, ??, a default parameter.", "Inside, every field holds an object."] },
      { label: "The run after", n: 4, kind: "plumbing", pre: ["guest total: 100", "guest receipt: guest: no discount"] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Optional for lookups", n: 5, kind: "state", wrap: 46, lines: ["Java: find(id).flatMap(address).map(city).orElse(\"unknown\")", "JavaScript: find(id)?.address?.city ?? \"unknown\"", "?? keeps Ben's real 0; orElseThrow when it must exist."] },
      { label: "Choose", n: 6, wrap: 46, lines: ["One meaning of “nothing”: a Null Object.", "The caller decides: Optional.", "It must exist: an exception."] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "“No value” means none: checks 1 and 2 in total; check 3 forgotten in receipt." },
        "The guest's receipt crashes: no discount policy.",
        "A Null Object that hides an absence the caller needed to know about.",
      ] },
      { label: "Family", n: 7, kind: "plumbing", wrap: 46, lines: ["The book's NullIterator (pp. 82, 192, 295).", "Woolf's paper; Fowler's Special Case.", "A do-nothing Strategy or State; not a Proxy.", "Collections.emptyList, nullOutputStream, no-op loggers."] },
    ] },
  ] },
  links: [{ from: "client", to: "role", label: "calls, no checks", kind: "message", narrow: { label: "" } }],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> <code>null</code> means “none”, every use checks, and one forgotten check crashes." },
    { tag: "fix", html: "<b>The null object.</b> The same interface, neutral answers, one shared instance." },
    "<b>The edge.</b> Turn “absent” into the null object once, where it enters.",
    "<b>The run after.</b> No checks, no crash: <code>guest receipt: guest: no discount</code>.",
    "<b>Optional.</b> For lookups, the return type says “maybe nothing” and the chain stops by itself.",
    "<b>Choose.</b> Null object (one meaning), Optional (the caller decides), exception (a bug).",
    "<b>Family.</b> The book's NullIterator, Woolf, Fowler's Special Case, Strategy, State, Proxy.",
  ],
});
