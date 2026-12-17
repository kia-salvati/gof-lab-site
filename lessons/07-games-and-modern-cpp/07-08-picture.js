/* 07-08 Type erasure and engine subsystems: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet can load it too.
   The numbers 1 to 7 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/07-08 (function-commands, value-erasure, sbo-probe, subsystems);
   the sizes are measured with g++ 16 / libstdc++ on x86-64 and are implementation-specific, as the page says. */
GofLab.onePicture.define("07-08", {
  title: "Type erasure: remember the type in the constructor, forget it everywhere else",
  label: "A lambda, a function and a member function cannot inherit from Command; a wrapper whose template constructor builds a Model for the real type and keeps only the Concept; a key map of std::function with undo; a Drawable value type and a std::any blackboard; the measured small buffer; the family of function wrappers; a singleton against subsystems that live with their session",
  page: "07-08-type-erasure.html",
  legend: { client: "game code", concrete: "the wrapper, a subsystem", abstract: "the hidden interface (Concept)", instance: "the held object (Model&lt;T&gt;)", creation: "the template constructor", plumbing: "storage: the small buffer or the heap", state: "lifetimes", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 50, narrow: { cols: 1, gap: 30 }, items: [
      { id: "any", label: "Any callable", n: 1, kind: "client", sub: ["a lambda · quickSave()", "Hud::togglePause", "no common base class"] },
      { id: "wrapper", label: "The wrapper: std::function<void()>", n: 2, kind: "concrete", gap: 40, items: [
        { id: "concept", label: "Concept", kind: "abstract", sub: "call() · clone()" },
        { id: "model", label: "Model<F>", kind: "instance", sub: ["holds F", "made by the compiler"] },
      ] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "A key map of std::function", n: 3, kind: "client", pre: ["press d: move right -> x 1", "press p: pause on", "press s: quick save written", "undo -> x 2", "undo -> x 1"] },
      { label: "Drawable, and std::any", n: 4, kind: "concrete", wrap: 46, lines: ["One vector holds circle r=2 | label \"Start\" | number 42.", "A copy with its first item replaced says circle r=5; the original still says circle r=2.", "std::any read as the wrong type: nothing converted (bad_any_cast)."] },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "The small buffer, measured", n: 5, kind: "plumbing", wrap: 30, lines: ["g++ 16 / libstdc++: implementation-specific.", "std::function: 32 bytes; inside if ≤ 16 bytes and copyable as plain bytes.", "A shared_ptr capture (16 bytes): heap.", "std::any: 16 bytes; inside up to 8."] },
      { label: "The wrapper family", n: 6, kind: "concrete", wrap: 30, lines: ["function (C++11) · move_only_function (C++23)", "copyable_function, function_ref (C++26)", "Unreal: TFunction · TUniqueFunction · TFunctionRef"] },
      { label: "What breaks", tone: "fail", wrap: 30, lines: [
        { n: 1, tag: "problem", text: "A wrapper class per action, written by hand." },
        "An indirect call; maybe a heap allocation; the type is gone.",
        { n: 7, tag: "problem", text: "A singleton keeps session 1's 150 points for session 2." },
      ] },
    ] },
    { label: "Services: a singleton, or subsystems owned by a host", n: 7, kind: "state", cols: 2, narrow: { cols: 1 }, items: [
      { label: "GlobalScore (a static)", tone: "fail", wrap: 40, lines: ["Session 1 starts with score 0, ends with 150.", "Session 2 starts with score 150, ends with 300."] },
      { label: "GameSession + subsystems", kind: "concrete", wrap: 40, lines: ["initialize Score, then Save (which uses Score).", "Starts with score 0, ends with 150.", "deinitialize Save (saved score 150), then Score.", "Session 2 starts with score 0 again."] },
      { label: "Unreal", kind: "plumbing", wrap: 70, flex: 2, lines: ["UEngineSubsystem · UEditorSubsystem · UGameInstanceSubsystem · ULocalPlayerSubsystem", "Initialize / Deinitialize; GetSubsystem<T>()"] },
    ] },
  ] },
  links: [
    { from: "any", to: "wrapper", label: "template constructor", kind: "creation", narrow: { label: "" } },
    { from: "model", to: "concept", label: "implements", kind: "abstract", dashed: true, narrow: { label: "" } },
  ],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> The book's Command wants a subclass per action; a lambda, a function and a member function can't inherit." },
    { tag: "fix", html: "<b>The trick.</b> A template constructor builds <code>Model&lt;F&gt;</code> (remember); the wrapper keeps only the <code>Concept</code> (forget); a call goes wrapper → Concept → Model → F; a copy is a <code>clone()</code>." },
    "<b>Commands.</b> One map of <code>std::function&lt;void()&gt;</code> holds lambdas, a function pointer and a bound member; undo is a vector of reverse actions.",
    "<b>Values.</b> <code>Drawable</code> holds a Circle, a Label or 42, and copies are independent; <code>std::any</code> gives a value back only as the type that was stored.",
    "<b>The small buffer.</b> Small, plain callables live inside the wrapper; the limits are the library's, so measure.",
    "<b>The family.</b> Owning and copyable, owning and move-only, or a non-owning reference: in the standard and in Unreal.",
    { tag: "fix", html: "<b>Subsystems.</b> One service per host, initialized in order, shut down in reverse, fresh for every session." },
  ],
});
