/* 08-02 Repository: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 08) can load it too.
   The numbers 1 to 8 are the lesson's parts in reading order (the list under the picture); the page has no scene.
   Output lines are from examples/08-02 (sql-in-service, repository). */
GofLab.onePicture.define("08-02", {
  title: "Repository: to the domain, storage is a collection",
  label: "SQL strings in every service and a syntax error for O'Hara; a collection-like interface; criteria objects; two implementations with the same answers; escaping and mapping in one place; one repository per aggregate; an honest in-memory twin; relatives",
  page: "08-02-repository.html",
  legend: { client: "domain code", abstract: "the repository interface", concrete: "an implementation", state: "a criteria object", plumbing: "the database, SQL, rows", fail: "what breaks" },
  root: { gap: 22, items: [
    { plain: true, gap: 60, narrow: { cols: 1, gap: 30 }, items: [
      { id: "svc", label: "NewsletterService", sub: ["asks in domain words", "Criteria.cityIs(\"Berlin\")"], kind: "client", icon: "client", n: 3 },
      { id: "repo", label: "CustomerRepository", sub: ["add · byId · matching · remove"], kind: "abstract", icon: "interface", n: 2 },
    ] },
    { id: "impls", label: "Two implementations, the same answers", n: 4, cols: 3, mid: { cols: 1 }, narrow: { cols: 1 }, items: [
      { id: "mem", label: "In memory", n: 7, sub: ["a sorted map; criteria.matches(c)", "copies in and out, same order,", "same errors"], kind: "concrete", wrap: 34 },
      { label: "Both print", pre: ["Berlin: Ana, Cem", "customer 4: O'Hara (Paris)", "customer 9: none"] },
      { id: "sql", label: "SQL-backed", n: 5, sub: ["WHERE city = 'Berlin'", "quote() once: 'O''Hara'", "toCustomer(row) once"], kind: "concrete", wrap: 34 },
    ] },
    { plain: true, cols: 2, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 46, lines: [
        { n: 1, tag: "problem", text: "SQL strings and row[1] in every service. sign up O'Hara: syntax error" },
        "A repository per table: half-saved aggregates.",
        "An in-memory twin that hands out its own objects: tests pass without save.",
        "Real code: parameterized queries, not escaping by hand.",
      ] },
      { plain: true, dir: "col", gap: 14, items: [
        { label: "One per aggregate root", n: 6, wrap: 46, lines: ["An order with its lines is saved as one thing: OrderRepository, no OrderLineRepository."] },
        { label: "Relatives", n: 8, kind: "plumbing", wrap: 46, lines: ["Adapter (04-01): rows adapted to a collection.", "Façade (04-05): one front over the storage subsystem.", "DAO, Data Mapper: what it sits on.", "Spring Data: CrudRepository, findById returns an Optional."] },
      ] },
    ] },
  ] },
  links: [{ from: "svc", to: "repo", label: "matching(criteria)", kind: "message", narrow: { label: "" } }, { from: "repo", to: "impls", dashed: true, kind: "abstract" }],
  flow: [
    { tag: "problem", html: "<b>The problem.</b> Every service glues SQL and knows the columns; <code>sign up O'Hara: syntax error</code>." },
    { tag: "fix", html: "<b>The interface.</b> <code>add</code>, <code>byId</code>, <code>matching</code>, <code>remove</code>: domain words only." },
    "<b>Criteria.</b> A query as an object: filtered in memory, or translated to a <code>WHERE</code> clause.",
    "<b>Two implementations.</b> The same client, the same answers.",
    "<b>Inside the SQL one.</b> One place escapes, one place maps; real code sends parameterized queries.",
    "<b>Scope.</b> One repository per aggregate root, not per table.",
    "<b>The in-memory twin</b> must behave like the database: copies, order, errors.",
    "<b>Relatives.</b> Adapter, Façade, DAO, Data Mapper; Spring Data generates repositories.",
  ],
});
