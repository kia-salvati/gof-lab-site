/* 00-03 Class vs interface inheritance: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in 00-05) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("00-03", {
  title: "Class vs type, and the two things inheritance hands down",
  label: "A class says how, a type says what; inheritance has an implementation channel and an interface channel; a stack that inherits a vector publicly leaks; duck typing; patterns that depend on the split",
  page: "00-03-class-vs-interface-inheritance.html",
  legend: { concrete: "class: the implementation", abstract: "type: the interface", plumbing: "implementation channel, language machinery", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { id: "cls", label: "Class = how", sub: ["internal state + the code of its operations", "an object has exactly one"], kind: "concrete", icon: "concrete", n: 1 },
      { id: "type", label: "Type = what", sub: ["only the interface: the requests it answers", "an object can have many"], kind: "abstract", icon: "interface", n: 1 },
      { label: "Both directions", n: 2, wrap: 40, lines: [
        "One type, many classes: Sprite, Label, Button are all Drawable.",
        "One class, many types: Button is Drawable and Clickable.",
      ] },
    ] },
    { id: "channels", label: "Inheritance has two channels", n: 3, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Implementation: code + data", sub: ["C++ private : Base", "Smalltalk subclass", "Java / JS: no keyword → a private field"], kind: "plumbing", icon: "runtime" },
      { label: "Interface: substitutable", sub: ["C++ public : pure abstract class", "Java implements", "JS: just have the methods"], kind: "abstract", icon: "interface" },
      { label: "Both at once", sub: "C++ public : Base · Java extends · JS extends", kind: "concrete", icon: "layers", flex: 2 },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "LeakyStack : public vector", sub: ["a client may insert(begin(), 99)", "pop order: 3 2 1 99"], tone: "fail", n: 4, icon: "layers" },
      { label: "Stack : private vector", sub: ["insert does not compile", "pop order: 3 2 1"], kind: "concrete", n: 4, icon: "layers" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Duck typing: \"anything with draw()\"", n: 5, wrap: 44, lines: [
        "C++20: a template + a concept, checked at compile time.",
        "Java: a functional interface + a method reference.",
        "JS: the default: looked up when the call runs.",
      ] },
      { label: "Patterns depend on the split", n: 6, wrap: 46, lines: [
        "Chain of Responsibility: a common type, usually no shared code.",
        "Composite: a common type + shared child-handling code.",
        "Command, Observer, State, Strategy: often pure interfaces.",
      ] },
    ] },
    { label: "What breaks", tone: "fail", wrap: 90, lines: [
      "Inheriting for the code alone: the parent's whole interface becomes yours (java.util.Stack extends Vector).",
      "A subclass that cannot stand in for its parent breaks every client of the parent (Liskov substitution).",
    ] },
  ] },
  flow: [
    "<b>Class</b> = how an object is implemented. <b>Type</b> = which requests it answers.",
    "One type can have many classes; one class can have many types.",
    "<b>Two channels:</b> implementation (reuse) and interface (substitutability). Most keywords open both.",
    { tag: "problem", html: "<b>LeakyStack</b> inherits a vector's interface: pop order 3 2 1 99. <b>Stack</b> keeps it private: 3 2 1." },
    "<b>Duck typing</b> checks the operations, not the class: at compile time (C++ concept) or at run time (JS).",
    "<b>Patterns</b> lean on the type channel; some add shared code.",
  ],
});
