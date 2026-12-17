/* 07-05 Event Queue and double buffering: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 07) can load it too.
   The numbers 1 to 7 are the lesson's parts in reading order (the list under the picture), not the steps of the page's scene "post".
   Output lines are from examples/07-05 (observer-vs-queue, ring-buffer, double-buffer). */
GofLab.onePicture.define("07-05", {
  title: "Event Queue: post now, handle later. Double Buffer: build the next, show the current, swap",
  label: "Observer reactions nested inside the sender's call; an event queue with post and dispatch; a ring buffer with head, tail and count; dispatch counts first; the costs; a double-buffered fire row; where engines use both",
  page: "07-05-event-queue.html",
  legend: { client: "the sender", message: "an event", plumbing: "the queue, the ring buffer", concrete: "listeners", state: "buffers, pending events", fail: "what breaks" },
  root: { gap: 22, items: [
    { label: "Event Queue", n: 2, gap: 44, narrow: { dir: "col", gap: 26 }, items: [
      { id: "sender", label: "Sender", sub: ["combat: post(event)", "returns at once"], kind: "client", icon: "client" },
      { id: "queue", label: "Queue", sub: ["first in, first out", "three +10 merge into one +30"], kind: "plumbing", icon: "queue", n: 4 },
      { id: "listeners", label: "Listeners", sub: ["score, achievements, toast", "run at dispatch: end of the frame"], kind: "concrete", icon: "concrete" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Ring buffer", n: 3, kind: "plumbing", pre: ["push d    [. . c d] head 2 tail 0", "push f    [e f c d] head 2 tail 2  full", "pop  f    [. . . .] head 2 tail 2  empty", "next = (index + 1) % N"], narrow: { pre: ["push d  [. . c d] h 2 t 0", "push f  [e f c d] h 2 t 2", "pop  f  [. . . .] h 2 t 2", "next = (index + 1) % N"] } },
      { label: "Dispatch counts first", n: 4, wrap: 40, lines: [
        "Take the batch that is waiting now; deliver exactly that.",
        "Events posted by listeners wait for the next dispatch: handled 3; waiting for next frame: 2.",
        "So a listener that answers itself costs one event per frame, not a stack overflow.",
      ] },
    ] },
    { label: "Double Buffer: a fire in a row of trees", n: 6, cols: 2, narrow: { cols: 1 }, items: [
      { label: "One buffer, in place", tone: "fail", pre: ["start    TTTTFTTTT", "frame 1  TTTFFFFFF"], sub: "cell 6 reads cell 5's new fire: depends on the loop's direction" },
      { label: "Read current, write next, swap", kind: "state", pre: ["start    TTTTFTTTT", "frame 1  TTTFFFTTT"], sub: "one tree per frame, both ways; the swap is one index flip" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "Observer: every reaction runs nested inside the sender's call; three separate +10 toasts." },
        { n: 5, tag: "problem", text: "Queue costs: stale data (events must carry values), harder tracing, silent feedback loops." },
        "Ring: full and empty both have head == tail. Keep a count.",
        "A screen read while it is drawn: tearing.",
      ] },
      { label: "Where", n: 7, kind: "plumbing", wrap: 44, lines: [
        "Unreal: ENQUEUE_RENDER_COMMAND to the render thread, FRenderCommandFence, TQueue (Spsc / Mpsc).",
        "Screens: swap chains.",
        "JavaScript: the event loop is an event queue.",
      ] },
    ] },
  ] },
  links: [
    { from: "sender", to: "queue", label: "post", kind: "message" },
    { from: "queue", to: "listeners", label: "dispatch", kind: "message" },
  ],
  flow: [
    { tag: "problem", html: "<b>Observer.</b> Reactions run now, nested inside the sender's call; nothing can be merged." },
    { tag: "fix", html: "<b>The queue.</b> <code>post</code> returns at once; <code>dispatch</code> runs at the end of the frame; three “+10” wait and merge into one “+30”." },
    "<b>Ring buffer.</b> Head and tail wrap with <code>% N</code>; a count tells full from empty.",
    "<b>Dispatch counts first.</b> What listeners post during a dispatch waits for the next one.",
    { tag: "problem", html: "<b>Costs.</b> Stale data, harder tracing, feedback loops you don't see." },
    "<b>Double buffer.</b> Read the current row, write the next, swap: <code>TTTFFFTTT</code> instead of <code>TTTFFFFFF</code>.",
    "<b>Where.</b> Render command queues and swap chains in engines; the event loop in JavaScript.",
  ],
});
