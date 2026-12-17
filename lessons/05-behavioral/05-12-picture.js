/* 05-12 Discussion of behavioral patterns: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (on the same page) can load it like the others.
   The page has no scene: the numbers 1 to 7 are the lesson's parts in reading order (the list under the picture).
   The screen lines: examples/05-12/senders-receivers (expected.txt). */
GofLab.onePicture.define("05-12", {
  title: "Behavioral patterns: what varies, what travels, where the rule lives, how a request finds its receiver",
  label: "The four questions that sort the behavioral patterns: which aspect is encapsulated, which objects travel as arguments, whether communication is in one mediator or spread over observers, and how Command, Observer, Mediator and Chain of Responsibility keep a sender apart from a receiver",
  page: "05-12-behavioral-discussion.html",
  legend: { abstract: "what varies: the object that wraps it", state: "what travels: tokens and encoded requests", message: "where communication lives", client: "sender to receiver", plumbing: "program output", fail: "what it costs" },
  root: { gap: 24, items: [
    { label: "“It decouples.” “It encapsulates what varies.”", n: 1, sub: "true of most of the eleven, so it does not help you choose; the book asks four sharper questions" },
    { id: "questions", label: "Four questions", cols: 2, narrow: { cols: 1 }, items: [
      { label: "What varies?", n: 2, kind: "abstract", icon: "interface", sub: [
        "Strategy: an algorithm · State: state-dependent behavior",
        "Mediator: a protocol · Iterator: access and traversal",
        "the pattern is named after the object",
        "footnote 12: factories (creation), Decorator (a responsibility), Bridge (an implementation)",
        "Chain: an open-ended set of objects that may all exist already"] },
      { label: "What travels?", n: 3, kind: "state", icon: "data", sub: [
        "Visitor: always the argument of accept, never part of the nodes",
        "Command: a token for a request; polymorphic execute()",
        "Memento: a token for a state; a narrow interface, passed as a value"] },
      { label: "Where does communication live?", n: 4, kind: "message", icon: "message", sub: [
        "Mediator: one owner of the constraint; easier to follow",
        "Observer: subjects and observers cooperate; easier to reuse",
        "Smalltalk leaned to Observer; lambdas give that freedom today"] },
      { label: "How does a sender reach a receiver?", n: 5, kind: "client", icon: "client", sub: [
        "Command: one pair, bound in an object",
        "Observer: one to many, changes at run time; data dependencies",
        "Mediator: through one object; may need encoded requests",
        "Chain: along potential receivers; best when the chain exists"] },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 2 }, items: [
      { label: "The typo \"sav\"", n: 5, kind: "plumbing", icon: "terminal",
        pre: ["dialog receives \"sav\"", "  dialog: unknown request,", "  dropped", "application: not mine", "  nobody handled \"sav\""] },
      { label: "What it costs", tone: "fail", wrap: 38, lines: [
        "Encoded requests (Mediator, Chain): no compile-time check.",
        "Observer: later it is hard to see who was wired to whom.",
        "Mediator: the rule's owner is specific to its form.",
        "Command: nominally a subclass per sender-receiver pair.",
      ] },
      { label: "Together", n: 6, wrap: 38, lines: [
        "Chain + Template Method + Command.",
        "Interpreter + State. Iterator + Visitor.",
        "One Composite: Visitor, Chain, Decorator, Observer, State, Builder, Prototype.",
        { n: 7, text: "The table: encapsulates · who talks to whom · type safety · choose it when." },
      ] },
    ] },
  ] },
  flow: [
    "<b>Four questions</b> instead of “it decouples”.",
    "<b>Encapsulating variation.</b> An often-changing aspect gets an object; the pattern takes its name.",
    "<b>Objects as arguments.</b> Visitor; the tokens Command (polymorphic) and Memento (a value).",
    "<b>Encapsulated or distributed?</b> Mediator: one owner. Observer: cooperation.",
    "<b>Senders and receivers.</b> Command, Observer, Mediator, Chain; the last two may lose type safety.",
    "<b>Patterns reinforce each other</b>, inside Module 05 and with Composite, Decorator, Builder, Prototype.",
    "<b>The comparison table</b> of all eleven.",
  ],
});
