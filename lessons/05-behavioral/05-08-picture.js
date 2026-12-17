/* 05-08 State: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   This lesson has no 2.5D scene: the numbers follow the picture's own reading order (the list under it). */
GofLab.onePicture.define("05-08", {
  title: "State: the same request, another object answers",
  label: "State: a client calls a context; the context forwards each request to its current state object; a transition replaces that object with the next one",
  page: "05-08-state.html",
  legend: { client: "client: the caller", concrete: "the context", abstract: "the State interface", instance: "state objects", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 64, narrow: { cols: 1, gap: 36 }, items: [
      { plain: true, dir: "col", gap: 22, items: [
        { id: "client", label: "Client", sub: "talks to the context only", kind: "client", icon: "client", n: 4 },
        { id: "context", label: "Context", sub: ["TCPConnection", "forwards: state.handle(this)", "no if, no switch"], kind: "concrete", icon: "concrete", n: 2 },
      ] },
      { id: "states", label: "One class per state", gap: 20, dir: "col", items: [
        { id: "state", label: "State", sub: ["TCPState: one operation per request"], kind: "abstract", icon: "interface", n: 3 },
        { plain: true, gap: 14, narrow: { cols: 1 }, items: [
          { id: "closed", label: "TCPClosed", sub: "a ConcreteState", kind: "instance", icon: "object" },
          { id: "listen", label: "TCPListen", sub: "a ConcreteState", kind: "instance", icon: "object" },
          { id: "est", label: "TCPEstablished", sub: "shared by a and b", kind: "instance", icon: "object", n: 5 },
        ] },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 1 }, items: [
      { label: "The TCP run", n: 5, pre: ["Closed -> Listen", "Listen -> Established", "Established -> Listen", "transmit ignored in Listen"] },
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "Without the pattern: the same switch in open, close and acknowledge; a new state edits them all." },
        "A field in a shared state: every context shares it.",
        "States that name every other state: the tangle is back, spread over files.",
        "Six files for an on/off switch: start with an enum.",
      ] },
      { label: "What you get", n: 6, wrap: 44, lines: ["A state's behavior is in one class.", "A transition is explicit and atomic: one pointer is rebound.", "States without data are shared: flyweights."] },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 1 }, items: [
      { label: "Four implementation issues", n: 7, wrap: 46, lines: [
        "1 Who transitions: the states (turnstile: 3 objects created) or the context (2).",
        "2 A table instead: add a row, (Listen, close) -> Closed.",
        "3 Create states on demand, or ahead and keep them.",
        "4 Dynamic inheritance: setPrototypeOf in JavaScript; delegation is the usual way.",
      ] },
      { label: "Today", n: 8, wrap: 40, lines: ["Closed sets with data: std::variant, sealed types (enemy: Patrol -> Chase -> Attack).", "Unreal StateTree.", "Java enum constants with bodies."] },
      { label: "Related", n: 9, wrap: 36, lines: ["Strategy (05-09): same diagram, the client picks.", "Flyweight: share stateless states.", "Singleton: one instance of each."] },
    ] },
  ] },
  links: [
    { from: "client", to: "context", label: "request()" },
    { from: "context", to: "state", label: "state", kind: "message", narrow: { from: "context", to: "states", label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> The same <code>switch</code> on the state in every operation." },
    "<b>The solution.</b> The connection delegates to a state object and swaps it.",
    "<b>Structure.</b> Context refers to State; ConcreteStates implement it. An association: the book draws a diamond.",
    "<b>Collaborations.</b> Delegate, pass the context along, clients configure once, context or states pick the successor.",
    "<b>The TCP run.</b> Closed -> Listen -> Established -> Listen (a toy protocol, slip S30); \"a and b share one TCPEstablished object: yes\".",
    "<b>Consequences.</b> Localized behavior, explicit atomic transitions, shared states.",
    "<b>Issues.</b> Who transitions, a table, when to create states, dynamic inheritance.",
    "<b>Today.</b> Variants and sealed types for closed sets, StateTree, enum bodies.",
    "<b>Related.</b> Strategy, Flyweight, Singleton.",
  ],
});
