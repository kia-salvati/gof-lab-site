/* 04-03 Composite: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 04) can load it too.
   The numbers are the steps of the scene "draw" in 04-03-composite.html. */
GofLab.onePicture.define("04-03", {
  title: "Composite: one interface for a thing and for a tree of things",
  label: "Composite: a client calls a Component; Leaf and Composite are both Components; a Composite holds many Components and forwards each call to them",
  page: "04-03-composite.html", scene: "draw",
  legend: { client: "client: the caller", abstract: "Component: the one interface", concrete: "concrete classes: Leaf, Composite", fail: "what breaks" },
  root: { gap: 26, items: [
    { plain: true, gap: 64, narrow: { cols: 1, gap: 30 }, items: [
      { id: "client", label: "Client", sub: "the editor. Knows ONE type, calls draw() once", kind: "client", icon: "client", n: 4 },
      { id: "component", label: "Component", sub: ["Graphic: draw()", "add() remove() getChild()"], kind: "abstract", icon: "interface", n: 3, flex: 2 },
    ] },
    { id: "tree", label: "One tree of Components", sub: "a composite is a Component and has many Components", gap: 64, narrow: { cols: 1, gap: 34 }, items: [
      { id: "composite", label: "Composite", sub: ["Picture: stores children", "draw() = for each child: draw()"], kind: "concrete", icon: "tree", n: [1, 5, 6] },
      { id: "leaf", label: "Leaf", sub: ["Line, Rectangle, Text", "no children: does the work"], kind: "concrete", icon: "concrete", n: [7, 8] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 2, text: "No shared interface: the client checks every type, in every function." },
        "add() on a leaf: fail loudly (transparent) or do not compile (safe).",
        "A cycle or a shared child: totals never end or count twice. Refuse both in add().",
      ] },
      { label: "Remember", wrap: 44, lines: [
        "A folder is a file that holds files.",
        "Leaf answers. Composite asks every child, then adds its own part.",
        "Parent link: set only in add() and remove().",
        "C++: children are unique_ptr, the parent link is a raw pointer.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "component", label: "draw()" },
    { from: "tree", to: "component", label: "every node is a" },
    { from: "composite", to: "leaf", label: "children *", kind: "message" },
  ],
  flow: [
    "<b>Group.</b> A picture holds shapes and other pictures.",
    { tag: "problem", html: "<b>Two kinds of class.</b> The client must tell leaf from container, everywhere." },
    { tag: "fix", html: "<b>One abstract class</b> for both: Graphic (the Component)." },
    "<b>One call.</b> The client calls <code>draw()</code> on the root.",
    "<b>Forward.</b> The picture calls <code>draw()</code> on each child.",
    "<b>Recurse.</b> A child that is a picture does the same, one level down.",
    "<b>Return.</b> Leaves answer 1; each picture adds its children up: 4.",
    "<b>New kind.</b> A new leaf class joins the tree; the client does not change.",
  ],
});
