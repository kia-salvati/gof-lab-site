/* 05-05 Mediator: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   This lesson has no 2.5D scene: the numbers follow the lesson's reading order.
   Every number in it is a line of examples/05-05 (meshed-to-mediated, font-dialog, form-viewmodel). */
GofLab.onePicture.define("05-05", {
  title: "Mediator: objects call the hub, and the hub knows the rules",
  label: "Mediator: colleagues that referred to each other now refer only to a mediator; they report changes to it and it updates the others; around it the font dialog run, the structure, the two ways to report, the consequences and the look-alike patterns",
  page: "05-05-mediator.html",
  legend: { abstract: "abstract types: Mediator, Colleague", concrete: "the concrete mediator: holds the rules", instance: "colleagues: live widgets", message: "a message: \"I changed\", \"set this\"",
    state: "state: a selection, a text", fail: "what breaks" },
  root: { gap: 26, items: [
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "Before: widgets wired to each other", tone: "fail", n: 1, wrap: 44, lines: [
        "Every rule is a reference between two widgets: 4 of them.",
        "2 widget classes are written for this one dialog.",
        "A new rule or a new dialog: edit or subclass several classes.",
      ] },
      { label: "After: a director in the middle", n: 2, kind: "concrete", icon: "concrete", sub: ["references between widgets: 0", "widgets reporting to the director: 6 of 6", "the rules: in one class"] },
    ] },
    { id: "structure", label: "Structure", n: 4, gap: 30, dir: "col", items: [
      { plain: true, gap: 110, narrow: { cols: 1, gap: 40 }, items: [
        { id: "mediator", label: "Mediator", sub: ["DialogDirector", "widgetChanged(widget)"], kind: "abstract", icon: "interface" },
        { id: "colleague", label: "Colleague", sub: ["Widget", "changed(): tell my mediator"], kind: "abstract", icon: "interface" },
      ] },
      { plain: true, gap: 110, narrow: { cols: 1, gap: 40 }, items: [
        { id: "concreteMediator", label: "ConcreteMediator", sub: ["FontDialogDirector", "knows every colleague, routes requests"], kind: "concrete", icon: "concrete" },
        { id: "concreteColleague", label: "ConcreteColleagues", sub: ["ListBox, EntryField, Button", "know the mediator, not each other"], kind: "instance", icon: "object" },
      ] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The font dialog run", n: 3, kind: "state", wrap: 44, lines: [
        "Select Times: entry \"Times\", buttons on.",
        "Type Helv: the list selects \"Helvetica\".",
        "Clear the field: the list selects nothing, buttons off.",
        "Press ok: apply font \"Courier\" and dismiss.",
      ] },
      { label: "Two ways to report", n: 5, kind: "message", wrap: 44, lines: [
        "Pass yourself: widgetChanged(this). The mediator checks the sender.",
        "Observer: colleagues publish, the mediator subscribes (a form view model, 3 fields).",
      ] },
      { label: "Consequences", n: 6, wrap: 44, lines: [
        "Less subclassing: change the mediator only.",
        "Colleagues are decoupled and reusable.",
        "Many-to-many becomes one-to-many.",
        "How objects cooperate becomes a thing you can read.",
      ] },
      { label: "What breaks", tone: "fail", n: 7, wrap: 44, lines: [
        "Centralized control: the mediator grows into a monolith (a god object).",
        "Re-entrancy: a colleague reports back before the first rule has finished.",
      ] },
      { label: "Not the same as", n: 8, wrap: 44, lines: [
        "Façade: one way, a simpler front door, no new cooperation.",
        "Observer: one-to-many notifications, no rules in the middle.",
      ] },
    ] },
  ] },
  links: [
    { from: "colleague", to: "mediator", label: "mediator", kind: "message" },
    { from: "concreteMediator", to: "concreteColleague", label: "knows", kind: "message" },
    { from: "concreteMediator", to: "mediator", narrow: false },
    { from: "concreteColleague", to: "colleague", narrow: false },
  ],
  flow: [
    { tag: "problem", html: "<b>Problem.</b> Widgets hold references to each other; the classes fit only one dialog." },
    { tag: "fix", html: "<b>Solution.</b> A director in the middle: widgets report to it, it updates the others." },
    "<b>The run.</b> One user action becomes one report and the updates that follow from the rules.",
    "<b>Structure.</b> Colleagues know their mediator; the concrete mediator knows the concrete colleagues.",
    "<b>Reporting.</b> A direct call that passes the sender, or Observer subscriptions.",
    "<b>Consequences.</b> Four gains: less subclassing, decoupling, simpler protocols, cooperation made visible.",
    { tag: "problem", html: "<b>The costs.</b> A mediator that knows everything, and calls that come back while a rule is still running." },
    "<b>Look-alikes.</b> Façade simplifies in one direction; Observer broadcasts; Mediator coordinates both ways.",
  ],
});
