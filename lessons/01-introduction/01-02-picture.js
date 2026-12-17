/* 01-02 MVC: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (lesson 01-06) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("01-02", {
  title: "Model / View / Controller: three patterns in one triad",
  label: "Before: one object does everything; the triad of model, views and controller; Observer, Composite and Strategy inside it; two more patterns; today's variants",
  page: "01-02-mvc.html",
  legend: { state: "the model: data + rules", concrete: "views", message: "the controller", abstract: "the pattern behind it", fail: "what breaks" },
  root: { gap: 22, items: [
    { label: "Before: everything in one object", n: 1, tone: "fail", wrap: 90, lines: [
      "A second view = a second copy of the data. New input behavior = edit the class. Testing the rules needs a screen.",
    ] },
    { id: "triad", label: "The triad", sub: "key + → setValue(1) → model 0 -> 1, notifying 2 views", gap: 56, narrow: { cols: 1, gap: 34 }, items: [
      { id: "ctrl", label: "Controller", sub: "reacts to input", kind: "message", icon: "message" },
      { id: "model", label: "Model", sub: "data + rules; knows no view class", kind: "state", icon: "data" },
      { id: "views", label: "Views", sub: "ask the model, then draw", kind: "concrete", icon: "window" },
    ] },
    { id: "three", label: "Three patterns", cols: 3, narrow: { cols: 1 }, items: [
      { label: "Observer", n: 2, sub: ["model notifies, views ask", "table · bars · pie of the same data", "a 4th view joins: model unchanged"], kind: "abstract", icon: "eye" },
      { label: "Composite", n: 3, sub: ["CompositeView is a View and has Views", "window → number, sidebar → bar"], kind: "abstract", icon: "tree" },
      { label: "Strategy", n: 4, sub: ["the controller is replaceable", "edit ↔ read-only: the key is ignored"], kind: "abstract", icon: "switch" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Also in MVC", n: 5, wrap: 44, lines: [
        "Factory Method: a view names its default controller class.",
        "Decorator: add scrolling to a view by wrapping it.",
      ] },
      { label: "Today", n: 6, wrap: 46, lines: [
        "Server MVC: one page per request, no subscription.",
        "MVVM: data binding = Observer in another form.",
        "Component trees (UI frameworks) = Composite.",
      ] },
    ] },
  ] },
  links: [
    { from: "ctrl", to: "model", kind: "message", label: "change" },
    { from: "model", to: "views", kind: "message", dashed: true, label: "notify" },
  ],
  flow: [
    { tag: "problem", html: "<b>Before.</b> Data, drawing and input in one object." },
    "<b>Observer.</b> The model notifies; each view asks for what it needs.",
    "<b>Composite.</b> A view made of views is still a view.",
    "<b>Strategy.</b> Swap the controller, keep the view.",
    "<b>Also.</b> Factory Method and Decorator.",
    "<b>Today.</b> Server MVC, MVVM, component trees.",
  ],
});
