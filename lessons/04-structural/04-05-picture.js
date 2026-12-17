/* 04-05 Façade: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 04) can load it too.
   The lesson has no scene: the numbers are the reading order of the list under the picture. */
GofLab.onePicture.define("04-05", {
  title: "Façade: one front door to a subsystem",
  label: "Façade: clients call one Facade; the Facade delegates to the subsystem classes; no subsystem class refers back to the Facade",
  page: "04-05-facade.html",
  legend: { client: "clients: the callers", concrete: "concrete classes: the facade, the subsystem classes", plumbing: "the book's sample: a compiler", fail: "what breaks" },
  root: { gap: 26, items: [
    { id: "clients", label: "Clients", sub: ["web controller, mobile API, retry batch", "one call each: placeOrder(order)"], kind: "client", icon: "client", n: 2 },
    { id: "subsystem", label: "The subsystem", sub: "the facade is one of its public classes", gap: 70, narrow: { cols: 1, gap: 44 }, items: [
      { id: "facade", label: "Facade", sub: ["CheckoutFacade, Compiler", "knows who does which step", "delegates, in order"], kind: "concrete", icon: "concrete", n: [2, 3, 4] },
      { id: "classes", label: "Subsystem classes", sub: ["Inventory, Payments, Shipping, Mailer", "do the work", "hold no reference to the facade"], kind: "concrete", icon: "concrete", n: 3 },
    ] },
    { id: "compiler", label: "Sample code: compile(input, output)", sub: ["Scanner, Parser + ProgramNodeBuilder (a Builder)", "ProgramNode tree (a Composite) · CodeGenerator (a Visitor)", "client 1 names 2 classes; client 2, past the facade, names 5"], kind: "plumbing", n: 5, wrap: 60 },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        { n: 1, text: "No facade: 3 clients × 4 services = 12 arrows. A changed step means 3 edits." },
        "Rules move into the facade: a god class with a nice name.",
        "A client that goes around the facade skips its undo.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        { n: 4, text: "Forward, plus its own work: release the stock when the card is declined." },
        { n: 6, text: "Abstract facade or configured facade. Public vs private classes: modules, exports." },
        { n: 7, text: "Fewer objects. Weak coupling, layers, fewer recompiles. Ease of use or generality." },
        { n: 8, text: "Not Mediator: no new behavior, the subsystem is unaware. Not Adapter: a new, simpler interface." },
      ] },
    ] },
  ] },
  links: [
    { from: "clients", to: "facade", label: "3 arrows" },
    { from: "facade", to: "classes", label: "4 arrows", kind: "message" },
  ],
  flow: [
    { tag: "problem", html: "<b>The tangle.</b> 3 clients × 4 services = 12 arrows; every client knows the order of the steps." },
    { tag: "fix", html: "<b>The front door.</b> One class at the subsystem's edge: 3 + 4 = 7 arrows." },
    "<b>Roles.</b> The Facade knows who does what and delegates; the subsystem classes do the work and hold no reference back.",
    "<b>Collaborations.</b> Forward, and translate where needed: the facade releases the stock when the card is declined.",
    "<b>The compiler.</b> <code>compile(input, output)</code> wires scanner, parser, builder, tree and code generator; client 1 names 2 classes, client 2 names 5.",
    "<b>Two issues.</b> An abstract or a configured facade; which subsystem classes are public.",
    "<b>Consequences.</b> Fewer objects for clients, weak coupling, and a choice: ease of use or generality.",
    "<b>Not</b> a Mediator (no new behavior, the subsystem does not know it) and not an Adapter (a new interface, not a converted one).",
  ],
});
