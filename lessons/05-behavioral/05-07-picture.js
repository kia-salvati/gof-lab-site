/* 05-07 Observer: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   This lesson has no 2.5D scene: the numbers follow the picture's own reading order (the list under it). */
GofLab.onePicture.define("05-07", {
  title: "Observer: keep a list, announce, let them ask",
  label: "Observer: a subject keeps a list of observers; a change of state is announced with update to every entry; each observer asks the subject for the state it needs",
  page: "05-07-observer.html",
  legend: { abstract: "the two interfaces: Subject, Observer", concrete: "concrete classes", state: "the subject's state", message: "notify and update", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 70, narrow: { cols: 1, gap: 36 }, items: [
      { id: "subjects", label: "Subject side: has the state", gap: 20, dir: "col", items: [
        { id: "subject", label: "Subject", sub: ["attach, detach, notify", "a list of observers"], kind: "abstract", icon: "interface", n: 3 },
        { id: "concreteSubject", label: "ConcreteSubject", sub: ["DataObject, ClockTimer", "change the state, then notify", "notify 3 observers"], kind: "concrete", icon: "concrete", n: 2 },
      ] },
      { id: "observers", label: "Observer side: follows it", gap: 20, dir: "col", items: [
        { id: "observer", label: "Observer", sub: ["update()"], kind: "abstract", icon: "interface", n: 3 },
        { id: "concreteObserver", label: "ConcreteObserver", sub: ["BarChartView, DigitalClock", "keeps a reference to its subject", "pie chart: a 16% b 33% c 50%"], kind: "concrete", icon: "concrete", n: 4 },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, mid: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "Without the pattern: the data calls each view by name; every new view edits the data." },
        { n: 5, tag: "problem", text: "Unexpected updates: one setter starts a cascade nobody sees." },
        "Notify before the state is consistent: the view shows points 0, the account has 10.",
        "Dangling references both ways: a deleted subject, a lapsed listener.",
      ] },
      { label: "Nine implementation issues", n: 6, wrap: 46, lines: [
        "1 Mapping: a list in the subject, or a shared table.",
        "2 Several subjects: update(subject) says who changed.",
        "3 Who notifies: each setter (2 updates) or the client after the batch (1).",
        "4 Deleted subject: it tells its observers. RAII, close, AbortSignal.",
        "5 Be consistent before notify (book slip S29 is on that page).",
        "6 Push the details, or let observers pull.",
        "7 Aspects: subscribe to one kind of event.",
        "8 ChangeManager: 3 updates become 2. A Mediator, often a Singleton.",
        "9 Subject and Observer in one class.",
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "The book's sample", n: 7, wrap: 40, lines: ["ClockTimer ticks and notifies.", "DigitalClock and AnalogClock attach in their constructors and detach in their destructors.", "The book's page lost the ~ of one destructor."] },
      { label: "Today", n: 8, wrap: 44, lines: ["Browser: EventTarget, addEventListener.", "Node: EventEmitter.", "Java: PropertyChangeSupport, Flow; Observable is deprecated since 9.", "Unreal: multicast delegates."] },
    ] },
  ] },
  links: [
    { from: "subject", to: "observer", label: "observers", narrow: false },
    { from: "concreteSubject", to: "concreteObserver", label: "update()", kind: "message", narrow: { from: "subjects", to: "observers" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> The data calls every view by class name, so every new view edits the data class." },
    "<b>The solution.</b> A list of observers: change, then <code>notify</code> → <code>update</code> → each view pulls. The run ends with \"notify 3 observers\".",
    "<b>Structure.</b> Subject (attach, detach, notify) refers to Observers (update); ConcreteSubject has the state, ConcreteObserver a reference to its subject.",
    "<b>Collaborations.</b> <code>setState</code>, <code>notify</code>, <code>update</code>, <code>getState</code>. The observer that made the change waits for its own update.",
    { tag: "problem", html: "<b>Consequences.</b> Abstract coupling across layers and broadcast, paid for with unexpected updates." },
    "<b>Issues.</b> Nine choices, from where the list lives to a ChangeManager.",
    "<b>Sample.</b> A clock timer and two clocks.",
    "<b>Today.</b> Every event API you use is this pattern.",
  ],
});
