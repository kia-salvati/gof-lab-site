/* 05-03 Interpreter: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so the module's cheat sheet (the last lesson of module 05) can load it too.
   The numbers are the steps of the scene "match" in 05-03-interpreter.html. */
GofLab.onePicture.define("05-03", {
  title: "Interpreter: a class per grammar rule, a tree per sentence",
  label: "Interpreter: a grammar becomes classes; a client builds a tree of terminal and nonterminal expression objects for a sentence and calls interpret with a context",
  page: "05-03-interpreter.html", scene: "match",
  legend: { client: "client: builds the tree, calls it", abstract: "AbstractExpression: interpret(context)", concrete: "terminals: the leaves", instance: "nonterminals: one class per rule",
    state: "context and travelling values", plumbing: "text: grammar, sentence", fail: "what breaks" },
  root: { gap: 26, items: [
    { plain: true, gap: 60, narrow: { cols: 1, gap: 30 }, items: [
      { id: "grammar", label: "Grammar", sub: ["expression ::= literal | alternation", "| sequence | repetition", "each rule becomes a class"], kind: "plumbing", icon: "text" },
      { id: "abstract", label: "AbstractExpression", sub: ["RegularExpression · BooleanExp", "interpret(context)"], kind: "abstract", icon: "interface" },
    ] },
    { plain: true, gap: 60, narrow: { cols: 1, gap: 30 }, items: [
      { dir: "col", plain: true, gap: 22, items: [
        { id: "client", label: "Client", sub: ["builds the tree (or a parser does)", "then calls the root"], kind: "client", icon: "client", n: [1, 2, 8] },
        { id: "context", label: "Context", sub: ["the input text, variable values", "state of ONE interpretation"], kind: "state", icon: "data", n: [2, 9] },
      ] },
      { id: "tree", label: "Abstract syntax tree: raining & (dogs | cats) *", gap: 22, dir: "col", items: [
        { id: "nonterminal", label: "NonterminalExpression", sub: ["Sequence, Repetition, Alternation", "holds subexpressions; asks them, combines"], kind: "instance", icon: "tree", n: [4, 5, 6, 7] },
        { id: "terminal", label: "TerminalExpression", sub: ["Literal 'raining', 'dogs', 'cats'", "the base case: answers by itself"], kind: "concrete", icon: "concrete", n: 3 },
      ] },
    ] },
    { plain: true, narrow: { cols: 1 }, items: [
      { label: "What breaks", tone: "fail", wrap: 44, lines: [
        "A big grammar: a class per rule becomes unmanageable. Use a parser generator.",
        "A hot loop: a tree walk is slow. Compile the tree to a flat form first.",
        "State kept in a node: the tree can no longer be reused or shared.",
      ] },
      { label: "Remember", wrap: 44, lines: [
        "Grammar → classes. Sentence → objects. Meaning → a method.",
        "The pattern does not parse: the client or a parser builds the tree.",
        "Precedence lives in the tree's shape, not in interpret.",
        "Evaluate, replace, copy: three interpreters of one tree.",
        "Many operations: move them out (Visitor, pattern switch).",
        "Same word many times: share the terminal (Flyweight).",
      ] },
    ] },
  ] },
  links: [
    { from: "grammar", to: "abstract", label: "one class per rule" },
    { from: "client", to: "nonterminal", label: "interpret(context)", kind: "message", mid: { label: "" }, narrow: false },
    { from: "nonterminal", to: "terminal", label: "children", kind: "message" },
  ],
  flow: [
    "<b>Build.</b> The client makes six node objects, children first.",
    "<b>Call.</b> It puts the input into a context and calls <code>match({0})</code> on the root.",
    "<b>Literal.</b> <code>'raining'</code> reads the input and answers {7}: the base case.",
    "<b>Repeat.</b> The sequence hands {7} to the repetition; zero copies already count.",
    "<b>Round 1.</b> The alternation asks both words: dogs fits, the union is {11}.",
    "<b>Round 2.</b> From {11}, cats fits: {15}.",
    "<b>Round 3.</b> Nothing new, so the repetition stops.",
    "<b>Answer.</b> {7, 11, 15} travels up; 15 is the end of the input: match.",
    "<b>New input.</b> The same tree with another context: <code>rainingmice</code>, no match.",
  ],
});
