/* 02-07 Lexi 7, traversal: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 02-08) can load it too. The numbers are the picture's own reading order
   (the page's scene "preorder" has its own nine steps, so the picture does not link to it). */
GofLab.onePicture.define("02-07", {
  title: "Lexi 7: the structure hands out a walker",
  label: "The problem of text scattered over a tree; different structures and orders; the rejected traversal inside Glyph; the Iterator interface and createIterator; the preorder iterator's stack; the benefits; today's language features; the Iterator pattern",
  page: "02-07-traversal.html",
  legend: { client: "the client: an analysis", abstract: "abstract types: Iterator, Glyph", concrete: "concrete iterators", instance: "live objects: the stack of iterators", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "The problem", n: 1, wrap: 42, lines: [
        "The text is scattered over a tree of glyphs.",
        "Two pieces: access (this lesson) and analysis (02-08).",
      ] },
      { label: "Structures and orders", n: 2, tone: "fail", wrap: 42, lines: [
        "Children in an array, a list, something else.",
        "Forward, backward, preorder, inorder.",
        "child(i) favors arrays.",
      ] },
      { label: "Attempt 1: inside Glyph", n: 3, tone: "fail", wrap: 42, lines: [
        "First(PREORDER), Next, IsDone, GetCurrent.",
        "Not extensible: TEXTUAL_PREORDER changes the enum.",
        "Not reusable. One walk at a time.",
      ] },
    ] },
    { label: "Iterators", n: 4, dir: "col", gap: 34, items: [
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "An analysis", sub: "first, isDone, next, currentItem", kind: "client" },
        { id: "iterator", label: "Iterator", sub: ["first()  next()", "isDone()  currentItem()"], kind: "abstract", icon: "interface" },
        { label: "For a structure", sub: ["ListIterator", "SingleItemIterator", "NullIterator: leaves"], kind: "concrete" },
      ] },
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "Glyph", sub: "createIterator()", kind: "abstract" },
        { id: "preorder", label: "Preorder walk", sub: ["PreorderIterator:", "a stack of iterators"], kind: "instance", n: 5 },
        { label: "The walk", sub: ["row1 L e x image row2 i", "slips S7, S8 fixed"], kind: "instance" },
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "What iterators buy", n: 6, wrap: 40, lines: [
        "New traversals without changing glyphs.",
        "The storage stays hidden.",
        "Several walks at once.",
        "Templates: the same iterator for other trees.",
      ] },
      { label: "Today", n: 7, wrap: 40, lines: [
        "C++: begin() / end(), range-for.",
        "Java: Iterable and for-each.",
        "JavaScript: for…of and generators.",
      ] },
      { label: "The pattern", n: 8, wrap: 40, lines: [
        "Iterator (lesson 05-04): access the elements of a structure without exposing how it is stored.",
      ] },
    ] },
  ] },
  links: [{ from: "preorder", to: "iterator", kind: "instance", label: "is one, holds many" }],
  flow: [
    "<b>The problem.</b> Analyses need the text; it is spread over the tree.",
    { tag: "problem", html: "<b>Structures and orders.</b> <code>child(i)</code> suits only arrays." },
    { tag: "problem", html: "<b>Traversal inside Glyph.</b> Not extensible, not reusable, one at a time." },
    "<b>Iterator.</b> Four operations; <code>createIterator()</code> on every glyph.",
    "<b>Preorder.</b> A stack of iterators walks the whole tree.",
    "<b>Benefits.</b> New walks, hidden storage, simultaneous walks, reuse.",
    "<b>Today.</b> Iteration is built into C++, Java and JavaScript.",
    "<b>Iterator.</b> Lesson 05-04.",
  ],
});
