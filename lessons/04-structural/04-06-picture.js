/* 04-06 Flyweight: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 04) can load it too.
   The lesson has no scene: the numbers are the reading order of the list under the picture. */
GofLab.onePicture.define("04-06", {
  title: "Flyweight: store what is the same, pass in what differs",
  label: "Flyweight: a client asks a factory for shared objects that store only intrinsic state, and passes the extrinsic state in with every call",
  page: "04-06-flyweight.html",
  legend: { client: "client: keeps the extrinsic state", creation: "the factory and its pool", instance: "shared objects", concrete: "unshared objects", state: "extrinsic state, kept outside", fail: "what breaks" },
  root: { gap: 26, items: [
    { plain: true, gap: 96, narrow: { cols: 1, gap: 40 }, items: [
      { id: "client", label: "Client", sub: ["the editor", "keeps or computes position and font"], kind: "client", icon: "client", n: 2 },
      { id: "factory", label: "FlyweightFactory", sub: ["GlyphFactory: a pool of 22", "createCharacter('e') twice: the same object"], kind: "creation", icon: "factory", n: 3 },
    ] },
    { id: "glyphs", label: "Flyweight: Glyph", sub: "one interface: draw(canvas, at) takes the context", gap: 110, narrow: { cols: 1, gap: 44 }, items: [
      { id: "unshared", label: "UnsharedConcreteFlyweight", sub: ["Row, Column: one each", "pass each child its position"], kind: "concrete", icon: "concrete", n: [4, 5] },
      { id: "shared", label: "ConcreteFlyweight", sub: ["Character: stores only its code", "intrinsic, immutable, shared"], kind: "instance", icon: "object", n: [2, 4] },
    ] },
    { id: "context", label: "GlyphContext: fonts as runs", sub: ["500 glyphs in 8 runs → 6 runs → 506 glyphs in 8 runs", "a lookup walks down a small tree and adds up lengths"], kind: "state", icon: "data", n: 6, wrap: 60 },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, text: "An object per character: 48 for three short lines, hundreds of thousands in a document." },
        "A setter on a shared object changes it in every place at once.",
        "An identity test says \"same\" for two different places.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 5, text: "The one a object is drawn at 5 places; the row passes each position." },
        { n: 7, text: "Only when all five hold: many objects, cost from their number, state that can move out, few kinds, no identity tests." },
        { n: 8, text: "Time for space. With Composite: a DAG; shared leaves get their parent passed in." },
        { n: 9, text: "State and Strategy objects make good flyweights. An Object Pool is something else." },
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "factory", label: "asks" },
    { from: "factory", to: "shared", label: "one per code", kind: "creation", narrow: { enter: "right" } },
    { from: "client", to: "unshared", label: "draw(canvas, at)", narrow: false },
    { from: "unshared", to: "shared", label: "children", kind: "message" },
  ],
  flow: [
    { tag: "problem", html: "<b>The cost.</b> An object per character: 48 objects for three short lines." },
    { tag: "fix", html: "<b>The split.</b> Intrinsic state (the code) is stored and shared; extrinsic state (position, font) is passed in." },
    "<b>The factory.</b> One <code>Character</code> per code: a pool of 22. Asking twice gives the same object.",
    "<b>Roles.</b> Flyweight (Glyph), ConcreteFlyweight (Character), UnsharedConcreteFlyweight (Row, Column), FlyweightFactory, Client.",
    "<b>Positions are arguments.</b> The row tells each child where it stands: one <code>a</code>, drawn at 5 places.",
    "<b>Fonts are runs.</b> <code>GlyphContext</code>: 500 glyphs in 8 runs, then 6, then 506 in 8; a lookup adds up lengths.",
    "<b>Applicability.</b> All five conditions, above all: no reliance on identity.",
    "<b>Consequences.</b> Time traded for space; with Composite a DAG whose shared leaves cannot store a parent.",
    "<b>Related.</b> State and Strategy as flyweights; not an Object Pool.",
  ],
});
