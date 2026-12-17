/* 07-02 Update Method and lifecycle hooks: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 07) can load it too.
   The page has no scene: the numbers 1 to 7 are the lesson's parts in reading order (the list under the picture).
   Output lines are from examples/07-02 (world-update, remove-while-iterating, lifecycle). */
GofLab.onePicture.define("07-02", {
  title: "Update Method: one step, then return; the world decides when",
  label: "A world calls update on each of its entities once per tick; spawns and removals wait until the pass is over; the lifecycle begin play, tick, end play is a template method; the constructor is not a hook",
  page: "07-02-update-method.html",
  legend: { client: "the world", abstract: "the base class: update and the hooks", concrete: "an object's own behavior", state: "state kept between updates", creation: "spawned during a tick", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 60, narrow: { cols: 1, gap: 34 }, items: [
      { id: "world", label: "World", n: 2, sub: ["tick: for each live entity, update()", "then: pending join, the dead are erased"], kind: "client", icon: "client" },
      { id: "entity", label: "Entity.update()", n: 2, sub: ["one step, then return", "Sunflower, Hive, Bee"], kind: "abstract", icon: "interface" },
      { id: "state", label: "State in fields", n: 2, sub: ["sunflower: height, bloomed", "bee: lifeLeft"], kind: "state", icon: "data" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Five ticks", n: 3, kind: "creation", pre: ["tick 2", "  hive spawns bee#1", "  + bee#1 joins", "tick 4", "  bee#1 buzz (life 0)", "  - bee#1 removed"] },
      { label: "The list changes only between passes", n: 4, wrap: 40, lines: [
        "Deferred spawn: a pending list, moved in after the pass.",
        "Deferred removal: mark dead, sweep with erase_if.",
        "Erase at once: bat (updates: 0). Mark and sweep: bat (updates: 1).",
      ] },
    ] },
    { label: "The lifecycle is a Template Method (05-10)", n: 5, gap: 34, narrow: { dir: "col", gap: 22 }, items: [
      { id: "begin", label: "beginPlay()", sub: ["once, before the first tick", "Unreal: BeginPlay, Super::BeginPlay()"], kind: "abstract" },
      { id: "tick", label: "tick(step)", sub: ["every frame, opt-in", "Unreal: Tick(float DeltaSeconds), bCanEverTick"], kind: "abstract" },
      { id: "end", label: "endPlay(reason)", sub: ["once, when it leaves", "Unreal: EndPlay(EEndPlayReason)"], kind: "abstract" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "A behavior written as a loop that waits traps the frame." },
        { n: 6, tag: "problem", text: "The constructor is not a hook: C++ calls the base version, Java sees fuel=0, JS sees no value yet." },
        "Erasing inside the pass: a skipped neighbor; in C++ a range-for over it has no defined behavior.",
      ] },
      { label: "Design questions (two from Nystrom)", n: 7, wrap: 44, lines: [
        "Where update lives: entity, component or delegate (State).",
        "Pass dt? Not needed with a fixed step.",
        "Many ticks: fields, State, or a coroutine.",
        "Dormant objects: a flag, or a list of the active ones.",
      ] },
    ] },
  ] },
  links: [
    { from: "world", to: "entity", label: "update()", kind: "message" },
    { from: "entity", to: "state", label: "keeps", narrow: { label: "" } },
    { from: "begin", to: "tick" }, { from: "tick", to: "end" },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> A sunflower's own grow-and-wait loop holds the frame until it blooms." },
    { tag: "fix", html: "<b>Update Method.</b> The world calls <code>update()</code> on each entity: one step, then return; state lives in fields." },
    "<b>Five ticks.</b> bee#1 is spawned in tick 2 and joins after the pass; it is removed after the pass of tick 4.",
    "<b>Deferred changes.</b> A pending list for spawns; mark and sweep for removals.",
    "<b>Lifecycle.</b> Begin play once → tick (opt-in) → end play once, with a reason: a Template Method.",
    { tag: "problem", html: "<b>The constructor trap.</b> A virtual call in a base constructor does not do what a hook does." },
    "<b>Design questions.</b> Where update lives, the time step, coroutines, dormant objects.",
  ],
});
