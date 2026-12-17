/* 08-01 Dependency Injection: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/08-01 (constructor-injection, mini-container). */
GofLab.onePicture.define("08-01", {
  title: "Dependency Injection: ask for what you need; one place wires it",
  label: "A hard-wired service that sends real mail in tests; constructor injection of two roles; a composition root that creates and passes the parts; a container with recipes and scopes; its two errors; the ways to inject; the traps; where it is used today",
  page: "08-01-dependency-injection.html",
  legend: { client: "the composition root", abstract: "a role (an interface)", concrete: "a class", plumbing: "the container", state: "scopes, the cache", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 64, narrow: { cols: 1, gap: 30 }, items: [
      { id: "root", label: "Composition root", sub: ["main, a test, or a container", "the only code that names classes"], kind: "client", icon: "client", n: 3 },
      { id: "svc", label: "SignupService", sub: ["constructor: (UserStore, Mailer)", "two roles; no new inside"], kind: "concrete", icon: "concrete", n: 2 },
      { id: "roles", label: "UserStore, Mailer", sub: ["interfaces", "test: a RecordingMailer"], kind: "abstract", icon: "interface" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "A container", n: 4, kind: "plumbing", wrap: 46, lines: ["A recipe and a scope per type.", "resolve SignupService: UserStore and Mailer are made once (singleton), the service new each time (transient).", "two services: same object? false; same Mailer inside? true"] },
      { label: "Ways to inject", n: 6, wrap: 46, lines: ["Constructor: the default.", "Setter: optional parts.", "Interface: rare.", "Service locator: the class pulls from a registry; the need hides in a method body."] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "HardWiredSignup creates its own store and mailer: every test run sends real mail." },
        { n: 5, tag: "problem", text: "cycle: OrderService -> PaymentService -> OrderService" },
        { n: 5, tag: "problem", text: "nothing registered for Clock" },
        { n: 7, tag: "problem", text: "Over-injection, field injection, a singleton that keeps a request's object (captive dependency)." },
      ] },
      { plain: true, dir: "col", gap: 14, items: [
        { label: "Today", n: 8, kind: "plumbing", wrap: 46, lines: ["Spring: beans are singletons by default; a single constructor needs no @Autowired.", ".NET service lifetimes, NestJS providers."] },
        { label: "Relatives", wrap: 46, lines: ["Factory Method (03-03): a subclass decides.", "Singleton (03-05): one instance, but global.", "Strategy (05-09): an injected role with several implementations."] },
      ] },
    ] },
  ] },
  links: [{ from: "root", to: "svc", label: "creates, passes parts in", kind: "message", narrow: { label: "" } }, { from: "svc", to: "roles", label: "needs", kind: "abstract", narrow: { label: "" } }],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> The service calls <code>new</code> on its own store and mailer: a test can't swap them, and its constructor hides what it needs." },
    { tag: "fix", html: "<b>Constructor injection.</b> <code>SignupService(UserStore, Mailer)</code>: the parameters are the list of needs." },
    { tag: "fix", html: "<b>Composition root.</b> <code>main</code> creates the real parts and passes them in; a test passes a recorder: <code>recorded mails: [bob@example.com: Welcome!]</code>." },
    "<b>Container.</b> Recipes and scopes: singletons are made once and cached, transients on every resolve.",
    { tag: "problem", html: "<b>Its errors.</b> A constructor cycle and a missing registration are reported by name." },
    "<b>Forms.</b> Constructor (default), setter (optional), interface (rare); a service locator pulls instead.",
    { tag: "problem", html: "<b>Traps.</b> Too many parameters, field injection, a captive dependency." },
    "<b>Today.</b> Spring, .NET and NestJS containers do the wiring.",
  ],
});
