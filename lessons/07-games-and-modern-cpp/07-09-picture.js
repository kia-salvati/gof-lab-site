/* 07-09 Delegates and signals: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in this lesson, the last of module 07) can load it too.
   The numbers 1 to 7 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/07-09 (multicast, lifetime-safety); "heap-use-after-free" is the page's own AddressSanitizer test. */
GofLab.onePicture.define("07-09", {
  title: "Delegates and signals: the observer list, written once, with connections that know their lifetime",
  label: "A subject owns a signal; listeners connect and get an id; emit counts first, skips marked entries, calls a copy and prunes after; a scoped connection and a weak binding end with their listener; C++ listeners dangle, Java and JavaScript listeners lapse; order and return values; Unreal, Qt, Boost and the DOM",
  page: "07-09-delegates-and-signals.html",
  legend: { client: "the subject's owner", concrete: "the signal / delegate", instance: "listeners", creation: "connect", message: "emit / Broadcast", plumbing: "the connection list, marks, pruning", state: "lifetimes: scoped, weak, ids", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 56, narrow: { cols: 1, gap: 30 }, items: [
      { id: "subject", label: "Player", sub: ["owns the signal as a member", "hit(): onDamaged.emit(…)"], kind: "client", icon: "client" },
      { id: "signal", label: "Signal<Args...> onDamaged", n: 2, kind: "concrete", pre: ["connected: HUD 1, audio 2,", "           achievements 3", "disconnect audio: yes; again: no", "emit with no listeners:", "  nothing happens"] },
      { id: "listeners", label: "Listeners", sub: ["any callable: a lambda,", "a function, a bound member", "no base class, no Update()"], kind: "instance", icon: "object" },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "emit's rules", n: 3, kind: "plumbing", wrap: 30, lines: ["Count first.", "Skip marked entries.", "Call a copy of the slot.", "Prune after the loop.", "achievements unlock on hit 1 and leave; listeners left: 1."] },
      { label: "Lifetimes", n: 4, kind: "state", wrap: 30, lines: ["A scoped connection: popup closed, disconnected in its destructor.", "A weak binding: the expired binding was skipped and dropped; listeners: 1."] },
      { label: "What breaks", tone: "fail", wrap: 30, lines: [
        { n: 1, tag: "problem", text: "A hand-written list per subject; unsubscribe or subscribe during notify." },
        { n: 5, tag: "problem", text: "C++: a destroyed listener still on the list dangles (heap-use-after-free). Java / JS: a forgotten one lapses, kept alive and still called." },
      ] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Order and results", n: 6, kind: "message", wrap: 44, lines: ["Ours and Qt: connection order. Unreal: not defined.", "Unreal multicast: no return value. Boost: a combiner decides what an emit returns."] },
      { label: "In the engines", n: 7, kind: "plumbing", wrap: 44, lines: ["Unreal: single / multicast (AddUObject, AddSP, AddWeakLambda weak; AddLambda; AddRaw not; FDelegateHandle; Remove, RemoveAll; Broadcast).", "Dynamic multicast: UPROPERTY(BlueprintAssignable), AddDynamic + UFUNCTION (OnComponentBeginOverlap: the sparse variant).", "Qt: auto-disconnect. Boost: scoped_connection, track. DOM: signal, once."] },
    ] },
  ] },
  links: [
    { from: "subject", to: "signal", label: "emit", kind: "message", narrow: { label: "" } },
    { from: "signal", to: "listeners", label: "calls each slot", kind: "message", narrow: { label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> Every subject writes its own observer list; changing it during notify breaks the loop; a destroyed listener's pointer stays." },
    { tag: "fix", html: "<b>A signal.</b> <code>Signal&lt;Args...&gt;</code> as a member: <code>connect</code> returns an id, <code>disconnect(id)</code> takes it back, <code>emit</code> calls every slot." },
    "<b>Safe while emitting.</b> Count first, skip marked, call a copy, prune after.",
    { tag: "fix", html: "<b>Lifetimes.</b> A scoped connection disconnects in its destructor; a weak binding is skipped and dropped once its target is gone." },
    { tag: "problem", html: "<b>Two bugs.</b> C++ listeners dangle; Java and JavaScript listeners lapse." },
    "<b>Order and results.</b> Don't rely on call order unless the library promises it; multicast means no return value.",
    "<b>Today.</b> Unreal's delegates, Qt's signals and slots, Boost.Signals2, the DOM's <code>addEventListener</code>.",
  ],
});
