/* 08-09 Transactional Outbox and reactive streams: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (this lesson is the last of module 08) can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/08-09 (outbox-relay, reactive-flow). */
GofLab.onePicture.define("08-09", {
  title: "Outbox and reactive streams: write the event with the data; deliver at least once; the receiver sets the pace",
  label: "A service writes a loan and an outbox row in one transaction; a relay publishes unsent rows to a broker and marks them sent; a crash repeats a message and an idempotent consumer skips it; then Observer pushing five readings at once against a reactive-streams publisher that sends only what the subscriber requested; the rules; today's tools",
  page: "08-09-outbox-and-reactive.html",
  legend: { client: "the service, the subscriber", state: "business rows, demand", instance: "an outbox row", concrete: "the relay, the consumer", abstract: "the stream interfaces", plumbing: "the database, the broker", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 50, narrow: { cols: 1, gap: 30 }, items: [
      { id: "svc", label: "LoanService", sub: ["borrow(book, member)", "never calls the broker"], kind: "client", icon: "client" },
      { id: "tx", label: "One local transaction", n: 2, kind: "plumbing", dir: "col", gap: 10, items: [
        { label: "loans", sub: ["Dune=ana, Emma=ben"], kind: "state", icon: "table" },
        { id: "outbox", label: "outbox", sub: ["#1 Dune borrowed by ana", "#2 Emma borrowed by ben"], kind: "instance", icon: "queue" },
      ] },
      { id: "relay", label: "Relay", n: 3, sub: ["unsent rows, in order:", "publish, then mark sent", "a crash in between:", "#1 goes out twice"], kind: "concrete", icon: "loop" },
      { id: "broker", label: "Broker", sub: ["received", "#1, #1, #2"], kind: "plumbing", icon: "queue" },
      { id: "consumer", label: "NotificationConsumer", n: 4, sub: ["remembers ids", "#1 seen before, skipped", "2 emails"], kind: "concrete", icon: "message" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "Dual write, commit then publish: loans {Dune=ana}, broker []." },
        { n: 1, tag: "problem", text: "Publish then commit: loans {}, broker [#1 Dune borrowed by ana]." },
        { n: 5, tag: "problem", text: "Observer pushes at its own pace: the slow observer's inbox, 5 waiting." },
      ] },
      { label: "Reactive streams: the subscriber asks", n: 6, kind: "abstract", pre: ["onSubscribe, request(2)", "onNext 12", "onNext 15", "request(2)", "onNext 11  …  onNext 14", "onComplete"] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The rules that bite", n: 7, kind: "state", wrap: 46, lines: ["1.1: never more onNext than requested.", "3.3: request inside onNext must not recurse without bound.", "3.9: request(0) is answered with onError.", "3.17: Long.MAX_VALUE means “no limit”.", "cancel: no more signals."] },
      { label: "Today", n: 8, kind: "plumbing", wrap: 46, lines: ["microservices.io: Transactional outbox, with a polling publisher or transaction log tailing.", "Java: java.util.concurrent.Flow, SubmissionPublisher.", "RxJS Observable: push, with unsubscribe."] },
    ] },
  ] },
  links: [
    { from: "svc", to: "tx", kind: "message", label: "commit", narrow: { label: "" } },
    { from: "outbox", to: "relay", kind: "message", mid: false },
    { from: "relay", to: "broker", kind: "message", mid: false },
    { from: "broker", to: "consumer", kind: "message", mid: false },
  ],
  flow: [
    { tag: "problem", html: "<b>A dual write</b> fails two ways: a loan nobody hears about, or an event for a loan that never happened." },
    { tag: "fix", html: "<b>The outbox.</b> The loan and its message row commit in one transaction; a refused borrow rolls back both." },
    "<b>The relay.</b> Publish, then mark sent. A crash in between publishes #1 twice: at least once.",
    { tag: "fix", html: "<b>The idempotent consumer.</b> <code>#1 seen before, skipped</code>: 2 emails for 2 loans." },
    { tag: "problem", html: "<b>Observer</b> pushes five readings into an inbox that cannot say “slow down”." },
    { tag: "fix", html: "<b>Reactive streams.</b> <code>request(2)</code>, two <code>onNext</code>, wait; one <code>onComplete</code> at the end; <code>cancel</code> stops it." },
    "<b>The rules.</b> Never more than requested; bounded recursion; positive requests; <code>Long.MAX_VALUE</code> = unbounded.",
    "<b>Today.</b> The outbox with a polling publisher or log tailing; <code>Flow</code> in the JDK; RxJS.",
  ],
});
