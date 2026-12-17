/* 05-01 Chain of Responsibility (and the behavioral chapter intro): the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   The numbers are the picture's own reading order (the lesson has no scene). */
GofLab.onePicture.define("05-01", {
  title: "Chain of Responsibility: pass the request along until somebody takes it",
  label: "The three groups of behavioral patterns; a client sends a request to the first of a chain of handlers, each handles it or forwards it to its successor; what breaks; implementation issues; today's chains",
  page: "05-01-chain-of-responsibility.html",
  legend: { client: "client: the sender", abstract: "Handler: the shared interface", instance: "live handlers on the chain", message: "peers that cooperate", concrete: "behavior put in an object", plumbing: "where chains live today", fail: "what breaks" },
  root: { gap: 24, items: [
    { label: "Behavioral patterns: algorithms, responsibilities, how objects talk", n: 1, gap: 14, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Class: inheritance", sub: ["Template Method", "Interpreter"], kind: "abstract" },
      { label: "Object: peers", sub: ["Mediator · Observer", "Chain of Responsibility"], kind: "message" },
      { label: "Object: behavior as an object", sub: ["Strategy · Command · State", "Visitor · Iterator"], kind: "concrete" },
    ] },
    { plain: true, gap: 56, narrow: { cols: 1, gap: 34 }, items: [
      { dir: "col", plain: true, gap: 22, flex: 1, items: [
        { id: "client", label: "Client", sub: ["starts the request at one link", "never learns who answered"], kind: "client", icon: "client", n: 3 },
        { id: "handler", label: "Handler", sub: ["handleRequest()", "successor: Handler, may be empty", "forwards by default"], kind: "abstract", icon: "interface", n: 4 },
      ] },
      { id: "chain", label: "The chain: specific first, general last", gap: 44, flex: 2, narrow: { dir: "col", gap: 34 }, mid: { dir: "col", gap: 34 }, items: [
        { id: "h1", label: "Button", sub: ["no topic", "forwards"], kind: "instance", n: 3 },
        { id: "h2", label: "Dialog", sub: ["topic 1: takes it", "the request stops"], kind: "instance", n: 3 },
        { id: "h3", label: "Application", sub: ["the catch-all", "at the end"], kind: "instance", n: 3 },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 2, tag: "problem", text: "No chain: the button knows every candidate and the order to ask them in." },
        { n: 5, tag: "problem", text: "Receipt is not guaranteed: the fax request falls off the end, NOT handled." },
        "Wrong order: a router before the auth check serves a protected page.",
        "A middleware that never answers and never calls next: the request hangs.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 5, text: "One successor reference instead of all candidates. The chain can change at run time." },
        { n: 6, text: "Links: new ones, or existing ones (a parent; DOM bubbling until stopPropagation)." },
        { n: 6, text: "Requests: an operation, a code, or an object (variant, sealed switch)." },
        { n: 7, text: "Sample: HelpHandler, Widget, Button, Dialog, Application." },
        "Every link always runs and passes on? That is Decorator.",
      ] },
    ] },
    { label: "Today", n: 8, gap: 14, cols: 3, narrow: { cols: 1 }, items: [
      { label: "Middleware", sub: ["log, auth, router, notFound", "200 · 401 · 404"], kind: "plumbing", icon: "server" },
      { label: "Events and filters", sub: ["DOM bubbling", "servlet filter chains"], kind: "plumbing", icon: "window" },
      { label: "Game input", sub: ["Unreal input priorities:", "the highest may consume"], kind: "plumbing", icon: "target" },
    ] },
  ] },
  links: [
    { from: "client", to: "h1", label: "request", kind: "message", mid: { label: "" }, narrow: false },
    { from: "h1", to: "h2", label: "successor", kind: "message", narrow: { label: "" }, mid: { label: "" } },
    { from: "h2", to: "h3", label: "successor", kind: "message", dashed: true, narrow: { label: "" }, mid: { label: "" } },
  ],
  flow: [
    "<b>Behavioral.</b> Class patterns use inheritance; object patterns connect peers, or put a behavior in an object.",
    { tag: "problem", html: "<b>Problem.</b> A help request: the button would have to know the dialog, the application, and their order." },
    { tag: "fix", html: "<b>Chain.</b> Button → dialog → application. Each takes the request or forwards it; the receiver is implicit." },
    "<b>Structure.</b> Handler (interface, optional successor link), ConcreteHandlers, a Client that knows one link.",
    "<b>Consequences.</b> Less coupling, flexible responsibilities, but receipt is not guaranteed.",
    "<b>Issues.</b> New or existing links · connecting successors · how requests are represented · automatic forwarding.",
    "<b>Sample.</b> The help system: <code>HelpHandler</code>, widgets, an application at the end.",
    "<b>Today.</b> Middleware pipelines, filter chains, DOM events, responder chains, game input.",
  ],
});
