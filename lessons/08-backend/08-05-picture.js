/* 08-05 Middleware pipelines: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture), not the steps of the page's scene "request".
   Output lines are from examples/08-05 (pipeline, chain-vs-decorator). */
GofLab.onePicture.define("08-05", {
  title: "Middleware: each link answers, or calls next and wraps it",
  label: "The same log, auth and try-catch lines copied into every endpoint; a middleware as a function of request and next; compose builds an onion of errors, logger, auth around a router; the run with a token, without a token and with a crash; the wrong order; three ways to link a chain; today's frameworks; relatives",
  page: "08-05-middleware-pipelines.html",
  legend: { client: "the server", concrete: "a middleware, the endpoint", abstract: "the handler signatures", plumbing: "compose, the framework", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 50, narrow: { cols: 1, gap: 30 }, items: [
      { id: "server", label: "Server", sub: ["one call per request"], kind: "client", icon: "client" },
      { id: "errors", label: "errors: try / catch → 500", n: 3, kind: "concrete", items: [
        { id: "logger", label: "logger: -> before, <- after", kind: "concrete", items: [
          { id: "auth", label: "auth: no token → 401", kind: "concrete", items: [
            { id: "router", label: "router", sub: ["the endpoint", "always answers"], kind: "concrete", icon: "switch" },
          ] },
        ] },
      ] },
      { label: "A middleware", n: 2, kind: "abstract", wrap: 26, lines: ["(request, next) → response", "Answer yourself, or call next.", "Code before next: way in.", "Code after next: way out."] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The run", n: 4, kind: "plumbing", wrap: 46, lines: ["With a token: in and out, response: 200 2 orders.", "Without: auth answers 401; the router never runs.", "The router throws: errors answers 500; the logger's <- line is missing."] },
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "Log, auth and try/catch copied into every endpoint; one forgot the token check." },
        { n: 5, tag: "problem", text: "The router placed before auth: response: 200 2 orders, without a token." },
        "Forgetting next, calling it twice, a missing await.",
      ] },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "Three ways to link", n: 6, wrap: 30, lines: ["A stored successor (the book).", "A chain object (servlets, Express).", "compose (Koa, our examples).", "The same trace as nested decorators."] },
      { label: "Today", n: 7, kind: "plumbing", wrap: 30, lines: ["Servlet Filter: chain.doFilter.", "Express: app.use, next(err).", "Koa: await next().", "Spring HandlerInterceptor."] },
      { label: "Relatives", n: 8, wrap: 30, lines: ["Chain of Responsibility (05-01).", "Decorator (04-04).", "Template Method hooks (05-10).", "Null Object (08-04): the 404 at the end."] },
    ] },
  ] },
  links: [{ from: "server", to: "errors", both: true, label: "request / response", kind: "message", narrow: { label: "" } }],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> Cross-cutting lines copied into every endpoint; one copy is missing." },
    { tag: "fix", html: "<b>A middleware.</b> <code>(request, next) → response</code>: answer, or call <code>next</code>, with code before and after." },
    { tag: "fix", html: "<b>compose</b> builds from the back: errors around logger around auth around the router." },
    "<b>The run.</b> With a token: in and out, 200. Without: 401 at auth, the router idle. A crash: 500 at errors, and the logger's second line is missing.",
    { tag: "problem", html: "<b>Order matters.</b> The router before auth serves the orders without a token." },
    "<b>Linking.</b> A stored successor, a chain object, or compose: the same order of calls.",
    "<b>Today.</b> Servlet filters, Express, Koa, Spring interceptors.",
    "<b>Relatives.</b> Chain of Responsibility, Decorator, Template Method hooks, Null Object.",
  ],
});
