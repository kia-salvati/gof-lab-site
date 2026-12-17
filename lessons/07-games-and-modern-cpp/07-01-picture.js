/* 07-01 Game Loop and fixed time steps: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 07) can load it too.
   The page has no scene: the numbers 1 to 8 are the lesson's parts in reading order (the list under the picture).
   Every number is from examples/07-01 (loop-kinds, spiral, interpolation). */
GofLab.onePicture.define("07-01", {
  title: "Game Loop: real time goes in, game time comes out in equal steps",
  label: "A loop that counts frames as time runs at the machine's speed; the game loop reads input, spends the lag in fixed updates and renders once; four loops compared; the spiral of death and its cap; interpolation; who owns the loop",
  page: "07-01-game-loop.html",
  legend: { client: "the loop", concrete: "the game's code", message: "a call from the loop", state: "time: lag, step, alpha", plumbing: "the clock, the platform", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 40, narrow: { cols: 1, gap: 22 }, items: [
      { id: "clock", label: "Clock", sub: ["how long the last frame took", "monotonic: steady_clock"], kind: "plumbing", icon: "clock" },
      { id: "lag", label: "Lag (accumulator)", n: 3, kind: "state", pre: ["lag += frameTime;", "while (lag >= step) {", "    update(step);", "    lag -= step;", "}"] },
    ] },
    { id: "loop", label: "One frame of the loop", n: 2, gap: 34, narrow: { dir: "col", gap: 22 }, items: [
      { id: "input", label: "processInput()", sub: "what happened since the last frame; never waits", kind: "client", icon: "client" },
      { id: "update", label: "update(step) × N", sub: "N fixed steps: 0, 1 or more per frame", kind: "concrete", icon: "loop" },
      { id: "render", label: "render(alpha)", sub: ["once per frame", "alpha = lag / step"], kind: "message", icon: "window", n: 6 },
    ] },
    { label: "Four loops, one real second, a fast PC and an old laptop", n: 4, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "As fast as it can", tone: "fail", n: 1, sub: "2500 ms of game vs 200 ms: speed = machine" },
      { label: "Take a nap", tone: "fail", sub: "1000 ms vs 200 ms: fixes only too fast" },
      { label: "Variable step", tone: "fail", sub: "right speed, but 4.98 m vs 4.75 m" },
      { label: "Fixed step + lag", kind: "concrete", sub: "100 updates, 4.95 m on both" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", n: 5, wrap: 44, lines: [
        "Spiral of death: an update costs more than it simulates. Frames of 44, 68, 104, 140, 188, 248 ms.",
        "Cap of 5 updates per frame: frames settle at 80 ms; the game slows instead of freezing.",
        "A variable step passed to physics: results depend on the frame rate.",
        "No cap: one hitch adds seconds to the lag.",
      ] },
      { label: "Between two steps", kind: "state", n: 6, wrap: 44, lines: [
        "Interpolate: previous + (current − previous) × alpha. Smooth, one step behind.",
        "Extrapolate: current + velocity × lag. No delay, but a guess.",
        "Last state only: the box stands, then jumps.",
      ] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Who owns the loop", kind: "plumbing", n: 7, wrap: 44, lines: [
        "You: with a library (SDL, GLFW).",
        "The engine: Unreal calls Tick, in tick groups; physics sub-steps.",
        "The browser: requestAnimationFrame.",
      ] },
      { label: "Related", n: 8, wrap: 44, lines: [
        "State (05-08): the game's modes; the loop runs in all of them.",
        "Update Method (07-02): what update(step) calls.",
        "Template Method (05-10): the engine calls you.",
      ] },
    ] },
  ] },
  links: [
    { from: "clock", to: "lag", label: "+ frame time" },
    { from: "lag", to: "update", label: "− step", kind: "state", narrow: { to: "loop" } },
    { from: "input", to: "update" },
    { from: "update", to: "render" },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> A loop that counts frames as time: 2500 ms of game per second on a fast PC, 200 ms on an old laptop." },
    "<b>The loop.</b> <code>processInput</code> (no waiting) → <code>update(step)</code> × N → <code>render(alpha)</code>.",
    { tag: "fix", html: "<b>The accumulator.</b> Add the frame's real time to the lag; spend it in fixed steps; the rest waits." },
    "<b>Four loops.</b> Only the fixed step gives the same speed <b>and</b> the same result: 4.95 m on both machines.",
    { tag: "problem", html: "<b>Spiral of death.</b> Updates slower than their step; a cap of 5 per frame trades speed for a game that still responds." },
    "<b>Interpolation.</b> Draw between the last two states at <code>alpha = lag / step</code>; extrapolation guesses ahead.",
    "<b>Who owns the loop.</b> You, the engine (Unreal <code>Tick</code>) or the browser (<code>requestAnimationFrame</code>).",
    "<b>Related.</b> State for the modes, Update Method next.",
  ],
});
