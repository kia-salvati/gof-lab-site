/* 00-02 Classes and class diagrams: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in 00-05) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("00-02", {
  title: "Classes and how to read a class diagram",
  label: "The class box in OMT and UML, instances of a class, inheritance, abstract and concrete classes, class operations, mixins, the symbols of Figure B.1 and the OMT to UML key",
  page: "00-02-classes-and-class-diagrams.html",
  legend: { abstract: "abstract class (italic)", concrete: "concrete class", instance: "an instance (object)", state: "instance variables", message: "mixin class", creation: "creates", plumbing: "the book's notation (OMT)", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { id: "box", label: "The class box", n: 1, cols: 2, items: [
        { label: "The book: OMT", sub: ["name", "operations", "data"], kind: "plumbing", icon: "doc" },
        { label: "This course: UML", sub: ["name", "- attributes (data)", "+ operations()"], kind: "concrete", icon: "concrete" },
      ] },
      { id: "inst", label: "Instantiation", sub: "one class, many instances; each has its own instance variables", n: 2, cols: 2, items: [
        { label: "title", sub: "text = \"Hello\"", kind: "instance", icon: "object" },
        { label: "another", sub: "text = \"World\"", kind: "instance", icon: "object" },
      ] },
    ] },
    { id: "family", label: "Inheritance: line + hollow triangle at the parent", sub: "parent = superclass = base class · subclass = derived class · ancestor = any class above", n: 3, gap: 70, narrow: { cols: 1, gap: 34 }, items: [
      { id: "shape", label: "Shape (italic)", sub: ["abstract: cannot be instantiated", "draw() abstract · describe()", "created() {static}: a class operation ⑤"], kind: "abstract", icon: "interface", n: 4, flex: 2 },
      { id: "subs", plain: true, dir: "col", gap: 12, items: [
        { id: "text", label: "TextShape", sub: ["concrete: overrides draw()", "describe() = parent's + \" (holds text)\""], kind: "concrete", icon: "concrete" },
        { id: "line", label: "LineShape", sub: ["concrete: overrides draw()", "describe() inherited unchanged"], kind: "concrete", icon: "concrete" },
      ] },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { id: "mixin", label: "Mixin", sub: "existing class + mixins → augmented class (multiple inheritance)", n: 6, cols: 2, items: [
        { label: "TextShape", sub: "existing: unchanged", kind: "concrete" },
        { label: "Selectable, Printable", sub: "mixins: optional extras", kind: "message" },
        { label: "SelectableText", sub: "augmented: inherits all three", kind: "concrete" },
      ] },
      { id: "b1", label: "Figure B.1: the relation symbols", n: 7, wrap: 46, lines: [
        "◆→ filled diamond at the owner: aggregation (owns). * = many",
        "→ plain arrow, role name \"color\": acquaintance (knows)",
        "- - → dashed arrow: creates (instantiates)",
        "Dog-eared note: pseudocode of one operation",
        "Gray Client: not a participant, shows who calls",
      ] },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { id: "key", label: "The book's OMT → UML", n: 8, wrap: 50, lines: [
        "Box order: operations, data → attributes, operations",
        "Types: Type Name → name: Type",
        "Many: filled circle → * (0..*, 1..*)",
        "Creates: dashed arrow → dashed arrow «create»",
        "Class member: said in the text → underlined",
        "Objects: aShape (rounded) → aShape : Shape",
      ] },
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        "Diamond read as a triangle: a subclass where a field was meant.",
        "Italic missed: you instantiate an abstract class.",
        "Plain arrow read as a value: copies instead of one shared object.",
      ] },
    ] },
  ] },
  links: [
    { from: "subs", to: "shape", kind: "abstract", label: "is a" },
  ],
  flow: [
    "<b>Class box.</b> OMT: name, operations, data. UML: name, attributes, operations.",
    "<b>Instance.</b> An object created from a class; it has its own instance variables.",
    "<b>Triangle</b> = inheritance: the subclass has everything its parent defines.",
    "<b>Italic</b> = abstract. A concrete class overrides every abstract operation; an override may call the parent's.",
    "<b>Class operation</b> (static): asked of the class, underlined in UML.",
    "<b>Mixin.</b> Optional functionality added by inheriting from it too.",
    "<b>Figure B.1.</b> Diamond = owns, <code>*</code> = many, plain arrow = knows, dashed = creates.",
    "<b>OMT → UML:</b> the book's notation, translated.",
  ],
});
