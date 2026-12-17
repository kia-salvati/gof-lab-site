/* 07-07 CRTP and policy-based design: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/07-07 (crtp-mixins, policy-turret); sizes and compiler messages are the page's own tests (g++ 16, implementation-specific). */
GofLab.onePicture.define("07-07", {
  title: "CRTP and policies: decide at compile time what never changes at run time",
  label: "Copied abilities and a subclass per combination; a CRTP mixin that calls into its derived class; clone written once; the private-constructor guard; a host template with policies and its four results; concepts; static against dynamic polymorphism; where it is used today",
  page: "07-07-crtp-and-policies.html",
  legend: { client: "game code", abstract: "a mixin, an interface, a concept", concrete: "concrete classes and policies", state: "compile-time choices", message: "a call", plumbing: "what the compiler does", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 56, narrow: { cols: 1, gap: 30 }, items: [
      { id: "mixin", label: "Describable<Derived>", n: 2, kind: "abstract", sub: ["describe(): written once", "static_cast<const Derived&>(*this)"] },
      { id: "orc", label: "Orc : Describable<Orc>", kind: "concrete", pre: ["orc: Orc (30 hp)", "drone: Drone (80 hp)", "created: orcs 2, drones 1"] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Cloneable<Derived, Base>", n: 3, kind: "abstract", wrap: 44, lines: ["CRTP implements Enemy's virtual clone() once.", "Through an Enemy&: the copy is an Orc.", "original 30 hp, clone 20 hp."] },
      { label: "The guard", n: 4, kind: "plumbing", wrap: 44, lines: ["A private constructor + friend Derived.", "class Drone : Describable<Orc> then stops with “… is private within this context”.", "Without it: compiles and runs, and the behavior is not defined."] },
    ] },
    { plain: true, gap: 56, narrow: { cols: 1, gap: 30 }, items: [
      { id: "policies", label: "Policies", n: 5, kind: "state", sub: ["Nearest · Weakest", "SingleShot · Burst", "one small class per decision"] },
      { id: "host", label: "Turret<Targeting, Firing>", kind: "concrete", sub: ["Nearest + SingleShot: brute x1", "Nearest + Burst: brute x3", "Weakest + SingleShot: sniper x1", "Weakest + Burst: sniper x3"] },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "Concepts", n: 6, kind: "abstract", wrap: 30, lines: ["TargetingPolicy: must have pick(targets).", "Turret<int, Burst>: “the required expression 'policy.pick(targets)' is invalid”."] },
      { label: "Static or dynamic?", n: 7, kind: "message", wrap: 30, lines: ["Policy: direct call, 1 byte here, fixed for life.", "SwitchableTurret: a pointer + a virtual call; switches nearest to weakest mid-fight (brute, then sniper)."] },
      { label: "Today", n: 8, kind: "plumbing", wrap: 30, lines: ["unique_ptr<T, Deleter>: 8 bytes with an empty deleter, 16 with a function pointer (here).", "basic_string's traits and allocator; enable_shared_from_this; view_interface.", "Unreal: TSharedFromThis, ESPMode.", "C++23: deducing this."] },
    ] },
    { label: "What breaks", tone: "fail", wrap: 90, lines: [
      { n: 1, tag: "problem", text: "describe / clone / count copied into every class; targeting × firing as subclasses: 2 × 2 = 4, 3 × 3 = 9." },
      "A policy is fixed per type: no switching while the game runs. Each combination is compiled separately.",
    ] },
  ] },
  links: [
    { from: "orc", to: "mixin", label: "Derived = Orc", kind: "state", narrow: { label: "" } },
    { from: "policies", to: "host", label: "template arguments", kind: "state", narrow: { label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> The same abilities pasted into every class; a subclass for every combination of two decisions." },
    { tag: "fix", html: "<b>CRTP.</b> <code>Orc : Describable&lt;Orc&gt;</code>: the base knows its derived class and calls it directly. <code>Counted&lt;Orc&gt;</code> and <code>Counted&lt;Drone&gt;</code> are different classes: orcs 2, drones 1." },
    "<b>Clone once.</b> <code>Cloneable&lt;Derived, Base&gt;</code> implements a virtual function for every class.",
    "<b>The guard.</b> A private constructor and <code>friend Derived</code> turn the wrong-Derived bug into a compile error.",
    { tag: "fix", html: "<b>Policies.</b> One host template, one parameter per decision: four turrets from four tiny classes." },
    "<b>Concepts</b> write the policy's rules down; a wrong policy is refused by name.",
    "<b>Static or dynamic.</b> Compile time when the type is known and never changes; a run-time Strategy when it changes.",
    "<b>Today.</b> Deleters, allocators and traits are policies; <code>enable_shared_from_this</code> and Unreal's <code>TSharedFromThis</code> are CRTP.",
  ],
});
