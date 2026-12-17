/* 02-03 Lexi 3, embellishment: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 02-08) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("02-03", {
  title: "Lexi 3: an embellishment is a glyph that encloses one glyph",
  label: "The requirements; inheritance explodes while two small classes do; who composes whom; transparent enclosure; MonoGlyph with Border and Scroller; order matters; the Decorator pattern",
  page: "02-03-embellishment.html",
  legend: { abstract: "abstract types: Glyph, MonoGlyph", concrete: "concrete classes: Border, Scroller", instance: "live objects", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Requirements", n: 1, wrap: 40, lines: [
        "Easy to add and remove, also at run time.",
        "Not by inheritance.",
        "Invisible to the rest of the program.",
      ] },
      { label: "Inheritance explodes", n: 2, tone: "fail", wrap: 42, lines: [
        "One subclass per combination and order: 2 embellishments → 4 classes, 3 → 15.",
        "A running object can't change its class.",
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Who composes whom?", n: 3, wrap: 42, lines: [
        "The border contains the glyph: yes. The glyph's class stays untouched.",
        "The glyph contains the border: no. Every glyph class would have to know about borders.",
      ] },
      { label: "Transparent enclosure", n: 4, wrap: 42, lines: [
        "One child + the same interface as the child.",
        "Forward every operation; add work before or after; add state.",
      ] },
    ] },
    { id: "classes", label: "MonoGlyph", sub: "a Glyph that owns exactly one Glyph, its component", n: 5, gap: 50, narrow: { cols: 1, gap: 30 }, items: [
      { id: "mono", label: "MonoGlyph", sub: ["draw: component.draw", "extent, layout: forward"], kind: "abstract", icon: "wrapper" },
      { id: "border", label: "Border", sub: ["draw: forward, then the frame", "extent: component + 2x2"], kind: "concrete", icon: "concrete" },
      { id: "scroller", label: "Scroller", sub: ["draw: clip, then forward", "layout: component at p − offset"], kind: "concrete", icon: "concrete" },
    ] },
    { label: "Order matters", sub: "width 18 · view 3 rows · scrolled 2 rows", n: 6, cols: 2, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Border(Scroller(Composition))", sub: ["the frame stays; the text scrolls inside", "hit (0,0): Border"], kind: "instance", wrap: 40 },
      { label: "Scroller(Border(Composition))", sub: ["the frame scrolls away with the text", "hit (0,0): Border in Scroller"], kind: "instance", wrap: 40 },
    ] },
    { label: "The pattern", n: 7, wrap: 92, lines: [
      "Decorator (lesson 04-04): give one object extra responsibilities while the program runs, by enclosing it in another object with the same interface; a flexible alternative to subclassing for extending what it does. Borders are one case; the pattern is about added responsibilities in general.",
    ] },
  ] },
  links: [
    { from: "border", to: "mono", kind: "plumbing", label: "is a" },
  ],
  flow: [
    "<b>Requirements.</b> Add and remove at run time, without inheritance, unseen by others.",
    { tag: "problem", html: "<b>Inheritance.</b> A class per combination and order; fixed at creation." },
    "<b>Composition.</b> The embellishment contains the glyph, not the other way round.",
    "<b>Transparent enclosure.</b> One child, same interface: forward, and extend.",
    "<b>MonoGlyph.</b> Border extends <code>draw</code>; Scroller offsets and clips.",
    "<b>Order.</b> Border outside: the frame stays. Border inside: it scrolls away.",
    "<b>Decorator.</b> The general pattern, lesson 04-04.",
  ],
});
