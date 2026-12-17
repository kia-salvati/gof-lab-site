/* 08-07 Circuit Breaker: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture), not the steps of the page's scene "run".
   Output lines and numbers are from examples/08-07 (breaker-states, fail-fast). */
GofLab.onePicture.define("08-07", {
  title: "Circuit Breaker: count, trip, refuse, try once",
  label: "Checkout calls a shipping-rates service through a circuit breaker with three states: closed counts failures in a row, open refuses calls for 30 seconds, half-open lets one trial call through; the run, the simulated waiting time, which errors count, the State pattern inside, fallbacks, and today's libraries",
  page: "08-07-circuit-breaker.html",
  legend: { client: "the caller", concrete: "the breaker, a state, the service", creation: "open: calls refused", instance: "half-open: one trial", state: "the fallback, the count", plumbing: "the clock, libraries", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 56, narrow: { cols: 1, gap: 30 }, items: [
      { id: "checkout", label: "Checkout", sub: ["calls through the breaker", "refused or failed:", "flat $5.00"], kind: "client", icon: "client" },
      { id: "breaker", label: "CircuitBreaker: 3 failures, open 30 s", n: 2, kind: "concrete", cols: 3, narrow: { cols: 1 }, items: [
        { label: "CLOSED", sub: ["calls pass", "failures in a row counted", "3 in a row → OPEN"], kind: "concrete", wrap: 24 },
        { label: "OPEN", sub: ["refused in 0 ms", "service spared", "30 s over, next call → HALF_OPEN"], kind: "creation", wrap: 24 },
        { label: "HALF_OPEN", sub: ["one trial call", "success → CLOSED", "failure → OPEN"], kind: "instance", wrap: 24 },
      ] },
      { id: "rates", label: "ShippingRates", sub: ["the protected call", "down: every call", "waits 2000 ms"], kind: "concrete", icon: "server" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "The run: 7 of 10 calls reach the service", n: 3, kind: "plumbing", wrap: 46, lines: ["t=14s: the third timeout in a row, CLOSED -> OPEN.", "t=20s, t=30s: refused, service spared.", "t=44s: the trial fails, open again. t=60s: refused.", "t=75s: the trial succeeds, HALF_OPEN -> CLOSED."] },
      { label: "What it buys (simulated)", n: 4, kind: "state", wrap: 46, lines: ["An outage of 40 s, a request every 2 s:", "without a breaker 20 timeouts, 41000 ms spent waiting;", "with one 6 timeouts, 16 refusals at 0 ms, 12800 ms."] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "No breaker: waiting calls fill the caller's threads; the caller fails too; the service gets no rest." },
        { n: 5, tag: "problem", text: "Counting every error: 3 x no such zip 00000 -> OPEN, and a good zip is refused." },
        "A healthy service is refused until the next trial.",
      ] },
      { label: "Inside: the State pattern", n: 6, wrap: 46, lines: ["CircuitBreaker is the context; BreakerState the state.", "Closed owns the count, Open the time it opened.", "Each state names the next: moveTo(new Open(now))."] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Fallbacks", n: 7, kind: "state", wrap: 46, lines: ["A default value, a cached value, a reduced page,", "“we will do it later”, or a clear error.", "The caller chooses, per operation."] },
      { label: "Today", n: 8, kind: "plumbing", wrap: 46, lines: ["Resilience4j: a failure rate over a sliding window,", "CallNotPermittedException, several half-open trial calls,", "transition events for monitoring."] },
    ] },
  ] },
  links: [
    { from: "checkout", to: "breaker", label: "call", kind: "message", narrow: { label: "" } },
    { from: "breaker", to: "rates", label: "if not open", kind: "message", dashed: true, narrow: { label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> Calls wait 2000 ms each for a hung service; threads fill; the caller fails too." },
    { tag: "fix", html: "<b>Three states.</b> Closed → open at 3 failures in a row; open → half-open on the first call after 30 s; half-open → closed or open." },
    "<b>The run.</b> Trips at t=14s, refuses at 20, 30 and 60, a failed trial at 44, a good one at 75: 7 of 10 calls reach the service.",
    "<b>What it buys.</b> 12800 ms of waiting instead of 41000 ms; 16 refusals cost 0 ms.",
    { tag: "problem", html: "<b>Which errors count.</b> “No such zip” is an answer, not an outage: it must not trip the breaker." },
    "<b>Inside.</b> The State pattern: a context and three state objects that replace each other.",
    "<b>Fallbacks.</b> What the caller shows instead: a default, a cache, less, later, or a clear error.",
    "<b>Today.</b> Resilience4j: rate-based windows, trial calls, events.",
  ],
});
