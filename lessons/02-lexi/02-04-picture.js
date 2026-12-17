/* 02-04 Lexi 4, look-and-feel standards: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 02-08) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("02-04", {
  title: "Lexi 4: one factory makes the whole family of widgets",
  label: "The goals; scattered constructor calls; the grid of widget kinds and looks; GUIFactory with one create operation per kind; where the factory comes from; switching by rebuilding; the Abstract Factory pattern",
  page: "02-04-look-and-feel.html",
  legend: { abstract: "abstract types: GUIFactory, ScrollBar, Button, Menu", concrete: "concrete products", creation: "factories: creation", client: "the editor", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Goals", n: 1, wrap: 40, lines: [
        "Conform to several look-and-feel standards.",
        "Grow: add a new standard easily.",
        "Switch live, at run time.",
      ] },
      { label: "The problem", n: 2, tone: "fail", wrap: 42, lines: [
        "new MotifScrollBar, new MotifButton, new MotifMenu… scattered through the code.",
        "Miss one when porting: a Motif menu in your Mac application.",
      ] },
    ] },
    { label: "Two sets of classes: kinds × looks", sub: "a concrete factory fills one row", n: 3, dir: "col", gap: 10, items: [
      { plain: true, cols: 4, gap: 10, narrow: { cols: 2 }, items: [
        { label: "GUIFactory", sub: "create… per kind", kind: "abstract", icon: "factory" },
        { label: "ScrollBar", sub: "scrollTo", kind: "abstract" },
        { label: "Button", sub: "press", kind: "abstract" },
        { label: "Menu", sub: "popup", kind: "abstract" },
      ] },
      { plain: true, cols: 4, gap: 10, narrow: { cols: 2 }, items: [
        { label: "AsciiFactory", sub: "makes this row", kind: "creation", icon: "factory" },
        { label: "AsciiScrollBar", sub: "^ # : v", kind: "concrete" },
        { label: "AsciiButton", sub: "[Save]", kind: "concrete" },
        { label: "AsciiMenu", sub: "File v", kind: "concrete" },
      ] },
      { plain: true, cols: 4, gap: 10, narrow: { cols: 2 }, items: [
        { label: "UnicodeFactory", sub: "makes this row", kind: "creation", icon: "factory" },
        { label: "UnicodeScrollBar", sub: "▲ █ │ ▼", kind: "concrete" },
        { label: "UnicodeButton", sub: "┤Save├", kind: "concrete" },
        { label: "UnicodeMenu", sub: "File ▾", kind: "concrete" },
      ] },
      { plain: true, cols: 4, gap: 10, narrow: { cols: 2 }, items: [
        { label: "DoubleLineFactory", sub: "makes this row", kind: "creation", icon: "factory" },
        { label: "DoubleLineScrollBar", sub: "▲ ▓ ║ ▼", kind: "concrete" },
        { label: "DoubleLineButton", sub: "╡Save╞", kind: "concrete" },
        { label: "DoubleLineMenu", sub: "File ▼", kind: "concrete" },
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "The client", n: 4, kind: "client", wrap: 42, lines: [
        "bar = guiFactory->createScrollBar(): no look is named.",
        "The editor sees GUIFactory, ScrollBar, Button, Menu. Nothing else.",
      ] },
      { label: "Where the factory comes from", n: 5, wrap: 42, lines: [
        "Compile time: Editor editor(\"ascii\").",
        "Start-up: --look NAME, else MINI_LEXI_LOOK, else ascii.",
        "A registry: names → factories. Set it before the first widget.",
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Switch = new factory + rebuild", n: 6, kind: "creation", wrap: 42, lines: [
        "look unicode: find the factory, drop the old widgets, create every widget again.",
        "look motif: unknown look, nothing changes.",
      ] },
      { label: "The pattern", n: 7, wrap: 42, lines: [
        "Abstract Factory (lesson 03-01): create families of related (or dependent) objects without naming their concrete classes.",
        "Best when the kinds stay fixed and the families vary.",
      ] },
    ] },
  ] },
  flow: [
    "<b>Goals.</b> Conform, grow, switch live.",
    { tag: "problem", html: "<b>Hard-coded looks.</b> A constructor call per widget, everywhere." },
    "<b>Kinds × looks.</b> Abstract widgets, and one concrete class per look.",
    "<b>The client.</b> Asks a <code>GUIFactory</code>; never names a concrete class.",
    "<b>Choosing.</b> At compile time, at start-up, or by name from a registry.",
    "<b>Switching.</b> Replace the factory and rebuild the interface.",
    "<b>Abstract Factory.</b> Families of products, lesson 03-01.",
  ],
});
