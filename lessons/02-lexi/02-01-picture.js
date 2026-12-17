/* 02-01 Lexi 1, document structure: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 02-08) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("02-01", {
  title: "Lexi 1: everything in the document is a glyph",
  label: "Seven design problems; the goals and constraints of document structure; recursive composition; the Glyph hierarchy; hit detection; ownership down and parent links up",
  page: "02-01-document-structure.html",
  legend: { abstract: "the abstract type: Glyph", concrete: "concrete glyph classes", instance: "live objects", plumbing: "the other six problems", client: "the editor", fail: "what breaks" },
  root: { gap: 22, items: [
    { label: "Seven problems, eight patterns", n: 1, cols: 7, gap: 8, mid: { cols: 4 }, narrow: { cols: 2 }, items: [
      { label: "1 Structure", sub: "Composite", kind: "abstract" },
      { label: "2 Formatting", sub: "Strategy", kind: "plumbing" },
      { label: "3 Embellish", sub: "Decorator", kind: "plumbing" },
      { label: "4 Look and feel", sub: "Abstract Factory", kind: "plumbing" },
      { label: "5 Windows", sub: "Bridge", kind: "plumbing" },
      { label: "6 Operations", sub: "Command", kind: "plumbing" },
      { label: "7 Analysis", sub: "Iterator, Visitor", kind: "plumbing" },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Goals", n: 2, wrap: 40, lines: [
        "Keep the physical structure: lines, columns, tables.",
        "Show the document.",
        "Map a screen position back to an element (hit detection).",
      ] },
      { label: "Constraints", n: 2, wrap: 40, lines: [
        "Text and graphics alike.",
        "One element or a group, alike.",
        "Opposing: some analyses care what an element is (spell-check a polygon?).",
      ] },
    ] },
    { id: "compose", label: "Recursive composition", sub: "characters and graphics → rows → a column · 16x5 cells on the screen", n: 3, gap: 14, narrow: { cols: 1 }, items: [
      { id: "col", label: "aColumn", sub: "owns 3 rows", kind: "instance", icon: "layers" },
      { id: "rows", label: "aRow ×3", sub: ["'L' 'e' 'x' 'i'", "'i' 's' ' ' 'a' Rectangle 4x3 …", "'e' 'd' 'i' 't' 'o' 'r' '.'"], kind: "instance", icon: "glyph", wrap: 34 },
      { id: "leaves", label: "23 Characters + 1 Rectangle", sub: "one object per element", kind: "instance", icon: "object" },
    ] },
    { id: "classes", label: "The Glyph hierarchy", n: 4, gap: 18, narrow: { cols: 1 }, items: [
      { id: "glyph", label: "Glyph", sub: ["draw · extent / bounds", "intersects", "insert · remove · child · parent"], kind: "abstract", icon: "interface" },
      { id: "leafc", label: "Character, Rectangle", sub: "leaves: draw themselves", kind: "concrete", icon: "concrete" },
      { id: "compc", label: "Row, Column", sub: "composites: own children, forward draw", kind: "concrete", icon: "tree" },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Hit detection", n: 5, wrap: 42, lines: [
        "glyphAt((1,1)): Column → row 1: no hit → row 2 → 'i': no hit → 's': me.",
        "Prints: hit (1,1): 's' in Row in Column.",
      ] },
      { label: "Ownership", n: 6, wrap: 42, lines: [
        "Down: a parent owns its children (unique_ptr).",
        "Up: a child knows its parent (raw pointer, never owns).",
      ] },
    ] },
    { label: "What breaks", tone: "fail", wrap: 92, lines: [
      "Without one interface the editor asks every element what it is: the same if / else chain in draw(), format() and hitTest(); a new kind of element edits all three.",
    ] },
  ] },
  flow: [
    "<b>Lexi.</b> Seven design problems; this lesson is the first: document structure → Composite.",
    "<b>Goals and constraints.</b> Keep, show, map back; text = graphics, one = group.",
    "<b>Recursive composition.</b> Elements make rows, rows make a column; one object per element.",
    "<b>Glyph.</b> One abstract class: appearance, space, structure.",
    "<b>Hit detection.</b> Ask the top; the deepest glyph that contains the point answers.",
    "<b>Ownership.</b> <code>unique_ptr</code> down, a plain parent pointer up.",
  ],
});
