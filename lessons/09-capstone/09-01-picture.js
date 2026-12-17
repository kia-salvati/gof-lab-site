/* 09-01 Finish mini-Lexi: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in 09-02, the module's last lesson) can load it too.
   The page has no scene: the numbers 1 to 8 are the picture's own reading order (the list under it).
   Every number is the lesson's: the demo run of example 09-01/mini-lexi-finished (30 characters, 8 Character objects, 3 notifications,
   1 redraw for the script line) and the page's measurements (508 times fewer objects, 2.7 times fewer bytes at 12,200 letters). */
GofLab.onePicture.define("09-01", {
  title: "Finish mini-Lexi: one typed line through four new patterns",
  label: "A typed script line. Interpreter turns it into a tree: a sequence of a repeat and a command. Command: three steps in the history. Flyweight: 30 characters point at 8 shared Character objects, and the row passes the place in. Observer: the document says it changed three times and the screen draws once. Memento: a closed save point, and revert is a command too. Below: the eight patterns that stage 8 already had, what the additions cost, and what breaks",
  page: "09-01-finish-lexi.html",
  legend: { client: "the typed line", concrete: "classes of the editor; the patterns of stage 8", instance: "shared objects: the pool", message: "a notification", state: "a saved state", fail: "what breaks" },
  root: { gap: 26, items: [
    { id: "line", label: "A typed line", kind: "client", icon: "terminal", n: 1, sub: "do repeat 2 { insert \" tree\" }; rect 2 1" },
    { plain: true, gap: 40, cols: 2, narrow: { cols: 1, gap: 26 }, items: [
      { id: "interpreter", label: "Interpreter · 05-03", kind: "concrete", icon: "tree", n: 2, sub: ["sequence → repeat 2 → insert, then rect", "parsed whole, then run"] },
      { id: "command", label: "Command · 05-02", kind: "concrete", icon: "loop", n: 3, sub: ["3 steps in the history", "undo them one by one"] },
    ] },
    { plain: true, gap: 40, cols: 3, narrow: { cols: 1, gap: 26 }, items: [
      { id: "flyweight", label: "Flyweight · 04-06", kind: "instance", icon: "glyph", n: 4, sub: ["30 characters, 8 objects", "the row passes the place in"] },
      { id: "observer", label: "Observer · 05-07", kind: "message", icon: "eye", n: 5, sub: ["“changed” 3 times", "the screen draws once"] },
      { id: "memento", label: "Memento · 05-06", kind: "state", icon: "lock", n: 6, sub: ["one saved state, closed", "revert is a command too"] },
    ] },
    { label: "There since stage 8", n: 7, cols: 4, gap: 10, narrow: { cols: 2 }, items: [
      { label: "Composite", sub: "04-03", kind: "concrete" },
      { label: "Strategy", sub: "05-09", kind: "concrete" },
      { label: "Decorator", sub: "04-04", kind: "concrete" },
      { label: "Abstract Factory", sub: "03-01", kind: "concrete" },
      { label: "Bridge", sub: "04-02", kind: "concrete" },
      { label: "Command", sub: "05-02", kind: "concrete" },
      { label: "Iterator", sub: "05-04", kind: "concrete" },
      { label: "Visitor", sub: "05-11", kind: "concrete" },
    ] },
    { plain: true, gap: 22, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What it costs", n: 8, wrap: 44, lines: [
        "508× fewer objects, 2.7× fewer bytes (12,200 letters).",
        "An address no longer says where a letter stands.",
        "You can't see in a command who will react to it.",
      ] },
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        "Change a shared letter: every e changes.",
        "Draw inside the notification: a half-done state on the screen.",
        "Restore behind the history's back: undo gives “the the tree”.",
      ] },
    ] },
  ] },
  links: [
    { from: "line", to: "interpreter", kind: "client", label: "parse" },
    { from: "interpreter", to: "command", kind: "message", label: "runs", narrow: { label: "" } },
    { from: "flyweight", to: "observer", kind: "message", label: "changed", mid: { label: "" }, narrow: { label: "" } },
  ],
  flow: [
    "<b>A typed line</b> that starts with <code>do</code> is a script.",
    "<b>Interpreter:</b> the parser builds a tree; <code>interpret</code> runs insert, insert, rect.",
    "<b>Command:</b> the script only runs commands that existed, so each of its three steps can be undone.",
    "<b>Flyweight:</b> the ten new places point into the pool; no new <code>Character</code> is made.",
    "<b>Observer:</b> three notifications mark the screen stale; it draws once, when the line is over.",
    "<b>Memento:</b> <code>save</code> keeps the content, closed; <code>revert</code> goes back to it and can be undone.",
    "<b>Stage 8:</b> the eight patterns of Module 02 still do their work, untouched by all of this.",
    "<b>The cost:</b> fewer objects, some more code, and an object's address has lost its meaning.",
  ],
});
