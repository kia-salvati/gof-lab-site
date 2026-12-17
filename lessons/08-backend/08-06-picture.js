/* 08-06 MVC, MVP, MVVM: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/08-06 (server-mvc, client-ui). */
GofLab.onePicture.define("08-06", {
  title: "MVC, MVP, MVVM: the model never knows the screen; who tells the screen?",
  label: "A screen class with the rules inside its click handlers; the model CoffeeMenu pulled out; around it server MVC with a controller and a template, MVP with a presenter and a passive view, MVVM with a view model and bindings, and one-way data flow; push versus bind; where each lives today",
  page: "08-06-mvc-mvvm.html",
  legend: { client: "the browser, the user", abstract: "the passive view's interface", concrete: "the model, a controller, the presenter, the view model", plumbing: "the framework: template, widgets, render", state: "the screen's state", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "Server MVC", n: 3, kind: "client", dir: "col", gap: 10, items: [
        { label: "Template", sub: ["HTML, once per request"], kind: "plumbing", icon: "doc" },
        { id: "ctrl", label: "OrderController", sub: ["returns a view name", "and a model map"], kind: "concrete", icon: "switch" },
      ] },
      { label: "MVP", n: 4, kind: "client", dir: "col", gap: 10, items: [
        { label: "OrderView", sub: ["passive: setters only"], kind: "abstract", icon: "interface" },
        { id: "pres", label: "OrderPresenter", sub: ["calls the setters,", "every time"], kind: "concrete", icon: "message" },
      ] },
      { label: "MVVM", n: 5, kind: "client", dir: "col", gap: 10, items: [
        { label: "Widgets", sub: ["bind to the properties"], kind: "plumbing", icon: "window" },
        { id: "vm", label: "OrderViewModel", sub: ["price, canOrder, message", "no reference to a view"], kind: "concrete", icon: "eye" },
      ] },
      { label: "One-way data flow", n: 6, kind: "client", dir: "col", gap: 10, items: [
        { label: "render(state)", sub: ["the screen from the state"], kind: "plumbing", icon: "window" },
        { id: "reduce", label: "reduce(state, action)", sub: ["makes the next state"], kind: "concrete", icon: "loop" },
      ] },
    ] },
    { id: "model", label: "CoffeeMenu: the model", n: 2, sub: ["priceInCents(size, shots) · at most 4 shots · no screen, no HTTP · the same in all four"], kind: "concrete", icon: "data" },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The same gesture: add a shot", kind: "plumbing", pre: ["MVP   view.showPrice($4.10)", "      view.setOrderEnabled(true)", "MVVM  [price label] $4.10"] },
      { label: "Push or bind", n: 7, kind: "state", wrap: 46, lines: ["Push: the presenter calls the view after each event (Fowler: Flow Synchronization).", "Bind: the view observes properties (Observer Synchronization).", "Notify only a real change: an equal value is silent."] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "One screen class: the price rule inside click handlers; a test needs a real screen; a web page copies the rule." },
        "MVP: a forgotten setter call leaves the screen stale.",
        "MVVM: a fat view model; updates nobody sees in the code.",
        "Server MVC: business rules in a fat controller.",
      ] },
      { label: "Today", n: 8, kind: "plumbing", wrap: 46, lines: ["Spring: DispatcherServlet, @Controller methods return view names.", ".NET: INotifyPropertyChanged, ICommand.", "React and Redux: one-way data flow.", "Unreal: UMG view models."] },
    ] },
  ] },
  links: [
    { from: "ctrl", to: "model", kind: "message", mid: false, narrow: false }, { from: "pres", to: "model", kind: "message", mid: false, narrow: false },
    { from: "vm", to: "model", kind: "message", mid: false, narrow: false }, { from: "reduce", to: "model", kind: "message", mid: false, narrow: false },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> One screen class holds the widgets and, in its click handlers, the rules." },
    { tag: "fix", html: "<b>Separate the model.</b> <code>CoffeeMenu</code> has the price rule and the shot limit and knows no screen." },
    "<b>Server MVC.</b> Front controller → <code>OrderController</code> → view <code>order</code> + a model map → a template prints the page, once.",
    "<b>MVP.</b> Click → presenter → <code>showPrice</code>, <code>setOrderEnabled</code>: the presenter pushes every time.",
    "<b>MVVM.</b> Click → <code>addShot</code> → <code>price.set</code> → the bound label. <code>canOrder</code> unchanged: silence.",
    "<b>One-way data flow.</b> Action → <code>reduce</code> → new state → <code>render</code>.",
    "<b>Push or bind.</b> Who tells the screen: the presenter, or a binding.",
    "<b>Today.</b> Spring MVC, .NET MVVM, React and Redux, Unreal UMG view models.",
  ],
});
