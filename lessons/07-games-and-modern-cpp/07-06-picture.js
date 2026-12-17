/* 07-06 RAII, ownership and value semantics: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet can load it too.
   The numbers 1 to 7 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines and counts are from examples/07-06 (scope-cleanup, ownership, moves, book-rewrite); the 8 bytes are the page's own measurement. */
GofLab.onePicture.define("07-06", {
  title: "RAII and ownership: the owner is in the type, the compiler writes the cleanup",
  label: "Cleanup at the bottom of a function is skipped by a throw; a guard object acquires in its constructor and releases in its destructor on every exit; four kinds of owner and the borrowers; a cycle of shared pointers and the weak pointer that breaks it; rule of zero and rule of five; the book's samples rewritten; where it is used today",
  page: "07-06-raii-and-ownership.html",
  legend: { client: "code that uses a resource", concrete: "the guard / owning class", instance: "a live resource", plumbing: "the compiler's calls", state: "owner counts", message: "a move", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "Cleanup at the bottom", n: 1, tone: "fail", pre: ["open level.dat", "load texture hero.png", "error: missing mesh rock.obj", "still held: hero.png, level.dat"] },
      { label: "A guard per resource (RAII)", n: 2, kind: "concrete", pre: ["open level.dat", "load texture hero.png", "free texture hero.png", "close level.dat", "error: missing mesh rock.obj", "still held: nothing"] },
    ] },
    { label: "Who owns it? Say it in the type", n: 3, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { id: "value", label: "A value member", kind: "concrete", wrap: 26, sub: ["inside its whole, dies with it", "the default"] },
      { id: "unique", label: "unique_ptr", kind: "message", wrap: 26, sub: ["one owner; moves, never copies", "8 bytes here, like a raw pointer", "after the move: queue holds nothing"] },
      { id: "shared", label: "shared_ptr", kind: "state", wrap: 26, sub: ["many owners, counted", "rock.png: 1, 3, 2, 1, 0", "freed at 0"] },
      { id: "weak", label: "weak_ptr", kind: "client", wrap: 26, sub: ["watches, owns nothing", "lock(): orc", "after the orc dies: target lost"] },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "Borrowers", kind: "client", wrap: 30, lines: ["T& and T*: use it for a call, never free it.", "A raw pointer in C++20 code means “I don't own this”."] },
      { label: "A cycle, and its fix", n: 4, kind: "state", wrap: 30, lines: ["squad and member own each other with shared_ptr: the count stops at 1.", "Make the back-pointer a weak_ptr: squad destroyed, member ben destroyed."] },
      { label: "Rule of zero, rule of five", n: 5, kind: "concrete", wrap: 30, lines: ["Mesh: only self-managing members, writes none of the five.", "GpuBuffer: wraps a raw id, writes all five.", "Its move: std::exchange leaves 0 behind; noexcept."] },
    ] },
    { plain: true, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 30, lines: [
        { n: 1, tag: "problem", text: "A throw or an early return skips the cleanup lines: leaks." },
        "Two owners of one thing: freed twice.",
        { n: 4, tag: "problem", text: "shared_ptr both ways: nothing is ever freed." },
        "A destructor that throws: the program ends.",
      ] },
      { label: "The book, rewritten", n: 6, kind: "plumbing", wrap: 30, lines: ["Rules for programmers: “the composite deletes its children” (p. 191), delete i (p. 193), IteratorPtr (p. 299).", "Today one type says it: vector<unique_ptr<Equipment>>.", "Both print: 950 · alive 4 · after 0."] },
      { label: "Today", n: 7, kind: "plumbing", wrap: 30, lines: ["Unreal, plain C++: TUniquePtr, TSharedPtr, TWeakPtr.", "UObjects: the garbage collector; UPROPERTY TObjectPtr (strong), TWeakObjectPtr (weak).", "Java: try-with-resources. JS: finally."] },
    ] },
  ] },
  flow: [
    { tag: "problem", html: "<b>The problem.</b> Release calls at the end of a function run only if you reach the end: the throw leaves <code>hero.png, level.dat</code> held." },
    { tag: "fix", html: "<b>RAII.</b> The constructor acquires, the destructor releases; the compiler calls it on every exit, newest first: <code>still held: nothing</code>." },
    "<b>The owners.</b> A value member first; <code>unique_ptr</code> for one owner; <code>shared_ptr</code> only for real sharing; <code>weak_ptr</code> or a reference to watch or borrow.",
    { tag: "problem", html: "<b>Cycles.</b> Shared owners that own each other never reach 0; make one direction weak." },
    "<b>Zero or five.</b> Classes built from self-managing members write no special member; the one class that wraps a raw handle writes all five.",
    "<b>The book's C++.</b> Ownership kept in comments becomes ownership in types; the output is the same.",
    "<b>Today.</b> Unreal's smart pointers for plain C++, its garbage collector for <code>UObject</code>s; scoped release in Java and JavaScript.",
  ],
});
