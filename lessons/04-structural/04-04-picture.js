/* 04-04 Decorator: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 04-08) can load it too.
   The page has no scene: the numbers 1 to 9 are the lesson's parts in reading order (the list under the picture). */
GofLab.onePicture.define("04-04", {
  title: "Decorator: wrap an object to add responsibilities, keep its interface",
  label: "Decorator: a client holds a Component; a Decorator is a Component and holds one, forwards and adds its part before or after; wrappers nest; consequences, issues, streams, today's uses and look-alikes",
  page: "04-04-decorator.html",
  legend: { client: "client: the caller", abstract: "Component: the one interface", instance: "decorators: wrappers", concrete: "the component being decorated", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 56, narrow: { cols: 1, gap: 34 }, items: [
      { id: "client", label: "Client", sub: ["Window: calls draw()", "cannot tell plain from decorated"], kind: "client", icon: "client" },
      { id: "component", label: "Component", sub: ["VisualComponent: draw()", "the interface everything keeps"], kind: "abstract", icon: "interface", n: 4, flex: 2 },
    ] },
    { id: "rings", label: "aBorderDecorator: adds “border, 1 px” after forwarding", n: [2, 3], items: [
      { id: "ring2", label: "aScrollDecorator: adds “scroll bar at line 0”", items: [
        { id: "core", label: "aTextView", sub: ["ConcreteComponent", "prints text \"Hello\" (40x10) first"], kind: "concrete", icon: "text" },
        { label: "Decorator", sub: ["is a Component AND holds one", "operation() = component->operation()", "ConcreteDecorator: + state or + behavior"], kind: "instance", icon: "wrapper", n: 4 },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What you get, what it costs", wrap: 44, lines: [
        { n: 5, text: "+ More flexible than static inheritance: add, remove, repeat at run time." },
        "+ Pay as you go: small classes, no feature-laden base class.",
        "− A decorator and its component are not identical: no identity tests.",
        "− Lots of little objects: easy to configure, harder to learn and debug.",
      ] },
      { label: "Four issues", wrap: 44, lines: [
        { n: 6, text: "The decorator's interface must conform to Component's." },
        "One responsibility only: skip the abstract Decorator class.",
        "Keep Component light: interface, not stored data.",
        "Skin or guts: Decorator wraps from outside, Strategy changes the inside.",
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "Streams: the order matters", n: 7, kind: "instance", icon: "layers", wrap: 44,
        sub: ["Compressing(ASCII7(File)): aFileName <- %011%012%06z%01!", "ASCII7(Compressing(File)): binary reaches the file"] },
      { label: "Today", wrap: 44, lines: [
        { n: 8, text: "java.io: FilterInputStream family · Collections.unmodifiableList · servlet request wrappers · function wrappers." },
        "JavaScript @decorator syntax is a proposal (Stage 2.7), and not this pattern.",
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "A subclass per combination: 2, 3, 4 features = 4, 8, 16 classes, fixed at compile time." },
        "Code that asks “is this the TextView?”: the wrapper is another object.",
        "An operation only one decorator has (scrollTo): someone must keep a reference to it.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        "A decorator is the thing it decorates, plus a little.",
        "Same interface, one component inside, forward, add before or after.",
        { n: 9, text: "Adapter changes the interface. Composite holds many. Strategy lives inside. Proxy controls access." },
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "component", label: "draw()" },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> One subclass per combination of features, decided when the code is compiled." },
    { tag: "fix", html: "<b>The solution.</b> Wrap the object: same interface, forward, add before or after, nest." },
    "<b>The run.</b> A text view in a scroll decorator in a border decorator: text, scroll bar, border.",
    "<b>Structure.</b> Component, ConcreteComponent, Decorator (is-a + has-a), ConcreteDecorator (state or behavior).",
    "<b>Consequences.</b> Flexible and pay-as-you-go; no identity, many little objects.",
    "<b>Issues.</b> Conformance, no abstract Decorator for one, a light Component, skin or guts.",
    "<b>Streams.</b> Compress, then 7-bit ASCII, then the file; the other order sends binary.",
    "<b>Today.</b> <code>java.io</code> filters, <code>unmodifiableList</code>, servlet wrappers, function wrappers.",
    "<b>Look-alikes.</b> Adapter, Composite, Strategy, Proxy.",
  ],
});
