/* 08-08 Retry with backoff and jitter: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 9 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Every number is from examples/08-08 (backoff-schedules: seeds 42 and 7; retry-decorator). */
GofLab.onePicture.define("08-08", {
  title: "Retry: what may pass, a few times, later each time, at a random moment, within a budget, with a key",
  label: "Checkout calls a retrying decorator around the real client; only transient errors are retried, a few times, with waits that double up to a cap and a random jitter, within a retry budget; writes carry an idempotency key; the schedules table, the herd of ten clients, the outage run, the order of retry, breaker and timeout, and today's libraries",
  page: "08-08-retry-backoff.html",
  legend: { client: "the caller", concrete: "the wrapper, the server", abstract: "a rule of the wrapper", state: "the budget, jitter", instance: "the idempotency key", plumbing: "the run, libraries", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 56, narrow: { cols: 1, gap: 30 }, items: [
      { id: "checkout", label: "Checkout", sub: ["calls Shipments", "does not change"], kind: "client", icon: "client" },
      { id: "wrap", label: "RetryingShipments: a decorator", n: 5, kind: "concrete", cols: 2, narrow: { cols: 1 }, items: [
        { label: "Transient only", n: 2, sub: ["timeout, 503, 429: yes", "400, 404, 422: never"], kind: "abstract", wrap: 24 },
        { label: "Backoff: a Strategy", sub: ["min(cap, base × 2ⁿ)", "then jitter"], kind: "abstract", wrap: 24 },
        { label: "A few attempts", sub: ["3 in total, then the error", "goes to the caller"], kind: "abstract", wrap: 26 },
        { label: "A retry budget", n: 6, sub: ["3 + 10% of requests", "outage: 150 calls → 58"], kind: "state", wrap: 24 },
      ] },
      { id: "server", label: "ShipmentServer", n: 7, sub: ["remembers key-A-7", "a repeat: S-1 again", "no key: S-2, a duplicate"], kind: "concrete", icon: "server" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Waits in ms: base 100, cap 2000, seed 42", n: 3, kind: "plumbing", pre: ["n  expo  full  equal  decor", "0   100     9     80    196", "1   200   168    168    553", "2   400   341    286   1377", "3   800   401    780   1995", "4  1600  1220    892   1182"] },
      { label: "The herd: 10 clients, 4 retries each", n: 4, kind: "state", wrap: 44, lines: ["No jitter: all retry at 100, 300, 700, 1500 ms.", "10 retries in one 10 ms window; 4 windows used.", "Full jitter (seed 7): at most 3 in a window; 32 windows used."] },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 30, lines: [
        { n: 1, tag: "problem", text: "Retry at once, forever, on every error: hopeless 400s, a herd, duplicates." },
        "Every layer retries: 3 × 3 × 3 = 27 calls at the bottom. Retry at one layer.",
      ] },
      { label: "The order", n: 8, wrap: 30, lines: ["Retry outside the circuit breaker (08-07).", "A timeout inside each attempt.", "A refusal is never retried."] },
      { label: "Today", n: 9, kind: "plumbing", wrap: 30, lines: ["AWS SDK retry modes: backoff with jitter.", "Google's SRE book: 3 attempts, a 10% budget.", "Resilience4j Retry."] },
    ] },
  ] },
  links: [
    { from: "checkout", to: "wrap", label: "create", kind: "message", narrow: { label: "" } },
    { from: "wrap", to: "server", label: "again?", kind: "message", narrow: { label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The naive loop.</b> Hopeless 400s, clients in lockstep, multiplied layers, duplicated writes." },
    { tag: "fix", html: "<b>Only transient errors</b> are worth a retry; a 400 goes straight back." },
    "<b>The schedules.</b> Plain waits double to the cap; full, equal and decorrelated jitter (the AWS post's names) make them random. Computed from seed 42.",
    "<b>The herd.</b> Without jitter 10 retries share one 10 ms window; with full jitter at most 3.",
    "<b>The decorator.</b> <code>RetryingShipments</code> wraps <code>Shipments</code>; the wait rule is a Strategy.",
    "<b>The budget.</b> During the outage 58 calls reach the server instead of 150.",
    { tag: "fix", html: "<b>The key.</b> A lost answer, retried: <code>S-1</code> again with a key, a second shipment without." },
    "<b>The order.</b> Retry outside the breaker, a timeout per attempt.",
    "<b>Today.</b> AWS SDKs, the SRE book's limits, Resilience4j.",
  ],
});
