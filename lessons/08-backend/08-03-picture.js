/* 08-03 Unit of Work: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture), not the steps of the page's scene "work".
   Statements and balances are from examples/08-03 (write-immediately, unit-of-work). */
GofLab.onePicture.define("08-03", {
  title: "Unit of Work: change objects freely; write once, all or nothing",
  label: "Every change written at once and a transfer that stops halfway; a unit of work with an identity map, snapshots, new and removed lists; dirty means different from the snapshot; one transaction at commit; rollback and restore on failure; write order and locking; where it is used; the patterns inside",
  page: "08-03-unit-of-work.html",
  legend: { client: "business code", concrete: "the unit of work", state: "identity map, snapshots, dirty", instance: "a domain object", plumbing: "the database, SQL", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 60, narrow: { cols: 1, gap: 30 }, items: [
      { id: "client", label: "Business code", sub: ["load, change, register", "one commit at the end"], kind: "client", icon: "client" },
      { id: "work", label: "UnitOfWork", n: 2, kind: "concrete", items: [
        { label: "Identity map", sub: ["one object per row", "load A twice: 1 SELECT"], kind: "state", wrap: 24 },
        { label: "Snapshots", n: 3, sub: ["dirty = differs from it", "changed back: not written"], kind: "state", wrap: 26 },
        { label: "New, removed", sub: ["registerNew(C)", "registerDeleted(D)"], kind: "instance", wrap: 24 },
      ], cols: 3, mid: { cols: 1 }, narrow: { cols: 1 } },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { id: "commit", label: "commit(): one transaction", n: 4, kind: "plumbing", pre: ["BEGIN", "INSERT C", "UPDATE A = 70", "UPDATE B = 80", "DELETE D", "COMMIT"] },
      { id: "fail", label: "A statement fails", n: 5, kind: "plumbing", pre: ["BEGIN", "UPDATE A = 120", "UPDATE B = 30 -> failed", "ROLLBACK", "restored: A=70 B=80"] },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "Each change its own UPDATE: three bills, 3 round trips; a transfer stops halfway: A=40 B=50." },
        "A unit of work kept across requests: stale objects.",
        "Going on after a failed commit without restoring or discarding the objects.",
      ] },
      { plain: true, dir: "col", gap: 14, items: [
        { label: "Order and locking", n: 6, wrap: 46, lines: ["Inserts parent first, deletes child first.", "A version column catches a lost update (optimistic locking)."] },
        { label: "Today", n: 7, kind: "plumbing", wrap: 46, lines: ["JPA EntityManager: persistence context, persist, remove, flush.", "EF DbContext; Hibernate and SQLAlchemy sessions."] },
        { label: "Inside it", n: 8, wrap: 46, lines: ["Memento (05-06): the snapshots.", "Command (05-02): the pending changes."] },
      ] },
    ] },
  ] },
  links: [{ from: "client", to: "work", label: "load · commit", kind: "message", narrow: { label: "" } }],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> Each change is written at once: chatty, and a transfer can stop between its two statements (<code>A=40 B=50</code>)." },
    { tag: "fix", html: "<b>The unit of work.</b> An identity map (one object per row), a snapshot of each, a list of new and a list of removed objects." },
    "<b>Dirty</b> = differs from its snapshot. Only dirty objects are written.",
    { tag: "fix", html: "<b>Commit.</b> Inserts, updates and deletes between one <code>BEGIN</code> and one <code>COMMIT</code>." },
    { tag: "fix", html: "<b>Failure.</b> <code>ROLLBACK</code>, and the objects are restored from their snapshots: nothing half-done." },
    "<b>Order and locking.</b> Foreign keys decide the order; a version column guards against lost updates.",
    "<b>Today.</b> JPA's <code>EntityManager</code>, EF's <code>DbContext</code>, ORM sessions.",
    "<b>Inside.</b> Snapshots are mementos; pending changes can be commands.",
  ],
});
