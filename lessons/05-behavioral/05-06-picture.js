/* 05-06 Memento: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   This lesson has no 2.5D scene: the numbers follow the lesson's reading order.
   Every number in it is a line of examples/05-06 (constraint-solver, editor-history, iteration-state). */
GofLab.onePicture.define("05-06", {
  title: "Memento: the object packs, the caretaker keeps, nobody else opens",
  label: "Memento: an originator packs its state into a sealed memento; a caretaker keeps it and hands it back; only the originator reads it; around it the undo problem, the consequences, language support, snapshots against increments and the related patterns",
  page: "05-06-memento.html",
  legend: { client: "caretaker: keeps the memento", concrete: "originator: packs and unpacks", state: "the memento: sealed state", creation: "creating a memento", fail: "what breaks" },
  root: { gap: 26, items: [
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "Before: undo needs private state", tone: "fail", n: 1, wrap: 44, lines: [
        "Getters and setters for everything: encapsulation is gone.",
        "Undo by the opposite move misses the slack: B stays at 7.",
      ] },
      { label: "After: a sealed snapshot", n: 2, kind: "state", icon: "lock", sub: ["the originator packs its own state;", "the caretaker keeps it unopened;", "undo gives the exact state: B back at 10"] },
    ] },
    { id: "structure", label: "Structure", n: 3, gap: 90, narrow: { cols: 1, gap: 40 }, items: [
      { id: "originator", label: "Originator", sub: ["ConstraintSolver", "createMemento()  setMemento(m)"], kind: "concrete", icon: "concrete", n: 4 },
      { id: "memento", label: "Memento", sub: ["wide: getState, setState (its friend only)", "narrow: the destructor"], kind: "state", icon: "lock" },
      { id: "caretaker", label: "Caretaker", sub: ["MoveCommand, an undo history", "holds it, passes it back, deletes it"], kind: "client", icon: "client", n: 4 },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Ask, keep, hand back", n: 4, wrap: 44, lines: [
        "Before the move: createMemento(). The caretaker stores it.",
        "On undo: setMemento(m). Only the originator reads it.",
        "A memento may also never be handed back.",
      ] },
      { label: "Consequences", n: 5, wrap: 44, lines: [
        "Encapsulation is kept.",
        "A simpler originator: clients keep the versions they asked for.",
      ] },
      { label: "What it costs", tone: "fail", n: 5, wrap: 44, lines: [
        "Copying a lot of state, or doing it often, is expensive.",
        "Narrow and wide interfaces are hard in some languages.",
        "The caretaker cannot tell how big a memento is.",
      ] },
      { label: "Sealing it, per language", n: 6, wrap: 44, lines: [
        "C++: private members and friend class Originator.",
        "Java: a private nested record behind a marker interface.",
        "JavaScript: a frozen token; the state in a WeakMap.",
      ] },
      { label: "Snapshots or increments", n: 7, kind: "state", wrap: 44, lines: [
        "3 full snapshots of a 1000-character document: 3017 characters.",
        "3 incremental changes: 13 characters.",
        "Increments must be undone newest first.",
      ] },
      { label: "Also a memento", n: [8, 9], wrap: 44, lines: [
        "An iteration state: Copy marks a point in a walk, resume from it later.",
        "Not Command: that stores an operation and undoes by its inverse.",
        "Not Prototype: a clone is a live, public object.",
      ] },
    ] },
  ] },
  links: [
    { from: "originator", to: "memento", label: "creates", kind: "creation", dashed: true },
    { from: "caretaker", to: "memento", label: "keeps", kind: "client" },
  ],
  flow: [
    { tag: "problem", html: "<b>Problem.</b> Undo needs state that is private; opening it up or undoing by the inverse both fail." },
    { tag: "fix", html: "<b>Solution.</b> The originator packs a sealed memento; the caretaker keeps it." },
    "<b>Structure.</b> One Memento class with two interfaces: wide for its originator, narrow for everyone else.",
    "<b>Collaboration.</b> Ask before the change, keep, hand back on undo.",
    { tag: "problem", html: "<b>Consequences.</b> Encapsulation kept and a simpler originator, against copying cost, language limits and hidden storage." },
    "<b>Language support.</b> <code>friend</code>, a private nested type, or a token with hidden state.",
    "<b>Increments.</b> Store only the change when the order of undo is fixed.",
    "<b>Iteration.</b> The state of a walk can be a memento the collection hands out.",
    "<b>Look-alikes.</b> Command stores operations, Prototype copies objects, Memento stores sealed state.",
  ],
});
