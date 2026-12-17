/* 07-03 Component and ECS: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 07) can load it too.
   The page has no scene: the numbers 1 to 8 are the lesson's parts in reading order (the list under the picture).
   Output lines: examples/07-03 (components, mini-ecs). The three times: the lesson's own measurement (1,000,000 bodies, see the page). */
GofLab.onePicture.define("07-03", {
  title: "Component: an object is the sum of its parts. ECS: it is only the name on the rows",
  label: "A game object as a container of an input, a physics and a graphics part with shared state; four recipes from one tray of parts; an entity-component system with packed arrays and systems; data locality; the Unreal names",
  page: "07-03-component-ecs.html",
  legend: { instance: "a live object or entity", abstract: "a part's contract", concrete: "a concrete part", state: "data: shared state, component arrays", client: "the world, a system", creation: "a recipe", fail: "what breaks" },
  root: { gap: 22, items: [
    { id: "obj", label: "GameObject: a container of parts", n: 2, kind: "instance", gap: 26, narrow: { dir: "col", gap: 16 }, items: [
      { id: "in", label: "input part", sub: "ScriptedKeys, Roll, Flutter: sets vx", kind: "concrete" },
      { id: "ph", label: "physics part", sub: "SolidBody, GhostBody: moves x", kind: "concrete" },
      { id: "gr", label: "graphics part", sub: "Sprite: draws at x", kind: "concrete" },
      { id: "st", label: "shared state", sub: "x, vx, solid", kind: "state", icon: "data" },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Recipes: three kinds from one tray", n: 3, kind: "creation", wrap: 44, lines: [
        "player = keys + solid body + sprite",
        "boulder = roll + solid body + sprite",
        "bat = flutter + ghost body + sprite",
      ] },
      { label: "The run", n: 4, pre: ["frame 3  .^..@O....  both blocked", "the physics part is swapped", "frame 6  ..^O...@..  passed through"], narrow: { pre: ["frame 3  .^..@O....", "  both blocked", "physics part swapped", "frame 6  ..^O...@..", "  passed through"] } },
    ] },
    { label: "ECS: entity = id · component = a row in a packed array · system = behavior", n: 6, gap: 30, narrow: { dir: "col", gap: 18 }, items: [
      { id: "arrays", label: "Packed arrays", kind: "state", pre: ["positions  [knight slime tree arrow]", "velocities [knight slime arrow]", "healths    [knight slime]"] },
      { id: "systems", label: "Systems", kind: "client", sub: ["movement: all with Position + Velocity", "lava: all with Position + Health", "destroy slime: the arrow fills its slot"] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Data locality (1,000,000 bodies, measured)", n: 7, kind: "state", wrap: 44, lines: [
        "Pointers to scattered objects: ≈ 7.7 ms",
        "Contiguous 64-byte objects: ≈ 3.4 ms",
        "Contiguous 16-byte hot data: ≈ 0.63 ms",
      ] },
      { label: "How parts talk", n: 5, wrap: 44, lines: [
        "Shared state in the container: order matters.",
        "Direct references: fast, coupled.",
        "Messages: decoupled, harder to follow.",
      ] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, tag: "problem", text: "One class with input, physics and graphics; a class tree where the boulder needs two branches." },
        "A removed entity's id comes back: pair it with a generation (07-04).",
        "ECS without many entities: ids and queries for nothing.",
      ] },
      { label: "In Unreal", n: 8, kind: "plumbing", wrap: 44, lines: [
        "AActor = container; UActorComponent → USceneComponent → UPrimitiveComponent.",
        "Mass = fragments (data), archetypes, processors (logic).",
      ] },
    ] },
  ] },
  links: [{ from: "systems", to: "arrays", label: "walk", kind: "message", narrow: { label: "" } }],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> One class does everything, or a tree that can't hold “collides and draws, no input”." },
    { tag: "fix", html: "<b>The container.</b> A <code>GameObject</code> with an input, a physics and a graphics part and the state they share." },
    "<b>Recipes.</b> Player, boulder and bat are three mixes of the same six parts.",
    "<b>The run.</b> Player and boulder block each other in frame 3; the player's physics part is swapped; they pass through each other.",
    "<b>How parts talk.</b> Shared state, direct references, or messages.",
    "<b>ECS.</b> Entities are ids, components are rows in packed arrays, systems are “for all with A and B”.",
    "<b>Data locality.</b> Packed hot data is walked about 12 times faster than scattered objects.",
    "<b>Unreal.</b> Actor components for composition; Mass for ECS-style data.",
  ],
});
