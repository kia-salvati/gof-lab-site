/* 02-06 Lexi 6, user operations: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 02-08) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("02-06", {
  title: "Lexi 6: a request becomes an object you can keep and undo",
  label: "The three requirements; the two rejected designs; Command and its subclasses; widgets that hold a command; unexecute and reversible; the history with its present line; the Command pattern",
  page: "02-06-user-operations.html",
  legend: { client: "widgets: menu items, buttons", abstract: "the abstract type: Command", concrete: "concrete commands", instance: "live objects: the history", state: "state: the present line, undo information", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "Requirements", n: 1, wrap: 42, lines: [
        "One operation, several interfaces: menu, button, shortcut.",
        "No coupling between widgets and the classes that do the work.",
        "Undo and redo for most operations (not save, not quit), unlimited levels.",
      ] },
      { label: "Rejected", n: 2, tone: "fail", wrap: 42, lines: [
        "A MenuItem subclass per request: widget types × requests.",
        "A plain function: no undo, hard to extend. Today a lambda can hold state; it still can't undo.",
      ] },
    ] },
    { label: "The request is an object", dir: "col", gap: 34, items: [
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "MenuItem, Button", sub: "command_->execute()", kind: "client", icon: "list", n: 4 },
        { id: "command", label: "Command", sub: ["execute()", "unexecute()", "reversible()"], kind: "abstract", icon: "interface", n: 3 },
        { label: "Concrete commands", sub: ["Paste, Font, Save, Quit", "Insert, Delete"], kind: "concrete" },
      ] },
      { plain: true, gap: 14, cols: 3, narrow: { cols: 2, stretch: false }, items: [
        { label: "Delegation", sub: ["all, part or none:", "Paste → Insert, Quit → Save"], kind: "message" },
        { id: "history", label: "CommandHistory", sub: "commands + the present line", kind: "instance", icon: "clock", n: 6 },
        { label: "Undo information", sub: ["FontCommand: previous fonts", "DeleteCommand: the glyphs"], kind: "state", n: 5 },
      ] },
    ] },
    { plain: true, gap: 22, narrow: { cols: 1 }, items: [
      { label: "The present line", n: 6, kind: "state", wrap: 44, lines: [
        "Undo: unexecute the command left of the line; line moves left.",
        "Redo: execute the command right of the line; line moves right.",
        "A new command drops what was right of the line.",
        "Not reversible (font caps twice, copy, save): not recorded.",
      ] },
      { label: "The pattern", n: 7, wrap: 42, lines: [
        "Command (lesson 05-02): encapsulate a request.",
        "Central access to functionality scattered over the application.",
      ] },
    ] },
  ] },
  links: [{ from: "history", to: "command", kind: "state", label: "keeps" }],
  flow: [
    "<b>Requirements.</b> Many ways in, no coupling, undo for most operations.",
    { tag: "problem", html: "<b>Rejected.</b> A widget subclass per request; a bare function." },
    "<b>Command.</b> One interface: <code>execute()</code>. Subclasses delegate all, part or none.",
    "<b>Widgets.</b> A menu item or a button holds a command and executes it.",
    "<b>Undo.</b> <code>unexecute()</code> with stored information; <code>reversible()</code> at run time.",
    "<b>History.</b> A list and a present line: undo left, redo right.",
    "<b>Command.</b> A request as an object, lesson 05-02.",
  ],
});
