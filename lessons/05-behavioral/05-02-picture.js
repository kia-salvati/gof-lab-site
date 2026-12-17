/* 05-02 Command: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   The numbers are the picture's own reading order (the lesson has no scene). */
GofLab.onePicture.define("05-02", {
  title: "Command: a request you can hold",
  label: "A client creates a command for a receiver and gives it to an invoker; the invoker calls execute; the command calls action on the receiver. What a stored request makes possible, what breaks, implementation issues and today's uses.",
  page: "05-02-command.html",
  legend: { client: "client: creates and wires", plumbing: "invoker: a widget, a queue worker", abstract: "Command: execute()", instance: "a live command object", concrete: "receiver: does the work", state: "undo state, a log", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 64, narrow: { cols: 1, gap: 34 }, items: [
      { dir: "col", plain: true, gap: 26, items: [
        { id: "client", label: "Client", sub: ["Application", "creates the command, names its receiver"], kind: "client", icon: "client", n: [3, 4] },
        { id: "invoker", label: "Invoker", sub: ["MenuItem, toolbar button, worker", "stores it; later calls execute()"], kind: "plumbing", icon: "window", n: [2, 4] },
      ] },
      { dir: "col", plain: true, gap: 26, items: [
        { id: "command", label: "Command", sub: ["execute()", "with undo: unexecute()"], kind: "abstract", icon: "interface", n: 3 },
        { id: "concrete", label: "ConcreteCommand", sub: ["PasteCommand: receiver + action", "state: what undo needs"], kind: "instance", icon: "object", n: [2, 3] },
      ] },
      { dir: "col", plain: true, gap: 26, items: [
        { label: "Shared", sub: ["one PasteCommand, two widgets:", "\"hello\", then \"hellohello\""], kind: "state", n: 2 },
        { id: "receiver", label: "Receiver", sub: ["Document, Application", "action(): knows how"], kind: "concrete", icon: "concrete", n: [3, 4] },
      ] },
    ] },
    { label: "Because it is an object", n: 5, gap: 14, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "Queue", sub: ["run later, elsewhere", "deposit 100, withdraw 30 …"], kind: "instance" },
      { label: "Log and replay", sub: ["3 logged commands", "after a crash: balance 75 again"], kind: "state" },
      { label: "Undo and redo", sub: ["a history list", "3 levels: the oldest 2 forgotten"], kind: "state" },
      { label: "Macro", sub: ["commands in a command", "undo last part first: 5, not 10"], kind: "instance" },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "No command: a toolkit widget must know the application's classes, or be subclassed per operation." },
        { n: 6, tag: "problem", text: "A change that bypasses the commands: later undos restore wrong values." },
        { n: 7, tag: "problem", text: "Undo by the inverse formula drifts: 77 becomes 72 after five rounds. Save the value: 77." },
        "A macro undone in execution order: 10 instead of 5.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 4, text: "Create, store, execute, (save undo state), action." },
        { n: 6, text: "Invoker and receiver never meet. New commands change no class. Cost: a class and state per command." },
        { n: 7, text: "From a plain binding to a command that does everything itself." },
        { n: 7, text: "No undo, no arguments: SimpleCommand then, a lambda today." },
        { n: 8, text: "Today: Swing Action, executors, CQRS, Unreal input actions. FScopedTransaction undoes by snapshots." },
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "concrete", label: "new", kind: "creation", dashed: true, narrow: false, mid: false },
    { from: "invoker", to: "concrete", label: "execute()", kind: "message", narrow: false },
    { from: "concrete", to: "command", arrow: true, label: "is a", narrow: { label: "" } },
    { from: "concrete", to: "receiver", label: "action()", kind: "message", narrow: false },
  ],
  flow: [
    { tag: "problem", html: "<b>Problem.</b> A toolkit's menu item cannot know the application's receiver or operation." },
    { tag: "fix", html: "<b>Solution.</b> The item calls <code>execute()</code> on a command; <code>PasteCommand</code> calls <code>document.paste()</code>." },
    "<b>Structure.</b> Client, Invoker, Command, ConcreteCommand (with state), Receiver.",
    "<b>Collaborations.</b> Create → store → execute → save undo state → action.",
    "<b>Applicability.</b> Callbacks, queues, undo, log and replay, transactions.",
    "<b>Consequences.</b> Decoupled, first-class, composable, easy to add; state per command.",
    "<b>Issues.</b> How intelligent · undo state, history depth, macros in reverse · hysteresis · templates and lambdas.",
    "<b>Today.</b> Swing <code>Action</code>, executors, CQRS, engine input actions; snapshot undo in the Unreal editor.",
  ],
});
