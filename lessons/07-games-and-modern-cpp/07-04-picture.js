/* 07-04 Object Pool: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 07) can load it too.
   The numbers 1 to 7 are the lesson's parts in reading order (the list under the picture), not the steps of the page's scene "pool".
   Output lines and counts are from examples/07-04 (hit-number-pool, stale-handle). */
GofLab.onePicture.define("07-04", {
  title: "Object Pool: allocate once; lend, take back, lend again",
  label: "3000 heap allocations for at most six live hit numbers; a pool of six slots allocated once with a free list; what to do when it is full; reset on reuse; handles with generations; pool, flyweight and prototype; where pools are used",
  page: "07-04-object-pool.html",
  legend: { client: "game code", concrete: "the pool", instance: "a slot in use", plumbing: "a free slot, the free list", creation: "the one allocation", state: "generations, handles", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 56, narrow: { cols: 1, gap: 30 }, items: [
      { id: "client", label: "Game code", sub: ["keeps a Handle{index, generation}", "never a pointer"], kind: "client", icon: "client", n: 5 },
      { id: "pool", label: "Pool: 6 slots, allocated once", n: 2, kind: "concrete", pre: ["free list: 0 1 2 3 4 5", "tick 1: show 4 -> 0 1 2 3", "tick 2: show 4 -> 4 5 (2 refused)", "        free: 3 2 1 0", "tick 4: show 3 -> 5 4 3  (LIFO)"] },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "When it is full", n: 3, wrap: 30, lines: ["Refuse (tick 2: 2 hit numbers skipped).", "Or (Nystrom's four): evict a live one, grow, size for the worst case."] },
      { label: "Reset on reuse", n: 4, kind: "instance", wrap: 30, lines: ["A slot keeps its last occupant's data.", "Acquire sets every field, or moves a fresh value in."] },
      { label: "Handles", n: 5, kind: "state", wrap: 30, lines: ["release: ++generation.", "get: nullptr unless in use and the generations match.", "A second release is ignored."] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "One heap object per hit number: 3000 allocations for at most 6 alive; fragmentation; time in the frame." },
        "A remembered index: tower A (index 0) shoots goblin: wrong target!",
        "A partial reset: the new object inherits an old field.",
        "A double release: one slot, two owners.",
      ] },
      { plain: true, dir: "col", gap: 14, items: [
        { label: "Pool, Flyweight, Prototype", n: 6, wrap: 44, lines: ["Pool: one user at a time, mutable.", "Flyweight (04-06): many users at once, immutable.", "Prototype (03-04): a template to copy into a slot."] },
        { label: "Where", n: 7, kind: "plumbing", wrap: 44, lines: ["Unreal Niagara: ENCPoolMethod None / AutoRelease / ManualRelease.", "Java: thread pools, connection pools.", "C++: std::pmr pool resources."] },
      ] },
    ] },
  ] },
  links: [{ from: "client", to: "pool", label: "acquire / get / release", kind: "message", narrow: { label: "" } }],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> A <code>new</code> and a <code>delete</code> per hit number: 3000 of each for at most 6 on screen, and a heap full of holes." },
    { tag: "fix", html: "<b>The pool.</b> Six slots allocated once; acquire takes the head of the free list, release pushes on it (LIFO: tick 4 takes 5 4 3)." },
    "<b>Full.</b> Nystrom's four answers: refuse (tick 2), evict the least important live object, grow, or size it so it never fills.",
    "<b>Reset on reuse.</b> Set every field; a slot is not cleaned for you.",
    "<b>Handles.</b> Index + generation: tower B's stale handle gets <code>nullptr</code> where tower A's index hits the goblin.",
    "<b>Look-alikes.</b> A pool lends to one user at a time; a flyweight is shared by many at once; a prototype is copied.",
    "<b>Where.</b> Niagara's pooled effects, Java's thread pools, C++ pool allocators.",
  ],
});
