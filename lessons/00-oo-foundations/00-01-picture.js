/* 00-01 Objects, interfaces and dispatch: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (in 00-05) can load it too. The page has no scene: the numbers are the picture's own reading order. */
GofLab.onePicture.define("00-01", {
  title: "Objects, requests, interfaces, and who decides which code runs",
  label: "A client sends a request to an object; the object's operations guard its data; a type names a set of signatures; one request reaches three receivers; C++, Java and JavaScript each find the code their own way",
  page: "00-01-objects-interfaces-dispatch.html",
  legend: { client: "client: the caller", message: "a request", instance: "a live object (the receiver)", concrete: "operations, concrete classes", state: "data inside an object",
    abstract: "type / interface", plumbing: "language machinery", fail: "what breaks" },
  root: { gap: 24, items: [
    { plain: true, gap: 70, narrow: { cols: 1, gap: 34 }, items: [
      { id: "client", label: "Client", sub: ["sends a request:", "account.deposit(100)"], kind: "client", icon: "client", n: 2 },
      { id: "object", label: "An object = the receiver", sub: "requests are the only way in: encapsulation", kind: "instance", n: 1, flex: 2, gap: 14, narrow: { cols: 1 }, items: [
        { id: "ops", label: "Operations", sub: ["deposit withdraw close balance", "the only code that touches the data"], kind: "concrete", icon: "concrete" },
        { id: "data", label: "Data", sub: ["balance_  open_", "hidden: the representation"], kind: "state", icon: "data" },
      ] },
    ] },
    { id: "types", label: "Signature → interface → type", sub: "interface = all signatures of an object · type = a name for an interface", n: 3, gap: 60, narrow: { cols: 1, gap: 34 }, items: [
      { id: "widget", label: "Widget", sub: ["name() area() draw() click()", "subtype: contains all of Shape"], kind: "abstract", icon: "interface" },
      { id: "shape", label: "Shape", sub: ["name() area()", "supertype of Widget"], kind: "abstract", icon: "interface" },
    ] },
    { id: "poly", label: "One request, three receivers: polymorphism", sub: "dynamic binding: request + receiver pick the code, at run time", n: 4, cols: 3, narrow: { cols: 1 }, items: [
      { label: "aRect", sub: "area() → 12", kind: "instance", icon: "object" },
      { label: "aSquare", sub: "area() → 25", kind: "instance", icon: "object" },
      { label: "aTriangle", sub: "area() → 12", kind: "instance", icon: "object" },
    ] },
    { id: "engines", label: "How each language finds the code", n: 5, cols: 3, narrow: { cols: 1 }, items: [
      { label: "C++", sub: ["object's vptr → class vtable → slot", "dynamic: only virtual"], kind: "plumbing", icon: "table" },
      { label: "Java", sub: ["the receiver's class, at run time", "dynamic: all but private / static"], kind: "plumbing", icon: "runtime" },
      { label: "JavaScript", sub: ["own properties → prototype chain", "dynamic: all but #private"], kind: "plumbing", icon: "layers" },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "Birth and death", wrap: 44, lines: [
        { n: 6, text: "Constructor: runs at birth, in all three languages." },
        "Destructor: C++ only, at a known moment (scope end): open … close.",
        "Java / JS: close() by hand: try-with-resources, finally.",
      ] },
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 7, text: "C++ base class without a virtual destructor: delete through Base* runs the wrong destructor." },
        "C++ without virtual: the declared type picks the function. It compiles.",
        "A kind tag + the same switch in every function.",
      ] },
    ] },
  ] },
  links: [
    { from: "client", to: "object", label: "request", kind: "message" },
    { from: "widget", to: "shape", label: "is a subtype of", kind: "abstract" },
  ],
  flow: [
    "<b>Object</b> = data + the operations on it. Operations are the only way to the data.",
    "<b>Request.</b> A client asks the receiver; it never looks inside.",
    "<b>Type</b> = a name for a set of signatures. A subtype's set contains its supertype's.",
    "<b>Polymorphism.</b> The same <code>area()</code> to three receivers: 12, 25, 12.",
    "<b>Lookup.</b> C++ vtable (only <code>virtual</code>) · Java receiver's class · JS prototype chain.",
    "<b>Lifecycle.</b> Constructors everywhere; destructors only in C++.",
    { tag: "problem", html: "<b>Missing <code>virtual</code> destructor:</b> the wrong destructor runs; anything may happen." },
  ],
});
