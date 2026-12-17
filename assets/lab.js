/* GoF Lab — reusable teaching widgets. No libraries, no build step. The scene / explain / onePicture engine is shared with the sister
 * courses (k8s-lab, ai-ml-lab); classDiagram, codeTabs, refactor and quiz were built for this one.
 * The SCENE, EXPLAINERS and ONE PICTURE sections below keep some examples from the Kubernetes course (a Pod, kubectl, the API server):
 * they show every option of the engine. Read "a Pod" as "an object", "the API server" as "a class"; the options are the same.
 *
 * Start a lesson script with what you need:
 *   const { $, setText, setHtml, esc, pressOne } = GofLab;
 *
 * Colors: a "kind" anywhere below is the NAME of a concept color (a CSS variable in style.css; STUDY.md has the meaning):
 *   client (blue: the caller) · abstract (orange: an abstract type / interface) · concrete (green: a concrete class) ·
 *   fail (red: a smell, what breaks; only in problem steps) · message (purple: delegation, a call between objects) · plumbing (gray) ·
 *   instance (teal: a runtime object) · creation (amber: new, a factory) · state (pink: state and data)
 *   CSS: .c-<kind> sets --c (chips, boxes) · .s-<kind> colors bold text · .picked = the learner's own selection (outline in --picked)
 *
 * Widgets (need a browser):
 *   GofLab.classDiagram(container, spec) a UML class diagram from data: the book's "Structure" picture, told in steps (CLASS DIAGRAMS below)
 *   GofLab.codeTabs(box)                 one example in C++ / Java / JavaScript (+ "as in the book"); one click switches every block on
 *                                       the page. Runs by itself on every <div class="code-tabs"> (CODE TABS below)
 *   GofLab.refactor(container, spec)     bad → good, side by side, the moved lines in matching colors, one step per move (REFACTOR below)
 *   GofLab.quiz(container, questions)    step ③ "Check it": six kinds of question, every option explains itself (QUIZ below)
 *   GofLab.lanes(container, spec)        a sequence as lanes: one lane per object, fat numbered arrows, one message per step. The default
 *                                       for the book's "Collaborations" (LANES below)
 *   GofLab.infographic(container, spec)  a flat pastel picture: icon cards on a grid, numbered arrows, tinted frames. For Problem → Solution
 *                                       and the real-world analogy (INFOGRAPHIC below)
 *   GofLab.compare(container, spec)      N cards side by side: mini picture + Purpose / Use when / Watch out. For "Relations with other
 *                                       patterns" and cheat sheets (COMPARE below)
 *   GofLab.graph(container, spec)        a node-link map on a grid: numbered arrows, tap a node to light its edges and see its lesson
 *                                       link. The pattern map of 01-03 and the course map (GRAPH below)
 *   GofLab.icon(name, { size })          one icon of the course's own flat icon kit, as an SVG string (ICONS below)
 *   GofLab.scene(container, spec)        a stepped system scene: fixed nodes + wires, packets, step rail, numbers strip, step card
 *                                       (see STEPPED SYSTEM SCENES below). Use it whenever something moves through a system.
 *   GofLab.onePicture(container, spec | id)   the lesson as ONE dense numbered picture, directly before the Recap (see ONE PICTURE below)
 *   GofLab.onePicture.sheet(container, sheet) a module's cheat sheet: several lessons' pictures in a grid
 *   GofLab.explain(el, spec)             the "👁 See it" panel under a formula or a rule (see EXPLAINERS below)
 *   GofLab.stepper(el, steps, onEnter)   Back / Next / Replay / Play-all player for a step-by-step story
 *                                       steps: [{ title, html }]   onEnter(step, index) runs your animation
 *   GofLab.slider(el, options)           labelled range slider with a live value readout
 *                                       options: { label, symbol, kind, min, max, step, value, format, onInput }
 *                                       returns { value, set(v), reset(), input }
 *   GofLab.arrowhead(options)            adds one <marker> to the page (once per id) and returns "url(#id)" for marker-end
 *                                       options: { id = "arrowhead", size = 6, refX = 8, fill, orient }
 *                                       no fill = the arrowhead takes the color of its line
 *   GofLab.player(button, idleLabel, tick, delay)
 *                                       Run / Pause loop on one button. tick() returns false when it is over.
 *                                       delay = ms, or delay(k) = ms before tick k. The button shows "❚❚ Pause" while running.
 *                                       returns { start(), stop(), running }
 *   GofLab.ticker(fn, ms)                start/stop loop: fn() is called every ms until it returns false
 *                                       returns { start(), stop(), running }
 *   GofLab.tween(ms, onFrame, onDone, options)
 *                                       calls onFrame(t) with t = 0 → 1 over ms, then onDone(). Returns cancel().
 *                                       options: { ease: GofLab.smoothstep, always: true }
 *                                       "reduce motion" on: jumps straight to onFrame(1), unless always is set
 *   GofLab.pressOne(container, attr, value)
 *                                       button group: aria-pressed = true on the button whose [attr] equals value
 *                                       CSS: .pick button[aria-pressed] in style.css
 *   GofLab.wireAnimations(root)          makes every [data-anim] block play when scrolled into view,
 *                                       and replay when its [data-replay] button is clicked
 *   GofLab.replay(el)                    restart the CSS animations inside one [data-anim] block
 *   GofLab.markCurrentNav()              highlight the current page in the top bar (and scroll it into view on phones)
 *
 * EXPLAINERS — every key concept with moving parts gets one (a formula, or a rule with numbers: quorum, maxSurge / maxUnavailable,
 * QoS classes, resource units m / Mi, DNS search paths). You write DATA (the spec), not drawing code.
 *   GofLab.explain(formulaEl, spec)      adds a "👁 See it" button under a .formula; it opens a panel with these layers (each is optional):
 *                                         says → readAloud → symbols / fields → parts → buildSteps → figure + steps → whatIf → why → again
 *                                       returns { open(), close(), refresh(), go(stepIndex, animate), whatIf(k), showBuild(lines), index, el, figure }
 *                                       refresh() = "the page's live numbers changed": call it from the page's own render function.
 *   In the formula's HTML, mark each symbol:  <span class="s-spec" data-sym="n">n</span>
 *     The same key may be used on several symbols; a group may wrap smaller symbols.
 *     Every layer below can name a key: hovering / tapping it lights up the symbol, its rows in the panel and its part of the figure.
 *   spec = {
 *     says: "html",                     1 sentence: what the rule says, in plain words
 *     readAloud: [ { say: "quorum", key: "q" }, "equals", … ]
 *                                       the formula as a spoken sentence, chunk by chunk (a plain string = a chunk with no symbol).
 *                                       Two equations: an array of two such arrays.
 *     symbols: [ { symbol: "⌊ ⌋", name: "floor", say: "floor of", means: "round down", example: "⌊2.5⌋ = 2", key: "floor" } ],
 *     symbolsTitle: "Symbols and fields",   the section's title (for YAML: "Fields")
 *     symbolsRule: "html",              the general reading rule, shown under the dictionary
 *                                       A long symbol (a flag, a field name: more than 5 characters here, more than 8 in parts) is written
 *                                       smaller and wraps inside its column; on a phone a long read-aloud chunk wraps inside its own box.
 *                                       No page CSS needed for either.
 *     parts: [ { key: "q", symbol: "html (default: copied from the formula)", means: "html, 1 line", depends: "html", fig: "q" } ],
 *                                       fig = which layer(s) of the figure light up, space-separated (default: the key)
 *     buildSteps: [ { math: "html", caption: "html, plain English", step: 2, key: "q" } ],
 *                                       the derivation, one small line at a time. step = index into steps: adds a "▶ see it" button
 *     buildTitle: "How it is built",
 *     figure: { kind: "ladder", … }     the animated picture: a kind from GofLab.explain.figures (below), or your own function
 *     steps: [ { title: "html", html: "html", stage: "q", hold: 1500 } ],
 *                                       Play / Step / Back / Replay / Reset. stage is read by the figure kind.
 *     whatIf: [ { label: "4 members instead of 3", set: { n: 4 }, html: "html", step: 3 } ],
 *                                       set is read by the figure kind; step = which step to show (default: stay).
 *                                       RULE: every what-if must visibly show the effect its text claims.
 *     why: [ "html", … ],               1–3 bullets: why it is built this way
 *     again: [ { href: "../02-workloads/02-05-rolling-updates.html", label: "02-05 Rolling updates", note: "html" } ],
 *     button: "👁 See it", open: false, whatIfReset: "Back to the real numbers", whatIfHint: "html", figureTitle: "Watch it compute",
 *     start: 0                          the step the panel opens on: an index, or "last" (the finished picture). Default: the first step
 *   }
 *   {tokens}: step titles, step html and what-if html may contain live numbers: {n} {q} {q.before} …
 *     {name|3} = 3 digits · {name|s} = negatives in brackets · {name|+} = with a plus sign. The figure kind lists its names.
 *   Figure kind "ladder": a recipe. A short list of named quantities, each computed from the page's numbers and from the rows above it.
 *     (etcd quorum: members → majority → failures tolerated · rolling update: replicas → maxSurge → maxUnavailable → most Pods / fewest Ready ·
 *      resource units: 250m → cores, 128Mi → bytes · node allocatable = capacity − reserved − eviction threshold · HPA desired replicas …)
 *     Picture: one row per quantity: its name · a bar (it can point left for a negative value) · its value. Rows appear one per step.
 *     figure: { kind: "ladder", data: () => ({ n: 3 }),                                 LIVE numbers (any names)
 *               rows: [ { key: "q", label: "quorum", kind: "message", unit: "members", digits: 0, total: false,
 *                         calc: (d, v) => Math.floor(d.n / 2) + 1,                       d = data, v = the rows above, by key
 *                         how: (d, v, t) => `⌊${t(d.n)} ÷ 2⌋ + 1`,                       optional html: how this row was computed. t(number) formats it
 *                         full: (d, v) => d.n,                                          optional: the value that fills the whole bar track
 *                         format: (value, d, v) => "2 of 3" } ],                        optional: your own text for the value (d = data, v = all rows)
 *               results: [{ token: "q", label: "quorum", kind: "message", digits: 0 }], digits: 2 }      default result: the last row
 *                                       A result is shown with its row's format ("supported? = yes"; before: too). On a result:
 *                                       format: false = the plain number · format: (value, d, v) => "text" = its own words.
 *                                       token may also name a data field; a data field that is a string is shown as it is.
 *       label: plain text, at most ~14 characters (drawn in the SVG). kind: a color name. total: true = a rule above the row.
 *       unit: rows with the same unit share one bar scale (default: every row has its own scale, so every bar is readable).
 *     step.stage:  "start" (no row yet) → the key of a row (every row down to that one is shown) → "all"
 *     whatIf.set:  any data field: { n: 5 } · { add: { n: 1 } } · { scale: { n: 2 } } · { fn: (d) => ({ … }) }
 *                  (so do not name a data field add, scale or fn: a console warning tells you. Data tokens use the figure-level digits.)
 *     group: true  on the figure (or on one row, or on a result): thousands separators, 1048576 → 1,048,576 (values, how-lines, tokens)
 *     tokens: every number in data ({n} …) and every row ({q} …), each also as {name.before}. A string in data is a token too.
 *             A row with format also gives its words: {name.text}, and before the what-if {name.before.text} (= {name.text.before}).
 *             {name} and {name.before} stay plain numbers, so {name|1} still works.
 *     figure layers: one per row key
 *   Figure kind "chain": a precedence chain / decision list. Several places are asked in a fixed order and the FIRST one that says
 *     something wins (the Namespace kubectl uses: -n flag → file → context → default · which kubeconfig file · which context · later:
 *     which StorageClass, which imagePullPolicy). Use it when the answer is a word, not a number. It is HTML, so it wraps on a phone.
 *     Picture: an optional command line, then one row per place (number · name · what it says); the winner turns green, the places after
 *     it are grayed ("not looked at"), and a result box names the answer and why. Rows appear one per step.
 *     figure: { kind: "chain", label: "plain text", data: () => ({ flag: "", file: "", ctx: "dev" }),       LIVE values (strings or numbers)
 *               command: (d) => "kubectl apply -f pod.yml",                               optional: plain text, shown as "$ …"
 *               rows: [ { key: "flag", label: "html: the -n flag", kind: "abstract",
 *                         value: (d) => d.flag,                  what this place says. "" / null / undefined / false = nothing: go on
 *                         show: (d) => `-n ${d.flag}`,           optional: the text in the row when it says something (default: the value)
 *                         none: "not given",                     the text when it says nothing (default "not set"; also a function of d)
 *                         tone: "bad",                           a DIAGNOSIS chain (a playbook: the first check that fails names the fault):
 *                                                                when this row wins, it and the result box are red, not green. Give it to
 *                                                                every fault row; the last "all fine" row has none and stays green
 *                         min: "9em",                            the least width of the row's name (default 6.5em; also on the figure)
 *                         fig: "extra layer names" } ],          a last row with value: () => "default" is the fallback
 *               after: "not asked",                             the rows behind the winner show this text instead of their own value
 *                                                              (true = "not asked"). Default: they keep their value, grayed
 *               result: { key: "ns", label: "Namespace used", kind: "concrete", none: "nothing",
 *                         value: (d, row, said) => "text", why: (d, row) => "text",        both optional (default: what the winner said · "<label> wins")
 *                         tone: "bad" · "act" · "plain" or (d, row) => one of them },      the result box (default: the winning row's tone, else green)
 *               check: (d) => null or { rows: ["flag", "file"], text: "none: kubectl refuses", why: "the flag and the file disagree" },
 *                                                              a clash: those rows and the result turn red
 *               note: "html" }                                 the line under the picture
 *       Two chains in one figure (which file? which context?): chains: [ { title: "Which file?", rows, result, check }, { … } ] instead of rows.
 *     step.stage:  "start" → the key of a row (every row down to that one is shown; the result appears once the winner is reached) → "all"
 *     whatIf.set:  as for the ladder ({ flag: "prod" } · { fn: (d) => ({ … }) })
 *     tokens: {<row key>} = the row's text · {<result key>} = the answer, {<result key>.why}, {<result key>.winner} (the winning row's label) ·
 *             every data field. Each also as {….before}. The result line under the steps shows every chain's answer (red on a clash).
 *     figure layers: one per row key, and the result key (default "result"; with several chains "result1", "result2")
 *   Figure kind "html": your own picture made of HTML rows and cards (a label selector and the Pods it matches, a rollout wave by wave).
 *     You write render(); steps, what-ifs, tokens, results, the highlight and the phone layout are done for you.
 *     figure: { kind: "html", label: "plain text", data: () => ({ app: "web", want: 3 }),      LIVE values; whatIf.set as for the ladder
 *               stages: ["selector", "pods", "verdict"],        step.stage = one of these → shown = its place (1 …); "start" = 0; "all" / none = all
 *               render: (S, shown, h) => "html",                 S = the data (with the what-if), shown = how many stages are in the picture
 *               calc: (S, shown) => "html", item: (S, shown) => "html",      the two lines under the picture (optional)
 *               values: (S, base) => ({ hits: 2, verdict: "create 1" }),     more {tokens} (the data fields are tokens already; base = no what-if)
 *               results: (S, base) => [{ label: "selected", kind: "concrete", value: 2 or "text", before: … }],   base = null without a what-if
 *               digits: 0 }                                      decimals of number tokens and results
 *       h = GofLab.explain.htmlParts, small builders that return HTML strings (escape your own texts with h.esc):
 *         h.row({ fig, at, n, label, value, state, kind, min })  number · name · value.  state: "off" (not reached) · "skip" · "win" · "bad"
 *                                                               min: "9em" = the name's least width (default 6.5em): a long value wraps first
 *         h.cards([ h.card({ fig, at, title, lines: ["app=web"], note, state, kind }), … ])   state: "in" · "out" · "new" · "bad" · "off"
 *                                                               one line of a card on its own: lines: ["app=web", { html: "tier=db", mark: true,
 *                                                               fig, at, kind, state: "off" / "bad" }]. mark = highlighted; fig / at as for any part
 *         h.out({ fig, at, html, note, tone })                  the result box.  tone: none (green) · "bad" · "act" (purple) · "plain"
 *         h.cmd("kubectl get pods")   a shell command: "$ kubectl get pods"        h.title("html")
 *         h.code("shape->draw();")    a line of CODE: monospace, no "$ " (= h.cmd(text, { prompt: false }))
 *       fig = the part's layer name(s): data-fig. parts[].fig lights it up (.ex-glow) and dims the rest (.ex-dim), as in an SVG figure.
 *       at = the stage number that adds the part: it pops in when a step reaches it. Your own HTML works too: data-fig / data-at attributes.
 *   For a new kind: GofLab.explain.stagedFigure({ root, order, time, stages, pick, scenario, draw }) does the step tweens, the what-if tween,
 *     refresh and highlight for you (see ladderFigure: it is the template). Rules: never read sizes from the DOM (the panel starts hidden),
 *     never write NaN into an attribute, and bump SVG text on phones (.ex-cap / .ex-num do it).
 *   Your own figure: GofLab.explain.figures.myKind = (stageEl, figureSpec, ui) => ({
 *       go(step, animate, fromStep) → Promise<finished>,  stop(),  refresh(),  highlight(layerNames),  apply(set, animate),
 *       values() → { token: number | string },  results() → [{ label, kind, value, before, digits }] })
 *     ui.calc and ui.item are two text lines under the picture. Only go, stop and refresh are required.
 *   GofLab.fillTokens(html, values)      the {token} filler on its own
 *   On a phone an .eq (one equation that stays on one line) that is wider than the screen wraps inside its own box.
 *   An explainer in a narrow place (a .formula inside a card of a .grid, or in one half of .pair / .two-col): while its panel is open the
 *     card takes the whole row, and a panel narrower than 640px puts the steps under the figure. No page CSS needed.
 *   CSS: FORMULA EXPLAINER in style.css (everything is .ex-…).
 *
 * STEPPED SYSTEM SCENES — one fixed picture of a system, told in steps. You write DATA (the spec), not drawing code.
 *   GofLab.scene(container, spec)        fills an empty <div id="…"> with: numbers strip · the scene (isometric tiles joined by wires, packets
 *                                       travelling on them) · packet legend + Replay / Pause / Reset · detail box · step rail (clickable dots)
 *                                       · step card (tag, title, text, tip, "What changed") with Back / "Next: <name>".
 *                                       The picture never changes between steps; a step only changes its STATE (lit / hidden nodes, badges,
 *                                       gauges, queues, wire labels, which wires carry packets) and the numbers.
 *                                       returns { go(i), open(n), next(), back(), replay(), reset(), play(), pause(), index, playing, narrow,
 *                                       id, count, card, detail, el, svg }. go(i) is 0-based; open(n) is 1-based and scrolls to the scene.
 *                                       card / detail = the CURRENT step's card / detail element (in the DOM: .sc-card-in.is-live,
 *                                       .sc-detail-in.is-live; the scene's box has data-step="<n>"). Every step's card is in the page, so
 *                                       a test must not take the first .sc-card-in: that is step 1's, hidden.
 *                                       Deep link: page.html#<id>-<n> opens step n (1-based) and scrolls to the scene (at once, not smoothly);
 *                                       clicking a step writes that hash (history.replaceState: no scroll jump, no extra Back-button entries).
 *                                       A plain link does the same, from this page or another: <a href="#apply-8">step 8</a>,
 *                                       <a href="01-02-architecture.html#apply-8">. No page script needed (tools/check.mjs links knows
 *                                       these anchors and checks n against the number of steps). From code: GofLab.scene.open("apply", 8);
 *                                       GofLab.scene.get("apply") = that scene's api.
 *                                       "Reduce motion" on: packets stand still (evenly spaced on their wires), numbers do not count up.
 *                                       Wide layout: nothing below the scene moves when the step changes, the card and the detail box are as
 *                                       tall as their tallest step (a phone's one-column layout: see stableHeight below).
 *                                       More than 12 steps (on a phone: 10): the rail wraps into rows of equal length.
 *                                       Nothing is cut off: the viewBox grows by itself when a tile, label or wire would stick out of it.
 *   spec = {
 *     id: "apply",                      hash prefix (default: the container's id). Must not be the id of an element.
 *     label: "plain text",              aria-label of the picture
 *     size: { w: 620, h: 400 },         the wide viewBox. Keep w ≈ 620: the picture is then drawn 1 : 1 and 11px text stays 11px
 *     narrow: "column",                 the phone layout (used at ≤ narrowBelow px, default 600). USE THIS: the nodes in spec order in ONE column,
 *                                       labels to the right, as tall as it needs. Wires route themselves: neighbors = a straight line, a wire that
 *                                       skips nodes = a detour on the left, a self-loop = a bracket under the tile. So ORDER THE NODES the way the
 *                                       data flows, and put nodes that appear later (hidden) last. Options: { layout: "column", w: 330, x: 60,
 *                                       gap: 104, top: 48, collapse: false, dim: true }. gap = the least distance between two nodes: a node whose
 *                                       badge + gauge + queue (over all steps) reach lower gets a taller slot, so nothing overlaps the next label.
 *                                       One node somewhere else: its own narrow: { x, y }.
 *                                       One wire: narrow: { via } or narrow: { straight: true }.
 *                                       A hidden node keeps its slot: the gap shows where it will appear. collapse: true = hidden nodes give up
 *                                       their slot and the nodes after them move up (one node only: its own narrow: { collapse: true }); the
 *                                       picture is as tall as the nodes the step shows (no empty grid under the last one; with
 *                                       stableHeight: "always" it keeps the size of its fullest step). Use it when a gap in the middle
 *                                       reads as "something is missing".
 *                                       dim: wires that are not the current step's are drawn fainter (they all share one narrow strip). A wire is
 *                                       the step's when it carries a flow, has a label / tone / cut, or joins two focus nodes; a step with no
 *                                       flows and no focus dims nothing. dim: false = never.
 *                                       By hand instead: narrow: { w: 330, h: 500 } and narrow: { x, y } on EVERY node.
 *                                       No narrow = the wide picture, scrolling sideways inside its own box.
 *     nodes: [ { id: "api", x: 528, y: 196,        center of the tile, in viewBox units
 *                type: "interface",                what the node IS in an object-oriented design. It gives the node its color and its icon:
 *                                                  client (blue) · interface (orange) · concrete (green, a class) · object (teal, a runtime
 *                                                  instance) · factory (amber) · data (pink) · runtime (gray). GofLab.scene.types has the table
 *                kind: "plumbing",                its color, when you give no type or want another one (client · abstract · concrete · message ·
 *                                                  plumbing · instance · creation · state)
 *                icon: "tree",                     its icon, when you give no type or want another one: a key of GofLab.scene.icons
 *                                                  (interface concrete object factory data runtime message tree wrapper adapter copy layers
 *                                                  terminal lock registry window glyph switch eye
 *                                                  client user server queue proxy shield db doc tool search loop memory clock table target knobs
 *                                                  cloud text bolt), or your own 24×24 path "M…"
 *                shape: "box",                     "box" (default) · "flat" (a low slab) · "cylinder" (a store)
 *                label: "API server", sub: "kube-apiserver",   plain text (drawn in the SVG). Keep both short: ≤ 14 and ≤ 22 characters
 *                labelAt: "below",                 "below" (wide default) · "above" · "right" (narrow default) · "left"
 *                bar: { label: "CPU requested", kind: "abstract", w: 96 },   a gauge; a step fills it with state.nodes.<id>.bar (0 … 1)
 *                queue: { kind: "client", cols: 8, rows: 2 },           waiting items as small squares; a step sets state.nodes.<id>.queue (a count,
 *                                                  or two kinds in one queue: a list, see the step's state below)
 *                badgeAt: [dx, dy], barAt: [dx, dy], queueAt: [dx, dy],   move one of them (offsets from the tile's center; default: stacked by the label)
 *                narrow: { labelAt, badgeAt, barAt, queueAt, x, y } } ],   the phone layout's own options (the wide ones are NOT reused there);
 *                                                  x and y only to take the node out of the column
 *     wires: [ { id: "api-etcd", from: "api", to: "etcd",               drawn from tile edge to tile edge, arrowhead at "to"
 *                                                  from / to may be a GROUP id: the wire then stops at that frame's edge (a client → the
 *                                                  whole cluster, a Service → a node), at the point nearest to the other end, never in the
 *                                                  frame's label. It is hidden while the frame is. Phone column: a straight line to the
 *                                                  band's edge, so put the node next to the band (or give narrow: { via })
 *                both: true,                       two-way: an arrowhead at each end, and each direction's packets keep to their own side
 *                via: [[604, 168], [604, 226]],    corner points
 *                loop: "right",                    from === to = a self-loop (a watch loop, a retry): a bracket on this side of the tile.
 *                                                  "right" (default) · "left" · "below" · "above". Or your own shape: from === to + two via points
 *                dashed: true, arrow: false,
 *                labelAt: 0.5, labelOffset: [0, -14], labelAnchor: "middle",    where a step's label pill sits (share of the wire's length + offset)
 *                labelSide: "above",               instead of an offset: "above" (the wide default) · "below" · "right" · "left" of that point
 *                                                  A wire's label is drawn on top of everything (never half behind a badge or a queue)
 *                narrow: { via, straight, loop, labelAt, labelOffset, labelAnchor, labelSide } } ],   narrow: the wide via is NOT reused. Column layout:
 *                                                  all optional. straight: true = one straight line from tile to tile instead of a detour
 *                                                  lane: for a wire that only skips slots that are empty while it is shown (hidden nodes).
 *                                                  via: [] does the same (a via with points takes the wire out of the routing for good).
 *                                                  Safety net: a straight / via: [] wire that would cross a tile which is SHOWN in a step that
 *                                                  shows the wire is routed as a detour after all (never a line through a tile).
 *                                                  Its label then sits at the middle of the line, to the right. A self-loop in the column
 *                                                  is a small bracket under the tile's left half, clear of the wire to the next node
 *     groups: [ { id: "cp", label: "Control plane node",            GROUP FRAMES: what is inside what (cluster ⊃ node ⊃ Pod ⊃ container).
 *                 kind: "plumbing",                 its color, only when the frame itself IS something (instance = one object's parts). Leave it
 *                                                  out (neutral) for a grouping: a tree, a subsystem, a thread. Never "fail": red comes from a step's tone
 *                 members: ["api", "etcd", "cm"],   node ids, and / or ids of other groups = nested frames: { id: "cluster", members: ["cp", "w1"] }
 *                 pad: 10,                          wide: room between the members and the frame
 *                 tab: "left",                      wide: where the label sits. "left" (default: top-left) · "right" (top-right) ·
 *                                                  "bottom-left" · "bottom-right" (the label strip is then UNDER the members: leave the
 *                                                  31 units below them, not above) · "auto" (left, or right when a wire between two nodes
 *                                                  runs through the left place and the right one is free). Labels are drawn above the
 *                                                  wires, so a wire never strikes one through. Phone: right; narrow: { tab: "left" }
 *                 fit: "shown",                     wide: the frame is the box around the members THIS STEP shows, so a hidden node leaves
 *                                                  no empty room in it (default: the box of all members, in every step). For all frames:
 *                                                  groupFit: "shown" on the spec. Wires to the frame still end at its full box
 *                 labelFit: "wrap",                 wide: the label never makes the frame wider than its members. A long label wraps onto a
 *                                                  second line (the label strip gets 13 units taller: leave 44, not 31, above the top
 *                                                  members) and what still does not fit ends in "…", with the full text as the frame's
 *                                                  tooltip (<title>). Default "grow": the frame is widened to hold its longest label, also
 *                                                  a step's (it can then reach over a neighbor: check every step). For all frames of a
 *                                                  scene: labelFit: "wrap" on the spec. USE "wrap" IN NEW SCENES.
 *                 narrow: { label: "Control plane", tab: "left" } } ],          a shorter label on a phone
 *                                       A labeled, rounded frame drawn BEHIND its members. Its size is computed, never given:
 *                                       wide = the box around the members with everything they ever show (labels, badges, gauges, queues,
 *                                       nested frames) + a strip on top that holds the label tab (top-left), so the tab never covers a member's
 *                                       label, badge or gauge. So PLACE THE NODES so that only members are inside: a non-member drawn inside a
 *                                       frame gives a console warning (the test kit fails on it). Leave about 31 units above a frame's top
 *                                       members per nesting level.
 *                                       Phone (narrow: "column") = a band over the members' rows, from edge to edge, label tab top-right; nested
 *                                       bands are inset. A band's label has one line: one longer than the band ends in "…" (full text = tooltip);
 *                                       give a shorter one with narrow: { label }, for one step with state.groups.<id>.narrow: { label }.
 *                                       The column makes room for the bands by itself. A band covers whole rows, so a group's
 *                                       members must FOLLOW EACH OTHER in the nodes list (else: a warning).
 *                                       A frame is hidden while all its nodes are hidden (and fades in with them), and dimmed while none of its
 *                                       nodes is in the step's focus. A step can say more: state.groups (below).
 *                                       A node that stands for a whole machine ("Worker 2") inside a frame named "Worker 2": label the node by
 *                                       what is in it ("Same parts"), the frame by what it is.
 *     packets: { spec: { kind: "abstract", label: "desired state" }, status: { kind: "concrete", label: "status report" } },
 *                                       the dot colors and their meaning: this is the legend under the picture (label: html)
 *     legend: [ { kind: "abstract", label: "CPU requested", shape: "bar" } ],    more legend entries. shape: "square" (default) · "bar" · "dot" · "hollow" · "stop"
 *     metrics: [ { id: "ready", label: "Ready", unit: "Pods", digits: 0, kind: "concrete", format: (v) => "text" } ],     the numbers strip.
 *                                       kind: only when the number IS desired state / actual state / …; leave it out for times, counts and settings
 *                                       (a plain tile). Never kind: "fail": a tile is red only in a step that sets tone: "fail" on it.
 *                                       digits: decimals of a number that has any left after rounding; a whole number prints whole (32, not 32.0). fixed: true =
 *                                       always that many decimals (a loss column: 1.000). format: your own text for the number; the unit is
 *                                       added after it (leave unit out, or end your text with it, if you write the unit yourself).
 *                                       label: html, shown in capitals; Greek letters keep their case (τ, η). A long label or value shrinks to
 *                                       fit its tile (a phone shows 4 tiles in a row: about 9 characters at full size); then a label wraps
 *                                       onto a second line and a value ends in "…". Aim for label ≤ 12, value with unit ≤ 10 characters.
 *     detailTitle: "On the wire", detailClass: "wire",                a box under the picture for each step's detail html (shown if any step has one).
 *                                       Write it like a terminal: lines joined by "\n". Wide: a long line wraps. One column (≤ 860px, a phone):
 *                                       lines keep their columns and the box scrolls sideways, so command output and YAML stay aligned.
 *                                       detailWrap: true = the details are sentences: wrap them at every width.
 *                                       Shared span colors inside it, no page CSS needed: <span class="cl"> client · "abs" abstract · "ok" concrete ·
 *                                       "msg" message · "sys" plumbing · "bad" failure · "obj" instance · "mk" creation · "dat" state.
 *                                       detailClass: "code" = a code listing (keeps its indentation, scrolls sideways): write every line as
 *                                       <span class="ln">…</span>, joined by "\n". "ln on" = the current line, "ln new" = an added line,
 *                                       "ln cut" = struck out, "ln bad" = the faulty line
 *     state: { … },                     the base state, same shape as a step's state. Every step starts from it (steps do NOT pile up)
 *     steps: [ {
 *       name: "Schedule",               short: shown under the rail dot and on the Next button (≤ 10 characters)
 *       tag: "step",                    "step" · "technique" · "problem" (red: break it) · "fix" · "idea" (key idea)
 *       title: "html", body: "html" or ["html", …] (2 to 4 short sentences), tip: "html" or { label: "Good to know", html },
 *       changes: [ ["+", "html: something new"], ["~", "Ready 0 → 3 Pods"], ["-", "html: gone"], ["!", "html: broken"] ],
 *       metrics: { ready: 3, pending: "–", restarts: { value: 12, tone: "fail" } },      a number counts up from the value shown before;
 *                                       a tile whose value differs from the step before is highlighted; tone "fail" = red tile
 *       detail: "html",
 *       state: {
 *         focus: ["api", "etcd"],        the nodes of this step; all others are dimmed (none given = all lit)
 *         nodes: { sched: { badge: "0/2 nodes fit", tone: "fail" (the tile turns this color; "fail" also pulses), badgeTone: "concrete",
 *                         label: "new name", sub: "new sub-label",       both only for this step (plain text)
 *                         bar: 0.44, barText: "1.75 of 4 CPU", queue: 3, queueText: "waiting", queueKind: "fail",
 *                         queue: [{ n: 3, kind: "concrete" }, { n: 2, kind: "client", hollow: true }],     two (or more) kinds in one queue, drawn
 *                                       in this order: 3 available + 2 starting Pods. hollow: true = outlined squares ("not there yet").
 *                                       Say what they mean in queueText and in legend: [{ kind: "client", label: "starting", shape: "hollow" }]
 *                         hidden: true,                          hidden: not in the picture in this step (its wires go with it)
 *                         from: "podA" } },                      it MOVED here from that node's place (a Pod rescheduled to another worker, drawn
 *                                       as two nodes: the old one hidden, this one shown): it slides in from there when the step opens
 *         wires: { "api-etcd": { label: "write", tone: "fail", cut: true, hidden: true,
 *                                blocked: true,                  stopped ON PURPOSE (a NetworkPolicy, a closed gate): gray dashes and a stop mark,
 *                                                                not red (red = failure). 0 … 1 = where the mark sits (default 0.5). Legend:
 *                                                                legend: [{ kind: "plumbing", label: "blocked on purpose", shape: "stop" }]
 *                                labelOffset: [0, -12],          move this step's label (added to the wire's own place)
 *                                labelSide: "below",             this step's label on that side of the wire ("above" "below" "left" "right")
 *                                narrow: { label: "", labelOffset: [30, 0] } } },      on a phone only: any of these values. label: "" = no
 *                                       label there (the card says it), or a shorter text, or the same label moved
 *         groups: { w1: { tone: "fail" (red frame: only in a problem step), label: "Worker 1 · full" (this step only), lit: true (bright edge),
 *                         dim: true / false, hidden: true / false (default for both: follows its nodes),
 *                         narrow: { label: "Worker 1" } } },     on a phone only (a band's label has one line)
 *                                       A component that joins later (a new node, a second replica, a load balancer): hidden: true in the BASE state,
 *                                       hidden: false in the steps that have it. It fades in when you come from a step where it was hidden.
 *         flows: [ { path: ["c-p", "p-api"], packet: "req", count: 2, period: 2.4 } ],
 *                                       dots that loop along one wire (wire: "id") or several in a row (path). "-id" = against the wire's direction;
 *                                       reverse: true = the whole path backwards. count dots, one loop every period seconds, phase 0 … 1,
 *                                       spread 1 = evenly spaced, 0.2 = one clump (a burst). Wires that carry a flow are drawn brighter.
 *                  { path: ["x-m", "m-l"], packet: "x", once: true, delay: 1.5, period: 2, hold: true } ],
 *                                       once: true = ONE trip: the dots start delay seconds after the step opens (or after Replay), travel for
 *                                       period seconds, then are gone (hold: true = they stay at the end). count defaults to 1. A sequence =
 *                                       several once-flows with growing delays (apply 0 s → store 1 s → watch event 2 s → status back 4 s).
 *         cycle: 8,                     play this step's once-flows again every 8 seconds (leave out = once, until Replay)
 *       } } ],
 *     start: 0, narrowBelow: 600,
 *     stableHeight: true,               true = wide layout (card beside the picture, > 860px): the card and the detail box are as tall as their
 *                                       tallest step, so the page below never moves. One column (≤ 860px, a phone): as tall as the current
 *                                       step, because the tallest step would leave up to half a screen of empty box under a short one; Back /
 *                                       Next are above the card there and do not move. "always" = reserve the tallest step on a phone too.
 *                                       false = never reserve
 *     onStep: (step, index, api) => { … }     your page's own side effects
 *   }
 *   Example:
 *     GofLab.scene($("demo"), { id: "demo", label: "A client calls a server", narrow: "column",
 *       nodes: [{ id: "c", x: 150, y: 200, kind: "client", icon: "client", label: "Client" },
 *               { id: "s", x: 400, y: 200, kind: "plumbing", icon: "server", label: "Server", queue: { kind: "client" } },
 *               { id: "s2", x: 400, y: 80, kind: "plumbing", icon: "server", label: "Server 2" }],
 *       wires: [{ id: "c-s", from: "c", to: "s", both: true }, { id: "c-s2", from: "c", to: "s2", both: true }, { id: "retry", from: "c", to: "c", loop: "left" }],
 *       groups: [{ id: "dc", label: "Data center", members: ["s", "s2"] }],
 *       packets: { req: { kind: "client", label: "request" }, res: { kind: "concrete", label: "response" } },
 *       metrics: [{ id: "lat", label: "Latency", unit: "ms" }],
 *       state: { nodes: { s2: { hidden: true } } },
 *       steps: [{ name: "Ask", title: "The request", body: "One GET, once.", metrics: { lat: 20 }, state: { flows: [{ wire: "c-s", packet: "req", once: true }] } },
 *               { name: "Answer", title: "The response", body: "200 OK.", changes: [["+", "a response"]], metrics: { lat: 40 },
 *                 state: { cycle: 4, flows: [{ wire: "c-s", packet: "req", once: true, period: 1 }, { wire: "-c-s", packet: "res", once: true, delay: 1, period: 1 }] } },
 *               { name: "Overload", tag: "problem", title: "Too many", body: "Requests wait.", changes: [["~", "Latency 40 → 900 ms"]],
 *                 metrics: { lat: { value: 900, tone: "fail" } },
 *                 state: { groups: { dc: { tone: "fail", label: "Data center · overloaded" } }, nodes: { s: { tone: "fail", badge: "busy", queue: 14 } },
 *                          flows: [{ wire: "c-s", packet: "req", count: 6 }, { wire: "retry", packet: "req", count: 2 }] } },
 *               { name: "Scale out", tag: "fix", title: "A second server", body: "Half the load each.", changes: [["+", "Server 2"], ["~", "Latency 900 → 40 ms"]],
 *                 metrics: { lat: 40 },
 *                 state: { nodes: { s2: { hidden: false, badge: "new" } }, flows: [{ wire: "c-s", packet: "req" }, { wire: "c-s2", packet: "req", phase: 0.5 }] } }] });
 *   Rules: colors follow STUDY.md (a node's type / kind says what it IS: the caller = client, an interface = abstract, an object = instance …); every
 *     packet kind is in packets (so it is in the legend); page-only colors also go in the page's colorkey. Red = failure only: a metric
 *     tile, node or wire is red through tone: "fail" in the step where something is wrong. Label every PROBLEM step with tag "problem"
 *     and follow it with a "fix". Texts in the picture are plain text; card texts are html. Look at it at 390px: every label readable.
 *   CSS: SCENE in style.css (everything is .scene / .sc-…).
 *
 * ONE PICTURE — the whole lesson as one dense, static, numbered picture that a learner screenshots or prints to remember it.
 *   Every lesson has one, under <h2 id="one-picture">One picture</h2>, directly before the Recap. A scene shows time, cause and failure;
 *   the picture shows everything at once: what is inside what, who talks to whom, and the scene's steps as numbered circles.
 *   You write DATA (a tree of boxes), not coordinates and not SVG.
 *   Why a helper and not hand-drawn SVG: a 900-wide drawing on a 390px phone has 5px text. The helper lays the same tree out three times
 *   (900, 600 and 340 units wide; rows wrap) and CSS shows the one that fits the figure's width, so 11px text is never smaller than 11px
 *   on a phone or a desktop (paper always gets the 900 layout: one sheet). And data can be drawn again: on the module's cheat sheet.
 *   The data lives in its own file next to the lesson, lessons/NN-module/NN-MM-picture.js (so the cheat sheet can load it too):
 *     GofLab.onePicture.define("01-02", { … });                     the file
 *     <script src="01-02-picture.js"></script>                      the lesson, after lab.js
 *     GofLab.onePicture($("one-picture-figure"), "01-02");          the lesson's script (a spec object works too). Returns { el, spec }
 *   spec = {
 *     title: "html",                    the figure's title
 *     label: "plain text",              aria-label of the picture
 *     page: "01-02-architecture.html",  the lesson's file name (the cheat sheet links here)
 *     scene: "apply",                   the id of the lesson's scene: a number n links to #apply-n (on the cheat sheet: page#apply-n).
 *                                       No scene = the numbers are plain circles. A number the scene does not have = a console warning.
 *     root: { gap: 18, items: [ box, … ] },      the tree. The root is a column
 *     box = { id: "api",                 needed only when a link names it
 *             label: "API server",       plain text. Keep it short: ≤ 24 characters. A frame's label that is longer than the frame can be
 *                                        (a phone) wraps onto more lines; a box's own label is one line (it wraps only when the layout
 *                                        has no room for the box: see "Too wide" below)
 *             sub: "the only front door" or ["line", …],      small text; it wraps to the box by itself
 *             kind: "plumbing",          its color: what it IS (STUDY.md). None = neutral (a grouping, a note)
 *             icon: "interface",         a key of GofLab.scene.icons, as in the lesson's scene
 *             n: 2 or [4, 5],            numbered circles on its top-right corner = scene steps
 *             optional: true,            dashed edge: a part that is not always there
 *             tone: "fail",              red: only for a "what breaks" note
 *             pre: ["$ ./lexi", "glyphs:  12"] or "text\n…",    a terminal screen inside the box: monospace, spaces kept, never wrapped
 *                                        (the box is as wide as its longest line: keep lines ≤ 40 characters, ≤ 28 for a phone)
 *             lines: ["text", { n: 10, text: "…" }],          a note: bullet lines; with n, the bullet is that numbered circle, colored
 *                                        like the flow list: red when step n is tagged "problem", green when "fix". Its own color:
 *                                        { n: 10, tag: "fix" / "problem", text: "…" }
 *             items: [ box, … ],         it holds boxes = a FRAME: label (shown in capitals) and sub on top, then its boxes
 *             dir: "row" (default: side by side, wrapping onto more lines) or "col", cols: 4 (so many per line, equal widths), gap: 14,
 *                                        A GRID WHOSE ROWS STAY TOGETHER: cols holds in every layout, also on a phone (a 3 × 3 grid: cols: 3
 *                                        and nine short boxes). Without cols a row wraps where the layout runs out of room
 *             plain: true,               a frame without edge and label: only to lay boxes out (a row inside a column)
 *             flex: 2,                   its share of spare room in a row (default 1). stretch: false on the frame = no box grows
 *             wrap: 30,                  the most characters of small text on one line before the box stops growing; minWidth: 120
 *             mid: { cols: 2 }, narrow: { cols: 1, hidden: true } }     other values in the 600-wide / 340-wide layout (any field)
 *     links: [ { from: "kubelet", to: "api",       a line with an arrowhead at "to". Ends may be frames
 *                both: true, dashed: true, arrow: false, kind: "abstract", label: "CRI", labelSide: "left" / "right" / "below", labelAt: 0.3,
 *                at: 0.3,                           where on the facing edges (0 … 1). Default: the middle, moved off frame labels and numbers
 *                                       A label that would be written over a frame's title or small text is moved along its line (or to the
 *                                       line's other side) to a free place, in every layout. With your own labelSide / labelAt it stays where
 *                                       you put it; if it then covers such text, or no free place exists: a console warning (shorter label,
 *                                       more gap, or narrow: { label: "" })
 *                enter: "left" / "right",           an elbow into that side of "to" (see below)
 *                mid: { enter: "left" } / false, narrow: { to: "podA" } / false } ],     other values, or no link, in a smaller layout
 *                                       Two boxes that face each other (one above the other, or side by side) get a straight line.
 *                                       Else, or with enter: the line runs in the padding of the outermost frame it enters and turns into
 *                                       the side of "to", so it crosses frame edges but no box (several such lines share that run: a bus).
 *                                       A line that crosses another box = a console warning that names it: move a box, or use enter / at /
 *                                       narrow: false. Arrange the tree so the hub is BETWEEN its spokes (the API server under the other
 *                                       control plane parts and above the workers). A link needs a gap ≥ 20 to be seen. A labeled link
 *                                       between two boxes side by side in one line (also when an end sits inside one of them): the gap
 *                                       between the two grows to hold the label, if the line has the room. A label that still lies on a
 *                                       box (or on a frame's text) is moved along its line; no free place = a console warning.
 *     Too wide: a line of boxes that does not fit a layout (the 340 one on a phone and in a cheat sheet, the 600 one on a tablet) is not
 *       cut off: its boxes give way (their labels wrap, long words break after / . : = , _ -). What still sticks out is drawn smaller
 *       and reported with a console warning that names the layout, the box and its widest part: then use cols, dir: "col" or
 *       narrow / mid: { … }. GofLab.onePicture.check("NN-MM") returns these warnings without a browser (Node).
 *     flow: [ "html", { tag: "problem", html: "…" }, { tag: "fix", html: "…" } ],
 *                                       the numbered list under the picture: entry k = scene step k, one short sentence each.
 *                                       tag "problem" = a red number (also in the picture), "fix" = green
 *     legend: { plumbing: "plumbing: API server, etcd, kubelet" }     the color key lists the kinds the picture uses; here: your wording
 *   }
 *   Rules: every scene step's number is in the picture or in a note; numbers = the scene's step numbers (never renumber); labels short,
 *     facts current (no Docker on nodes: containerd through the CRI); one "What breaks" note (tone: "fail") with the lesson's real failure
 *     modes. Look at it at 1280, about 760 and 390, dark and light, and in print preview. Draw it yourself: never copy another
 *     author's picture, layout or wording.
 *   Example:
 *     GofLab.onePicture.define("00-01", { title: "A client calls a server", page: "00-01-demo.html", scene: "demo",
 *       root: { items: [
 *         { id: "c", label: "Client", sub: "asks", kind: "client", icon: "client", n: 1 },
 *         { id: "dc", label: "Data center", gap: 40, items: [
 *           { id: "s", label: "Server", sub: "answers", kind: "plumbing", icon: "server", n: 2 },
 *           { id: "s2", label: "Server 2", sub: "added when busy", kind: "plumbing", icon: "server", optional: true, n: 4 } ] },
 *         { label: "What breaks", tone: "fail", lines: [{ n: 3, text: "Too many requests: they wait." }] } ] },
 *       links: [{ from: "c", to: "s", both: true, label: "HTTP" }],
 *       flow: ["The request.", "The response.", { tag: "problem", html: "Overload." }, { tag: "fix", html: "A second server." }] });
 *   MODULE CHEAT SHEET: the module's LAST lesson shows all the module's pictures on one page, under <h2 id="cheat-sheet">Cheat sheet</h2>,
 *     directly before its own One picture. It loads every NN-MM-picture.js of the module and calls
 *     GofLab.onePicture.sheet($("cheat-sheet-figure"), { title: "Module 01 on one page", pictures: ["01-01", "01-02", …], cols: 2,
 *                                                        flow: false (leave the numbered lists out), sub: "html", legend: { … } });
 *     Each panel is headed by the lesson's number (a link to the lesson) and its title; one color key; one 🖨 Print button.
 *     Nothing is copied by hand: change a lesson's picture file and the sheet follows.
 *   🖨 Print prints the figure (or the sheet) alone: the 900 layout, light colors, one picture per row, never cut in two (PRINT in style.css).
 *     GofLab.onePicture.printOnly(el, true / false) switches that print view on and off (for tests).
 *   CSS: ONE PICTURE in style.css (everything is .one-picture / .op-…).
 *
 * CLASS DIAGRAMS — the structure of a pattern as a UML class diagram: the centerpiece of every pattern lesson. You write DATA.
 *   GofLab.classDiagram(container, spec) fills an empty <div id="…"> with: the diagram (SVG, on a dotted stage) · a key of the relation types
 *                                       it uses · the picked class's role · numbered notes · step rail + Back / Next / Replay / Reset · step card.
 *                                       returns { go(i), next(), back(), replay(), reset(), pick(classId), check(), index, count, card, layout
 *                                       ("wide" / "compact"), problems, id, el, svg, layouts }. go(i) is 0-based.
 *                                       It is laid out twice, from the data alone: "wide", and "compact" for a phone. The page shows the wide
 *                                       one when it fits the box, else the compact one. Text is drawn 1 : 1 (11.5 px members, 13.5 px names):
 *                                       a diagram that is still too wide scrolls sideways inside its own box, the page never does.
 *   spec = {
 *     id: "composite",                  default: the container's id. GofLab.classDiagram.get(id) = its api
 *     label: "plain text",              aria-label of the picture
 *     classes: [ { id: "component", name: "Component",
 *                  abstract: true,                  the name is drawn in italics (UML: an abstract class)
 *                  external: true,                  "not in our code": a library class, or one the book has and the example leaves out.
 *                                                   Dashed outline, paler
 *                  stereotype: "interface",         «interface» above the name
 *                  kind: "abstract",                its color: client · abstract · concrete (default: abstract when abstract: true, else
 *                                                   concrete), or any other color name
 *                  role: "html",                    the Participants text: shown under the picture when the learner taps the class
 *                  fields: [ "children: List<Component>" ],
 *                  methods: [ "add(c: Component)",                              a string, or:
 *                             { sig: "operation()", abstract: true,             abstract = italics
 *                               static: true,                                   underlined (UML: a static member; fields too: { sig, static })
 *                               note: "html: for each child c: c.operation()" } ] } ],   note = a lettered mark ⓐ ⓑ … on the member and
 *                                                   the text in the list under the picture (the book's pseudo-code notes, phone-safe).
 *                                                   Letters, because the numbers ① ② … belong to the role callouts
 *                                                   (noteMarks: "numbers" on the spec = 1 2 … as before)
 *                                       Keep a member ≤ 26 characters: on a phone a longer one wraps (cut after , ( < or a space).
 *     relations: [ { from: "composite", to: "component",
 *                    type: "inherits",              inherits   solid line, hollow triangle at "to" (the parent)
 *                                                   implements dashed line, hollow triangle at "to" (the interface)
 *                                                   composes   filled diamond at "from" (the owner), open arrow at "to"
 *                                                   aggregates hollow diamond at "from", open arrow at "to"
 *                                                   associates solid line, open arrow at "to" ("refers to")
 *                                                   creates    dashed line, open arrow (amber)      uses   dashed line, open arrow
 *                    label: "children",             the role name, plain text (≤ 10 characters)
 *                    many: true,                    "*" at the "to" end (or your own text: many: "1..*")
 *                    route: "side" / "direct",      see Routing
 *                    side: "left" / "right", labelSide: "above" / "below" / "left" / "right", labelAt: 0.5, labelOffset: [dx, dy],
 *                    compact: { … } } ],            other values in the compact layout (any of the above)
 *     frames: [ { id: "motif", label: "Motif family", classes: ["motifWindow", "motifButton"], kind: "creation",
 *                 compact: { label: "Motif" } } ],  a package / family frame: a dotted, tinted box BEHIND these classes with its label on a
 *                                                   tab over the top-left corner ("one factory creates this row"). Put its classes next to
 *                                                   each other in the rows (a class that is not in it must not lie inside: a warning).
 *                                                   A step lights a frame with its classes, or by its id in highlight
 *     notes: [ { id: "loop", on: "composite.operation" (a member) or "composite" (the class),
 *                text: "for each child c:\n  c.operation()",    plain text, drawn as a dog-eared UML note with a dashed line to its member
 *                html: "…" } ],                     used instead of text when the note is not in the rows: then it is a numbered mark + list entry
 *                                       A note is a box of the layout: put its id in rows / compact, next to or under its class.
 *     layout: { rows: [ ["client", "component"], ["leaf", "composite"], [null, "loop"] ],      the WIDE layout: class ids (and note ids) row by
 *                                       row, top to bottom. Each row is centered; null = an empty place. Put a parent ABOVE its subclasses.
 *               gapX: 60, gapY: 66, align: "middle" / "top", grid: true (the rows share columns), maxChars: 40 },
 *     compact: [ ["client", "component"], ["leaf", "composite"], [null, "loop"] ],           the PHONE layout (340 units): at most 2 classes per
 *                                       row. Or { rows, gapX, gapY, grid, width }. Not given: the wide rows, cut into rows of 2.
 *     steps: [ { title: "html", text: "html",
 *                highlight: ["composite", "component", "composite.children"],    class ids, and "class.member" for one member's line.
 *                                                   A field and a method with the same name: "composite.children" lights both,
 *                                                   "composite.children()" only the method (also in callouts and notes: on).
 *                                                   A key the diagram does not have = a console warning that lists the members
 *                relations: [3],                    indexes into relations (not given: every relation between two highlighted classes)
 *                notes: ["loop"] } ],               note ids to light (a note also lights with its class)
 *                                       A step lights what it names and dims the rest; the lit lines draw themselves. No highlight and no
 *                                       relations = everything lit. No steps = a static diagram without the player.
 *     callouts: [ { on: "component", n: 1 }, { on: "composite.children", n: 4 } ],
 *                                       NUMBERED ROLE CALLOUTS: a filled circle ①②③ in the class's color, on the class (its top-left corner) or
 *                                       on one member (the box's edge at that line). The numbers are yours: they match the roles list
 *                                       on the page (below). A callout lights with its class; hover / tap works both ways.
 *                                       A class callout sits on the corner, outside the name's line (a short name stays readable);
 *                                       callouts on two members next to each other take the box's two edges.
 *     legend: false / { inherits: "is a" },  no key / your wording for a relation type      onStep: (step, index, api) => { … }
 *     start: 0,                         the step it opens on. DEFAULT: THE LAST STEP, like lanes: make your last step the whole picture
 *                                       (no highlight), so the page shows the finished diagram without playing anything
 *     wide: false                       always the phone layout, on purpose. Without it, a wide layout that does not fit a desktop-width
 *                                       box (≥ 600 px) falls back to the phone layout WITH a console warning that names both widths
 *   }
 *   Roles list (the book's Participants, numbered like the picture). Markup only, anywhere on the page:
 *     <ol class="cd-roles" data-for="composite">          data-for = the diagram's id
 *       <li><b>Component</b> declares the interface …</li>   the k-th <li> belongs to callout n = k (or say it: <li data-n="3">)
 *     </ol>
 *     Each entry gets its number chip in the class's color. Hover or focus an entry: its class gets a ring in the picture. Tap / Enter:
 *     the class is picked (white outline). Hover or pick a class in the picture: its entries light up. The diagram finds the list by
 *     itself when it is built; for a list your script adds later: GofLab.classDiagram.get(id).roles(listElement).
 *   Routing (you give rows, never coordinates):
 *     - classes in one row, side by side: a straight line (the gap grows to hold a label)
 *     - inherits / implements between rows: the UML tree. All subclasses of one parent share one line and one triangle
 *     - other relations between rows: straight when the boxes are above each other, else one bend in the gap
 *     - a relation between rows that are NOT neighbors: its line passes the rows between through a free passage between their boxes
 *       (the gap between two columns), or down a gutter at the side. Subclasses of one parent in one far row share that trunk
 *     - PHONE: a parent with more subclasses than fit in one row: give them several rows, all UNDER the parent
 *       (compact: [["graphic"], ["line", "rectangle"], ["text", "picture"]]). They hang on one shared inheritance tree. Rows of
 *       subclasses that compact puts ABOVE their parent are moved under it by the layout (the triangle never points down)
 *     - a SECOND relation between the same two classes (Composite → Component "children", Decorator → Component): wide = around the side
 *       of the boxes, as in the book; compact = a second line next to the first. route: "side" / "direct" says it yourself
 *     - from === to: a small loop on the right side
 *   It warns in the console (the test kit fails on a warning) when a relation runs through another box, a label lies on a box or on
 *   another label, an id is unknown, the compact layout is wider than a phone, a subclass is drawn above its parent ("subclass above
 *   parent"), two relations are drawn on top of each other ("line on line": a uses / creates / associates line along an inheritance
 *   bar), or a callout lies on something: change the rows, or route / side / labelSide / labelOffset.
 *   Tests: GofLab.classDiagram.check() = what every diagram on the page shows wrong right now (also: text wider than its box, text under
 *   11 px); tools/check.mjs sweep calls it after every click. GofLab.classDiagram.layout(spec, "wide" / "compact") = the geometry and the
 *   warnings without a browser (Node). GofLab.classDiagram.get(id) / .ids().
 *   Example:
 *     GofLab.classDiagram($("structure"), { id: "strategy",
 *       classes: [{ id: "context", name: "Context", kind: "client", methods: ["run()"] },
 *                 { id: "strategy", name: "Strategy", stereotype: "interface", kind: "abstract", methods: [{ sig: "execute()", abstract: true }] },
 *                 { id: "a", name: "ConcreteA", methods: ["execute()"] }, { id: "b", name: "ConcreteB", methods: ["execute()"] }],
 *       relations: [{ from: "context", to: "strategy", type: "aggregates", label: "strategy" },
 *                   { from: "a", to: "strategy", type: "implements" }, { from: "b", to: "strategy", type: "implements" }],
 *       layout: { rows: [["context", "strategy"], ["a", "b"]] },
 *       steps: [{ title: "The context has a strategy", text: "It calls <code>execute()</code> and does not know which one.", highlight: ["context", "strategy"] },
 *               { title: "Two interchangeable algorithms", text: "Both keep the same contract.", highlight: ["strategy", "a", "b"] }] });
 *   CSS: CLASS DIAGRAM in style.css (everything is .cd / .cd-…). The step bar is .st-… (shared with refactor).
 *
 * CODE TABS — every code example in three languages. Markup only; no page script:
 *     <div class="code-tabs" data-example="04-03/composite">
 *       <pre data-lang="cpp">…</pre> <pre data-lang="java">…</pre> <pre data-lang="js">…</pre>
 *       <pre data-lang="book-cpp" data-label="C++98, as in the book (p. 170)">…</pre>
 *     </div>
 *     <pre class="out" data-example="04-03/composite">the program's output</pre>         optional, directly after the tabs
 *   data-lang: cpp (C++) · java (Java) · js (JavaScript) · book-cpp · smalltalk, or your own with data-label. A language that is not
 *   there has no tab. data-example = the example's folder under examples/ (shown next to the tabs with the entry file: main.cpp /
 *   Main.java / main.mjs; checked by tools/check-code.mjs). Write the code as plain text (escape < and &): it is un-indented (so it can
 *   follow the page's indentation) and highlighted (comments, strings, numbers, keywords, Capitalized type names). A <pre> that already
 *   holds your own <span>s is left as it is.
 *   A SKETCH (code that is in no example folder and was never compiled: a fragment in the book's style): <pre data-lang="book-cpp"
 *   data-label="C++98, as in the book (p. 170)" data-sketch>. The head then shows the standard badge "sketch · not compiled" while that
 *   tab is open (data-sketch="your words" = another text; data-sketch on the box = every tab). tools/check-code.mjs snippets reads the
 *   same attribute, so the label needs no "· sketch, not compiled" any more.
 *   One click on a tab switches EVERY code-tabs block on the page that has that language (the others keep theirs); the choice is kept in
 *   sessionStorage only (this browser tab). The clicked block stays where it is on screen. Keyboard: ← → Home End between tabs
 *   (role="tablist"). "⧉ Copy" copies the shown code. Lines never wrap: a long one scrolls sideways inside the block.
 *   A long listing (more than about 32 lines) is capped at about 24: it scrolls inside its block and a "▾ Show all N lines" button
 *   under it opens it fully. <div class="code-tabs" data-full> = never capped (a listing the learner must see whole). No page CSS needed.
 *   GofLab.codeTabs(box) sets one block up (every .code-tabs is set up when the page has loaded; call it for a block your script adds
 *   later). Returns { el, show(lang), lang, langs }. GofLab.codeTabs.set("java") switches the page. GofLab.codeTabs.languages = the table.
 *   GofLab.highlight(code, lang) → html, GofLab.dedent(code): the two helpers on their own (no browser needed).
 *   CSS: CODE TABS in style.css (.code-tabs, .ct-…, pre.out; token colors .tk-…).
 *
 * REFACTOR — bad → good: the same code before and after, side by side (stacked at ≤ 760 px), one step per change.
 *   GofLab.refactor(container, spec)     returns { go(i), next(), back(), replay(), reset(), index, count, card, id, el }
 *   spec = {
 *     id: "extract",                    default: the container's id. GofLab.refactor.get(id) = its api
 *     lang: "java",                     the highlighter's language for both sides (cpp · java · js); or lang on one side
 *     before: "code" or { title: "html: The client checks types", code: `…`, lang },      a template string; it is un-indented
 *     after:  "code" or { title: "html: Every shape is a Graphic", code: `…` },
 *     moved: [ { from: [7, 8], to: [5, 7],          line ranges, 1-based, both ends included (one line: 4). The lines on both sides get the
 *                                                   same color and the same number; in its step a frame flies from the old lines to the new
 *                from: null = the "to" lines are new · to: null = the "from" lines are gone (struck out)
 *                label: "html: The loop moves into the composite",      the step's title
 *                text: "html",                      the step's text (1–2 sentences: why)
 *                kind: "message" } ],               its color (default: message, creation, instance, state, client, abstract in turn; never fail)
 *     note: "html", noteTitle: "The result",        a last step: what the refactor bought (every change lit)
 *     start: 0,                         the step it opens on. DEFAULT: THE LAST STEP (with note: "The result", every change lit)
 *     onStep: (step, index, api) => { … }
 *   }
 *   A line number that the code does not have = a console warning (count the lines of the un-indented code; empty lines count).
 *   CSS: REFACTOR in style.css (.rf, .rf-…).
 *
 * FLAT PICTURES (lanes, infographic, compare) share one look: flat, pastel-tinted cards (a part's concept color mixed into the panel),
 *   fat rounded arrows, a NUMBERED CIRCLE on every arrow so the order reads without playing anything. A "tone" / "kind" is a concept
 *   color name (client · abstract · concrete · fail · message · plumbing · instance · creation · state), or one of: object (= instance) ·
 *   data (= state) · interface (= abstract) · factory (= creation) · ok (green) · bad (red) · warn (amber) · neutral (gray).
 *   All three are laid out from the data for the width of their own box (no sizes in your spec), drawn 1 : 1 (text never under 11 px),
 *   and laid out again when the box changes. Each has check() = what it shows wrong right now (text wider than its card, a label on a
 *   card or on another label, a picture wider than its box); tools/check.mjs sweep calls GofLab.lanes.check(), .infographic.check()
 *   and .compare.check() after every click. Layout warnings also go to the console (the test kit fails on them); a desktop page
 *   reports its phone layout's warnings too.
 *
 * LANES — who calls whom, in which order: a sequence diagram whose lifelines are lanes.
 *   GofLab.lanes(container, spec)        fills an empty <div> with: title · the picture · a key of the arrow kinds it uses · step rail +
 *                                       Back / Next / ▶ Play / Replay / Reset · step card.
 *                                       returns { go(i), next(), back(), replay(), reset(), play(), pause(), check(), index, count, card,
 *                                       playing, layout ("wide" / "compact"), problems, id, el, svg, model }
 *   spec = {
 *     id: "draw-lanes", title: "html", sub: "html", label: "plain text (aria-label)",
 *     lanes: [ { id: "picture", label: "picture", sub: ": Picture",     plain text. label ≤ 12 characters; sub is hidden on a phone
 *                kind: "object",                    its color: client · abstract · concrete · object · data · factory … (default concrete)
 *                icon: "tree",                      an icon of the kit, left of the label (wide layout only)
 *                short: "pic" } ],                  the label on a phone, when label is too long for a narrow lane (the check tells you)
 *                                       Lanes are drawn left to right in this order: put the caller first.
 *     messages: [ { from: "editor", to: "picture", label: "draw()",     plain text, drawn above the arrow (mono). Keep it ≤ 16 characters
 *                   kind: "call",                   call    fat solid arrow, filled head (default). Opens an activation bar on "to"
 *                                                   return  thin dashed arrow in a lighter shade, open head. Closes the sender's bar
 *                                                   create  amber; the arrow ends at the HEADER of "to": that lane starts at this message
 *                                                   self    a loop on the lane's right (also: from === to)
 *                                                   async   fat solid arrow, open head: the sender does not wait
 *                                                   destroy gray; the lifeline of "to" ENDS at this message in a ✗ (delete, reset(), the
 *                                                           last owner lets go). A later message to that lane = a warning.
 *                                                           from === to: only the ✗ (the object ends itself)
 *                   note: "1 + 1",                  plain text under the arrow (small, italic): a value, a remark
 *                   text: "html",                   the step card's text for this message
 *                   tone: "fail" } ],               another color for this one message
 *                                       Every message gets its number ①②③ (its place in the list) at the arrow's tail.
 *     groups: [ { from: 2, to: 5, kind: "loop", label: "for each child" } ],     a dashed frame around messages 2 … 5 (their NUMBERS) with
 *                                       a tab: kind = loop · alt · opt · par · frame (a PLAIN labeled frame: the tab shows only your
 *                                       label, "inside the factory", "phase 1")
 *     steps: [ { title: "html", text: "html", upto: 3, highlight: [2, 3] }, { all: true, title, text } ],
 *                                       OPTIONAL. Not given: one step per message + a last step "The whole exchange" (doneTitle / done =
 *                                       its title / text). A step draws the messages up to `upto` (earlier ones a little lighter), marks
 *                                       `highlight` (default: message `upto`) as "now", and keeps the later ones faint, so the whole
 *                                       diagram stays readable in every step. all: true = everything lit.
 *     start: 0,                         the first step shown. DEFAULT: THE LAST STEP = the whole diagram, lit (readable without playing)
 *     hold: 1500,                       ms per step while ▶ Play runs. Play starts at step 1 when it is pressed on the last step
 *     legend: false / { call: "calls" }, activateCaller: false (no bar on the first caller), gap: 200 (the widest lane distance), onStep
 *   }
 *   Phone: the lanes are squeezed to the box (headers show `short` or label, no sub, no icon); labels may reach over a neighbor's
 *   lifeline but never leave the picture. More than 5 lanes on a phone: the picture scrolls sideways inside its box (a warning).
 *   Keyboard: every button and step dot is a button; ← → Home End move between the step dots. "Reduce motion": no drawing animation.
 *   Tests: GofLab.lanes.check() · GofLab.lanes.layout(spec, width) (Node, no browser) → { rows, cols, view, problems } · .get(id) · .ids()
 *   layout() in Node also ESTIMATES what check() measures in the browser (from character widths): a lane name wider than its header,
 *   a label or note on a number / a header / a group's tab / another label. So `problems` empty in Node ≈ check() empty in Chrome.
 *   CSS: LANES in style.css (.ln, .ln-…).
 *
 * INFOGRAPHIC — a flat picture of a situation: Problem → Solution, a real-world analogy, "what talks to what".
 *   GofLab.infographic(container, spec)  fills an empty <div> with: title · the picture · the numbered notes of its arrows · (with steps)
 *                                       the step rail + Back / Next / Replay / Reset + step card.
 *                                       returns { go(i), next(), back(), replay(), reset(), check(), index, count, card, layout, problems, id, el, svg, model }
 *   spec = {
 *     id, title: "html", sub: "html", label: "plain text (aria-label)",
 *     items: [ { id: "box", icon: "box",            an icon of the kit (GofLab.icon.names), or none: a text-only card
 *                label: "Box", sub: "holds items",  plain text; both wrap inside the card. label ≤ 2 words, sub ≤ 4
 *                tone: "concrete",                  its color
 *                x: 1, y: 0,                        its place on the WIDE grid: column, row (0 …). Halves work (x: 0.5 = between two columns)
 *                compact: { x: 0, y: 1 } } ],       its place on the PHONE grid (at most 3 columns). Not given: the wide grid turned by 90°
 *                                                   (x and y swapped: a left-to-right story becomes top-to-bottom). compact: "same" on the
 *                                                   spec = the wide grid as it is (a tree of 3 columns fits a phone)
 *              { id: "out", label: "output",        A SCREEN item: real program output inside the picture. Monospace, spaces kept
 *                screen: [ "$ ./lexi",              its lines: a string, or a list of parts for a line with a marked span:
 *                          ["glyphs: ", { text: "12", tone: "ok", id: "count" }],      part = "text" or { text, tone (its color), id,
 *                          { parts: ["done"], mark: true } ],                          mark: true (always marked) }; a whole line: { parts, mark }
 *                x: 1, y: 0, span: 2,               it is `span` columns wide (default 2); compact: { x, y, span } on a phone (default
 *                                                   span: the other items' columns, 2 to 3). A line longer than the screen = a warning:
 *                                                   about 50 characters fit 2 wide columns, 44 a phone
 *                tone: "plumbing" }                 arrows may start and end at a screen like at any item. It FOLLOWS THE STEPS:
 *                                                   steps: [{ screen: { out: 2 } }] = only its first 2 lines are printed in that step;
 *                                                   highlight: ["out.2"] marks line 2, ["out.count"] the part with that id
 *                                                   (and lights the screen); "out" alone lights it like any item
 *     arrows: [ { from: "client", to: "box",        item ids or FRAME ids (the arrow then ends at the frame's edge: "to all of these")
 *                 n: 1,                             a numbered circle on the arrow. Several arrows may share a number (one step, many targets)
 *                 label: "price()",                 plain text next to the number (≤ 9 characters between two columns). The check tells
 *                                                   you when it lies on a card: shorten it, or move the words into note
 *                 note: "html",                     listed under the picture as "① note" (arrows that have n)
 *                 style: "solid",                   solid (default) · fat (the main road) · dashed (a weaker link, "may") · blocked (red dashes
 *                                                   that end in ✗: this does not work)
 *                 tone: "message",                  its color (default: message; blocked: fail)
 *                 bend: "hv" / "vh",                items that do not face each other: leave sideways then turn (hv, default), or leave up /
 *                                                   down then turn (vh). Facing items always get a straight arrow
 *                 route: "fan",                     one item → 3+ targets in a column (or a row): give it to every arrow that shares the
 *                                                   `from`. They leave as ONE stem, run along a shared trunk and branch into their targets
 *                                                   (targets beside the source: h-v-h; above / below it: v-h-v; both sides: a fan per side).
 *                                                   No bend / shift needed, on a phone neither. All arrows have the same n (or none): the
 *                                                   number is drawn once, on the stem. A number per arrow: on each branch (the trunk is then
 *                                                   near the source). trunk: 0.1 … 0.9 = where the trunk runs between source and targets.
 *                                                   A label sits on its own branch (short: ≤ 6 characters; else use note). bend: "hv" / "vh"
 *                                                   picks h-v-h / v-h-v when both would work. One arrow alone: an h-v-h (Z) route
 *                 at: 0.5, labelSide: "above" / "below" / "left" / "right", labelOffset: [dx, dy], shift: px (move the whole arrow sideways),
 *                 compact: { bend, at, label, … } } ],      other values on a phone. compact: { n: false } = no number circle there
 *                                       Numbers find room by themselves: two arrows that meet (the same bend, the same side of one
 *                                       card) get their numbers side by side, not stacked (the later one slides along its own line;
 *                                       with your own `at` it stays). A fan whose stem is too short for its number (a phone: two
 *                                       columns close together) carries it on the trunk
 *     frames: [ { id: "problem", label: "Problem", tone: "fail", items: ["client", "box"] } ],     a tinted rounded card BEHIND its items,
 *                                       label tab on its top edge. items may name other frames (nested). Leave non-members outside.
 *                                       The label sits at the left of the top edge. Where arrows enter the frame from above right there,
 *                                       the label slides right to the first free place; if there is none, an arrow TO the frame ends on
 *                                       top of the label (it points at the frame's name) and an arrow to an item slides sideways. An
 *                                       arrow that still runs over a label is reported by check() ("crosses the label … of the frame")
 *     badges: [ { on: "client", mark: "ok" } ],      ✓ (ok, green) · ✗ (no, red) · ! (warn, amber) on the card's corner; or your own short
 *                                       text with tone
 *     steps: [ { title: "html", text: "html", highlight: ["problem", "client", 2] } ],     ids of items and frames (a frame lights its
 *                                       items), and arrow NUMBERS (or arrow ids). No arrow named: every arrow between two lit things is
 *                                       lit. A step without highlight lights everything. The lit arrows draw themselves in number order.
 *                                       hide: ["circle", 4] on a step = these items / frames / arrows (number or id) are NOT in the
 *                                       picture in that step (they keep their place; an arrow goes with its ends): a part that joins later.
 *                                       screen: { out: 2 } on a step = a screen item's first 2 lines (see items)
 *     gapX, gapY, cardW (wide), compactGapY, dense: true (tighter rows), layout: "compact" (always the phone grid), onStep,
 *     start: 0                          the step it opens on (0 = the first). Not given: the LAST step, like lanes (the finished picture)
 *   }
 *   Tests: GofLab.infographic.check() · GofLab.infographic.layout(spec, width) (Node) → { mode, cards, arrows, frames, view, problems }
 *   CSS: INFOGRAPHIC in style.css (.ig, .ig-…).
 *
 * COMPARE — look-alikes side by side (Composite · Decorator · Chain of Responsibility): what each is for, and what differs.
 *   GofLab.compare(container, spec)      returns { check(), toggle(on), diff, minis, count, id, el }
 *   spec = {
 *     id, title: "html", cols: 3,       columns on a wide page (default: the number of cards, at most 3). ≤ 860 px: 2. ≤ 640 px: 1
 *     cards: [ { title: "html: Composite", sub: "html", tone: "concrete", icon: "tree",
 *                mini: { items, arrows, … }         a small infographic spec (it is drawn dense, without stage; give it compact: "same" and
 *                                                   at most 3 columns, text-only cards), or { classes, relations, … } = a small class diagram
 *                                                   (names only), or { lanes, messages }, or an html string / { html }
 *                rows: [ { label: "Purpose", items: ["html", …] }, { label: "Use when", items: […] }, { label: "Watch out", items: […] } ],
 *                link: { href: "04-04-decorator.html", label: "04-04 Decorator" } } ],      the card's foot: "04-04 Decorator →". Always
 *                                                   give it, also for a lesson that is not written yet: the foot then reads
 *                                                   "04-04 Decorator (coming)" as plain text, and becomes a link by itself once the page
 *                                                   exists (LESSON LINKS below). href is relative to the page, like any link
 *                                       Rows with the same label line up across the cards (any labels; a card without one shows "—").
 *     diff: false,                      no "≠ Highlight the differences" button. diffOn: true = it starts pressed.
 *     filter: true,                     a search box over the grid: cards that do not hold every typed word are taken out. Or
 *     filter: { tags: [ { id: "starter", label: "★ Starter set", text: "the simplest and most common" } ], all: "All 23",
 *               search: false, placeholder: "Search…", tag: "starter" (pressed at the start) },
 *                                       tag buttons ("All" + yours; a card names its tags: tags: ["creational", "starter"]) with or
 *                                       without the search box, and a line "Showing 7 of 23: <the tag's text>"
 *   }
 *   More on a card:  id: "decorator" · tags: [...] · picked: true or "This lesson" = the card this page is about (an outline in the
 *     "picked" color and a small flag; api.pick(id or index or null) moves it) · link: { href: "#structure", label: "Structure" } = a
 *     place on THIS page ("Structure ↓"; always a link, never "(coming)") · a mini picture with steps: [...] gets a small step bar
 *     (dots, Back / Next) and is listed by GofLab.stepped.ids()
 *   api: check() · toggle(on) · filter(tagId, "words") → how many cards show · shown · pick(ref) · diff · minis · count
 *   The toggle marks every entry that not all cards have (li.is-own) and fades what every card says (li.is-shared; a row that is the
 *   same everywhere: .is-same). Entries are compared as plain text, so write a shared fact with the same words in every card.
 *   CSS: COMPARE in style.css (.cmp, .cmp-…).
 *
 * GRAPH — a node-link map: what refers to what (the book's Figure 1.1, the course map, "which pattern leads to which").
 *   GofLab.graph(container, spec)        fills an empty <div> with: title · the map (node buttons on a grid, numbered arrows between them) ·
 *                                       the color key · the picked node's box (what it is, its edges both ways, its lesson link) · the
 *                                       numbered edge list · (with steps) the step rail + Back / Next / Replay / Reset + step card.
 *                                       Tap a node: its edges and neighbors stay lit, the rest dims; tap it again (or change the step)
 *                                       to let go. returns { go(i), next(), back(), replay(), reset(), pick(nodeId or null), check(),
 *                                       draw(), picked, index, count, card, layout ("wide" / "compact"), problems, layouts, id, el, svg }
 *   spec = {
 *     id, title: "html", sub: "html", label: "plain text (aria-label)",
 *     cols: 3,                          the grid's columns (3 fit a phone)
 *     nodes: [ { id: "composite", label: "Composite",      plain text; two short lines fit (≤ 22 characters, ≤ 2 words on a phone)
 *                short: "Chain of Resp.",          the label on a phone (≤ 560 px), when label does not fit there (the check tells you)
 *                kind: "instance",                 its color (any concept color / tone)
 *                at: [2, 3],                       its cell: [column, row], 1-based. Put nodes that share an edge in NEIGHBORING cells
 *                                                  (also diagonal): an edge is one straight line from box edge to box edge
 *                compact: { at: [1, 4] },          another cell on a phone (with compact: { cols } on the spec)
 *                meta: "html: structural · object scope",     small text after the name in the picked node's box
 *                info: "html",                     what the node is: 1–2 sentences, shown when it is picked
 *                link: { href: "../04-structural/04-03-composite.html", label: "04-03 Composite" } } ],     its lesson (LESSON LINKS:
 *                                                  a page that is not written yet reads "(coming)")
 *     edges: [ { from: "composite", to: "iterator",       an arrow, head at "to". They are numbered 1 … in this order (or n: your number)
 *                both: true,                       a head at both ends
 *                label: "enumerating children",    plain text: why. Shown in the edge list and in the picked node's box, not on the map
 *                tone: "message",                  its color (default message)
 *                at: 0.5 } ],                      where its number sits (0 … 1 from the tail; default: near the tail)
 *     captions: [ { row: 9, label: "No arrows in the figure" } ],     a small heading on a grid row of its own (leave that row free)
 *     legend: [ { kind: "creation", label: "html: creational" } ],     the color key under the map
 *     words: { out: "Refers to", in: "Referred to by", none: "No arrows." },     the picked node's box: its edges out / in, or none
 *     hint: "html",                     the box's text while nothing is picked
 *     list: true, numbers: true,        the numbered edge list (default: when an edge has a label) · the circles on the arrows
 *     steps: [ { title: "html", text: "html",
 *                around: "composite",              this node, all its edges and its neighbors are lit
 *                focus: ["a", "b"],                these nodes are lit, and every edge between two of them
 *                edges: [3, 5] } ],                these edge NUMBERS are lit (with their ends, when no focus is given)
 *                                       A step with none of the three lights everything.
 *     start: 0, onStep
 *   }
 *   Tests: GofLab.graph.check() (an edge through a node, a number on a node or on another number, a label that does not fit; the
 *   sweep calls it) · GofLab.graph.layout(spec, "wide" / "compact") (Node, nominal sizes) → { nodes, edges, view, problems } · .get(id) · .ids()
 *   THE PATTERN MAP: assets/pattern-map.js (load it after lab.js) holds the catalog as data, GofLab.patternMap: purposes, the 23
 *   patterns (name, purpose, scope, lesson, book page, icon, intent, at) and the 23 references of the book's Figure 1.1, with
 *   .byId(id) · .ofPurpose(p) · .ofScope(s) · .href(pattern, base) · .graph({ base, …spec }) = the spec for GofLab.graph:
 *     GofLab.graph($("course-map"), GofLab.patternMap.graph({ base: "lessons/", title: "The course map" }));      on index.html
 *   Lesson 01-03's catalog cards, Table 1.1 and pattern map all read it.
 *   CSS: GRAPH in style.css (.gr, .gr-…).
 *
 * LESSON LINKS — a link to a lesson that is not written yet must not be a dead link.
 *   lab.js carries the list of lesson pages that exist (LESSON_PAGES; `node tools/check.mjs lessons` writes it from lessons/, the site
 *   build writes it for the published pages). A page opened from a file cannot look at the disk itself.
 *   GofLab.lessons.link(href, "04-04 Decorator")   → '<a href="…">04-04 Decorator →</a>', or for a page that is not in the list:
 *                                                   '<span class="lesson-coming">04-04 Decorator <em>(coming)</em></span>'
 *   GofLab.lessons.has(href) · .coming(href) · .path(href) ("04-structural/04-04-decorator.html", "" = no lesson page) · .list()
 *   Compare cards use it for `link`. tools/check.mjs links reads those links too: a missing lesson = "coming", not broken.
 *
 * ICONS — the course's own flat line icons (24 × 24 grid, one 1.8 px stroke, round ends, no fill): drawn for this course.
 *   GofLab.icon("box", { size: 24, cls: "" })   → "<svg class="gl-icon" …>" (takes the text color). "" for an unknown name
 *   GofLab.icon.names                   person team box folder file store phone laptop server database envelope bell magazine gear plug
 *                                       layers tree shield lock key clock cart coin chip cabinet rank brush shapes undo eye · check cross
 *                                       alert cloud truck factory copy chat bolt star window text branch flag gift list home code line
 *                                       square circle picture
 *   GofLab.icon.aliases                 other words for the same icon: package → box · document → file · message → envelope · newspaper →
 *                                       magazine · adapter → plug · price → coin · card → chip · army → rank · paint → brush · observer →
 *                                       eye · decorator / wrapper → gift · strategy / switch → branch · user → person …
 *   GofLab.icon.path(name)              the path data, for your own <svg>: <path class="gl-icon-path" d="…">
 *   In a spec: icon: "box" on an infographic item, a lane or a compare card. A string that starts with "M" is your own 24 × 24 path.
 *
 * QUIZ — step ③ "Check it". No scores, nothing stored.
 *   GofLab.quiz(container, questions)
 *   questions: [ { tag: "what", prompt: "html", options: [ { text: "html", correct: true, explain: "html" }, … ] },      multiple choice:
 *                                       exactly one correct option; after a click EVERY option shows its own explain, and "Try again" clears it
 *                { tag: "scenario", prompt: "html", hint: "html", reveal: "html: the model answer" } ]                  think, then reveal
 *   tag = which question it trains: what · why · where · how · notfor · scenario. A lesson's quiz uses all six.
 *   CSS: QUIZ in style.css (.quiz, .quiz-…).
 *
 * Stepped widgets in tests: GofLab.stepped.ids() = every scene, class diagram, refactor view, lanes, graph and stepped infographic of the
 *   page that has at least one step (so: exactly what tools/ev.mjs --every-step --scene-id <id> can walk; a class diagram without
 *   steps, such as a compare card's mini picture, is not listed). ids({ minis: false }) also leaves out the stepped mini pictures
 *   inside compare cards. GofLab.stepped.get(id) = its api (count, go(i), card, el).
 *   GofLab.stepBar(host, steps, show, { play, hold }) = the shared step bar on its own, for a page's own stepped picture: steps =
 *   [{ title, text }] (html), show(step, index, animate) paints. Returns { go, next, back, replay, reset, play, pause, index, count, card }.
 *   .visual-slot (style.css): the dashed placeholder a content pass leaves where a picture will go.
 *
 * Small helpers:
 *   GofLab.$(id)                         document.getElementById
 *   GofLab.setText(id, text)             set textContent by id          GofLab.setHtml(id, html) sets innerHTML
 *   GofLab.svg(tag, attrs, parent)       create an SVG element
 *   GofLab.el(tag, className, html)      create an HTML element
 *   GofLab.esc(text)                     text → safe HTML (& < > " escaped)
 *   GofLab.keepCode(root)                marks every short inline <code> / <kbd> in root (≤ 24 characters; in a table cell ≤ 12) .nb = never cut at a hyphen or a
 *                                       space. Runs by itself when the page has loaded, and in scenes and explainers; call it for HTML your
 *                                       own script writes later. A long inline code wraps where the line ends (style.css)
 *   GofLab.chip(text, cls = "")          one small chip, as an HTML string:  <span class="tok cls">text</span>   (text is escaped)
 *                                       a leading "_" is the space marker and is dimmed:  chip("_fast") → <i class="sp">_</i>fast
 *                                       cls: extra classes, space-separated: "tk0" … "tk5" (force a color), "special", "unk",
 *                                            "byte", "ghost", "hit", "fresh", or your page's own
 *                                       put chips in <span class="toks">…</span>: there the 6 colors cycle by position
 *                                       setHtml("row", tokens.map((t) => chip(t)).join(""))
 *                                       CSS: .toks .tok .tok-id in style.css (TOKEN CHIPS). Needs no browser.
 *   GofLab.fmt(n, digits)                number → fixed string with a real minus sign:  −1.5 → "−1.50"
 *   GofLab.num(n, digits)                like fmt, without trailing zeros:  3 → "3", 0.6 → "0.6", −1.25 → "−1.25"
 *   GofLab.signed(n, digits)             like fmt, negatives in brackets (for formulas):  −1.5 → "(−1.50)"
 *   GofLab.clamp(v, lo, hi)              keep v between lo and hi
 *   GofLab.smoothstep(t)                 ease-in-out for t in 0..1
 *   GofLab.pointerToSvg(svg, event)      mouse / touch position → { x, y } in viewBox units
 *   GofLab.rng(seed)                     seeded random numbers (same seed = same numbers, every reload)
 *                                       const r = GofLab.rng(7);  r() → 0..1   r.normal() → bell curve, mean 0, std 1
 *   GofLab.shuffled(n, seedOrRng)        a random order of 0 … n−1
 *   GofLab.sleep(ms)                     promise that resolves after ms
 */
const GofLab = (() => {
  /* ── Seeded random numbers (mulberry32) ─────────────── */
  function rng(seed) {
    let a = seed >>> 0;
    const next = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    next.normal = () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
    return next;
  }

  /* A random order of 0 … n−1 (Fisher–Yates). random = a seed, or a generator from rng() to keep drawing from. */
  function shuffled(n, random) {
    const r = typeof random === "function" ? random : rng(random);
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i -= 1) {
      const j = Math.floor(r() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  /* ── Small helpers ──────────────────────────────────── */
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function fmt(value, digits = 2) {
    if (!Number.isFinite(value)) return "∞";
    const text = Math.abs(value).toFixed(digits);
    return (value < 0 && Number(text) !== 0 ? "−" : "") + text;
  }

  /* number → short string: 3 → "3", 0.6 → "0.6", −1.25 → "−1.25" */
  function num(value, digits = 2) {
    const text = fmt(value, digits);
    return text.includes(".") ? text.replace(/\.?0+$/, "") : text;
  }
  const groupDigits = (text) => String(text).replace(/\d+(?:\.\d+)?/g, (run) => { const [whole, rest] = run.split("."); return whole.replace(/\B(?=(\d{3})+$)/g, ",") + (rest === undefined ? "" : `.${rest}`); });   /* "−1048576.50" → "−1,048,576.50" */
  const signed = (value, digits = 2) => (value < 0 ? `(${fmt(value, digits)})` : fmt(value, digits));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const smoothstep = (t) => t * t * (3 - 2 * t);
  const $ = (id) => document.getElementById(id);
  const setText = (id, text) => { $(id).textContent = text; };
  const setHtml = (id, html) => { $(id).innerHTML = html; };
  const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function svg(tag, attrs = {}, parent) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (parent) parent.append(node);
    return node;
  }

  /* ── Stepper ──────────────────────────────────────────
   * steps: [{ title, html }]
   * onEnter(step, index) is called whenever a step is shown (run your animation there).
   */
  function stepper(container, steps, onEnter = () => {}) {
    container.innerHTML = `
      <div class="btn-row">
        <button data-action="back">◀ Back</button>
        <button class="primary" data-action="next">Next ▶</button>
        <button data-action="replay">↻ Replay step</button>
        <button data-action="play">▶▶ Play all</button>
        <span class="stepper-count"></span>
      </div>
      <div class="stepper-panel"><h4></h4><div class="stepper-body"></div></div>`;
    const title = container.querySelector("h4");
    const body = container.querySelector(".stepper-body");
    const counter = container.querySelector(".stepper-count");
    const backButton = container.querySelector('[data-action="back"]');
    const nextButton = container.querySelector('[data-action="next"]');
    let index = 0;
    let playToken = 0; // bump to cancel a running "Play all"

    async function show(newIndex) {
      index = Math.max(0, Math.min(steps.length - 1, newIndex));
      const step = steps[index];
      title.textContent = step.title;
      body.innerHTML = step.html;
      counter.textContent = `step ${index + 1} / ${steps.length}`;
      backButton.disabled = index === 0;
      nextButton.disabled = index === steps.length - 1;
      await onEnter(step, index);
    }

    container.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      const action = button.dataset.action;
      playToken += 1;
      const myToken = playToken;
      if (action === "back") show(index - 1);
      if (action === "next") show(index + 1);
      if (action === "replay") show(index);
      if (action === "play") {
        for (let i = 0; i < steps.length && myToken === playToken; i += 1) {
          await show(i);
          await sleep(steps[i].hold || 2200);
        }
      }
    });

    show(0);
    return { show, get index() { return index; } };
  }

  /* ── Slider ───────────────────────────────────────────
   * Builds:  <div class="control c-param"><label><span><b>w</b> slope</span><output>2.00</output></label>
   *          <input type="range"></div>
   */
  function slider(container, options) {
    const { label = "", symbol = "", kind = "plumbing", min = 0, max = 1, step = 0.01, value = 0,
            format = (v) => fmt(v, 2), onInput = () => {} } = options;
    container.classList.add("control", `c-${kind}`);
    container.innerHTML = `<label><span>${symbol ? `<b>${symbol}</b> ` : ""}${label}</span><output></output></label>
      <input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${symbol} ${label}">`;
    const input = container.querySelector("input");
    const output = container.querySelector("output");
    const show = () => { output.textContent = format(Number(input.value)); };
    input.addEventListener("input", () => { show(); onInput(Number(input.value)); });
    show();
    return {
      input,
      get value() { return Number(input.value); },
      /* set(v) moves the thumb and updates the readout. It does NOT call onInput. */
      set(newValue) { input.value = newValue; show(); },
      reset() { input.value = value; show(); },
    };
  }

  /* ── Pointer position → picture / data coordinates ──── */
  function pointerToSvg(svgNode, event) {
    const point = svgNode.createSVGPoint();
    point.x = event.clientX; point.y = event.clientY;
    return point.matrixTransform(svgNode.getScreenCTM().inverse());
  }
  /* ── Arrowhead marker ─────────────────────────────────
   * Use:  svg("path", { "marker-end": GofLab.arrowhead() }, layer)   or   marker-end="url(#arrowhead)" in the HTML.
   */
  function arrowhead(options = {}) {
    const { id = "arrowhead", size = 6, refX = 8, fill = "", orient = "auto-start-reverse" } = options;
    if (!document.getElementById(id)) {
      let defs = document.getElementById("ailab-defs");
      if (!defs) {
        const holder = svg("svg", { width: 0, height: 0, style: "position:absolute", "aria-hidden": "true" });
        defs = svg("defs", { id: "ailab-defs" }, holder);
        document.body.prepend(holder);
      }
      const marker = svg("marker", { id, viewBox: "0 0 10 10", refX, refY: 5, markerWidth: size, markerHeight: size, orient }, defs);
      /* context-stroke = the color of the line that uses the marker (gray where a browser lacks it) */
      svg("path", { d: "M0,0 L10,5 L0,10 z", style: fill ? `fill:${fill}` : "fill: var(--text-dim); fill: context-stroke;" }, marker);
    }
    return `url(#${id})`;
  }

  /* ── Replayable CSS animations ──────────────────────── */
  function replay(block) {
    block.classList.remove("run");
    void block.getBoundingClientRect(); // force layout so the animations restart
    block.classList.add("run");
  }

  function wireAnimations(root = document) {
    const blocks = root.querySelectorAll("[data-anim]");
    const canObserve = typeof IntersectionObserver !== "undefined";
    const observer = canObserve && new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        replay(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    blocks.forEach((block) => {
      if (observer) observer.observe(block); else replay(block);
      block.querySelectorAll("[data-replay]").forEach((button) => {
        if (button.closest("[data-anim]") === block) button.addEventListener("click", () => replay(block));
      });
    });
  }

  /* ── Ticker ─────────────────────────────────────────── */
  function ticker(onTick, intervalMs = 60) {
    let timer = null;
    const api = {
      get running() { return timer !== null; },
      start() {
        if (timer !== null) return;
        timer = setInterval(() => { if (onTick() === false) api.stop(); }, intervalMs);
      },
      stop() { clearInterval(timer); timer = null; },
    };
    return api;
  }

  /* ── Tween ────────────────────────────────────────────
   * onFrame(t) for t = 0 → 1 over ms, then onDone(). Returns a cancel function.
   */
  function tween(ms, onFrame, onDone = () => {}, options = {}) {
    const ease = options.ease || ((t) => t);
    if ((reducedMotion() && !options.always) || ms <= 0) { onFrame(ease(1)); onDone(); return () => {}; }
    const start = performance.now();
    let frame = 0, cancelled = false;
    const tick = (now) => {
      if (cancelled) return;
      const t = Math.min(1, Math.max(0, (now - start) / ms));
      onFrame(ease(t));
      if (t < 1) frame = requestAnimationFrame(tick); else onDone();
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }

  /* ── Run / Pause player ───────────────────────────────
   * tick() returns false when the animation is over. delay(k) = ms before tick k (or one number).
   */
  function player(button, idleLabel, tick, delay) {
    const wait = typeof delay === "function" ? delay : () => delay;
    let timer = null, count = 0;
    const api = {
      get running() { return timer !== null; },
      stop() { clearTimeout(timer); timer = null; button.textContent = idleLabel; },
      start() {
        if (timer !== null) return;
        button.textContent = "❚❚ Pause";
        const loop = () => { count += 1; if (tick() === false) { api.stop(); return; } timer = setTimeout(loop, wait(count)); };
        count = 0; timer = setTimeout(loop, 0);
      },
    };
    return api;
  }

  /* ── Token chips (CSS: TOKEN CHIPS in style.css) ───── */
  const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const chip = (text, cls = "") => `<span class="tok${cls ? " " + cls : ""}">${text[0] === "_" ? `<i class="sp">_</i>${esc(text.slice(1))}` : esc(text)}</span>`;

  function pressOne(container, attribute, value) {
    container.querySelectorAll(`[${attribute}]`).forEach((button) => button.setAttribute("aria-pressed", button.getAttribute(attribute) === value));
  }

  function markCurrentNav() {
    const here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".topbar a").forEach((link) => {
      if (link.getAttribute("href").split("#")[0].endsWith(here)) link.classList.add("current");
    });
    /* phones: the top bar is a sideways-scrolling strip (style.css). Bring the current lesson to its middle. */
    const bar = document.querySelector(".topbar"), current = bar && bar.querySelector("a.current:not(.brand)");
    if (current && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = current.offsetLeft - (bar.clientWidth - current.offsetWidth) / 2;
  }

  /* Inline code. A short one (at most 24 characters: --rm, -n dev, kube-system; in a table cell: at most 12) gets .nb = it is never cut at a hyphen or a space and
     moves to the next line whole; a long one wraps where the line ends (style.css: code). Runs by itself when the page has loaded and
     in every scene and explainer; call GofLab.keepCode(root) for HTML that your own script adds later */
  function keepCode(root) {
    const scope = root || (typeof document !== "undefined" ? document : null);
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll("code, kbd").forEach((node) => {
      if (node.classList.contains("nb") || node.closest("pre")) return;
      const length = [...node.textContent].length;
      if (length && length <= (node.closest("td, th") ? 12 : 24)) node.classList.add("nb");      /* a table's columns are tight: only the really short ones */
    });
  }
  /* table.fields.stack (a phone shows one block per row): every cell gets its column's name from the header row, as data-l */
  function labelStackTables(root) {
    root.querySelectorAll("table.fields.stack").forEach((table) => {
      const head = table.querySelector("tr"), names = head ? [...head.children].map((cell) => (cell.tagName === "TH" ? cell.textContent.trim() : "")) : [];
      if (!names.some(Boolean)) return;
      table.querySelectorAll("tr").forEach((row) => [...row.children].forEach((cell, i) => { if (cell.tagName === "TD" && !cell.hasAttribute("data-l") && names[i]) cell.setAttribute("data-l", names[i]); }));
    });
  }
  if (typeof document !== "undefined") {
    const boot = () => { keepCode(document); labelStackTables(document); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  }

  /* ── Formula explainer ────────────────────────────────
   * GofLab.explain(formulaEl, spec): the "👁 See it" button + panel under a .formula. Spec format: see FORMULA EXPLAINERS in the header.
   */

  /* "{dw}" → "−11.72".  {name|3} = 3 digits, {name|s} = negatives in brackets, {name|+} = with a plus sign. Unknown names stay as they are. */
  function fillTokens(html, values) {
    const digits = values["#digits"] || {}, groups = values["#group"] || {};
    return String(html).replace(/\{([\w.]+)(?:\|([\w+]+))?\}/g, (all, name, mod) => {
      if (!(name in values)) return all;
      const v = values[name];
      if (typeof v !== "number") return v;
      const d = digits[name] === undefined ? 2 : digits[name], out = (text) => (groups[name] ? groupDigits(text) : text);
      if (mod === "s") return out(signed(v, d));
      if (mod === "+") return out((v > 0 ? "+" : "") + fmt(v, d));
      return out(fmt(v, mod === undefined ? d : Number(mod)));
    });
  }

  function explain(formulaEl, spec) {
    const steps = spec.steps || [], whatIfs = spec.whatIf || [], parts = spec.parts || [];
    const makeFigure = spec.figure && (typeof spec.figure === "function" ? spec.figure : explain.figures[spec.figure.kind]);

    /* the symbol shown in the "piece by piece" list: given, or copied from the formula */
    const symbolOf = (part) => {
      if (part.symbol) return part.symbol;
      const node = formulaEl.querySelector(`[data-sym~="${part.key}"]`);
      if (!node) return esc(part.key);
      const copy = node.cloneNode(true);
      [copy, ...copy.querySelectorAll("[data-sym], [id]")].forEach((n) => { n.removeAttribute("data-sym"); n.removeAttribute("id"); });
      return copy.outerHTML;
    };

    /* a symbol too long for its narrow column (a flag, a field name): it gets .ex-long = smaller type that may wrap (style.css) */
    const longSym = (html, most) => ([...String(html === undefined ? "" : html).replace(/<[^>]*>/g, "").replace(/&[#\w]+;/g, "x").trim()].length > most ? " ex-long" : "");
    let count = 0;
    const section = (title, hint, body) => {
      count += 1;
      return `<section class="ex-sec"><h5><i>${count}</i>${title}${hint ? `<small>${hint}</small>` : ""}</h5>${body}</section>`;
    };
    const html = [];
    if (spec.says) html.push(section("In one sentence", "", `<p class="ex-says">${spec.says}</p>`));
    /* read aloud: one sentence, or one per equation. A chunk with a key lights up with its symbol. */
    const aloud = spec.readAloud || [], sentences = Array.isArray(aloud[0]) ? aloud : aloud.length ? [aloud] : [];
    if (sentences.length) html.push(section("How to read it aloud", "tap a chunk: its symbol lights up", sentences.map((chunks) =>
      `<p class="ex-aloud">“${chunks.map((chunk) => (typeof chunk === "string" ? `<span>${chunk}</span>`
        : `<span class="ex-chunk"${chunk.key ? ` data-key="${esc(chunk.key)}"` : ""}>${chunk.say}</span>`)).join(" ")}”</p>`).join("")));
    const symbols = spec.symbols || [];
    if (symbols.length) html.push(section(spec.symbolsTitle || "Symbols and fields", "name · how to say it · meaning", `<div class="ex-dict">${symbols.map((entry) =>
      `<div class="ex-word"${entry.key ? ` data-key="${esc(entry.key)}"` : ""}><span class="ex-sym${longSym(entry.symbol, 5)}">${entry.symbol}</span><span><b>${entry.name || ""}</b>` +
      `${entry.say ? ` <i>say “${entry.say}”</i>` : ""}<br>${entry.means || ""}${entry.example ? `<small>${entry.example}</small>` : ""}</span></div>`).join("")}</div>` +
      (spec.symbolsRule ? `<p class="ex-rule">${spec.symbolsRule}</p>` : "")));
    if (parts.length) html.push(section("Piece by piece", "hover or tap a symbol", `<div class="ex-parts">${parts.map((part) => [part, symbolOf(part)]).map(([part, symbol]) =>
      `<button type="button" class="ex-part" data-key="${esc(part.key)}" aria-pressed="false"><span class="ex-sym${longSym(symbol, 8)}">${symbol}</span>` +
      `<span>${part.means || ""}${part.depends ? `<small>depends on: ${part.depends}</small>` : ""}</span></button>`).join("")}</div>`));
    const build = spec.buildSteps || [];
    if (build.length) html.push(section(spec.buildTitle || "How it is built", "one small step per line", `<div class="btn-row ex-ctl">
        <button type="button" class="primary" data-ex-build="next">Next line ▶</button><button type="button" data-ex-build="back">◀ Back</button>
        <button type="button" data-ex-build="all">Show all</button><button type="button" data-ex-build="reset">↺ Reset</button>
        <span class="stepper-count ex-build-count"></span></div>
      <ol class="ex-build">${build.map((row, k) => `<li class="ex-row"${row.key ? ` data-key="${esc(row.key)}"` : ""}><div class="ex-math">${row.math}</div>` +
        `<p>${row.caption || ""}${row.step !== undefined && makeFigure ? ` <button type="button" class="ex-see" data-ex-see="${k}">▶ see it</button>` : ""}</p></li>`).join("")}</ol>`));
    if (makeFigure) html.push(section(spec.figureTitle || "Watch it compute", "", `<div class="ex-fig">
      <div><div class="stage ex-stage"></div><p class="ex-calc"></p><p class="ex-item"></p></div>
      <div><div class="btn-row ex-ctl">
          <button type="button" class="primary" data-ex="play">▶ Play</button><button type="button" data-ex="next">Step ▶</button>
          <button type="button" data-ex="back">◀ Back</button><button type="button" data-ex="replay">↻ Replay</button>
          <button type="button" data-ex="reset">↺ Reset</button><span class="stepper-count ex-count"></span></div>
        <div class="ex-step"><h4></h4><div class="ex-step-body"></div></div>
        <div class="ex-results"></div></div></div>`));
    if (makeFigure && whatIfs.length) html.push(section("What if…", "change one thing, watch the result", `<div class="btn-row pick ex-whatif">${
      whatIfs.map((item, k) => `<button type="button" data-ex-if="${k}" aria-pressed="false">${item.label}</button>`).join("")
      }<button type="button" data-ex-if="-1">↺ ${spec.whatIfReset || "Back to the real data"}</button></div><p class="ex-whatif-text"></p>`));
    if (spec.why && spec.why.length) html.push(section("Why it's built this way", "", `<ul class="ex-list">${spec.why.map((line) => `<li>${line}</li>`).join("")}</ul>`));
    if (spec.again && spec.again.length) html.push(section("Where you'll meet it again", "", `<ul class="ex-list">${
      spec.again.map((link) => `<li><a href="${esc(link.href)}">${link.label}</a>${link.note ? ` ${link.note}` : ""}</li>`).join("")}</ul>`));

    const wrap = el("div", "ex", `<div class="ex-bar"><button type="button" class="ex-open" aria-expanded="false"></button></div><div class="ex-panel" hidden>${html.join("")}</div>`);
    formulaEl.after(wrap);
    const panel = wrap.querySelector(".ex-panel"), openButton = wrap.querySelector(".ex-open");
    const find = (selector) => panel.querySelector(selector);
    const partButtons = [...panel.querySelectorAll(".ex-part")];
    const figure = makeFigure ? makeFigure(find(".ex-stage"), spec.figure, { calc: find(".ex-calc"), item: find(".ex-item") }) : null;

    /* ── piece by piece: formula symbol ↔ list row ↔ figure ── */
    let pinned = "", hovered = "";
    function showPart() {
      const key = hovered || pinned, part = parts.find((x) => x.key === key);
      formulaEl.querySelectorAll(".ex-hit").forEach((node) => node.classList.remove("ex-hit"));
      panel.querySelectorAll("[data-key]").forEach((node) => node.classList.toggle("ex-hit", Boolean(key) && node.dataset.key === key));
      partButtons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.key === pinned));
      if (key) formulaEl.querySelectorAll(`[data-sym~="${key}"]`).forEach((node) => node.classList.add("ex-hit"));
      if (figure && figure.highlight) figure.highlight(String(part && part.fig !== undefined ? part.fig : key).split(/\s+/).filter(Boolean));
    }
    const keyAt = (event) => {
      const node = event.target.closest("[data-sym], [data-key]");
      if (!node || panel.hidden || event.target.closest("a, .ex-see")) return "";
      return node.dataset.key || node.getAttribute("data-sym").split(/\s+/)[0];
    };
    for (const zone of [formulaEl, panel]) {
      zone.addEventListener("pointerover", (event) => { if (event.pointerType === "mouse") { hovered = keyAt(event); showPart(); } });
      zone.addEventListener("pointerout", (event) => { if (event.pointerType === "mouse") { hovered = ""; showPart(); } });
      zone.addEventListener("click", (event) => {
        const key = keyAt(event);
        if (!key) return;
        pinned = pinned === key ? "" : key;
        showPart();
      });
    }

    /* ── steps ── */
    let index = 0, run = 0, activeIf = -1, dirty = false;
    const playButton = find('[data-ex="play"]');
    function fillTexts() {
      if (!figure) return;
      const values = figure.values ? figure.values() : {}, step = steps[index];
      if (step) {
        find(".ex-step h4").innerHTML = fillTokens(step.title || "", values);
        find(".ex-step-body").innerHTML = fillTokens(step.html || "", values);
      }
      find(".ex-count").textContent = `step ${index + 1} / ${steps.length}`;
      find('[data-ex="back"]').disabled = index === 0;
      find('[data-ex="next"]').disabled = index >= steps.length - 1;
      /* a result is a number (printed with its digits), or words: a string value, or text / beforeText (a ladder row's own format) */
      const resultText = (r, value, text) => (text !== undefined && text !== null ? String(text) : typeof value === "number" ? fmt(value, r.digits) : String(value === undefined || value === null ? "–" : value));
      find(".ex-results").innerHTML = (figure.results ? figure.results() : []).map((r) =>
        `<span>${r.label} = <b class="s-${r.kind}">${resultText(r, r.value, r.text)}</b>${r.before === undefined ? "" : ` <small>before: ${resultText(r, r.before, r.beforeText)}</small>`}</span>`).join("");
      const text = find(".ex-whatif-text");
      if (text) text.innerHTML = activeIf >= 0 ? fillTokens(whatIfs[activeIf].html || "", values) : (spec.whatIfHint || "Pick one. The figure and the result change.");
      keepCode(panel);
    }
    function stopPlay() { run += 1; if (playButton) playButton.textContent = "▶ Play"; }
    /* show step i. animate = play its animation, starting from the picture of step `from` (nothing = an empty picture) */
    function go(i, animate = false, from = null) {
      index = clamp(i, 0, Math.max(0, steps.length - 1));
      fillTexts();
      return figure && steps[index] ? figure.go(steps[index], animate, from) : Promise.resolve(true);
    }
    const before = (i) => (i > 0 ? steps[i - 1] : null);
    async function play() {
      run += 1;
      const mine = run;
      playButton.textContent = "❚❚ Pause";
      for (let i = index >= steps.length - 1 ? 0 : index; ; i += 1) {
        const finished = await go(i, true, before(i));
        if (mine !== run || !finished) return;
        if (i >= steps.length - 1) break;
        await sleep(steps[i].hold || 1500);
        if (mine !== run) return;
      }
      stopPlay();
    }
    function whatIf(k) {
      stopPlay();
      activeIf = k >= 0 && k < whatIfs.length && k !== activeIf ? k : -1;
      const item = whatIfs[activeIf];
      pressOne(find(".ex-whatif"), "data-ex-if", String(activeIf));
      go(item && item.step !== undefined ? item.step : index);
      if (figure.apply) figure.apply(item ? item.set : null, true);
      fillTexts();
    }
    /* ── how the formula is built: one more line per click ── */
    const rows = [...panel.querySelectorAll(".ex-row")];
    let built = 1;
    function showBuild(count, fresh = false) {
      built = clamp(count, 1, Math.max(1, rows.length));
      rows.forEach((row, k) => { row.hidden = k >= built; row.classList.toggle("ex-new", fresh && k === built - 1); });
      if (!rows.length) return;
      find(".ex-build-count").textContent = `line ${built} / ${rows.length}`;
      find('[data-ex-build="back"]').disabled = built <= 1;
      find('[data-ex-build="next"]').disabled = built >= rows.length;
    }
    showBuild(1);
    panel.addEventListener("click", (event) => {
      const button = event.target.closest("[data-ex-build], [data-ex-see]");
      if (!button) return;
      const action = button.dataset.exBuild;
      if (action === "next") showBuild(built + 1, true);
      if (action === "back") showBuild(built - 1);
      if (action === "all") showBuild(rows.length);
      if (action === "reset") showBuild(1, true);
      if (button.dataset.exSee !== undefined && figure) {      // play the matching step of the figure
        const k = build[Number(button.dataset.exSee)].step;
        stopPlay();
        go(k, true, before(k));
        if (!panel.hidden) find(".ex-stage").scrollIntoView({ block: "nearest" });
      }
    });
    panel.addEventListener("click", (event) => {
      const button = event.target.closest("[data-ex], [data-ex-if]");
      if (!button || !figure) return;
      if (button.dataset.exIf !== undefined) { whatIf(Number(button.dataset.exIf)); return; }
      const action = button.dataset.ex, wasPlaying = playButton.textContent !== "▶ Play";
      stopPlay();
      if (action === "play") { if (wasPlaying) figure.stop(); else play(); }
      if (action === "next") go(index + 1, true, steps[index]);
      if (action === "back") go(index - 1);
      if (action === "replay") go(index, true, before(index));
      if (action === "reset") {
        if (activeIf >= 0) whatIf(-1);
        pinned = ""; showPart();
        go(0);
      }
    });

    /* ── open / close ── */
    const label = spec.button || "👁 See it";
    function setOpen(open) {
      panel.hidden = !open;
      openButton.setAttribute("aria-expanded", open);
      openButton.textContent = open ? "✕ Hide" : label;
      formulaEl.classList.toggle("ex-on", open);
      if (!open) { stopPlay(); if (figure) figure.stop(); hovered = ""; showPart(); }
      if (open && dirty) { dirty = false; if (figure) figure.refresh(); fillTexts(); }
    }
    openButton.addEventListener("click", () => setOpen(panel.hidden));
    /* a what-if's set uses add / scale / fn as commands: a wrong shape would silently do nothing (or write NaN) */
    whatIfs.forEach((item, k) => {
      const set = item && item.set; if (!set || typeof set !== "object") return;
      const say = (text) => { if (typeof console !== "undefined") console.warn(`GofLab.explain: what-if ${k + 1} ("${String(item.label || "").replace(/<[^>]*>/g, "")}"): ${text}`); };
      for (const name of ["add", "scale"]) if (name in set && (set[name] === null || typeof set[name] !== "object")) say(`set.${name} must be an object ({ ${name}: { n: 1 } }): "${name}" is a reserved name, not a data field`);
      if ("fn" in set && typeof set.fn !== "function") say('set.fn must be a function ((d) => ({ … })): "fn" is a reserved name, not a data field');
    });
    go(spec.start === "last" ? steps.length - 1 : Number(spec.start) || 0);      /* start: 2 / "last" = the step the panel opens on (default: the first) */
    setOpen(Boolean(spec.open));

    return {
      el: wrap, figure, go, whatIf, showBuild,
      open: () => setOpen(true), close: () => setOpen(false),
      get index() { return index; },
      /* the page's live numbers changed: redraw with them (waits until the panel is open) */
      refresh() { if (panel.hidden) { dirty = true; return; } if (figure) figure.refresh(); fillTexts(); },
    };
  }

  /* ── Shared engine for figure kinds ──
   * A figure draws from S (the numbers: live page values, changed by the active "what if") and V (how far each part of the story has
   * played, 0 … 1). stagedFigure does the step tweens, the what-if tween, refresh and highlight; the kind only writes scenario() and draw().
   *   order:  the V keys, in the order they animate          time: { key: ms }
   *   stages: { stageName: { key: 1, … } }                   what is fully shown at each step.stage (unknown stage = the last one)
   *   pick(step) → { r: … }                                  extra V values that are not animated (which row, which curve)
   *   scenario(set) → S                                      set = whatIf.set, or nothing        draw(S, V) */
  const mixDeep = (a, z, t) => {
    if (typeof a === "number" && typeof z === "number") return a + (z - a) * t;
    if (Array.isArray(a) && Array.isArray(z) && a.length === z.length) return a.map((v, i) => mixDeep(v, z[i], t));
    if (a && z && typeof a === "object" && typeof z === "object" && !Array.isArray(a) && !Array.isArray(z)) {
      const out = {};
      for (const key in z) out[key] = key in a ? mixDeep(a[key], z[key], t) : z[key];
      return out;
    }
    return z;
  };
  function stagedFigure({ root, order, time = {}, stages, pick = () => ({}), scenario, draw }) {
    const blank = {};
    order.forEach((key) => { blank[key] = 0; });
    const names = Object.keys(stages), viewOf = (step) => ({ ...blank, ...(stages[step.stage] || stages[names[names.length - 1]]), ...pick(step) });
    const me = { S: scenario(null), V: { ...blank, ...pick({}) }, active: null };
    let glow = [], cancel = () => {}, cancelData = () => {}, finish = null;
    me.highlight = (layers) => {
      glow = layers;
      root.classList.toggle("ex-dim", layers.length > 0);
      root.querySelectorAll("[data-fig]").forEach((node) => {
        const mine = node.getAttribute("data-fig").split(" ");
        node.classList.toggle("ex-glow", layers.some((name) => mine.includes(name)));
      });
    };
    me.paint = () => { draw(me.S, me.V); if (glow.length) me.highlight(glow); };
    me.stop = () => {
      cancel(); cancel = () => {};
      if (finish) { const done = finish; finish = null; done(false); }
    };
    me.go = (step, animate, from) => {
      me.stop();
      const target = viewOf(step);
      if (!animate) { me.V = target; me.paint(); return Promise.resolve(true); }
      let start = from ? viewOf(from) : { ...blank, ...pick(step) };
      if (Object.keys(target).some((key) => !order.includes(key) && start[key] !== target[key])) start = { ...blank, ...pick(step) };   // another row / curve: from the start
      me.V = { ...start }; me.paint();
      const queue = order.filter((key) => start[key] !== target[key]);
      return new Promise((resolve) => {
        finish = resolve;
        const next = () => {
          const key = queue.shift();
          if (!key) { finish = null; resolve(true); return; }
          const a = me.V[key], z = target[key];
          cancel = tween(time[key] || 800, (t) => { me.V[key] = a + (z - a) * t; me.paint(); }, next, { ease: smoothstep });
        };
        next();
      });
    };
    me.apply = (set, animate) => {
      cancelData();
      me.active = set || null;
      const from = me.S, to = scenario(me.active);
      if (!animate) { me.S = to; me.paint(); return; }
      cancelData = tween(700, (t) => { me.S = mixDeep(from, to, t); me.paint(); }, () => { me.S = to; me.paint(); }, { ease: smoothstep });
    };
    me.refresh = () => { cancelData(); me.S = scenario(me.active); me.paint(); };
    return me;
  }
  const setAttrs = (node, values) => { for (const key in values) node.setAttribute(key, values[key]); };
  /* a what-if's set on a figure's data: { n: 5 } · { add: { n: 1 } } · { scale: { n: 2 } } · { fn: (d) => ({ … }) }. Returns a new object */
  const RESERVED = ["add", "scale", "fn"], reservedWarned = new Set();
  function checkData(data, label) {      /* a data field named add / scale / fn can never be set by a what-if: tell the author (once) */
    for (const name of RESERVED) if (data && name in data && !reservedWarned.has(`${label}|${name}`)) {
      reservedWarned.add(`${label}|${name}`);
      if (typeof console !== "undefined") console.warn(`GofLab.explain figure "${label}": the data field "${name}" has a reserved name (a what-if's set reads add / scale / fn as commands). Rename it`);
    }
    return data;
  }
  function applySet(data, set) {
    let d = { ...data };
    for (const key in set || {}) {
      if (key === "add") for (const name in set.add) d[name] += set.add[name];
      else if (key === "scale") for (const name in set.scale) d[name] *= set.scale[name];
      else if (key === "fn") d = { ...d, ...set.fn(d) };
      else d[key] = set[key];
    }
    return d;
  }
  /* Figure kind "ladder": a recipe. Named quantities, one row each (name · bar · value), every row computed from the data and the rows above.
   * Spec: see the header. */
  function ladderFigure(stageEl, f, ui) {
    const rows = f.rows || [], n = rows.length, digits = f.digits === undefined ? 2 : f.digits;
    const read = () => checkData((typeof f.data === "function" ? f.data() : f.data) || {}, f.label || "ladder");
    /* group: true (on the figure, or on one row) = thousands separators: 1,048,576 */
    const grouped = (row) => Boolean(row && row.group !== undefined ? row.group : f.group);
    const num0 = (value, d, row) => (grouped(row) ? groupDigits(fmt(value, d)) : fmt(value, d));
    const safe = (v) => (Number.isFinite(v) ? v : 0), digitsOf = (row) => (row.digits === undefined ? digits : row.digits);
    function scenario(set) {
      const d = applySet(read(), set);
      const v = {};
      rows.forEach((row) => { v[row.key] = safe(Number(row.calc(d, v))); });
      return { d, v };
    }
    const W = 560, rowH = n > 7 ? 30 : n > 5 ? 36 : 42, top = 10, H = top + n * rowH + 6, xL = 168, xR = 432, barH = Math.min(18, rowH - 14);
    const root = svg("svg", { class: "ex-svg", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": f.label || "A recipe: each row is computed from the rows above" }, stageEl);
    let selected = -1;
    const parts = rows.map((row, i) => {
      const y = top + i * rowH, g = svg("g", { class: "ex-ld-row", "data-fig": `${row.key}${row.fig ? ` ${row.fig}` : ""}`, style: `--c:var(--${row.kind || "plumbing"})` }, root);
      if (row.total) svg("line", { class: "axis", x1: 6, x2: W - 6, y1: y - 2, y2: y - 2 }, g);
      svg("text", { class: "ex-ld-name", x: 6, y: y + barH + 1 }, g).textContent = row.label || row.key;
      svg("rect", { class: "ex-ld-track", x: xL, y: y + 3, width: xR - xL, height: barH, rx: 3 }, g);
      const bar = svg("rect", { class: "ex-pbar", y: y + 3, height: barH, rx: 2 }, g), zero = svg("line", { class: "axis", y1: y, y2: y + barH + 6 }, g);
      const value = svg("text", { class: "ex-num ex-ld-val", x: xR + 8, y: y + barH + 1 }, g);
      const hit = svg("rect", { class: "ex-col", x: 0, y: y - 2, width: W, height: rowH }, g);
      hit.addEventListener("click", () => { selected = selected === i ? -1 : i; engine.paint(); });
      return { g, bar, zero, value };
    });
    const shown = {}, say = (node, text) => { if (node && shown[node.className] !== text) { shown[node.className] = text; node.innerHTML = text; } };
    const textOf = (row, value, S) => (row.format ? String(row.format(value, S.d, S.v)) : num0(value, digitsOf(row), row));
    const howOf = (row, S) => {
      const t = (value, d = digitsOf(row)) => (grouped(row) ? groupDigits(signed(safe(Number(value)), d)) : signed(safe(Number(value)), d));
      const how = row.how ? row.how(S.d, S.v, t) : "";
      return `${esc(row.label || row.key)}${how ? ` = ${how}` : ""} = <b class="s-${row.kind || "plumbing"}">${textOf(row, S.v[row.key], S)}</b>`;
    };

    function draw(S, V) {
      /* one bar scale per unit (rows without a unit: their own scale) */
      const range = {};
      rows.forEach((row, i) => {
        const name = row.unit || `#${i}`, value = S.v[row.key], full = row.full ? safe(Number(row.full(S.d, S.v))) : 0, r = range[name] || (range[name] = { low: 0, high: 0 });
        r.low = Math.min(r.low, value, full); r.high = Math.max(r.high, value, full);
      });
      rows.forEach((row, i) => {
        const r = range[row.unit || `#${i}`], span = r.high - r.low > 1e-12 ? r.high - r.low : 1, grown = clamp(V.k - i, 0, 1), value = S.v[row.key];
        const X = (v) => xL + (v - r.low) / span * (xR - xL), x0 = X(0), x1 = X(value * grown);
        setAttrs(parts[i].bar, { x: Math.min(x0, x1), width: Math.abs(x1 - x0) });
        setAttrs(parts[i].zero, { x1: x0, x2: x0 });
        parts[i].value.textContent = grown > 0.5 ? textOf(row, value, S) : "?";
        parts[i].g.style.opacity = 0.22 + 0.78 * grown;
        parts[i].g.classList.toggle("ex-sel", i === selected);
      });
      const last = clamp(Math.ceil(V.k - 1e-9), 0, n) - 1;
      say(ui.calc, last >= 0 ? howOf(rows[last], S) : "Each row is computed from the rows above it.");
      say(ui.item, selected >= 0 ? howOf(rows[selected], S) : "Tap a row to read how it is computed.");
    }
    const stages = { start: { k: 0 } };
    rows.forEach((row, i) => { stages[row.key] = { k: i + 1 }; });
    stages.all = { k: n };
    const engine = stagedFigure({ root, order: ["k"], time: { k: 900 }, scenario, draw, stages });

    function values() {
      const S = scenario(engine.active), base = scenario(null), out = { n: String(n), "#digits": {}, "#group": {} };
      const put = (name, value, before, d, group) => {
        if (typeof value !== "number") { if (typeof value === "string") out[name] = value; return; }
        out[name] = safe(value); out[`${name}.before`] = safe(typeof before === "number" ? before : value);
        out["#digits"][name] = d; out["#digits"][`${name}.before`] = d;
        if (group) { out["#group"][name] = true; out["#group"][`${name}.before`] = true; }
      };
      for (const name in S.d) put(name, S.d[name], base.d[name], digits, Boolean(f.group));
      rows.forEach((row) => {
        put(row.key, S.v[row.key], base.v[row.key], digitsOf(row), grouped(row));
        if (row.format) { out[`${row.key}.text`] = textOf(row, S.v[row.key], S); out[`${row.key}.text.before`] = out[`${row.key}.before.text`] = textOf(row, base.v[row.key], base); }
      });
      return out;
    }
    function resultList() {
      const S = scenario(engine.active), base = engine.active ? scenario(null) : null;
      const list = f.results || (n ? [{ token: rows[n - 1].key, label: rows[n - 1].label, kind: rows[n - 1].kind }] : []);
      return list.map((r) => {
        const row = rows.find((one) => one.key === r.token);
        const pick = (T) => { const raw = r.token in T.v ? T.v[r.token] : T.d[r.token]; return typeof raw === "string" ? raw : safe(Number(raw)); };   /* a data field may be words */
        /* the words: the result's own format, else its row's format (format: false = the plain number) */
        const format = r.format === false ? null : typeof r.format === "function" ? r.format : row && row.format ? row.format : null;
        const d1 = r.digits === undefined ? (row ? digitsOf(row) : digits) : r.digits, group = r.group !== undefined ? r.group : row ? grouped(row) : f.group;
        const words = (T) => { const raw = pick(T); return format ? String(format(raw, T.d, T.v)) : group && typeof raw === "number" ? groupDigits(fmt(raw, d1)) : undefined; };
        return { label: r.label || r.token, kind: r.kind || (row && row.kind) || "concrete", digits: r.digits === undefined ? (row ? digitsOf(row) : digits) : r.digits,
          value: pick(S), before: base ? pick(base) : undefined, text: words(S), beforeText: base ? words(base) : undefined };
      });
    }
    engine.paint();
    return { go: engine.go, stop: engine.stop, highlight: engine.highlight, apply: engine.apply, refresh: engine.refresh, values, results: resultList, svg: root };
  }
  /* Figure kind "html": a picture made of HTML rows and cards instead of an SVG. It wraps on a phone and it can show words (a namespace,
   * a label selector, a verdict), not only numbers. You write render(S, shown, h) → html; the kind does steps, what-ifs, tokens, results
   * and the highlight ([data-fig] parts: .ex-dim / .ex-glow, as in an SVG figure). Spec: see the header. CSS: .ex-html, .ex-h-… */
  const HTML_PARTS = {
    esc,
    /* every helper returns an HTML string. fig = its data-fig name(s); at = the stage count from which it is in the picture (it pops in
       when a step reaches it); state / tone = a class from the list in the header */
    attrs: (o) => `${o.fig ? ` data-fig="${esc(o.fig)}"` : ""}${o.at !== undefined ? ` data-at="${esc(o.at)}"` : ""}${o.kind || o.min ? ` style="${o.kind ? `--c: var(--${esc(o.kind)});` : ""}${o.min ? ` --label-min: ${esc(o.min)}` : ""}"` : ""}`,
    /* h.cmd("ls -l") = a shell command, "$ ls -l". A line of CODE has no prompt: h.cmd("shape->draw();", { prompt: false }) = h.code("…") */
    cmd: (text, o = {}) => `<div class="ex-h-cmd${o.prompt === false ? " ex-h-code" : ""}">${o.prompt === false ? "" : "$ "}${esc(text)}</div>`,
    code: (text) => HTML_PARTS.cmd(text, { prompt: false }),
    title: (html) => `<h6 class="ex-h-title">${html}</h6>`,
    row: (o) => `<div class="ex-h-row${o.state ? ` ${esc(o.state)}` : ""}"${HTML_PARTS.attrs(o)}><i>${o.n === undefined ? "" : esc(o.n)}</i><b>${o.label || ""}</b><span>${o.value === undefined ? "" : o.value}</span></div>`,
    card: (o) => `<div class="ex-h-card${o.state ? ` ${esc(o.state)}` : ""}"${HTML_PARTS.attrs(o)}><b>${o.title || ""}</b>${[].concat(o.lines || []).map((line) => (line && typeof line === "object" ? `<span class="${line.mark ? "is-mark" : ""}${line.state ? ` ${esc(line.state)}` : ""}"${HTML_PARTS.attrs(line)}>${line.html === undefined ? "" : line.html}</span>` : `<span>${line}</span>`)).join("")}${o.note ? `<small>${o.note}</small>` : ""}</div>`,
    cards: (list) => `<div class="ex-h-cards">${[].concat(list).join("")}</div>`,
    out: (o) => `<div class="ex-h-out${o.tone ? ` ${esc(o.tone)}` : ""}"${HTML_PARTS.attrs(o)}>${o.html || ""}${o.note ? `<small>${o.note}</small>` : ""}</div>`,
  };
  function htmlFigure(stageEl, f, ui) {
    const names = f.stages || [], n = names.length, digits = f.digits === undefined ? 0 : f.digits;
    const read = () => checkData((typeof f.data === "function" ? f.data() : f.data) || {}, f.label || f.class || "html");
    const scenario = (set) => applySet(read(), set);
    const box = el("div", `ex-html${f.class ? ` ${f.class}` : ""}`);
    if (f.label) { box.setAttribute("role", "group"); box.setAttribute("aria-label", f.label); }
    stageEl.append(box);
    /* shown = how many stages of the story are in the picture: "start" = 0, a name in stages = its place, a number = itself, else all */
    const shownOf = (step) => { const stage = step ? step.stage : undefined; if (stage === "start") return 0; if (typeof stage === "number") return clamp(Math.round(stage), 0, Math.max(n, stage)); const i = names.indexOf(stage); return i < 0 ? n : i + 1; };
    let S = scenario(null), active = null, shown = n, glow = [];
    const mark = () => {
      box.classList.toggle("ex-dim", glow.length > 0);
      box.querySelectorAll("[data-fig]").forEach((node) => { const mine = node.getAttribute("data-fig").split(/\s+/); node.classList.toggle("ex-glow", glow.some((name) => mine.includes(name))); });
    };
    const line = (node, make) => { if (!node) return; const text = make ? make(S, shown) : ""; node.innerHTML = text === undefined || text === null ? "" : String(text); };
    function paint(from) {
      const text = f.render ? f.render(S, shown, HTML_PARTS) : "";
      box.innerHTML = text === undefined || text === null ? "" : String(text);
      if (from !== undefined) box.querySelectorAll("[data-at]").forEach((node) => { const k = Number(node.getAttribute("data-at")); node.classList.toggle("ex-new", k > from && k <= shown); });   /* the parts this step adds pop in */
      mark(); line(ui.calc, f.calc); line(ui.item, f.item); keepCode(box);
    }
    const flat = (T, out, suffix) => { for (const name in T) if (typeof T[name] === "number" || typeof T[name] === "string") out[name + suffix] = T[name]; return out; };
    function values() {
      const base = scenario(null), out = flat(base, flat(S, {}, ""), ".before"), own = f.values ? f.values(S, base) || {} : {}, marks = {};
      for (const name in own) out[name] = own[name];
      for (const name in out) if (typeof out[name] === "number") { out[name] = Number.isFinite(out[name]) ? out[name] : 0; marks[name] = digits; }
      out["#digits"] = marks;
      return out;
    }
    paint();
    return {
      el: box,
      go(step, animate, from) { shown = shownOf(step); paint(animate ? (from ? shownOf(from) : 0) : undefined); return Promise.resolve(true); },
      stop() {}, refresh() { S = scenario(active); paint(); },
      highlight(layers) { glow = layers || []; mark(); },
      apply(set) { active = set || null; S = scenario(active); paint(); },
      values,
      results() { return (f.results ? f.results(S, active ? scenario(null) : null) || [] : []).map((r) => ({ kind: "concrete", digits, ...r })); },
    };
  }
  /* Figure kind "chain": a precedence chain / decision list ("the first place that says something wins": the namespace kubectl uses,
   * which kubeconfig file, which context; later: which StorageClass, which imagePullPolicy). Data only; built on the "html" kind. */
  function chainFigure(stageEl, f, ui) {
    const chains = (f.chains || [{ title: f.title, rows: f.rows, result: f.result, check: f.check }]).map((c) => ({ ...c, rows: c.rows || [], result: c.result || {} }));
    const keys = chains.flatMap((c) => c.rows.map((row) => row.key));
    const plain = (html) => String(html === undefined ? "" : html).replace(/<[^>]*>/g, "");
    const nothing = (v) => v === undefined || v === null || v === false || v === "";
    /* one chain for the data d: who wins, what comes out, and a clash if its check finds one */
    function solve(c, d) {
      const said = c.rows.map((row) => { const v = row.value ? row.value(d) : undefined; return nothing(v) ? null : v; });
      const at = said.findIndex((v) => v !== null), winner = at < 0 ? null : c.rows[at], clash = (c.check && c.check(d)) || null, R = c.result;
      const value = clash ? clash.text || "none" : winner ? String(R.value ? R.value(d, winner, said[at]) : said[at]) : R.none || "nothing";
      const why = clash ? clash.why || "" : winner ? (R.why ? R.why(d, winner) : `${plain(winner.label)} wins`) : R.noneWhy || "no place says anything";
      return { said, at, winner, clash, value, why: why === undefined || why === null ? "" : String(why) };
    }
    /* what a row shows: nothing said + its own none → that text; else show(d); else the value; else "not set" */
    const textOfRow = (row, d, said) => String(said === null && row.none !== undefined ? (typeof row.none === "function" ? row.none(d) : row.none) : row.show ? row.show(d) : said !== null ? said : "not set");
    /* tone of an answer: a clash is red; else result.tone ("bad" · "act" · "plain", or (d, row) => one of them); else the winning row's
       own tone (a diagnosis chain: every row that finds the fault has tone: "bad", the last "all fine" row has none = green) */
    const toneOf = (c, r, d) => { if (r.clash) return "bad"; const own = typeof c.result.tone === "function" ? c.result.tone(d, r.winner) : c.result.tone; return (own !== undefined && own !== null ? own : r.winner && r.winner.tone) || ""; };
    const afterOf = (c) => { const text = c.after !== undefined ? c.after : f.after; return text === true ? "not asked" : text || ""; };
    function render(d, shown, h) {
      let offset = 0;
      return (f.command ? h.cmd(typeof f.command === "function" ? f.command(d) : f.command) : "") + chains.map((c, ci) => {
        const r = solve(c, d), first = offset, done = r.at >= 0 ? shown > first + r.at : shown >= first + c.rows.length;
        offset += c.rows.length;
        const tone = toneOf(c, r, d), after = afterOf(c);
        const rows = c.rows.map((row, i) => {
          const reached = first + i < shown, hit = done && (i === r.at || Boolean(r.clash && (r.clash.rows || []).includes(row.key)));
          const state = !reached ? "off" : hit ? (tone === "bad" ? "bad" : "win") : "skip";
          /* after: "not asked" = the places behind the winner say so instead of their own value (they were never looked at) */
          const text = after && done && r.at >= 0 && i > r.at && !hit ? after : textOfRow(row, d, r.said[i]);
          return h.row({ fig: `${row.key}${row.fig ? ` ${row.fig}` : ""}`, at: first + i + 1, n: i + 1, label: row.label || esc(row.key), value: `<code>${esc(text)}</code>`, state, kind: row.kind, min: row.min || c.min || f.min });
        }).join("");
        const key = c.result.key || (chains.length > 1 ? `result${ci + 1}` : "result");
        return (c.title ? h.title(c.title) : "") + rows + (done ? h.out({ fig: key, at: first + Math.max(r.at, 0) + 1, tone,
          html: `${c.result.label || "Result"}: <code>${esc(r.value)}</code>`, note: r.why ? esc(r.why) : "" }) : "");
      }).join("");
    }
    function values(d, base) {
      const out = {};
      chains.forEach((c, ci) => {
        const key = c.result.key || (chains.length > 1 ? `result${ci + 1}` : "result"), now = solve(c, d), was = solve(c, base);
        c.rows.forEach((row, i) => { out[row.key] = textOfRow(row, d, now.said[i]); out[`${row.key}.before`] = textOfRow(row, base, was.said[i]); });
        out[key] = now.value; out[`${key}.before`] = was.value; out[`${key}.why`] = now.why; out[`${key}.winner`] = now.winner ? plain(now.winner.label) : "nothing";
      });
      return out;
    }
    const results = (d, base) => chains.map((c) => { const now = solve(c, d), was = base ? solve(c, base) : null;
      return { label: c.result.label || "Result", kind: toneOf(c, now, d) === "bad" ? "fail" : c.result.kind || "concrete", value: esc(now.value), before: was && was.value !== now.value ? esc(was.value) : undefined }; });
    return htmlFigure(stageEl, { label: f.label, data: f.data, digits: f.digits, class: "ex-chain", stages: keys, render, values, results,
      calc: () => f.note || "Checked from top to bottom. The first place that says something wins; the rest is not looked at." }, ui);
  }
  /* every figure kind registers itself on its own line (new kinds: add your function above, your line below) */
  explain.figures = { ladder: ladderFigure, html: htmlFigure, chain: chainFigure };
  explain.htmlParts = HTML_PARTS;
  explain.stagedFigure = stagedFigure;

  /* ══ SCENE ════════════════════════════════════════════════════════════════════════════════════════
   * GofLab.scene(container, spec): a stepped system scene. One fixed picture of components (nodes) joined by wires;
   * every step only changes its state: which nodes are lit, badges, gauges, queues, which wires carry packets.
   * Spec format: see STEPPED SYSTEM SCENES in the header. CSS: SCENE in style.css (.scene, .sc-…).
   * Rules kept here: no sizes are read from the DOM, no NaN reaches an attribute, and the packet positions depend only on the
   * animation clock (requestAnimationFrame time), so the test kit's fake clock gives the same pixels on every run.
   */
  const SCENE_ICONS = {                                   /* 24 × 24 line icons, drawn for this course */
    /* object-oriented design: what a node IS (see SCENE_NODE_TYPES) */
    interface: "M12 3.5a3 3 0 1 0 0 6a3 3 0 0 0 0-6z M12 9.5V13 M5 13h14v7.5H5z M8.5 16.75h7",
    concrete: "M4.5 4h15v16h-15z M4.5 9h15 M4.5 14.5h15 M8 6.5h8",
    object: "M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5l8-4.5 M12 12v9",
    factory: "M3.5 20.5V10l5.5 3.5V10l5.5 3.5V4.5h4v16z M7 17h2 M12 17h2",
    data: "M4 5h16v14H4z M4 10h16 M4 15h16 M10 5v14",
    runtime: "M7 7h10v10H7z M10 10h4v4h-4z M9.5 4v3 M14.5 4v3 M9.5 17v3 M14.5 17v3 M4 9.5h3 M4 14.5h3 M17 9.5h3 M17 14.5h3",
    message: "M3.5 6h17v12h-17z M3.5 6.5l8.5 6.5l8.5-6.5",
    tree: "M9.5 3.5h5v4h-5z M3.5 16.5h5v4h-5z M15.5 16.5h5v4h-5z M12 7.5V12 M6 16.5V12h12v4.5",
    wrapper: "M4 4h16v16H4z M8 8h8v8H8z",
    adapter: "M3.5 8.5h6v7h-6z M14.5 8.5h6v7h-6z M9.5 10.5h2.5 M9.5 13.5h2.5 M12 9v6h2.5",
    copy: "M8 4h12v12H8z M4 8v12h12",
    layers: "M12 3l9 5l-9 5l-9-5z M3 12.5l9 5l9-5 M3 17l9 5l9-5",
    terminal: "M3.5 5h17v14h-17z M7 9.5l3 2.5l-3 2.5 M12.5 15h4.5",
    lock: "M6 11h12v9H6z M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11 M12 14.5v2.5",
    registry: "M4 5h16v4H4z M4 10h16v4H4z M4 15h16v4H4z M7 7h1 M7 12h1 M7 17h1",
    window: "M3.5 5h17v14h-17z M3.5 9h17 M6 7h.5 M8.5 7h.5",
    glyph: "M6.5 19.5L12 4.5l5.5 15 M8.5 14.5h7",
    switch: "M3.5 12h5 M8.5 12l4-5.5h8 M8.5 12l4 5.5h8 M17.5 4l3 2.5l-3 2.5 M17.5 15l3 2.5l-3 2.5",
    eye: "M2.5 12c2.5-4.5 5.8-6.5 9.5-6.5s7 2 9.5 6.5c-2.5 4.5-5.8 6.5-9.5 6.5s-7-2-9.5-6.5z M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    /* general */
    client: "M5 5h14v10H5z M2.5 18.5h19 M9 9h6",
    user: "M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8z M4.5 20.5c0-4 3.4-6 7.5-6s7.5 2 7.5 6",
    server: "M4 4.5h16v6H4z M4 13.5h16v6H4z M7.5 7.5h1 M7.5 16.5h1 M12 7.5h5 M12 16.5h5",
    queue: "M4 6h16 M4 12h16 M4 18h10",
    proxy: "M3.5 9h14 M14 5.5L17.5 9L14 12.5 M20.5 15h-14 M10 11.5L6.5 15l3.5 3.5",
    shield: "M12 3l8 3v6c0 4.5-3.4 7.7-8 9c-4.6-1.3-8-4.5-8-9V6z M8.5 12l2.5 2.5l4.5-5",
    db: "M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3v12c0 1.7-3.1 3-7 3s-7-1.3-7-3z M5 6c0 1.7 3.1 3 7 3s7-1.3 7-3 M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3",
    doc: "M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5",
    tool: "M14.5 4.5a4.5 4.5 0 0 0-4.2 6.2L4 17v3h3l6.3-6.3a4.5 4.5 0 0 0 6.2-4.2l-2.8 2.8l-2.6-.7l-.7-2.6l2.8-2.8a4.5 4.5 0 0 0-1.7-.7z",
    search: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14z M16 16l5 5",
    loop: "M4.5 11a7.5 7.5 0 0 1 13-4l2 2 M19.5 4v5h-5 M19.5 13a7.5 7.5 0 0 1-13 4l-2-2 M4.5 20v-5h5",
    memory: "M3.5 8h17v8h-17z M7.5 8v8 M12 8v8 M16.5 8v8 M6 16v3 M18 16v3",
    clock: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16z M12 8v4l3 2",
    table: "M4 5h16v14H4z M4 10h16 M4 15h16 M10 5v14",
    target: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16z M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    knobs: "M5 7h14 M5 12h14 M5 17h14 M9 5v4 M15 10v4 M8 15v4",
    cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5a4.3 4.3 0 0 1-.5 8.5z",
    text: "M5 6h14 M5 10h14 M5 14h14 M5 18h8",
    bolt: "M13 3L5 13.5h6L10 21l8-10.5h-6z",
  };

  /* a node's type = what it is in an object-oriented design: it gives the node its concept color and its icon (both can be overridden) */
  const SCENE_NODE_TYPES = {
    client: { kind: "client", icon: "client" }, interface: { kind: "abstract", icon: "interface" }, concrete: { kind: "concrete", icon: "concrete" },
    object: { kind: "instance", icon: "object" }, factory: { kind: "creation", icon: "factory" }, data: { kind: "state", icon: "data" },
    runtime: { kind: "plumbing", icon: "runtime" },
  };

  const SCENE_TAGS = { step: "Step", technique: "Technique", problem: "Problem", fix: "Fix", idea: "Key idea" };

  const SCENES = {};                                      /* every scene on the page, by its id: for deep links and GofLab.scene.open */
  const sceneLink = (hash) => { const m = /^#?(.+)-(\d+)$/.exec(hash || ""), api = m && SCENES[m[1]]; return api ? { api, step: Number(m[2]) } : null; };
  let sceneLinksWatched = false;
  /* <a href="#<id>-<n>"> anywhere on the page opens step n. A new hash is handled by the scene's own hashchange listener; this is for
     the link whose hash is already in the address bar (no hashchange fires then, so a second click would do nothing) */
  function watchSceneLinks() {
    if (sceneLinksWatched || typeof document === "undefined") return;
    sceneLinksWatched = true;
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      const frame = link && link.target && link.target.baseVal !== undefined ? link.target.baseVal : link && link.target;
      if (!link || (frame && frame !== "_self")) return;
      const raw = link.href && link.href.baseVal !== undefined ? link.href.baseVal : link.href;      /* an <a> inside an SVG: href is an object */
      let href = String(raw || ""); try { href = new URL(href, location.href).href; } catch (error) { /* keep it as written */ }
      const cut = href.indexOf("#");
      if (cut < 0 || href.slice(0, cut) !== location.href.split("#")[0] || href.slice(cut) !== location.hash) return;
      const hit = sceneLink(href.slice(cut));
      if (hit) { event.preventDefault(); hit.api.open(hit.step); }
    });
  }

  function scene(container, spec) {
    const steps = spec.steps || [], nodes = (spec.nodes || []).map((n) => (SCENE_NODE_TYPES[n.type] ? Object.assign(n, { ...SCENE_NODE_TYPES[n.type], ...n }) : n)), wires = spec.wires || [], packetKinds = spec.packets || {}, metricDefs = spec.metrics || [];
    const sid = spec.id || container.id || "scene";
    const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n])), wireById = Object.fromEntries(wires.map((w) => [w.id, w]));
    /* group frames: a labeled frame behind its member nodes (members: node ids and / or ids of other groups = nested frames) */
    const groups = (spec.groups || []).filter((g) => g && g.id), groupById = Object.fromEntries(groups.map((g) => [g.id, g]));
    const groupWalk = (g, pick, seen = new Set()) => { if (seen.has(g.id)) return []; seen.add(g.id); return (g.members || []).flatMap((m) => (groupById[m] ? [...pick(groupById[m], true), ...groupWalk(groupById[m], pick, seen)] : pick(m, false))); };
    const groupLeaves = Object.fromEntries(groups.map((g) => [g.id, [...new Set(groupWalk(g, (m, isGroup) => (!isGroup && nodeById[m] ? [m] : [])))]]));   /* its nodes, also those of nested frames */
    const groupInner = Object.fromEntries(groups.map((g) => [g.id, new Set(groupWalk(g, (m, isGroup) => (isGroup ? [m.id] : [])))]));                    /* the frames nested in it */
    const groupDepth = Object.fromEntries(groups.map((g) => [g.id, groups.filter((o) => groupInner[o.id].has(g.id)).length]));                            /* 0 = outermost */
    const framesOf = Object.fromEntries(nodes.map((n) => [n.id, groups.filter((g) => groupLeaves[g.id].includes(n.id)).map((g) => g.id)]));
    const FRAME = { pad: 10, head: 21, colPad: 5, colHead: 20, colInset: 5, char: 7.2, line: 13 };   /* wide: padding + the label strip on top; phone column: the same, smaller */
    const wide = { w: 620, h: 400, ...spec.size };
    const columnOpt = spec.narrow === "column" ? {} : spec.narrow && spec.narrow.layout === "column" ? spec.narrow : null;   /* the automatic phone layout */
    const query = (text) => (typeof matchMedia !== "undefined" ? matchMedia(text) : null);
    const media = spec.narrow ? query(`(max-width: ${spec.narrowBelow || 600}px)`) : null, phone = query("(max-width: 600px)");
    const color = (kind) => `var(--${kind || "plumbing"})`;
    const TW = 38, TH = 20, DEPTH = 22, HALF = TH + DEPTH / 2;       /* tile: half width, half height of its top face, depth; HALF = center → bottom */
    const attr = (value) => String(Math.round((Number(value) || 0) * 10) / 10);   /* a number for an SVG attribute: plain ASCII minus, never NaN */
    const textW = (text, px) => String(text).length * px * 0.61;     /* width of monospace text, without measuring the DOM */
    let narrow = Boolean(media && media.matches), index = -1, playing = true, clock = 0, since = 0, last = null, frame = 0;
    let parts = { nodes: {}, wires: {} }, flows = [], cycle = 0, shown = {}, wasOff = {}, view = { x: 0, y: 0, w: wide.w, h: wide.h }, stopCount = () => {};

    /* ── the fixed HTML around the picture ── */
    container.classList.add("scene");
    if (!spec.narrow) container.classList.add("sc-scroll");
    if (spec.stableHeight === false) container.classList.add("sc-loose");
    if (spec.stableHeight === "always") container.classList.add("sc-fixed");
    const anyDetail = steps.some((s) => s.detail);
    const marks = { "+": "add", "~": "change", "-": "gone", "−": "gone", "!": "bad" };
    const tagOf = (step) => (SCENE_TAGS[step.tag] ? step.tag : "step");
    /* every step's card and detail are in the page from the start, stacked in one grid cell: the cell is as tall as the tallest one,
       so nothing below the scene moves when the step changes (spec.stableHeight: false = only the current one takes room) */
    const cardHtml = (step, i) => {
      const tag = tagOf(step), body = [].concat(step.body || []), tip = typeof step.tip === "string" ? { html: step.tip } : step.tip;
      return `<div class="sc-card-in" aria-hidden="true"><div class="sc-card-top"><span class="sc-tag ${tag}">${SCENE_TAGS[tag]}</span><span class="sc-count">Step ${i + 1} / ${steps.length}</span></div>
        <h4>${step.title || step.name || ""}</h4>${body.map((p) => `<p>${p}</p>`).join("")}
        ${tip ? `<div class="sc-tip"><small>${tip.label || (tag === "idea" ? "Key idea" : "Good to know")}</small>${tip.html}</div>` : ""}
        ${step.changes && step.changes.length ? `<div class="sc-changes"><small>What changed</small><ul>${step.changes.map(([mark, html]) => `<li class="${marks[mark] || "change"}"><i>${mark === "-" ? "−" : esc(mark)}</i><span>${html}</span></li>`).join("")}</ul></div>` : ""}</div>`;
    };
    /* a metric's color is what the number IS (client, actual …). Red is never a tile's own color: it comes from a step's tone: "fail" */
    const metricKind = (m) => (m.kind && m.kind !== "fail" ? m.kind : "plumbing");
    /* tile labels are uppercased by CSS. Greek letters keep their case (τ must not become Τ, η not Η): they get their own span */
    const keepCase = (html) => String(html === undefined ? "" : html).replace(/(<[^>]*>|&[#\w]+;)|([\u0370-\u03ff\u1f00-\u1fff]+)/g, (all, skip, greek) => skip || `<span class="sc-asis">${greek}</span>`);
    const plainLength = (html) => Math.max(1, [...String(html === undefined ? "" : html).replace(/<[^>]*>/g, "").replace(/&[#\w]+;/g, "x")].length);   /* characters you see */
    container.innerHTML = `
      <div class="sc-metrics">${metricDefs.map((m) => `<div class="sc-metric${metricKind(m) === "plumbing" ? " plain" : ""}" data-m="${esc(m.id)}" style="--c: ${color(metricKind(m))}; --ln: ${plainLength(m.label)}"><small>${keepCase(m.label)}</small><b><span>–</span></b></div>`).join("")}</div>
      <div class="sc-stage"><svg class="sc-svg" role="img" aria-label="${esc(spec.label || "System diagram")}"></svg></div>
      <div class="sc-under">
        <div class="sc-legend">${Object.values(packetKinds).map((p) => `<span style="--c: ${color(p.kind)}"><i class="dot"></i>${p.label}</span>`).join("")}${(spec.legend || []).map((l) => `<span style="--c: ${color(l.kind)}"><i class="${l.shape || "square"}"></i>${l.label}</span>`).join("")}</div>
        <div class="btn-row sc-ctl"><button data-act="replay">↻ Replay</button><button data-act="pause">❚❚ Pause</button><button data-act="reset">↺ Reset</button></div>
      </div>
      ${anyDetail ? `<div class="sc-detail">${spec.detailTitle ? `<small>${spec.detailTitle}</small>` : ""}<div class="sc-detail-body ${esc(spec.detailClass || "")}${spec.detailWrap ? " sc-wrap" : ""}">${steps.map((s) => `<div class="sc-detail-in" aria-hidden="true">${s.detail || ""}</div>`).join("")}</div></div>` : ""}
      <div class="sc-rail">${steps.map((s, i) => `<button class="sc-dot${s.tag === "problem" ? " problem" : ""}" data-go="${i}" title="${esc(s.name || `Step ${i + 1}`)}"><i>${i + 1}</i><span>${s.name || ""}</span></button>`).join("")}</div>
      <div class="sc-side">
        <div class="sc-nav"><button data-act="back">◀ Back</button><button class="primary" data-act="next"></button></div>
        <div class="sc-card">${steps.map(cardHtml).join("")}</div>
      </div>`;
    const q = (selector) => container.querySelector(selector);
    const root = q(".sc-svg"), card = q(".sc-card"), rail = q(".sc-rail"), pauseButton = q('[data-act="pause"]'), backButton = q('[data-act="back"]'), nextButton = q('[data-act="next"]');
    const dots = [...container.querySelectorAll(".sc-dot")], cardLayers = [...container.querySelectorAll(".sc-card-in")], detailLayers = [...container.querySelectorAll(".sc-detail-in")];

    /* the rail wraps into rows of equal length: at most 12 dots in a row, 10 on a phone (so a dot stays ≥ 28px wide at 390px) */
    function layRail() {
      const most = phone && phone.matches ? 10 : 12, rows = Math.max(1, Math.ceil(steps.length / most)), cols = Math.max(1, Math.ceil(steps.length / rows));
      rail.style.setProperty("--cols", cols);
      rail.classList.toggle("rows", rows > 1);
      dots.forEach((dot, i) => { dot.classList.toggle("row-start", i % cols === 0); dot.classList.toggle("row-end", i % cols === cols - 1 || i === dots.length - 1); });
    }

    /* ── geometry: everything is computed from the spec ── */
    const opt = (n, key) => (narrow && (n.narrow || columnOpt) ? (n.narrow || {})[key] : n[key]);   /* labelAt, badgeAt …: the phone layout never reuses the wide ones */
    const flat = (n) => n.shape === "flat";
    /* narrow: "column" = the nodes in spec order in one column. A wire between neighbors is a straight line; a wire that skips nodes
       takes a lane on the left (short detours inside, long ones outside); the column moves right to make room for the lanes. */
    /* collapse (column option, or one node's narrow: { collapse: true }): a hidden node gives up its slot and the nodes after it move up.
       So there is one column layout per set of collapsed nodes ("a|b" = the key) */
    const collapses = (n) => Boolean(columnOpt && (columnOpt.collapse || (n.narrow && n.narrow.collapse)));
    const anyCollapse = nodes.some(collapses);
    const goneKey = (state) => (anyCollapse && state ? nodes.filter((n) => collapses(n) && nodeOff(state, n.id)).map((n) => n.id).join("|") : "");
    const direct = (w) => Boolean(w.narrow && (w.narrow.via || w.narrow.straight));   /* the wire is not routed by the column: one line, or its own via */
    function layColumn(gone) {
      const gap = Number(columnOpt.gap) || 104, top = Number(columnOpt.top) || 48, order = {}, lane = {}, shift = {}, pos = {}, pairs = {}, detours = [];
      const auto = (n) => !(n.narrow && n.narrow.x !== undefined && n.narrow.y !== undefined);
      let slot = 0;
      for (const n of nodes) { if (gone.has(n.id)) order[n.id] = Math.max(0, slot - 1); else { order[n.id] = slot; slot += 1; } }
      for (const w of wires) {
        const a = nodeById[w.from], b = nodeById[w.to];
        if (!a || !b || !auto(a) || !auto(b) || w.from === w.to || gone.has(w.from) || gone.has(w.to)) continue;
        const lo = Math.min(order[w.from], order[w.to]), hi = Math.max(order[w.from], order[w.to]);
        if (direct(w)) {
          /* its own line (narrow: { via: [] } or { straight: true }) is meant for a wire that only skips EMPTY slots. If a tile between
             its ends is shown in a step that shows the wire, one straight line would be drawn through that tile: it takes a lane instead */
          if ((w.narrow.via && w.narrow.via.length) || hi - lo < 2) continue;
          const between = nodes.filter((n) => auto(n) && !gone.has(n.id) && order[n.id] > lo && order[n.id] < hi);
          if (!(states.length ? states : [stateOf(null)]).some((state) => !wireOff(state, w) && between.some((n) => !nodeOff(state, n.id)))) continue;
        }
        if (hi - lo > 1) detours.push({ id: w.id, lo, hi }); else (pairs[lo] = pairs[lo] || []).push(w.id);
      }
      detours.sort((a, b) => (a.hi - a.lo) - (b.hi - b.lo));
      let lanes = 0;
      for (const d of detours) {
        let k = 0;
        while (detours.some((o) => lane[o.id] === k && o.lo <= d.hi && d.lo <= o.hi)) k += 1;
        lane[d.id] = k; lanes = Math.max(lanes, k + 1);
      }
      for (const ids of Object.values(pairs)) ids.forEach((id, i) => { shift[id] = (i - (ids.length - 1) / 2) * 16; });   /* two wires between the same neighbors: side by side */
      const x = Math.max(Number(columnOpt.x) || 60, lanes ? 62 + 12 * (lanes - 1) : 0);
      /* a slot is `gap` tall, or taller when the node's own stack (badge, gauge, queue: stackDepth) would reach the next node's label */
      /* group frames (bands in this layout): where a band starts or ends between two nodes, the slot also holds the band's edge and label strip */
      const here = nodes.filter((n) => !gone.has(n.id));
      const bandRoom = (above, below) => {
        const a = above ? framesOf[above.id] : [], b = below ? framesOf[below.id] : [];
        const ends = a.filter((id) => !b.includes(id)).length, starts = b.filter((id) => !a.includes(id)).length;
        return ends || starts ? { ends, starts, room: ends * FRAME.colPad + (above ? 6 : 0) + starts * (FRAME.colPad + FRAME.colHead) } : null;
      };
      const first = groups.length ? bandRoom(null, here[0]) : null;
      const slotY = [top + (first ? first.room : 0)];
      here.forEach((n, i) => {
        const k = order[n.id], depth = auto(n) ? stackDepth(n) : 0, band = groups.length && here[i + 1] ? bandRoom(n, here[i + 1]) : null;
        let need = auto(n) ? depth + 24 : 0;
        if (band) need = Math.max(need, Math.max(40, depth + 4) + band.room + 36);      /* 40 = tile bottom, 36 = the next tile's top */
        slotY[k + 1] = slotY[k] + Math.max(gap, Math.ceil(need));
      });
      nodes.forEach((n) => { pos[n.id] = [x, slotY[order[n.id]]]; });
      /* near(id, dir): the height of the gap next to that node (dir -1 = the one above it, 1 = below) */
      const near = (id, dir) => { const k = order[id], other = slotY[k + (dir < 0 ? 0 : 1)], self = slotY[k + (dir < 0 ? -1 : 0)]; return other === undefined || self === undefined ? gap : other - self; };
      return { pos, lane, lanes, shift, auto, gap, near, x, laneX: (k) => x - 54 - 12 * k };
    }
    /* column layout: how far below its center a node's stack reaches, over all steps (label right of the tile, then badge, gauge, queue).
       The same numbers as in draw(). Parts with their own narrow: { badgeAt / barAt / queueAt } are placed by hand and not counted */
    function stackDepth(n) {
      const own = n.narrow || {}, side = own.labelAt || "right";
      if (side !== "right" && side !== "left") return 0;
      const mine = states.map((s) => s.nodes[n.id] || {});
      let y = n.sub ? 21 : 15, depth = y - 8;
      if (!own.badgeAt) { if (mine.some((s) => s.badge)) depth = Math.max(depth, y + 17); y += 22; }
      if (n.bar && !own.barAt) { depth = Math.max(depth, y + 28); y += 36; }
      if (n.queue && !own.queueAt) {
        const Q = { cols: n.queue.cols || 8, rows: n.queue.rows || 2 };
        for (const s of mine) { const v = queueView(Q, s); if (v.count) depth = Math.max(depth, y + v.lines * 11 + (v.note ? 16 : 0)); }
      }
      return depth;
    }
    const columns = {};
    const columnOf = (key) => { if (!columnOpt) return null; if (!columns[key]) columns[key] = layColumn(new Set(key ? key.split("|") : [])); return columns[key]; };
    let column = null, builtKey = "", unionBox = null;
    const inColumn = (n) => Boolean(narrow && column && column.auto(n));
    const at = (n) => { if (inColumn(n)) return column.pos[n.id]; const p = (narrow && n.narrow) || n; return [Number(p.x) || 0, Number(p.y) || 0]; };
    function loopPoints(n, side, tight) {                            /* a self-loop: a bracket that leaves the tile and comes back to it */
      const [x, y] = at(n), d = flat(n) ? 8 : DEPTH, e = d / 2 + 10.4, sign = side === "left" || side === "above" ? -1 : 1;
      /* tight (column layout): the bracket keeps to the tile's left half, clear of the wire that leaves the tile's middle for the next node */
      const xa = tight ? 36 : 34, xb = tight ? 17 : 6, back = tight ? 14 : 20;
      if (side === "below" || side === "above") return [[x - xa, y + sign * (d / 2 + 5)], [x - xa, y + sign * (d / 2 + 36)], [x - xb, y + sign * (d / 2 + 36)], [x - xb, y + sign * (d / 2 + back)]];
      return [[x + sign * 24, y - e], [x + sign * 56, y - e], [x + sign * 56, y + e], [x + sign * 24, y + e]];
    }
    /* where a wire meets a frame: the point of the frame's edge nearest to `p`, clear of the rounded corners and of the label tab */
    function frameEdge(r, p) {
      const m = 14, dx = Math.max(r.x0 - p[0], p[0] - r.x1, 0), dy = Math.max(r.y0 - p[1], p[1] - r.y1, 0);
      const inX = clamp(p[0], Math.min(r.x0 + m, r.x1), Math.max(r.x1 - m, r.x0)), inY = clamp(p[1], Math.min(r.y0 + m, r.y1), Math.max(r.y1 - m, r.y0));
      if (!dx && !dy) {                                              /* p is inside the frame: go to the nearest edge */
        const gaps = [[p[0] - r.x0, [r.x0, inY]], [r.x1 - p[0], [r.x1, inY]], [p[1] - r.y0, [inX, r.y0]], [r.y1 - p[1], [inX, r.y1]]];
        return gaps.sort((a, b) => a[0] - b[0])[0][1];
      }
      if (dx >= dy) return [p[0] < r.x0 ? r.x0 : r.x1, inY];
      const top = p[1] < r.y0, onTabEdge = r.tabW && (r.tabBottom ? !top : top);
      let x = inX;
      if (onTabEdge) {                                               /* not into the label: next to it */
        const t0 = r.tabRight ? r.x1 - 5 - r.tabW : r.x0 + 5, t1 = t0 + r.tabW;
        if (x > t0 - 8 && x < t1 + 8) x = r.tabRight ? (t0 - 10 >= r.x0 + m ? t0 - 10 : x) : (t1 + 10 <= r.x1 - m ? t1 + 10 : x);
      }
      return [x, top ? r.y0 : r.y1];
    }
    function wirePoints(w, frames) {
      const from = nodeById[w.from], to = nodeById[w.to], own = (narrow && w.narrow) || {};
      if (!from || !to) {                                            /* one end is a group frame (to: "<group id>"): the wire stops at the frame's edge */
        const ra = from ? null : frames && frames[w.from], rb = to ? null : frames && frames[w.to];
        if ((!from && !ra) || (!to && !rb)) return [];
        const mid = (r) => [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2], bends = ((narrow ? own.via : w.via) || []).map((p) => [p[0], p[1]]);
        const pts = [from ? at(from) : mid(ra), ...bends, to ? at(to) : mid(rb)];
        const tileEdge = (p, toward) => { const dx = toward[0] - p[0], dy = toward[1] - p[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, t = Math.min(len * 0.45, 1 / Math.hypot(ux / (TW + 7), uy / (HALF + 4))); return [p[0] + ux * t, p[1] + uy * t]; };
        /* a frame end looks at the point before it (the other end, or the last bend); two frames: each at the other's nearest point */
        const last = pts.length - 1;
        if (!from) pts[0] = frameEdge(ra, last === 1 && !to ? frameEdge(rb, mid(ra)) : pts[1]);
        if (!to) pts[last] = frameEdge(rb, pts[last - 1]);
        if (from) pts[0] = tileEdge(pts[0], pts[1]);
        if (to) pts[last] = tileEdge(pts[last], pts[last - 1]);
        return pts;
      }
      const columned = inColumn(from) && inColumn(to) && !(narrow && direct(w) && column.lane[w.id] === undefined);
      const via = (narrow ? own.via : w.via) || [];
      if (w.from === w.to && !via.length) return loopPoints(from, (narrow ? own.loop || (columned ? "below" : w.loop) : w.loop) || "right", columned);
      if (columned && column.lane[w.id] !== undefined) {             /* a detour: out of the tile's left corner, along its lane, back in */
        const k = column.lane[w.id], lx = column.laneX(k), dy = clamp((k - (column.lanes - 1) / 2) * 6, -6, 6), a = at(from), b = at(to);
        return [[a[0] - TW - 4, a[1] + dy], [lx, a[1] + dy], [lx, b[1] + dy], [b[0] - TW - 4, b[1] + dy]];
      }
      const pts = [at(from), ...via.map((p) => [p[0], p[1]]), at(to)];
      if (pts.length < 3 && w.from === w.to) return [];
      const trim = (p, toward) => {                                  /* stop at the edge of the tile, not at its center */
        const dx = toward[0] - p[0], dy = toward[1] - p[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
        const t = Math.min(len * 0.45, 1 / Math.hypot(ux / (TW + 7), uy / (HALF + 4)));
        return [p[0] + ux * t, p[1] + uy * t];
      };
      const first = trim(pts[0], pts[1]), end = trim(pts[pts.length - 1], pts[pts.length - 2]);
      pts[0] = first; pts[pts.length - 1] = end;
      const dx = columned ? column.shift[w.id] || 0 : 0;
      return dx ? pts.map((p) => [p[0] + dx, p[1]]) : pts;
    }
    const alongPoints = (pts, share) => {                            /* the point at share (0 … 1) of a polyline's length */
      let total = 0; const lens = [];
      for (let i = 1; i < pts.length; i += 1) { lens.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); total += lens[i - 1]; }
      let left = clamp(share, 0, 1) * total;
      for (let i = 0; i < lens.length; i += 1) {
        if (left <= lens[i] || i === lens.length - 1) { const t = lens[i] ? clamp(left / lens[i], 0, 1) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; }
        left -= lens[i];
      }
      return pts[0] || [0, 0];
    };
    function pill(parent, cls) {                                     /* a rounded label: { g, set(text, x, y, anchor) } */
      const g = svg("g", { class: cls }, parent), rect = svg("rect", { rx: 9, height: 18, y: -9 }, g), text = svg("text", { "text-anchor": "middle", y: 4 }, g);
      return { g, set(label, x, y, anchor = "middle") {
        const w = textW(label, 11) + 14, shift = anchor === "start" ? w / 2 : anchor === "end" ? -w / 2 : 0;
        const cx = clamp(x + shift, view.x + w / 2 + 2, Math.max(view.x + w / 2 + 2, view.x + view.w - w / 2 - 2));   /* always inside the picture */
        text.textContent = label; rect.setAttribute("width", attr(w)); rect.setAttribute("x", attr(-w / 2));
        g.setAttribute("transform", `translate(${attr(cx)} ${attr(y)})`);
      } };
    }
    const size = () => (narrow ? { w: 330, h: columnOpt ? 0 : 500, ...(typeof spec.narrow === "object" ? spec.narrow : {}) } : wide);

    /* ── one step's state = the spec's base state with the step's own state on top ── */
    const overlay = (a = {}, b = {}) => { const out = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) out[key] = { ...a[key], ...b[key] }; return out; };
    function stateOf(step) {
      const base = spec.state || {}, own = (step && step.state) || {};
      return { focus: own.focus || base.focus || null, flows: own.flows || base.flows || [], cycle: own.cycle === undefined ? base.cycle : own.cycle, nodes: overlay(base.nodes, own.nodes), wires: overlay(base.wires, own.wires), groups: overlay(base.groups, own.groups) };
    }
    const states = steps.map(stateOf);
    const flowWires = (flow) => (flow.path || (flow.wire ? [flow.wire] : [])).map((id) => ({ id: String(id).replace(/^-/, ""), back: String(id)[0] === "-" }));
    const nodeOff = (state, id) => Boolean((state.nodes[id] || {}).hidden);
    const endOff = (state, id) => (nodeById[id] ? nodeOff(state, id) : groupById[id] ? groupOff(state, groupById[id]) : false);
    const wireOff = (state, w) => Boolean((state.wires[w.id] || {}).hidden) || endOff(state, w.from) || endOff(state, w.to);   /* a wire needs both its ends (a node, or a group frame) */
    const LABEL_SIDES = { above: { off: [0, -14], anchor: "middle" }, below: { off: [0, 16], anchor: "middle" }, right: { off: [10, 0], anchor: "start" }, left: { off: [-10, 0], anchor: "end" } };
    /* a frame is hidden when the step says so, or by itself when every node in it is hidden */
    const groupOff = (state, g) => { const own = (state.groups[g.id] || {}).hidden; return own === undefined ? groupLeaves[g.id].length > 0 && groupLeaves[g.id].every((id) => nodeOff(state, id)) : Boolean(own); };
    const warned = new Set(), warn = (text) => { if (!warned.has(text) && typeof console !== "undefined") { warned.add(text); console.warn(`GofLab.scene "${sid}": ${text}`); } };

    /* ── draw the fixed picture (again when the layout switches between wide and narrow) ── */
    function draw(key) {
      const { w: W, h: H } = size();
      column = columnOf(narrow ? key : ""); builtKey = key;
      view = { x: 0, y: 0, w: W, h: H || 100 };
      root.innerHTML = "";
      const floorId = `sc-floor-${sid}`;
      const defs = svg("defs", {}, root), pattern = svg("pattern", { id: floorId, width: 44, height: 24, patternUnits: "userSpaceOnUse" }, defs);
      svg("path", { d: "M0 12L22 0L44 12L22 24Z", class: "sc-floor" }, pattern);
      const floor = svg("rect", { fill: `url(#${floorId})` }, root);
      const groupLayer = svg("g", { class: "sc-groups" }, root);
      const wireLayer = svg("g", { class: "sc-wires" }, root), packetLayer = svg("g", { class: "sc-packets" }, root);
      const tabLayer = svg("g", { class: "sc-tabs" }, root);                      /* frame labels: above the wires, so a wire never strikes one through */
      const nodeLayer = svg("g", { class: "sc-nodes" }, root), labelLayer = svg("g", { class: "sc-labels" }, root);
      const wireLabelLayer = svg("g", { class: "sc-wire-labels" }, root);         /* on top: a wire's label is never half hidden behind a badge, gauge or queue */
      parts = { nodes: {}, wires: {}, groups: {}, packetLayer, floor, markLayer: wireLabelLayer };
      const extent = {};                                             /* per node: the box of its tile, texts, badge, gauge and queue over all steps (for group frames) */
      /* everything that is drawn reports its box here; the viewBox then grows to hold it all, so nothing can be cut off at an edge */
      const box = { x0: 0, y0: 0, x1: W, y1: H };
      const grow = (xa, ya, xb, yb) => { box.x0 = Math.min(box.x0, xa); box.y0 = Math.min(box.y0, ya); box.x1 = Math.max(box.x1, xb); box.y1 = Math.max(box.y1, yb); };
      const growText = (x, y, width, anchor) => { const left = anchor === "start" ? x : anchor === "end" ? x - width : x - width / 2; grow(left, y - 12, left + width, y + 5); };

      const isEnd = (id) => Boolean(nodeById[id] || groupById[id]);
      const drawWires = (frames) => { for (const w of wires) {
        if (!isEnd(w.from) || !isEnd(w.to)) continue;
        const pts = wirePoints(w, frames);
        if (pts.length < 2) continue;
        const g = svg("g", { class: `sc-wire${w.dashed ? " dashed" : ""}` }, wireLayer);
        svg("polyline", { points: pts.map((p) => `${attr(p[0])},${attr(p[1])}`).join(" ") }, g);
        const head = (tip, before) => { const a = Math.atan2(tip[1] - before[1], tip[0] - before[0]) * 180 / Math.PI; svg("path", { d: "M0 0L-9 -4.5L-9 4.5Z", class: "sc-head", transform: `translate(${attr(tip[0])} ${attr(tip[1])}) rotate(${attr(a)})` }, g); };
        if (w.arrow !== false) head(pts[pts.length - 1], pts[pts.length - 2]);
        if (w.both) head(pts[0], pts[1]);
        for (const p of pts) grow(p[0] - 7, p[1] - 7, p[0] + 7, p[1] + 7);
        const label = pill(wireLabelLayer, "sc-wire-label"), where = narrow ? w.narrow || {} : w, side = LABEL_SIDES[where.labelSide];
        const placed = where.labelAt !== undefined || where.labelOffset || where.labelAnchor || side;
        const part = { g, pts, label, anchor: where.labelAnchor || (side ? side.anchor : narrow && !where.labelOffset ? "start" : "middle"), mid: alongPoints(pts, where.labelAt === undefined ? 0.5 : where.labelAt) };
        if (!placed && nodeById[w.from] && nodeById[w.to] && inColumn(nodeById[w.from]) && inColumn(nodeById[w.to]) && w.from !== w.to && (!direct(w) || column.lane[w.id] !== undefined)) {
          /* column layout: a neighbor wire's label sits right of it, in the middle of the gap. A detour's label sits on its lane, in the gap
             next to its target and close to that tile; a neighbor label in the same gap then moves away a little (paintState) */
          const a = at(nodeById[w.from]), b = at(nodeById[w.to]), dir = a[1] < b[1] ? -1 : 1, detour = column.lane[w.id] !== undefined;
          const room = column.near(w.to, dir);
          part.slot = Math.round(b[1] + dir * room / 2); part.detour = detour; part.away = dir * 10;
          part.labelX = detour ? column.laneX(column.lane[w.id]) - 5 : column.x + 8 + Math.max(0, column.shift[w.id] || 0);
          part.labelY = b[1] + dir * (detour ? room / 2 - 11 : room / 2);
        } else {
          const mid = part.mid, off = where.labelOffset || (side ? side.off : narrow ? [8, 0] : [0, -14]);
          part.labelX = mid[0] + off[0]; part.labelY = mid[1] + off[1];
        }
        if (states.some((s) => (s.wires[w.id] || {}).label)) grow(part.labelX, part.labelY - 21, part.labelX, part.labelY + 21);
        parts.wires[w.id] = part;
      } };

      for (const n of nodes) {
        const [x, y] = at(n), d = flat(n) ? 8 : DEPTH, top = -d / 2, bottom = TH + d / 2;
        const g = svg("g", { class: "sc-node", transform: `translate(${attr(x)} ${attr(y)})` }, nodeLayer), inner = svg("g", { class: "sc-node-in" }, g);
        svg("ellipse", { class: "sc-glow", cx: 0, cy: bottom - TH + 3, rx: TW + 6, ry: TH + 3 }, inner);
        if (n.shape === "cylinder") {
          svg("path", { class: "sc-face left", d: `M-30 ${top}V${bottom - 12}A30 12 0 0 0 30 ${bottom - 12}V${top}Z` }, inner);
          svg("ellipse", { class: "sc-face top", cx: 0, cy: top, rx: 30, ry: 12 }, inner);
        } else {
          svg("path", { class: "sc-face left", d: `M${-TW} ${top}L0 ${top + TH}V${bottom}L${-TW} ${bottom - TH}Z` }, inner);
          svg("path", { class: "sc-face right", d: `M${TW} ${top}L0 ${top + TH}V${bottom}L${TW} ${bottom - TH}Z` }, inner);
          svg("path", { class: "sc-face top", d: `M0 ${top - TH}L${TW} ${top}L0 ${top + TH}L${-TW} ${top}Z` }, inner);
        }
        const icon = n.icon && (SCENE_ICONS[n.icon] || (/^M/.test(n.icon) ? n.icon : ""));
        if (icon) svg("path", { class: "sc-icon", d: icon, transform: `translate(-10 ${top - 10}) scale(.833)` }, inner);
        const own = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }; extent[n.id] = own;
        const reach = (xa, ya, xb, yb) => { own.x0 = Math.min(own.x0, xa); own.y0 = Math.min(own.y0, ya); own.x1 = Math.max(own.x1, xb); own.y1 = Math.max(own.y1, yb); };
        const mark = (xa, ya, xb, yb) => { grow(xa, ya, xb, yb); reach(xa, ya, xb, yb); };
        const markText = (tx, ty, width, anchor) => { growText(tx, ty, width, anchor); const left = anchor === "start" ? tx : anchor === "end" ? tx - width : tx - width / 2; reach(left, ty - 12, left + width, ty + 5); };
        mark(x - TW - 7, y + top - TH - 3, x + TW + 7, y + bottom + 7);

        /* label, sub-label, badge, gauge and queue: stacked on one side of the tile */
        const side = opt(n, "labelAt") || (narrow ? "right" : "below"), sideways = side === "right" || side === "left";
        const anchor = side === "right" ? "start" : side === "left" ? "end" : "middle", lx = side === "right" ? TW + 10 : side === "left" ? -TW - 10 : 0;
        const tg = svg("g", { class: "sc-node-text" }, labelLayer);
        let ly = side === "below" ? bottom + 17 : side === "above" ? top - TH - (n.sub ? 24 : 9) : (n.sub ? -5 : 3);
        const name = svg("text", { class: "sc-name", x: attr(x + lx), y: attr(y + ly), "text-anchor": anchor }, tg); name.textContent = n.label || "";
        const sub = svg("text", { class: "sc-sub", x: attr(x + lx), y: attr(y + ly + 14), "text-anchor": anchor }, tg);
        const mine = states.map((s) => s.nodes[n.id] || {}), longest = (list) => list.reduce((most, text) => Math.max(most, String(text || "").length), 0);
        markText(x + lx, y + ly, longest([n.label, ...mine.map((s) => s.label)]) * 12 * 0.61, anchor);
        const subLength = longest([n.sub, ...mine.map((s) => s.sub)]); if (subLength) markText(x + lx, y + ly + 14, subLength * 6.7, anchor);
        let stackY = side === "above" ? bottom + 12 : ly + (n.sub ? 26 : 12);      /* the next free line under the label (under the tile when the label is above) */
        const stackX = side === "above" ? 0 : lx, stackAnchor = side === "above" ? "middle" : anchor;
        const badge = pill(labelLayer, "sc-badge"), badgeAt = opt(n, "badgeAt");
        const badgePos = badgeAt ? [x + badgeAt[0], y + badgeAt[1], "middle"] : sideways ? [x + lx, y + stackY + 6, anchor] : side === "above" ? [x, y + bottom + 16, "middle"] : [x, y + top - TH - 14, "middle"];
        if (!badgeAt && sideways) stackY += 22; else if (!badgeAt && side === "above") stackY += 24;
        if (mine.some((s) => s.badge)) {
          grow(badgePos[0], badgePos[1] - 11, badgePos[0], badgePos[1] + 11);      /* sideways a pill keeps itself inside (pill.set) */
          const width = textW("x".repeat(longest(mine.map((s) => s.badge))), 11) + 14, bx = badgePos[2] === "start" ? badgePos[0] : badgePos[2] === "end" ? badgePos[0] - width : badgePos[0] - width / 2;
          reach(bx, badgePos[1] - 11, bx + width, badgePos[1] + 11);
        }
        const part = { g, tg, name, sub, badge, badgePos, kind: n.kind, baseLabel: n.label || "", baseSub: n.sub || "" };
        const left = (width) => (stackAnchor === "start" ? stackX : stackAnchor === "end" ? stackX - width : stackX - width / 2);
        if (n.bar) {
          const width = n.bar.w || 96, barAt = opt(n, "barAt"), bx = x + (barAt ? barAt[0] : left(width)), by = y + (barAt ? barAt[1] : stackY);
          const bg = svg("g", { class: "sc-bar", style: `--c: ${color(n.bar.kind || n.kind)}` }, labelLayer);
          svg("rect", { class: "track", x: attr(bx), y: attr(by), width, height: 9, rx: 4.5 }, bg);
          part.barFill = svg("rect", { class: "fill", x: attr(bx), y: attr(by), width: 0, height: 9, rx: 4.5 }, bg);
          part.barText = svg("text", { x: attr(bx), y: attr(by + 23) }, bg); part.barWidth = width; part.barG = bg; part.barX = bx;
          mark(bx - 1, by - 1, bx + width + 1, by + 28);
          reach(bx, by, bx + textW("x".repeat(longest([n.bar.label, ...mine.map((s) => s.barText)])), 11) + 2, by + 28);
          if (!barAt) stackY += 36;
        }
        if (n.queue) {
          const cols = n.queue.cols || 8, rows = n.queue.rows || 2, queueAt = opt(n, "queueAt"), width = cols * 11 - 2;
          const qx = x + (queueAt ? queueAt[0] : left(width)), qy = y + (queueAt ? queueAt[1] : stackY);
          part.queue = { g: svg("g", { class: "sc-queue", style: `--c: ${color(n.queue.kind || n.kind)}` }, labelLayer), x: qx, y: qy, cols, rows };
          for (const s of mine) {
            const view1 = queueView(part.queue, s); if (!view1.count) continue;
            mark(qx, qy, qx + Math.max(Math.min(view1.drawn, cols) * 11, textW(view1.note, 11)), qy + view1.lines * 11 + (view1.note ? 16 : 0));
          }
        }
        parts.nodes[n.id] = part;
      }

      /* group frames. Wide: the padded box of the members (nodes with everything they ever show, and nested frames), plus a label strip on
         top; the label tab sits in that strip, top-left, where no member can be. Phone column: a band over the members' rows, from edge to
         edge (nested bands are inset), label tab top-right (the left side belongs to the wires' lanes) */
      const band = Boolean(narrow && column), goneNow = new Set(key ? key.split("|") : []), frame = {};
      const labelOf = (g) => (narrow && g.narrow && g.narrow.label !== undefined ? g.narrow.label : g.label) || "";
      const labelsOf = (g) => [labelOf(g), ...states.map((s) => groupState(s, g.id).label)].map((text) => String(text || ""));      /* every label this frame ever shows in this layout */
      /* tab: where the label sits. Wide: "left" (default) · "right" · "bottom-left" · "bottom-right" (the label strip is then under the
         members) · "auto" (left, or right when a wire crosses the left place). Phone band: right, or narrow: { tab: "left" } */
      const tabOf = (g) => { const t = String((band ? g.narrow && g.narrow.tab : g.tab) || (band ? "right" : "left")); return { right: /right/.test(t), bottom: !band && /bottom/.test(t), auto: !band && t === "auto" }; };
      const fitShown = (g) => !band && (g.fit || spec.groupFit) === "shown";
      /* the frames' boxes. off = a state: frames with fit: "shown" then only hold the members that state shows (frame = the full boxes) */
      const frameBoxes = (frame, off) => { for (const g of [...groups].sort((a, b) => groupDepth[b.id] - groupDepth[a.id])) {      /* inner frames first: an outer frame holds their boxes */
        const pad = band ? FRAME.colPad : g.pad === undefined ? FRAME.pad : Number(g.pad) || 0, head = band ? FRAME.colHead : FRAME.head, tab = tabOf(g), mine = off && fitShown(g);
        let b = null;
        for (const m of g.members || []) {
          const r = groupById[m] ? (mine && groupOff(off, groupById[m]) ? null : frame[m]) : nodeById[m] && !(band && goneNow.has(m)) && !(mine && nodeOff(off, m)) ? extent[m] : null;
          if (r) b = b ? { x0: Math.min(b.x0, r.x0), y0: Math.min(b.y0, r.y0), x1: Math.max(b.x1, r.x1), y1: Math.max(b.y1, r.y1) } : { ...r };
        }
        if (!b) continue;
        const labels = labelsOf(g), most = labels.reduce((n, text) => Math.max(n, text.length), 0);
        const r = { x0: b.x0 - pad, y0: b.y0 - pad - (tab.bottom ? 0 : head), x1: b.x1 + pad, y1: b.y1 + pad + (tab.bottom ? head : 0), tabRight: tab.right, tabBottom: tab.bottom };
        if (band) { r.x0 = 3 + FRAME.colInset * groupDepth[g.id]; r.x1 = W - 3 - FRAME.colInset * groupDepth[g.id]; }
        else if ((g.labelFit || spec.labelFit) !== "wrap") { const short = most * FRAME.char + 30 - (r.x1 - r.x0); if (short > 0) { r.x0 -= short / 2; r.x1 += short / 2; } }      /* default: never narrower than its label */
        /* labelFit: "wrap" = the label never makes the frame wider than its members: a long one wraps onto a second line (the label strip
           gets taller for it), and what still does not fit ends in "…" (the full text is the frame's <title>). A phone band is as wide as
           the picture and has one line: only a label longer than the band is cut */
        r.chars = Math.max(4, Math.floor((r.x1 - r.x0 - 24) / FRAME.char)); r.lines = band ? 1 : labels.reduce((n, text) => Math.max(n, fitLabel(text, r.chars, 2).lines.length), 1);
        if (tab.bottom) r.y1 += (r.lines - 1) * FRAME.line; else r.y0 -= (r.lines - 1) * FRAME.line;
        r.tabW = most ? Math.min(most, r.chars) * FRAME.char + 14 : 0;
        frame[g.id] = r;
      } return frame; };
      frameBoxes(frame, null);
      for (const r of Object.values(frame)) grow(r.x0 - 2, r.y0 - 2, r.x1 + 2, r.y1 + 2);
      /* tab: "auto": the label moves to the right when a wire (between two nodes) runs through its place on the left, and the right is free */
      const crossesTab = (r, right) => { const x0 = right ? r.x1 - 5 - r.tabW : r.x0 + 5, y0 = r.y0 + 2, x1 = x0 + r.tabW, y1 = r.y0 + 21 + (r.lines - 1) * FRAME.line;
        return wires.some((w) => { if (!nodeById[w.from] || !nodeById[w.to]) return false; const pts = wirePoints(w);
          return pts.some((p, i) => { if (!i) return false; const a = pts[i - 1]; for (let t = 0; t <= 1; t += 0.04) { const x = a[0] + (p[0] - a[0]) * t, y = a[1] + (p[1] - a[1]) * t; if (x > x0 && x < x1 && y > y0 && y < y1) return true; } return false; }); }); };
      for (const g of groups) { const r = frame[g.id]; if (r && tabOf(g).auto && r.tabW && crossesTab(r, false) && !crossesTab(r, true)) r.tabRight = true; }
      drawWires(frame);
      const fitCache = {};
      parts.frameFor = (state, stateKey) => { if (!groups.some(fitShown)) return frame; if (!fitCache[stateKey]) { const boxes = frameBoxes({}, state); for (const id in boxes) { boxes[id].tabRight = frame[id] ? frame[id].tabRight : boxes[id].tabRight; } fitCache[stateKey] = boxes; } return fitCache[stateKey]; };
      for (const g of [...groups].sort((a, b) => groupDepth[a.id] - groupDepth[b.id])) {      /* outer frames first = behind */
        const r = frame[g.id]; if (!r) continue;
        const el1 = svg("g", { class: "sc-group" }, groupLayer), el2 = svg("g", { class: "sc-group sc-group-tab" }, tabLayer);
        const rect = svg("rect", { class: "sc-frame", x: attr(r.x0), y: attr(r.y0), width: attr(r.x1 - r.x0), height: attr(r.y1 - r.y0), rx: band ? 9 : 12 }, el1);
        const tab = svg("rect", { class: "sc-tab", y: attr(r.y0 + 4), height: 15, rx: 5 }, el2), text = svg("text", { y: attr(r.y0 + 15) }, el2);
        parts.groups[g.id] = { g: el1, tg: el2, rect, tab, text, box: r, fit: fitShown(g), base: labelOf(g), kind: g.kind };
        if (!narrow) for (const n of nodes) {                        /* a frame says "this is inside": tell the author when a non-member is drawn in it */
          const [x, y] = at(n);
          if (!groupLeaves[g.id].includes(n.id) && x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1) warn(`node "${n.id}" is drawn inside the frame of group "${g.id}" but is not one of its members`);
        }
      }
      if (band) for (const g of groups) {                            /* a band covers whole rows: its members must be neighbors in the nodes list */
        const rows = nodes.filter((n) => !goneNow.has(n.id)), mine = rows.map((n, i) => (groupLeaves[g.id].includes(n.id) ? i : -1)).filter((i) => i >= 0);
        if (mine.length && mine[mine.length - 1] - mine[0] + 1 !== mine.length) warn(`group "${g.id}": on a phone its members must follow each other in the nodes list (a band covers whole rows)`);
      }
      return box;
    }
    function build(keep) {
      if (!keep) { wasOff = {}; unionBox = null; }
      const key = narrow ? goneKey(states[Math.max(index, 0)]) : "", { w: W, h: H } = size();
      let box = draw(key);
      if (narrow && anyCollapse && spec.stableHeight === "always") {      /* collapsing slots, stableHeight: "always": the picture is as big as its biggest layout, so its box never changes size.
                                                                        Default: as tall as the nodes this step shows (no empty grid under the last one) */
        if (!unionBox) {
          unionBox = { ...box };
          for (const other of new Set(states.map(goneKey))) { if (other === key) continue; const b = draw(other); unionBox = { x0: Math.min(unionBox.x0, b.x0), y0: Math.min(unionBox.y0, b.y0), x1: Math.max(unionBox.x1, b.x1), y1: Math.max(unionBox.y1, b.y1) }; }
          draw(key);
        }
        box = unionBox;
      }
      /* the viewBox: the size you asked for, grown where something would stick out (column layout: as tall as its content) */
      const pad = 6, x0 = Math.floor(box.x0 < 0 ? box.x0 - pad : 0), y0 = Math.floor(box.y0 < 0 ? box.y0 - pad : 0);
      const x1 = Math.ceil(box.x1 > W ? box.x1 + pad : W), y1 = Math.ceil(box.y1 > H ? box.y1 + (H ? pad : 10) : H);
      view = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      root.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
      root.style.aspectRatio = `${view.w} / ${view.h}`;
      for (const [name, value] of Object.entries({ x: view.x, y: view.y, width: view.w, height: view.h })) parts.floor.setAttribute(name, value);
      root.classList.toggle("sc-col", Boolean(narrow && column));
    }
    /* a frame label on at most `lines` lines of `chars` characters: wrapped at spaces, then cut with "…" */
    function fitLabel(label, chars, lines) {
      const text = String(label || "");
      if (text.length <= chars) return { lines: [text], cut: false };
      const rows = opWrap(text, chars), out = rows.slice(0, lines);
      if (rows.length > lines) out[lines - 1] = rows.slice(lines - 1).join(" ");
      let cut = false;
      return { lines: out.map((row) => { if (row.length <= chars) return row; cut = true; return `${row.slice(0, Math.max(1, chars - 1)).trimEnd()}…`; }), cut };
    }
    /* a step's state of one group / wire; on a phone its narrow: { … } values go on top (a shorter label, no label, a moved label) */
    const groupState = (state, id) => { const own = state.groups[id] || {}; return narrow && own.narrow ? { ...own, ...own.narrow } : own; };
    const wireState = (state, id) => { const own = state.wires[id] || {}; return narrow && own.narrow ? { ...own, ...own.narrow } : own; };
    function queueView(Q, s) {                                       /* how a queue of s.queue items is drawn: squares, "+n" for the rest, a note */
      /* queue: a count, or a list of kinds [{ n: 2, kind: "concrete" }, { n: 1, kind: "client", hollow: true }]: drawn in that order */
      const kinds = Array.isArray(s.queue) ? s.queue.flatMap((part) => Array.from({ length: clamp(Math.round(Number(part && (part.n === undefined ? part.count : part.n)) || 0), 0, 999) }, () => part)) : null;
      const count = kinds ? kinds.length : Math.max(0, Math.round(Number(s.queue) || 0)), room = Q.cols * Q.rows, drawn = Math.min(count, count > room ? room - 1 : room);
      const note = [count > drawn ? `+${count - drawn}` : "", s.queueText || ""].filter(Boolean).join(" · ");
      return { count, drawn, note, kinds, lines: Math.max(1, Math.ceil(drawn / Q.cols)) };
    }
    const restart = (element, cls, on) => { element.classList.remove(cls); if (on) { void element.getBoundingClientRect(); element.classList.add(cls); } };   /* (re)start a CSS animation */

    function paintState(replayed) {
      const state = states[index], before = index > 0 ? states[index - 1] : null;
      const live = new Set(); state.flows.forEach((f) => flowWires(f).forEach((w) => live.add(w.id)));
      /* hidden parts: gone in this step. A part that was hidden in the step shown before (after Replay: in the step before this one) fades in */
      const show = (key, off, elements) => {
        const appear = !off && (wasOff[key] === true || Boolean(replayed && before && (key[0] === "n" ? nodeOff(before, key.slice(2)) : key[0] === "g" ? groupOff(before, groupById[key.slice(2)]) : wireOff(before, wireById[key.slice(2)]))));
        for (const element of elements) { if (!element) continue; element.classList.toggle("off", off); restart(element, "appear", appear); }
        wasOff[key] = off;
      };
      for (const n of nodes) {
        const part = parts.nodes[n.id], s = state.nodes[n.id] || {};
        const lit = !state.focus || state.focus.includes(n.id) || Boolean(s.tone);
        for (const g of [part.g, part.tg]) { g.classList.toggle("dim", !lit); g.classList.toggle("alert", s.tone === "fail"); g.style.setProperty("--c", color(s.tone || part.kind)); }
        part.name.textContent = s.label === undefined ? part.baseLabel : s.label;
        part.sub.textContent = s.sub === undefined ? part.baseSub : s.sub;
        part.badge.g.style.display = s.badge ? "" : "none";
        part.badge.g.style.setProperty("--c", color(s.badgeTone || s.tone || part.kind));
        part.badge.g.classList.toggle("alert", (s.badgeTone || s.tone) === "fail");
        if (s.badge) part.badge.set(s.badge, ...part.badgePos);
        if (part.barFill) {
          const share = clamp(Number(s.bar) || 0, 0, 1);
          part.barFill.setAttribute("width", attr(share * part.barWidth));
          const caption = s.barText === undefined ? (n.bar.label || "") : s.barText;
          part.barText.textContent = caption;
          part.barText.setAttribute("x", attr(Math.max(view.x + 2, Math.min(part.barX, view.x + view.w - textW(caption, 11) - 4))));   /* a long caption stays inside the picture */
          part.barG.classList.toggle("dim", !lit);
        }
        if (part.queue) {
          const Q = part.queue, { drawn, note, lines, kinds } = queueView(Q, s);
          Q.g.innerHTML = ""; Q.g.style.setProperty("--c", color(s.queueKind || n.queue.kind || part.kind));
          for (let i = 0; i < drawn; i += 1) {
            const one = kinds ? kinds[i] : null, square = svg("rect", { x: attr(Q.x + (i % Q.cols) * 11), y: attr(Q.y + Math.floor(i / Q.cols) * 11), width: 9, height: 9, rx: 2, style: `animation-delay: ${Math.min(i, 24) * 25}ms${one && one.kind ? `; --c: ${color(one.kind)}` : ""}` }, Q.g);
            if (one && one.hollow) square.setAttribute("class", "hollow");
          }
          if (note) svg("text", { x: attr(Q.x), y: attr(Q.y + lines * 11 + 12) }, Q.g).textContent = note;
        }
        const all = [part.g, part.tg, part.badge.g, part.barG, part.queue && part.queue.g];
        show(`n:${n.id}`, Boolean(s.hidden), all);
        /* from: "<node id>" = it came from that node's place (a Pod that moves to another worker): it slides in from there */
        const origin = !s.hidden && s.from && nodeById[s.from] ? at(nodeById[s.from]) : null, here = origin ? at(n) : null;
        for (const element of all) { if (!element) continue; if (origin) { element.style.setProperty("--sx", `${attr(origin[0] - here[0])}px`); element.style.setProperty("--sy", `${attr(origin[1] - here[1])}px`); } restart(element, "slide", Boolean(origin)); }
      }
      /* group frames: lit like their nodes (a frame none of whose nodes is in this step's focus is dimmed), red only with tone: "fail" */
      for (const g of groups) {
        const part = parts.groups[g.id], s = groupState(state, g.id);
        if (!part) { wasOff[`g:${g.id}`] = true; continue; }          /* phone, collapsed: none of its rows is in this layout */
        const inFocus = !state.focus || groupLeaves[g.id].some((id) => state.focus.includes(id) || Boolean((state.nodes[id] || {}).tone));
        /* fit: "shown" = the frame is the box around the members this step shows */
        const box = (part.fit && parts.frameFor(state, String(index))[g.id]) || part.box;
        if (part.fit) setAttrs(part.rect, { x: attr(box.x0), y: attr(box.y0), width: attr(box.x1 - box.x0), height: attr(box.y1 - box.y0) });
        const label = s.label === undefined || s.label === null ? part.base : String(s.label), fit = fitLabel(label, box.chars, box.lines);
        const width = fit.lines.reduce((n, row) => Math.max(n, row.length), 0) * FRAME.char + 14, tall = 15 + (fit.lines.length - 1) * FRAME.line;
        const left = box.tabRight ? box.x1 - 5 - width : box.x0 + 5, topY = box.tabBottom ? box.y1 - 4 - tall : box.y0 + 4;
        for (const one of [part.g, part.tg]) {
          one.classList.toggle("dim", s.dim === undefined ? !(inFocus || s.tone || s.lit) : Boolean(s.dim));
          one.classList.toggle("lit", Boolean(s.lit)); one.classList.toggle("alert", s.tone === "fail");
          one.style.setProperty("--c", s.tone || part.kind ? color(s.tone || part.kind) : "var(--text-dim)");
        }
        setAttrs(part.tab, { width: attr(width), height: attr(tall), x: attr(left), y: attr(topY) }); setAttrs(part.text, { x: attr(left + 7), y: attr(topY + 11) });
        if (fit.lines.length === 1) part.text.textContent = fit.lines[0];
        else { part.text.textContent = ""; fit.lines.forEach((row, k) => { svg("tspan", { x: attr(left + 7), dy: k ? FRAME.line : 0 }, part.text).textContent = row; }); }
        if (fit.cut) { if (!part.title) part.title = svg("title", {}); part.title.textContent = label; part.tg.prepend(part.title); } else if (part.title) part.title.remove();
        part.tab.style.display = part.text.style.display = label ? "" : "none";
        show(`g:${g.id}`, groupOff(state, g), [part.g, part.tg]);
      }
      /* phone column: all wires share one narrow strip, so the ones that are not this step's are drawn fainter. "This step's" = it carries
         a flow, has a label / tone / cut, or joins two focus nodes. A step with no flows and no focus dims nothing. dim: false = never */
      const quiet = Boolean(narrow && column && columnOpt.dim !== false && (live.size || state.focus));
      const slots = {};
      for (const w of wires) {
        const part = parts.wires[w.id]; if (!part) continue;
        const s = wireState(state, w.id), shift = s.labelOffset || [0, 0], side = LABEL_SIDES[s.labelSide];      /* labelSide in a step: this step's label on that side of the wire */
        const lx = (side ? part.mid[0] + side.off[0] : part.labelX) + (Number(shift[0]) || 0), ly = (side ? part.mid[1] + side.off[1] : part.labelY) + (Number(shift[1]) || 0);
        part.off = wireOff(state, w);
        part.g.classList.toggle("idle", quiet && !live.has(w.id) && !s.tone && !s.cut && !s.blocked && !s.label && !(state.focus && state.focus.includes(w.from) && state.focus.includes(w.to)));
        part.g.classList.toggle("live", live.has(w.id)); part.g.classList.toggle("alert", s.tone === "fail"); part.g.classList.toggle("cut", Boolean(s.cut));
        /* blocked: true = stopped on purpose (a NetworkPolicy, a closed gate): gray dashes and a stop mark, not red. 0 … 1 = where the mark sits */
        part.g.classList.toggle("blocked", Boolean(s.blocked));
        if (s.blocked && !part.stop) { part.stop = svg("g", { class: "sc-stop" }, parts.markLayer); svg("circle", { r: 7.5 }, part.stop); svg("path", { d: "M-4.6 4.6L4.6 -4.6" }, part.stop); parts.markLayer.prepend(part.stop); }
        if (part.stop) { const p = alongPoints(part.pts, typeof s.blocked === "number" ? s.blocked : 0.5); part.stop.setAttribute("transform", `translate(${attr(p[0])} ${attr(p[1])})`); part.stop.style.display = s.blocked ? "" : "none"; }
        part.g.style.setProperty("--c", color(s.tone || "plumbing"));
        part.label.g.style.display = s.label ? "" : "none";
        part.label.g.style.setProperty("--c", color(s.tone || "plumbing"));
        if (s.label && part.slot !== undefined && !part.off) (slots[part.slot] = slots[part.slot] || []).push([part, s.label, lx, ly]);
        if (s.label) part.label.set(s.label, lx, ly, s.labelAnchor || (side ? side.anchor : part.anchor));
        show(`w:${w.id}`, part.off, [part.g, part.label.g, part.stop]);
      }
      for (const list of Object.values(slots)) {                      /* column layout: a detour label and a neighbor label in the same gap */
        const detour = list.find(([part]) => part.detour); if (!detour) continue;
        for (const [part, label, lx, ly] of list) if (!part.detour) part.label.set(label, lx, ly + detour[0].away, part.anchor);
      }
      /* packets: each flow = dots that travel along one or more wires: in a loop, or once (once: true) */
      parts.packetLayer.innerHTML = "";
      cycle = Math.max(0, Number(state.cycle) || 0);
      flows = state.flows.map((flow) => {
        const segments = []; let total = 0;
        let list = flowWires(flow); if (flow.reverse) list = list.reverse().map((w) => ({ id: w.id, back: !w.back }));
        for (const item of list) {
          const part = parts.wires[item.id]; if (!part || part.off) continue;
          const pts = item.back ? [...part.pts].reverse() : part.pts, lane = flow.lane === undefined ? (wireById[item.id].both ? 4 : 0) : flow.lane;
          for (let i = 1; i < pts.length; i += 1) {
            const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1], len = Math.hypot(dx, dy); if (!len) continue;
            const ox = (dy / len) * lane, oy = (-dx / len) * lane;                 /* two-way wires: each direction keeps to its own side */
            segments.push({ x: pts[i - 1][0] + ox, y: pts[i - 1][1] + oy, dx, dy, len, from: total }); total += len;
          }
        }
        const kind = packetKinds[flow.packet] || {}, count = total ? clamp(Math.round(flow.count || (flow.once ? 1 : 3)), 1, 24) : 0;
        const dotsOf = Array.from({ length: count }, () => svg("circle", { class: "sc-packet", r: flow.r || 4.5, cx: -20, cy: -20, style: `--c: ${color(flow.kind || kind.kind || "client")}` }, parts.packetLayer));
        return { segments, total, dots: dotsOf, period: Math.max(0.3, Number(flow.period) || 2.4), spread: flow.spread === undefined ? 1 : flow.spread, phase: Number(flow.phase) || 0,
          once: Boolean(flow.once), delay: Math.max(0, Number(flow.delay) || 0), hold: Boolean(flow.hold) };
      });
      placePackets();
    }
    function placePackets() {
      const still = reducedMotion(), time = cycle ? (clock - since) % cycle : clock - since;      /* seconds since this step started (or since Replay) */
      for (const f of flows) {
        f.dots.forEach((dot, i) => {
          let share = (((clock / f.period + f.phase + (i * f.spread) / f.dots.length) % 1) + 1) % 1;
          if (f.once) {                                              /* one trip: wait for delay, travel for period seconds, then go (or stay at the end: hold) */
            share = still ? (i + 1) / (f.dots.length + 1) : (time - f.delay) / f.period - (i * f.spread) / f.dots.length;
            const there = share >= 0 && (share <= 1 || f.hold);
            dot.setAttribute("visibility", there ? "visible" : "hidden");
            share = clamp(share, 0, 1);
          }
          const dist = share * f.total;
          let seg = f.segments[f.segments.length - 1];
          for (const s of f.segments) if (dist <= s.from + s.len) { seg = s; break; }
          const t = clamp((dist - seg.from) / seg.len, 0, 1);
          dot.setAttribute("cx", attr(seg.x + seg.dx * t)); dot.setAttribute("cy", attr(seg.y + seg.dy * t));
        });
      }
    }
    function tick(now) {
      frame = 0;
      const time = typeof now === "number" && Number.isFinite(now) ? now : performance.now();
      if (last !== null) clock += clamp(time - last, 0, 250) / 1000;
      last = time;
      placePackets(); run();
    }
    function run() {
      if (frame || !playing || reducedMotion() || !flows.some((f) => f.dots.length)) { if (!frame) last = null; return; }
      frame = requestAnimationFrame(tick);
    }

    /* ── numbers strip ── */
    const metricOf = (step, id) => { const raw = step && step.metrics ? step.metrics[id] : undefined, v = raw && typeof raw === "object" ? raw : { value: raw };
      return { value: typeof v.value === "number" && Number.isFinite(v.value) ? v.value : null, text: typeof v.value === "string" ? v.value : v.text || null, tone: v.tone || null }; };
    /* digits = decimals of a number that has any: a whole number prints whole (32, not 32.0), unless the tile says fixed: true.
       While a number counts up (moving) every frame has the same decimals, so the text does not twitch. format + unit: the unit is added
       after your text (not when your text already ends with it) */
    const metricText = (def, value, moving) => {
      const digits = def.digits || 0, unit = def.unit ? ` ${def.unit}` : "";
      if (def.format) { const text = String(def.format(value)); return def.unit && !text.trimEnd().endsWith(def.unit) ? text + unit : text; }
      const whole = Number.isInteger(Math.round(value * 10 ** digits) / 10 ** digits);      /* 63.04 at 1 decimal is whole too: 63, not 63.0 */
      return `${value.toLocaleString("en-US", { minimumFractionDigits: moving || def.fixed || !whole ? digits : 0, maximumFractionDigits: digits })}${unit}`;
    };
    /* a tile's value: CSS shrinks the font until `--n` characters fit the tile (no size is read from the DOM here). The text is in a
       span inside the <b>: the <b> keeps its font size, so the tile keeps its height when the text shrinks */
    const setValue = (out, text, atLeast = 0) => { out.firstChild.textContent = text; out.style.setProperty("--n", Math.max(atLeast, [...String(text)].length, 1)); };
    function paintMetrics(fromPrevious) {
      stopCount();
      const step = steps[index], before = index > 0 ? steps[index - 1] : null, moving = [];
      for (const def of metricDefs) {
        const tile = q(`.sc-metric[data-m="${def.id}"]`), out = tile.querySelector("b"), now = metricOf(step, def.id), old = metricOf(before, def.id);
        const changed = Boolean(before) && (now.value !== old.value || now.text !== old.text);
        restart(tile, "changed", changed);
        tile.classList.toggle("alert", now.tone === "fail");
        const start = fromPrevious ? old.value : shown[def.id];
        if (now.value === null) { setValue(out, now.text || "–"); shown[def.id] = null; continue; }
        if (typeof start === "number" && start !== now.value) moving.push({ def, out, start, end: now.value, length: [...metricText(def, now.value)].length });
        else setValue(out, now.text || metricText(def, now.value));
        shown[def.id] = now.value;
      }
      if (moving.length) stopCount = tween(700, (t) => { for (const m of moving) { const v = m.start + (m.end - m.start) * t, unit = 10 ** (m.def.digits || 0); if (t >= 1) setValue(m.out, metricText(m.def, m.end)); else setValue(m.out, metricText(m.def, Math.round(v * unit) / unit, true), m.length); } }, () => {}, { ease: smoothstep });
    }

    /* ── step card, rail, buttons ── */
    function paintCard() {
      const step = steps[index], tag = tagOf(step);
      card.dataset.tag = tag;
      for (const layers of [cardLayers, detailLayers]) layers.forEach((layer, i) => { restart(layer, "on", i === index); layer.classList.toggle("is-live", i === index); layer.setAttribute("aria-hidden", i === index ? "false" : "true"); });
      dots.forEach((dot, i) => { dot.classList.toggle("done", i < index); dot.classList.toggle("current", i === index); if (i === index) dot.setAttribute("aria-current", "step"); else dot.removeAttribute("aria-current"); });
      backButton.disabled = index === 0;
      const next = steps[index + 1];
      nextButton.disabled = !next; nextButton.textContent = next ? `Next: ${next.name || `step ${index + 2}`} ▶` : "The end ✓";
      container.dataset.tag = tag; container.dataset.step = index + 1;
    }
    function go(to, options = {}) {
      if (!steps.length) return;
      const first = index === -1, target = clamp(Math.round(Number(to)) || 0, 0, steps.length - 1), replayed = target === index;
      index = target;
      if (narrow && anyCollapse && goneKey(states[index]) !== builtKey) build(true);      /* a slot opened or closed: lay the column out again */
      if (replayed) { clock = 0; last = null; }
      since = clock;                                                 /* one-shot flows count from here */
      paintCard(); paintMetrics(replayed || options.fromPrevious); paintState(replayed); run();
      if (!first && options.hash !== false) { try { history.replaceState(null, "", `#${sid}-${index + 1}`); } catch (error) { /* a sandboxed page: no deep link, nothing else changes */ } }
      if (spec.onStep) spec.onStep(steps[index], index, api);
    }
    function setPlaying(on) {
      playing = on; pauseButton.textContent = on ? "❚❚ Pause" : "▶ Play";
      if (!on) { cancelAnimationFrame(frame); frame = 0; last = null; } else run();
    }
    container.addEventListener("click", (event) => {
      const dot = event.target.closest("[data-go]"), button = event.target.closest("[data-act]");
      if (dot && container.contains(dot)) go(Number(dot.dataset.go));
      if (!button || !container.contains(button)) return;
      const act = button.dataset.act;
      if (act === "back") go(index - 1);
      if (act === "next") go(index + 1);
      if (act === "replay") { setPlaying(true); go(index); }
      if (act === "reset") { setPlaying(true); go(0); }
      if (act === "pause") setPlaying(!playing);
    });
    rail.addEventListener("keydown", (event) => {
      const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0; if (!move) return;
      event.preventDefault(); go(index + move); dots[index].focus();
    });
    /* deep link: #<id>-<n> opens step n (1-based) and brings the scene into view */
    const fromHash = () => { const m = typeof location !== "undefined" && new RegExp(`^#${sid.replace(/[^\w-]/g, "")}-(\\d+)$`).exec(location.hash || ""); return m ? clamp(Number(m[1]) - 1, 0, steps.length - 1) : null; };
    /* instant: style.css scrolls smoothly, and a smooth scroll down a long page takes seconds and shows everything on the way */
    const reveal = () => { try { container.scrollIntoView({ block: "start", behavior: "instant" }); } catch (error) { try { container.scrollIntoView(true); } catch (e) { /* no scrolling here */ } } };
    const listen = (list, fn) => { if (!list) return; if (list.addEventListener) list.addEventListener("change", fn); else if (list.addListener) list.addListener(fn); };
    if (typeof window !== "undefined") window.addEventListener("hashchange", () => { const i = fromHash(); if (i !== null) { go(i, { hash: false }); reveal(); } });
    listen(media, () => { narrow = media.matches; build(); if (index >= 0) { paintState(); run(); } });
    watchSceneLinks();
    listen(phone, layRail);
    if (reducedMotion()) { pauseButton.disabled = true; pauseButton.title = "Your system asks for reduced motion: the packets stand still."; }

    const api = { go, next: () => go(index + 1), back: () => go(index - 1), replay: () => go(index), reset: () => go(0), play: () => setPlaying(true), pause: () => setPlaying(false),
      open: (n) => { go(Number(n) - 1); reveal(); },             /* step n (1-based), and scroll to the scene */
      get index() { return index; }, get playing() { return playing; }, get narrow() { return narrow; },
      get card() { return cardLayers[index] || null; }, get detail() { return detailLayers[index] || null; },      /* the current step's card / detail element */
      id: sid, count: steps.length, el: container, svg: root };
    SCENES[sid] = api;
    keepCode(container);
    layRail(); build();
    const linked = fromHash();
    go(linked !== null ? linked : spec.start || 0, { hash: false });
    if (linked !== null) { reveal(); if (typeof window !== "undefined") window.addEventListener("load", reveal, { once: true }); }
    return api;
  }
  scene.icons = SCENE_ICONS;
  scene.types = SCENE_NODE_TYPES;
  scene.get = (id) => SCENES[id] || null;                                    /* the api of the scene with this id */
  scene.ids = () => Object.keys(SCENES);                                     /* the ids of the page's scenes, in the order they were made */
  scene.open = (id, n) => { const api = SCENES[id]; if (api) api.open(n); return api || null; };   /* open step n (1-based) of that scene and scroll to it */
  /* ══ end of SCENE ══ */

  /* ══ ONE PICTURE ══════════════════════════════════════════════════════════════════════════════════
   * GofLab.onePicture(container, spec | id): the whole lesson as ONE dense, static, numbered picture (to screenshot or print).
   * Nested boxes are laid out by this code (rows and columns that wrap), three times: 900, 600 and 340 units wide. CSS shows the
   * one that fits the figure's width (container queries), so text is never drawn smaller than it is written, and print works without JS.
   * Spec format: see ONE PICTURE in the header. CSS: ONE PICTURE in style.css (.one-picture, .op-…).
   * Same rules as the scene: no sizes are read from the DOM, no NaN reaches an attribute.
   */
  const PICTURES = {};
  const OP = { sizes: { l: 900, m: 600, s: 340 }, label: 7.7, cap: 7.3, mono: 6.65, pad: 12, gap: 14, leafX: 10, leafY: 8, num: 22 };
  const OP_KINDS = { client: "client code", abstract: "abstract type / interface", concrete: "concrete class", fail: "smell / failure", message: "delegation / message",
    plumbing: "plumbing", instance: "runtime instance", creation: "creation", state: "state and data" };

  /* plain text → lines of at most `chars` characters. A longer word stays whole; with breakLong it is cut after / . : = , _ - (a path,
     a field path, a taint key), and anywhere when a piece is still too long */
  function opWrap(text, chars, breakLong) {
    const lines = []; let line = "";
    const pieces = (word) => {
      if (!breakLong || word.length <= chars) return [[word, false]];
      const out = [];
      for (const part of word.split(/(?<=[\/.:=,_-])/)) for (let i = 0; i < part.length; i += chars) out.push([part.slice(i, i + chars), out.length > 0]);
      return out;
    };
    for (const word of String(text).split(/\s+/).filter(Boolean)) {
      for (const [piece, glued] of pieces(word)) {
        if (glued) { if (line.length + piece.length > chars) { lines.push(line); line = piece; } else line += piece; }
        else if (line && line.length + 1 + piece.length > chars) { lines.push(line); line = piece; } else line = line ? `${line} ${piece}` : piece;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  /* one layout of the picture, W units wide: { w, h, boxes (every box with its place), byId, links } */
  function opLayout(spec, size, warn) {
    const W = OP.sizes[size], byId = {}, all = [];
    const longestWord = (texts) => texts.reduce((most, t) => Math.max(most, ...String(t).split(/\s+/).map((word) => word.length)), 0);
    const itemOf = (line) => (typeof line === "string" ? { text: line } : line);
    function make(raw, parent) {
      const N = { ...raw, ...(size === "s" ? raw.narrow : size === "m" ? raw.mid : null) };
      if (N.hidden) return null;
      const me = { id: N.id, parent, kind: N.tone || N.kind || "", label: String(N.label || ""), sub: [].concat(N.sub || []).map(String), lines: (N.lines || []).map(itemOf),
        nums: [].concat(N.n === undefined ? [] : N.n), icon: N.icon && (SCENE_ICONS[N.icon] || (/^M/.test(N.icon) ? N.icon : "")), optional: Boolean(N.optional),
        pre: N.pre == null ? [] : (Array.isArray(N.pre) ? N.pre : String(N.pre).split("\n")).map(String),
        frame: Array.isArray(N.items), plain: Boolean(N.plain), dir: N.dir || "row", cols: Number(N.cols) || 0, gap: N.gap === undefined ? OP.gap : Number(N.gap) || 0,
        flex: N.flex === undefined ? 1 : Math.max(0, Number(N.flex) || 0), stretch: N.stretch !== false, wrap: Number(N.wrap) || 30, depth: parent ? parent.depth + 1 : 0 };
      me.items = (N.items || []).map((child) => make(child, me)).filter(Boolean);
      if (me.id) byId[me.id] = me;
      all.push(me);
      const numsW = me.nums.length ? me.nums.length * OP.num + 2 : 0;
      if (!me.frame) {
        me.iconW = me.icon ? 25 : 0; me.numsW = 0;
        const texts = [...me.sub, ...me.lines.map((l) => l.text)], bullet = me.lines.length ? 4 : 0;
        const natural = texts.reduce((most, t) => Math.max(most, String(t).length), 0);
        /* pre: lines of a terminal screen / a listing. Monospace, spaces kept, never wrapped: the box is at least as wide as its longest line */
        const preW = me.pre.length ? Math.max(...me.pre.map((line) => line.length)) * OP.mono + 8 : 0;
        const base = 2 * OP.leafX + me.iconW, labelW = Math.max(me.label.length * OP.label, preW);
        /* its numbered circles sit on the top-right corner and cost no width, but the box is never narrower than the row of circles
           (they would stick out on the left: over the neighbor, or out of the picture) */
        me.minW = Math.max(Number(N.minWidth) || 0, me.nums.length * OP.num + 8, base + Math.max(labelW, (Math.max(longestWord(texts), Math.min(natural, 16)) + bullet) * OP.mono));
        me.natW = Math.max(me.minW, base + Math.max(labelW, (Math.min(natural, me.wrap) + bullet) * OP.mono));
        /* tightW: the least width when there is no room for minW (the layout would be cut off): the label then wraps and long words break */
        me.tightW = Math.min(me.minW, Math.max(Number(N.minWidth) || 0, me.nums.length * OP.num + 8, base + Math.max(preW, Math.min(longestWord([me.label]), 14) * OP.label, (Math.min(longestWord(texts), 12) + bullet) * OP.mono)));
      } else {
        const p = me.plain ? 0 : OP.pad, mins = me.items.map((c) => c.minW), nats = me.items.map((c) => c.natW), n = me.items.length, gaps = Math.max(0, n - 1) * me.gap;
        const most = (list) => list.reduce((a, b) => Math.max(a, b), 0), sum = (list) => list.reduce((a, b) => a + b, 0);
        const perLine = me.dir === "col" ? 1 : me.cols ? Math.min(me.cols, n) : 0;                  /* boxes per line; 0 = as many as fit (so: at least one) */
        const lineSums = (list) => { const out = []; for (let i = 0; i < n; i += perLine || 1) out.push(sum(list.slice(i, i + (perLine || 1))) + (Math.min(perLine || 1, n - i) - 1) * me.gap); return out; };
        const head = me.plain ? 0 : me.label.length * OP.cap + numsW + 4;
        me.minW = 2 * p + Math.max(head, most(lineSums(mins)));
        me.natW = Math.max(me.minW, 2 * p + Math.max(head, perLine ? most(lineSums(nats)) : sum(nats) + gaps));
        /* tightW: the least width when the frame's label may wrap. Used only for a frame that does not fit its parent (layout below) */
        me.tightW = 2 * p + Math.max(me.plain ? 0 : longestWord([me.label]) * OP.cap + numsW + 4, most(lineSums(me.items.map((c) => c.tightW))));
        me.numsW = numsW;
      }
      return me;
    }
    /* a link with a label between two boxes that stand side by side in one line: the gap between them is made wide enough for the
       label (it was written over the two boxes' edges). need(a, b) = that gap, 0 = no such link */
    const labeled = [];
    for (const raw of spec.links || []) {
      const L = { ...raw, ...(size === "s" && raw.narrow && typeof raw.narrow === "object" ? raw.narrow : null), ...(size === "m" && raw.mid && typeof raw.mid === "object" ? raw.mid : null) };
      if ((size === "s" && raw.narrow === false) || (size === "m" && raw.mid === false) || L.hidden || !L.label || L.enter) continue;
      labeled.push({ from: L.from, to: L.to, need: String(L.label).length * OP.mono + 10 });
    }
    /* how many frames deep box x sits in box a (0 = it is a); -1 = not in it. A link's end inside a frame is one padding further in */
    const depthIn = (x, a) => { let d = 0; for (let up = x; up; up = up.parent) { if (up === a) return d; if (!up.plain) d += 1; } return -1; };
    const gapAfter = (me, a, b) => labeled.reduce((gap, L) => {
      const A = byId[L.from], B = byId[L.to]; if (!A || !B) return gap;
      const d1 = Math.max(depthIn(A, a), depthIn(B, a)), d2 = Math.max(depthIn(A, b), depthIn(B, b));
      if (d1 < 0 || d2 < 0 || depthIn(A, a) >= 0 === depthIn(B, a) >= 0) return gap;      /* one end in a, the other in b */
      return Math.max(gap, L.need - OP.pad * (d1 + d2));
    }, me.gap);
    function layout(me, w) {
      me.w = w;
      if (!me.frame) {
        const chars = Math.max(4, Math.floor((w - 2 * OP.leafX - me.iconW - me.numsW) / OP.mono));
        me.text = []; me.marks = [];
        let y = 0;
        if (me.label) {      /* one line, as ever; only a box that got less than its minW (no room in this layout) wraps its label */
          const room = Math.max(4, Math.floor((w - 2 * OP.leafX - me.iconW) / OP.label + 1e-6)), rows = me.label.length <= room || w >= me.minW - 0.5 ? [me.label] : opWrap(me.label, room, true);
          rows.forEach((row, k) => { me.text.push({ t: row, cls: "op-label", y: y + 12 }); y += k < rows.length - 1 ? 15 : 17; });
        }
        for (const s of me.sub) for (const line of opWrap(s, chars, true)) { me.text.push({ t: line, cls: "op-sub", y: y + 10 }); y += 14; }
        if (me.pre.length) {
          if (y) y += 4;
          me.preBox = { y, h: me.pre.length * 14 + 6 };
          me.pre.forEach((line, k) => me.text.push({ t: line, cls: "op-sub op-pre", y: y + 13 + k * 14, x: 4, pre: true }));
          y += me.preBox.h;
        }
        if (me.lines.length && y) y += 3;
        for (const item of me.lines) {
          const numbered = item.n !== undefined, indent = numbered ? 26 : 4 * OP.mono;
          const rows = opWrap(item.text, Math.max(4, chars - Math.ceil(indent / OP.mono)), true), block = numbered ? Math.max(24, rows.length * 14 + 4) : rows.length * 14, first = y + (block - rows.length * 14) / 2 + 10;
          rows.forEach((line, k) => me.text.push({ t: line, cls: "op-sub", y: first + k * 14, x: indent }));
          me.marks.push(numbered ? { n: item.n, tag: item.tag, y: y + block / 2 } : { y: first - 3.5 });
          y += block;
        }
        me.ch = y; me.h = Math.max(30, y + 2 * OP.leafY);
        return;
      }
      const p = me.plain ? 0 : OP.pad, iw = w - 2 * p;
      let top = p; me.head = [];
      if (!me.plain && (me.label || me.sub.length || me.nums.length)) {
        if (me.label || me.nums.length) {      /* a label longer than the frame is wide (a phone) wraps; one that fits is one line, as ever */
          const room = Math.max(4, Math.floor((iw - me.numsW - 4) / OP.cap + 1e-6)), rows = me.label.length <= room ? [me.label] : opWrap(me.label, room, true);
          (rows.length ? rows : [""]).forEach((row, k) => { if (k) top += 14; me.head.push({ t: row, cls: "op-frame-label", y: top + 11 }); });
          top += 18;
        }
        const chars = Math.max(4, Math.floor(iw / OP.mono));
        for (const s of me.sub) for (const line of opWrap(s, chars, true)) { me.head.push({ t: line, cls: "op-sub", y: top + 10 }); top += 14; }
        top += 6;
      }
      const rows = [];
      /* a box's least width here: its minW, or, for a frame that is wider than this frame's inside only because of a long label, down to its tightW */
      const least = (c) => (c.minW <= iw + 0.5 ? c.minW : Math.max(Math.min(c.tightW, c.minW), Math.min(c.minW, iw)));
      if (me.dir === "col") me.items.forEach((c) => rows.push([c]));
      else if (me.cols) for (let i = 0; i < me.items.length; i += me.cols) rows.push(me.items.slice(i, i + me.cols));
      else { let row = [], used = 0; for (const c of me.items) { if (row.length && used + me.gap + least(c) > iw + 0.5) { rows.push(row); row = []; used = 0; } used += (row.length ? me.gap : 0) + least(c); row.push(c); } if (row.length) rows.push(row); }
      let y = top;
      for (const row of rows) {
        /* the gaps of this line: me.gap, or more where a labeled link joins two neighbors, if the line has the room for it */
        const n = row.length, minSum = row.reduce((a, c) => a + least(c), 0);
        let gaps = row.map((c, i) => (i < n - 1 ? gapAfter(me, c, row[i + 1]) : 0)), gapSum = gaps.reduce((a, b) => a + b, 0);
        if (minSum + gapSum > iw + 0.5) { gaps = row.map((c, i) => (i < n - 1 ? me.gap : 0)); gapSum = me.gap * (n - 1); }
        const room = iw - gapSum, want = row.map((c) => Math.max(0, c.natW - least(c))), wantSum = want.reduce((a, b) => a + b, 0);
        const free = Math.max(0, room - minSum), flexSum = row.reduce((a, c) => a + c.flex, 0);
        let widths;
        if (me.cols && n === me.cols && row.every((c) => least(c) <= room / n + 0.5)) widths = row.map(() => room / n);                    /* a full grid line: equal columns */
        else if (!me.stretch) widths = row.map((c, i) => least(c) + (wantSum > free ? free * want[i] / wantSum : want[i]));
        else if (free <= wantSum) widths = row.map((c, i) => least(c) + (wantSum ? free * want[i] / wantSum : 0));
        else widths = row.map((c, i) => least(c) + want[i] + (flexSum ? (free - wantSum) * c.flex / flexSum : 0));
        /* the line does not fit even at the boxes' least widths (it would be cut off at the picture's edge): the boxes give way, each
           down to its tightW; their labels wrap and long words break. What still does not fit is reported (too wide) */
        const deficit = minSum - room, slack = row.reduce((a, c) => a + Math.max(0, least(c) - Math.min(c.tightW, least(c))), 0), tight = deficit > 0.5 && slack > 0;
        if (tight) widths = row.map((c) => least(c) - Math.min(1, deficit / slack) * Math.max(0, least(c) - Math.min(c.tightW, least(c))));
        let x = p, tall = 0;
        row.forEach((c, i) => { layout(c, tight ? Math.floor(widths[i] * 2) / 2 : Math.max(least(c), Math.floor(widths[i] * 2) / 2)); c.x = x; c.y = y; x += c.w + gaps[i]; tall = Math.max(tall, c.h); });
        for (const c of row) c.h = tall;                             /* boxes in one line are equally tall */
        y += tall + me.gap;
      }
      me.h = (rows.length ? y - me.gap : top) + p;
    }
    const root = make({ plain: true, dir: "col", gap: 16, ...spec.root, items: (spec.root && spec.root.items) || spec.items || [] }, null);
    layout(root, W);
    (function place(me, ox, oy) { me.ax = ox + (me.x || 0); me.ay = oy + (me.y || 0); me.items.forEach((c) => place(c, me.ax, me.ay)); })(root, 0, 0);
    /* too wide: a box that does not fit (a long label never wraps, a long word in a frame's label, too many boxes in a cols line) sticks
       out of its frame, or out of the picture, where it is cut off. Name the innermost such box: that is the one to change */
    const where = size === "l" ? "" : ` (${size === "s" ? "narrow" : "mid"}: { … } changes only this layout)`, nameOf = (b) => b.id || b.label || "(no id)";
    /* how far a box reaches over the edge of the frame around it (the nearest one that is drawn), or out of the picture (2 units of margin) */
    const out = (b) => { let p = b.parent; while (p && p.plain) p = p.parent; return Math.max(p ? p.ax - b.ax : 0, p ? b.ax + b.w - (p.ax + p.w) : 0, -2 - b.ax, b.ax + b.w - W - 2); };
    const wideBoxes = all.filter((b) => b !== root && out(b) > 0.75);
    /* say it once per place: the outermost box that sticks out, and inside it the chain of widest parts down to the box that needs the room */
    const isWide = new Set(wideBoxes), under = (b) => { for (let up = b.parent; up; up = up.parent) if (isWide.has(up)) return true; return false; };
    for (const b of wideBoxes) {
      if (under(b)) continue;
      const chain = []; for (let c = b; c.frame && c.items.length;) { c = c.items.reduce((most, one) => (one.minW > most.minW ? one : most)); chain.push(nameOf(c)); }
      warn(`box "${nameOf(b)}" is ${Math.ceil(out(b))} units too wide for the ${W}-wide layout: it sticks out of its frame or is cut off at the picture's edge${chain.length ? ` (its widest part: ${chain.map((name) => `"${name}"`).join(" → ")})` : ""}. A shorter label, no long unbreakable word in the small text, fewer boxes in a line (cols), or dir: "col"${where}`);
    }
    for (const b of all) if (b.frame && !b.plain) for (const line of b.head || []) { const need = line.t.length * (line.cls === "op-sub" ? OP.mono : OP.cap) + (line.cls === "op-sub" ? 0 : b.numsW), room = b.w - 2 * OP.pad; if (need > room + 2) warn(`frame "${nameOf(b)}": its ${line.cls === "op-sub" ? "small text" : "label"} "${line.t}" is ${Math.ceil(need - room)} units wider than the frame at ${W} wide (one long word cannot wrap): shorten it${where}`); }

    /* links: a straight line when the two boxes face each other; else an elbow that runs in the padding ("gutter") of the outermost
       frame it enters, so it only crosses frame borders. A vertical line looks for an x that is clear of frame labels and of other boxes */
    const rect = (b) => ({ x0: b.ax, y0: b.ay, x1: b.ax + b.w, y1: b.ay + b.h });
    const inside = (b, a) => { for (let up = b; up; up = up.parent) if (up === a) return true; return false; };
    const leaves = all.filter((b) => !b.frame), titles = all.filter((b) => b.frame && !b.plain && b.head).flatMap((b) => b.head.map((line) => ({ x0: b.ax + OP.pad - 3, y0: b.ay + line.y - 12, x1: b.ax + OP.pad + line.t.length * (line.cls === "op-sub" ? OP.mono : OP.cap) + 5, y1: b.ay + line.y + 5 })));
    const badges = leaves.flatMap((b) => b.nums.map((n, i) => { const cx = b.ax + b.w - 15 - (b.nums.length - 1 - i) * OP.num; return { x0: cx - 9, y0: b.ay - 10, x1: cx + 9, y1: b.ay + 10 }; }));
    const links = [];
    for (const raw of spec.links || []) {
      const L = { ...raw, ...(size === "s" && raw.narrow && typeof raw.narrow === "object" ? raw.narrow : null), ...(size === "m" && raw.mid && typeof raw.mid === "object" ? raw.mid : null) };
      if ((size === "s" && raw.narrow === false) || (size === "m" && raw.mid === false) || L.hidden) continue;
      const A = byId[L.from], B = byId[L.to];
      if (!A || !B) { if (size === "l") warn(`link ${L.from} → ${L.to}: no box with that id`); continue; }      /* in the smaller layouts a box may be hidden: its links go with it */
      const a = rect(A), b = rect(B), share = L.at === undefined ? 0.5 : clamp(Number(L.at) || 0, 0, 1);
      const blocks = (x, ya, yb) => [...titles, ...badges, ...leaves.filter((o) => o !== A && o !== B && !inside(A, o) && !inside(B, o)).map(rect)].some((o) => x > o.x0 - 4 && x < o.x1 + 4 && Math.max(ya, yb) >= o.y0 && Math.min(ya, yb) <= o.y1);
      const ox0 = Math.max(a.x0, b.x0) + 7, ox1 = Math.min(a.x1, b.x1) - 7, oy0 = Math.max(a.y0, b.y0) + 7, oy1 = Math.min(a.y1, b.y1) - 7;
      let pts = null, enter = L.enter;
      if (!enter && ox1 >= ox0 && (a.y1 <= b.y0 || b.y1 <= a.y0)) {
        const ya = a.y1 <= b.y0 ? a.y1 : a.y0, yb = a.y1 <= b.y0 ? b.y0 : b.y1, wish = ox0 + (ox1 - ox0) * share;
        let x = wish;
        if (L.at === undefined) for (let d = 0; d <= ox1 - ox0; d += 2) { const hit = [wish + d, wish - d].find((v) => v >= ox0 && v <= ox1 && !blocks(v, ya, yb)); if (hit !== undefined) { x = hit; break; } }
        pts = [[x, ya], [x, yb]];
      } else if (!enter && oy1 >= oy0 && (a.x1 <= b.x0 || b.x1 <= a.x0)) {
        const y = oy0 + (oy1 - oy0) * share;
        pts = a.x1 <= b.x0 ? [[a.x1, y], [b.x0, y]] : [[a.x0, y], [b.x1, y]];
      } else {
        if (enter !== "left" && enter !== "right") enter = (a.x0 + a.x1) / 2 <= (b.x0 + b.x1) / 2 ? "left" : "right";
        const ty = b.y0 + (b.y1 - b.y0) * share, bx = enter === "left" ? b.x0 : b.x1;
        let outer = null; for (let up = B.parent; up && !inside(A, up); up = up.parent) if (!up.plain) outer = up;
        const gx = outer ? (enter === "left" ? outer.ax + OP.pad / 2 : outer.ax + outer.w - OP.pad / 2) : enter === "left" ? b.x0 - 9 : b.x1 + 9;
        if (ty > a.y0 + 5 && ty < a.y1 - 5 && (enter === "left" ? a.x1 <= b.x0 : a.x0 >= b.x1)) pts = [[enter === "left" ? a.x1 : a.x0, ty], [bx, ty]];
        else if (gx > a.x0 + 3 && gx < a.x1 - 3) pts = [[gx, (a.y0 + a.y1) / 2 < ty ? a.y1 : a.y0], [gx, ty], [bx, ty]];
        else { const ay = (a.y0 + a.y1) / 2; pts = [[gx > (a.x0 + a.x1) / 2 ? a.x1 : a.x0, ay], [gx, ay], [gx, ty], [bx, ty]]; }
      }
      for (let i = 1; i < pts.length; i += 1) {
        const [xa, ya] = pts[i - 1], [xb, yb] = pts[i];
        const crossed = leaves.find((o) => o !== A && o !== B && !inside(A, o) && !inside(B, o) && Math.max(xa, xb) > o.ax + 1 && Math.min(xa, xb) < o.ax + o.w - 1 && Math.max(ya, yb) > o.ay + 1 && Math.min(ya, yb) < o.ay + o.h - 1);
        if (crossed) warn(`link ${L.from} → ${L.to} crosses the box "${crossed.id || crossed.label}" at ${W} wide: move a box, or give the link enter / at / narrow: false`);
      }
      links.push({ name: `${L.from} → ${L.to}`, placed: L.labelSide !== undefined || L.labelAt !== undefined, pts, both: Boolean(L.both), arrow: L.arrow !== false, dashed: Boolean(L.dashed), kind: L.kind || "", label: L.label || "", labelSide: L.labelSide || "", labelAt: L.labelAt === undefined ? 0.5 : clamp(Number(L.labelAt) || 0, 0, 1) });
    }
    return { w: W, h: root.h, root, byId, links, all, titles, badges, leaves: leaves.map((b) => ({ ...rect(b), name: b.id || b.label || "" })) };
  }

  function opDraw(spec, size, hrefOf, problems, warn, fixes = new Set()) {
    const L = opLayout(spec, size, warn), at = (v) => String(Math.round((Number(v) || 0) * 10) / 10);
    /* a picture that is too wide for this layout (there is a warning for it) is shown whole, a little smaller, instead of cut off */
    const reach = L.all.reduce((most, b) => Math.max(most, b.ax + b.w), L.w);
    const root = svg("svg", { class: "op-svg", viewBox: `-2 -12 ${at(reach + 4)} ${at(L.h + 14)}`, role: "img", "aria-label": spec.label || spec.title || "The lesson in one picture" });
    const colorOf = (kind) => (kind ? `var(--${kind})` : "var(--text-dim)");
    /* tag: a note line's own color ("problem" red · "fix" green); every number of a problem step is red */
    const number = (parent, n, cx, cy, tag) => {
      const href = hrefOf(n), g = svg(href ? "a" : "g", { class: `op-num${tag === "fix" ? " fix" : tag === "problem" || problems.has(Number(n)) ? " problem" : ""}`, ...(href ? { href } : {}), transform: `translate(${at(cx)} ${at(cy)})` }, parent);
      if (href) svg("title", {}, g).textContent = `Open step ${n} of the scene`;
      svg("circle", { r: 9.5 }, g); svg("text", { y: 4, "text-anchor": "middle" }, g).textContent = String(n);
    };
    const textLine = (parent, line, x, y) => { svg("text", { class: line.cls, x: at(x + (line.x || 0)), y: at(y + line.y), ...(line.pre ? { "xml:space": "preserve" } : {}) }, parent).textContent = line.t; };
    (function draw(me) {
      if (!me.plain) {
        const g = svg("g", { class: `op-box ${me.frame ? "op-frame" : "op-leaf"}${me.optional ? " optional" : ""}${me.kind ? "" : " neutral"}`, style: `--c: ${colorOf(me.kind)}` }, root);
        svg("rect", { x: at(me.ax), y: at(me.ay), width: at(me.w), height: at(me.h), rx: me.frame ? 11 : 8 }, g);
        if (me.frame) {
          me.head.forEach((line) => textLine(g, line, me.ax + OP.pad, me.ay));
          me.nums.forEach((n, i) => number(g, n, me.ax + me.w - OP.pad - 9 - (me.nums.length - 1 - i) * OP.num, me.ay + OP.pad + 7));
        } else {
          const top = me.ay + (me.lines.length ? OP.leafY : (me.h - me.ch) / 2), left = me.ax + OP.leafX + me.iconW;
          if (me.icon) svg("path", { class: "op-icon", d: me.icon, transform: `translate(${at(me.ax + OP.leafX - 1)} ${at(top + Math.min(me.ch, 34) / 2 - 9)}) scale(.75)` }, g);
          if (me.preBox) svg("rect", { class: "op-pre-box", x: at(left - 1), y: at(top + me.preBox.y), width: at(Math.max(10, me.ax + me.w - OP.leafX + 1 - (left - 1))), height: at(me.preBox.h), rx: 4 }, g);
          me.text.forEach((line) => textLine(g, line, left, top));
          me.marks.forEach((mark) => { if (mark.n !== undefined) number(g, mark.n, left + 10, top + mark.y, mark.tag || (fixes.has(Number(mark.n)) ? "fix" : "")); else svg("circle", { class: "op-bullet", cx: at(left + 9), cy: at(top + mark.y), r: 2 }, g); });
          me.nums.forEach((n, i) => number(g, n, me.ax + me.w - 15 - (me.nums.length - 1 - i) * OP.num, me.ay));      /* on the top-right corner: costs no width */
        }
      }
      me.items.forEach(draw);
    })(L.root);
    const linkLayer = svg("g", { class: "op-links" }, root), written = [];
    for (const link of L.links) {
      const g = svg("g", { class: `op-link${link.dashed ? " dashed" : ""}`, style: `--c: ${colorOf(link.kind)}` }, linkLayer), pts = link.pts;
      const head = (tip, before) => svg("path", { class: "op-head", d: "M0 0L-7 -3.6L-7 3.6Z", transform: `translate(${at(tip[0])} ${at(tip[1])}) rotate(${at(Math.atan2(tip[1] - before[1], tip[0] - before[0]) * 180 / Math.PI)})` }, g);
      svg("polyline", { points: pts.map((p) => `${at(p[0])},${at(p[1])}`).join(" ") }, g);
      if (link.arrow) head(pts[pts.length - 1], pts[pts.length - 2]);
      if (link.both) head(pts[0], pts[1]);
      if (link.label) {
        let best = 1; for (let i = 2; i < pts.length; i += 1) if (Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) > Math.hypot(pts[best][0] - pts[best - 1][0], pts[best][1] - pts[best - 1][1])) best = i;
        const mx = pts[best - 1][0] + (pts[best][0] - pts[best - 1][0]) * link.labelAt, my = pts[best - 1][1] + (pts[best][1] - pts[best - 1][1]) * link.labelAt, upright = Math.abs(pts[best][0] - pts[best - 1][0]) < 1;
        const left = link.labelSide === "left" || (link.labelSide !== "right" && upright && mx + 9 + link.label.length * OP.mono > L.w);      /* no room on the right: write it on the left */
        /* where the label would be written: beside an upright line (side: left / right), above or below a level one. { x, y, anchor, box } */
        const wide = link.label.length * OP.mono, seg = [pts[best - 1], pts[best]];
        const spot = (share, side) => {
          const px = seg[0][0] + (seg[1][0] - seg[0][0]) * share, py = seg[0][1] + (seg[1][1] - seg[0][1]) * share;
          if (upright) { const x = px + (side === "left" ? -7 : 7); return { x, y: py + 4, anchor: side === "left" ? "end" : "start", box: { x0: side === "left" ? x - wide : x, y0: py - 6, x1: side === "left" ? x : x + wide, y1: py + 7 } }; }
          const cx = clamp(px, Math.min(wide / 2 + 1, L.w / 2), Math.max(L.w - wide / 2 - 1, L.w / 2));      /* a label near the edge stays inside the picture */
          const y = py + (side === "below" ? 15 : -6); return { x: cx, y, anchor: "middle", box: { x0: cx - wide / 2, y0: y - 10, x1: cx + wide / 2, y1: y + 3 } };
        };
        const over = (a, list) => list.some((o) => a.x0 < o.x1 && a.x1 > o.x0 && a.y0 < o.y1 && a.y1 > o.y0);
        let where = spot(link.labelAt, upright ? (left ? "left" : "right") : link.labelSide === "below" ? "below" : "above");
        /* it would be written over a frame's title or small text, or over a box (two boxes closer together than the label is long: the
           text lies on their edges): look for a free place along the line (a place the author chose is kept). None: a warning */
        const taken = [...L.titles, ...L.badges, ...L.leaves, ...written], tight = (a) => ({ x0: a.x0 + 2, y0: a.y0 + 2, x1: a.x1 - 2, y1: a.y1 - 2 });
        const onTitle = over(where.box, L.titles), onBox = !onTitle && L.leaves.find((o) => over(tight(where.box), [o]));
        if (onTitle || onBox) {
          const sides = upright ? (left ? ["left", "right"] : ["right", "left"]) : link.labelSide === "below" ? ["below", "above"] : ["above", "below"];
          const free = link.placed ? null : [link.labelAt, 0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9].flatMap((share) => sides.map((side) => spot(share, side))).find((c) => c.box.x0 >= 0 && c.box.x1 <= L.w && !over(c.box, taken));
          const how = `give the link labelSide / labelAt${size === "l" ? "" : ` (in ${size === "s" ? "narrow" : "mid"}: { … })`}, a shorter label, or more gap`;
          if (free) where = free;
          else if (onTitle) warn(`link ${link.name}: its label "${link.label}" is written over a frame's title or small text at ${L.w} wide: ${how}`);
          else warn(`link ${link.name}: its label "${link.label}" is written over the box "${onBox.name}" at ${L.w} wide (the boxes are closer together than the label needs): ${how}${size === "l" ? "" : `, or narrow / mid: { label: "" }`}`);
        }
        written.push(where.box);
        svg("text", { class: "op-link-label", x: at(where.x), y: at(where.y), "text-anchor": where.anchor }, g).textContent = link.label;
      }
    }
    return { svg: root, layout: L };
  }

  /* the figure: title · the picture (three layouts) · the numbered flow · the color key */
  function opFigure(spec, options = {}) {
    const here = typeof location !== "undefined" ? decodeURIComponent(location.pathname.split("/").pop() || "") : "";
    const samePage = !spec.page || spec.page === here, target = spec.scene ? `${samePage ? "" : spec.page}#${spec.scene}-` : "";
    const hrefOf = (n) => (target && Number.isInteger(Number(n)) ? `${target}${Number(n)}` : "");
    const flow = (spec.flow || []).map((item, i) => (typeof item === "string" ? { n: i + 1, html: item } : { n: i + 1, ...item }));
    const problems = new Set(flow.filter((f) => f.tag === "problem").map((f) => Number(f.n))), fixes = new Set(flow.filter((f) => f.tag === "fix").map((f) => Number(f.n)));
    const warned = new Set(), warn = (text) => { if (!warned.has(text) && typeof console !== "undefined") { warned.add(text); console.warn(`GofLab.onePicture "${spec.id || spec.title || ""}": ${text}`); } };
    const figure = el("figure", `one-picture${options.panel ? " op-in-sheet" : ""}`);
    if (spec.id) figure.dataset.picture = spec.id;
    const title = options.panel
      ? `<b class="op-title">${spec.page ? `<a href="${esc(spec.page)}">${esc(spec.id || "")}</a> ` : ""}${spec.title || ""}</b>`
      : `<b class="op-title">${spec.title || "The lesson in one picture"}</b>`;
    figure.innerHTML = `<figcaption class="op-head">${title}${options.panel ? "" : `<span class="op-hint">${target ? "A number = a step of the scene. Tap it to open that step." : ""}</span><button type="button" class="op-print" data-op-print>🖨 Print</button>`}</figcaption>`;
    const used = [], seen = new Set();
    let numbers = [];
    for (const size of Object.keys(OP.sizes)) {
      const holder = el("div", `op-pic op-${size}`), drawn = opDraw(spec, size, hrefOf, problems, warn, fixes);
      holder.appendChild(drawn.svg); figure.appendChild(holder);
      if (size === "l") for (const box of drawn.layout.all) { if (box.kind && !seen.has(box.kind) && !box.plain) { seen.add(box.kind); used.push(box.kind); } numbers = numbers.concat(box.nums, (box.lines || []).filter((l) => l.n !== undefined).map((l) => l.n)); }
    }
    if (flow.length) {
      const list = el("ol", "op-flow");
      list.innerHTML = flow.map((f) => `<li${f.tag ? ` class="${esc(f.tag)}"` : ""}>${hrefOf(f.n) ? `<a class="op-n" href="${esc(hrefOf(f.n))}" title="Open step ${esc(f.n)} of the scene">${esc(f.n)}</a>` : `<span class="op-n">${esc(f.n)}</span>`}<span>${f.html || ""}</span></li>`).join("");
      figure.appendChild(list);
    }
    const names = { ...OP_KINDS, ...spec.legend }, keys = used.filter((kind) => names[kind]);
    const legend = keys.map((kind) => `<span class="op-key" style="--c: var(--${esc(kind)})"><i></i>${names[kind]}</span>`).join("");
    if (!options.panel && legend) figure.appendChild(el("div", "op-legend", legend));
    /* a number that the scene does not have is a broken link: say so (the test kit fails on console warnings) */
    if (spec.scene && samePage) Promise.resolve().then(() => { const api = SCENES[spec.scene]; if (!api) return; for (const n of [...numbers, ...flow.map((f) => f.n)]) if (Number(n) > api.count || Number(n) < 1) warn(`number ${n}: the scene "${spec.scene}" has ${api.count} steps`); });
    return { el: figure, kinds: keys, names };
  }

  /* 🖨 Print: only this figure (or this sheet) goes to the printer. printOnly marks the block and the elements around it; style.css
     (PRINT) then leaves everything else out, so the figure starts at the top of page 1 and no empty pages follow */
  function printOnly(block, on) {
    if (!block || typeof document === "undefined") return;
    document.documentElement.classList.toggle("op-printing", on); block.classList.toggle("op-print-me", on);
    for (let up = block.parentElement; up && up !== document.documentElement; up = up.parentElement) up.classList.toggle("op-print-path", on);
  }
  function opPrint(block) {
    if (!block || typeof window === "undefined" || typeof window.print !== "function") return;
    const done = () => { printOnly(block, false); window.removeEventListener("afterprint", done); };
    printOnly(block, true);
    window.addEventListener("afterprint", done);
    window.print();
    setTimeout(done, 1500);                                          /* a browser that never fires afterprint */
  }
  let opPrintWatched = false;
  function watchPrintButtons() {
    if (opPrintWatched || typeof document === "undefined") return;
    opPrintWatched = true;
    document.addEventListener("click", (event) => { const button = event.target && event.target.closest ? event.target.closest("[data-op-print]") : null; if (button) opPrint(button.closest(".op-sheet, .one-picture")); });
  }

  const opSpec = (specOrId) => (typeof specOrId === "string" ? PICTURES[specOrId] || null : specOrId);
  function onePicture(container, specOrId) {
    const spec = opSpec(specOrId);
    if (!spec) { if (typeof console !== "undefined") console.warn(`GofLab.onePicture: no picture "${specOrId}" (is its NN-MM-picture.js loaded?)`); return null; }
    const built = opFigure(spec);
    container.innerHTML = ""; container.appendChild(built.el);
    watchPrintButtons(); watchSceneLinks();
    return { el: built.el, spec };
  }
  onePicture.define = (id, spec) => { PICTURES[id] = { id, ...spec }; return PICTURES[id]; };
  onePicture.get = (id) => PICTURES[id] || null;
  /* a module's cheat sheet: several lessons' pictures as panels in a grid, one color key, one Print button */
  onePicture.sheet = (container, sheet) => {
    const specs = (sheet.pictures || []).map((p) => { const s = opSpec(p); if (!s && typeof console !== "undefined") console.warn(`GofLab.onePicture.sheet: no picture "${p}" (is its NN-MM-picture.js loaded?)`); return s; }).filter(Boolean);
    container.classList.add("op-sheet"); container.style.setProperty("--cols", Math.max(1, Number(sheet.cols) || 2));
    container.innerHTML = `<div class="op-head"><b class="op-title">${sheet.title || "Cheat sheet"}</b><span class="op-hint">${sheet.sub || "One picture per lesson. A number opens that step of the lesson's scene."}</span><button type="button" class="op-print" data-op-print>🖨 Print</button></div><div class="op-grid"></div>`;
    const grid = container.querySelector(".op-grid"), names = {}, kinds = [];
    for (const spec of specs) {
      const built = opFigure(sheet.flow === false ? { ...spec, flow: [] } : spec, { panel: true });
      grid.appendChild(built.el);
      for (const kind of built.kinds) { if (!kinds.includes(kind)) kinds.push(kind); names[kind] = names[kind] || OP_KINDS[kind] || built.names[kind]; }
    }
    if (kinds.length) container.appendChild(el("div", "op-legend", kinds.map((kind) => `<span class="op-key" style="--c: var(--${esc(kind)})"><i></i>${{ ...names, ...sheet.legend }[kind]}</span>`).join("")));
    watchPrintButtons(); watchSceneLinks();
    return { el: container, pictures: specs };
  };
  /* the layout warnings of a picture (too wide for a layout, a link that crosses a box, an unknown box id), without drawing it: needs no
     browser.  node -e 'const K = require("./assets/lab.js"); global.GofLab = K; require("./lessons/01-big-picture/01-02-picture.js");
     console.log(K.onePicture.check("01-02"))'   → [] when all three layouts are fine. (Link labels are checked when the picture is drawn) */
  onePicture.check = (specOrId) => { const spec = opSpec(specOrId), found = []; if (!spec) return [`no picture "${specOrId}"`]; for (const size of Object.keys(OP.sizes)) opLayout(spec, size, (text) => { if (!found.includes(text)) found.push(text); }); return found; };
  onePicture.printOnly = printOnly;                                   /* (block, true / false): for tests of the print layout */
  onePicture.sizes = OP.sizes;
  /* ══ end of ONE PICTURE ══ */

  /* ══ STEPPED WIDGETS: the rail + Back / Next / Replay / Reset + card that classDiagram and refactor share ══ */
  const STEPPED = {};                                     /* every class diagram and refactor view on the page, by id (scenes are found through scene.get) */
  const stripTags = (html) => String(html == null ? "" : html).replace(/<[^>]*>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const uniqueId = (wanted, fallback) => { let id = wanted || fallback, k = 2; while (STEPPED[id]) { id = `${wanted || fallback}-${k}`; k += 1; } return id; };

  /* steps: [{ title, text }] (html). show(step, index, animate) paints the picture. Returns the player's api.
     Every step's card is in the page (stacked in one grid cell), so the page below never moves when the step changes. */
  function stepBar(host, steps, show, options = {}) {
    const bar = el("div", "st-bar"), rail = el("div", "st-rail"), cards = el("div", "st-cards");
    rail.setAttribute("role", "group"); rail.setAttribute("aria-label", "Steps");
    cards.setAttribute("aria-live", "polite");
    const row = el("div", "btn-row st-buttons", '<button type="button" data-act="back">◀ Back</button><button type="button" class="primary" data-act="next">Next ▶</button>'
      + (options.play ? '<button type="button" data-act="play" title="Play every step, one after the other">▶ Play</button>' : "")
      + '<button type="button" data-act="replay" title="Play this step again">↻ Replay</button><button type="button" data-act="reset" title="Back to step 1">⟲ Reset</button>');
    const back = row.querySelector('[data-act="back"]'), next = row.querySelector('[data-act="next"]'), playButton = row.querySelector('[data-act="play"]');
    let index = 0, timer = null;
    /* ▶ Play (options.play): every step in turn, options.hold ms each; from step 1 when it starts on the last step. Any other button stops it */
    const pause = () => { if (timer) clearTimeout(timer); timer = null; if (playButton) { playButton.textContent = "▶ Play"; playButton.setAttribute("aria-pressed", "false"); } };
    const tick = () => { timer = setTimeout(() => { if (index >= steps.length - 1) { pause(); return; } go(index + 1); tick(); }, options.hold || 1500); };
    const play = () => { if (timer || steps.length < 2) return; playButton.textContent = "❚❚ Pause"; playButton.setAttribute("aria-pressed", "true"); go(index >= steps.length - 1 ? 0 : index + 1); tick(); };
    const dots = steps.map((step, i) => {
      const dot = el("button", "st-dot", String(i + 1)), name = stripTags(step.title || `Step ${i + 1}`);
      dot.type = "button"; dot.title = name; dot.setAttribute("aria-label", `Step ${i + 1}: ${name}`);
      dot.addEventListener("click", () => go(i));
      rail.append(dot);
      return dot;
    });
    const cardList = steps.map((step, i) => {
      const card = el("div", "st-card", `<span class="st-tag">Step ${i + 1} / ${steps.length}</span><h4>${step.title || ""}</h4><div class="st-text">${step.text || ""}</div>`);
      cards.append(card);
      return card;
    });
    keepCode(cards);
    function go(i, options = {}) {
      index = clamp(Math.round(Number(i) || 0), 0, steps.length - 1);
      dots.forEach((dot, k) => { dot.classList.toggle("current", k === index); dot.classList.toggle("done", k < index); if (k === index) dot.setAttribute("aria-current", "step"); else dot.removeAttribute("aria-current"); });
      cardList.forEach((card, k) => { card.classList.toggle("is-live", k === index); card.setAttribute("aria-hidden", String(k !== index)); });
      back.disabled = index === 0; next.disabled = index === steps.length - 1;
      host.dataset.step = String(index + 1);
      show(steps[index], index, options.animate !== false);
    }
    row.addEventListener("click", (event) => {
      const button = event.target.closest("[data-act]");
      if (!button) return;
      const act = button.dataset.act;
      if (act === "play") { if (timer) pause(); else play(); return; }
      pause();
      go(act === "back" ? index - 1 : act === "next" ? index + 1 : act === "reset" ? 0 : index);
    });
    rail.addEventListener("click", pause, true);
    rail.addEventListener("keydown", (event) => {          /* ← → Home End between the step dots */
      const to = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : event.key === "Home" ? 0 : event.key === "End" ? steps.length - 1 : -1;
      if (to < 0 || to > steps.length - 1) return;
      event.preventDefault(); pause(); go(to); dots[index].focus();
    });
    bar.append(rail, row); host.append(bar, cards);
    return { go, next: () => go(index + 1), back: () => go(index - 1), replay: () => go(index), reset: () => go(0), play, pause,
      get playing() { return Boolean(timer); }, get index() { return index; }, get count() { return steps.length; }, get card() { return cardList[index] || null; } };
  }

  /* ══ CLASS DIAGRAM (see CLASS DIAGRAMS in the header) ══ */
  const CD = { mem: 11.5, memChar: 7.0, name: 13.5, nameChar: 8.2, stChar: 6.8, labelChar: 6.7, line: 16, padX: 10, minW: 88, head: 30, headSt: 44, sec: 6, spacer: 60,
    wide: { gapX: 60, gapY: 66, maxChars: 40 }, compact: { gapX: 30, gapY: 62, width: 340, maxChars: 40 } };
  const CD_REL = {                                         /* UML: how each relation is drawn, and its words in the key under the picture */
    inherits: { words: "inherits (is a)", end: "triangle" },
    implements: { words: "implements", end: "triangle", dashed: true },
    composes: { words: "owns (composition)", start: "full", end: "open" },
    aggregates: { words: "has (aggregation)", start: "hollow", end: "open" },
    associates: { words: "refers to", end: "open" },
    creates: { words: "creates", end: "open", dashed: true },
    uses: { words: "uses", end: "open", dashed: true },
  };
  const cdMemberName = (sig) => { const m = /([A-Za-z_$~][\w$~]*)\s*(?:\(|:|=|$)/.exec(String(sig).replace(/^\s*[+\-#~]\s*/, "")); return m ? m[1] : String(sig).trim(); };
  /* one member's text → lines of at most max characters: cut after , ( < or a space; the next lines are indented */
  function cdWrap(text, max) {
    const out = [];
    let rest = String(text), first = true;
    while (max > 8 && rest.length > (first ? max : max - 2)) {
      const limit = first ? max : max - 2;
      let cut = -1;
      for (let i = limit; i > limit * 0.4; i -= 1) { if (", (<".includes(rest[i - 1])) { cut = i; break; } }
      if (cut < 0) cut = limit;
      out.push((first ? "" : "  ") + rest.slice(0, cut).trimEnd());
      rest = rest.slice(cut).trimStart();
      first = false;
    }
    out.push((first ? "" : "  ") + rest);
    return out;
  }
  const cdRound = (v) => Math.round(v * 10) / 10;
  /* a member is named by its name ("composite.children"); "composite.children()" names the METHOD when a field has the same name */
  const cdIsMember = (m, key) => m.name === key || (m.isMethod && `${m.name}()` === key);
  const cdLetter = (n) => (n >= 1 && n <= 26 ? String.fromCharCode(96 + n) : String(n));
  /* corner points → an SVG path with rounded corners */
  function cdPath(points, radius = 6) {
    let d = `M${cdRound(points[0][0])} ${cdRound(points[0][1])}`;
    for (let i = 1; i < points.length; i += 1) {
      const [x, y] = points[i], next = points[i + 1], [px, py] = points[i - 1];
      if (!next) { d += ` L${cdRound(x)} ${cdRound(y)}`; break; }
      const inLen = Math.hypot(x - px, y - py), outLen = Math.hypot(next[0] - x, next[1] - y), r = Math.min(radius, inLen / 2, outLen / 2);
      if (r < 0.5) { d += ` L${cdRound(x)} ${cdRound(y)}`; continue; }
      const ax = x - ((x - px) / inLen) * r, ay = y - ((y - py) / inLen) * r, bx = x + ((next[0] - x) / outLen) * r, by = y + ((next[1] - y) / outLen) * r;
      d += ` L${cdRound(ax)} ${cdRound(ay)} Q${cdRound(x)} ${cdRound(y)} ${cdRound(bx)} ${cdRound(by)}`;
    }
    return d;
  }
  /* the mark at a line's end. tip = where it touches the box, (ux, uy) = unit vector along the line TOWARDS the tip */
  function cdMark(kind, tip, ux, uy) {
    const [x, y] = tip, nx = -uy, ny = ux, p = (along, across) => `${cdRound(x - ux * along + nx * across)} ${cdRound(y - uy * along + ny * across)}`;
    if (kind === "triangle") return { d: `M${p(0, 0)} L${p(12, 6.5)} L${p(12, -6.5)} Z`, cls: "cd-hollow", trim: 12 };
    if (kind === "open") return { d: `M${p(9, 4.6)} L${p(0, 0)} L${p(9, -4.6)}`, cls: "cd-open", trim: 0 };
    return { d: `M${p(0, 0)} L${p(8, 4.6)} L${p(16, 0)} L${p(8, -4.6)} Z`, cls: kind === "full" ? "cd-full" : "cd-hollow", trim: 16 };
  }

  /* All geometry of one layout ("wide" or "compact"), from the data alone: nothing is read from the page, so it also runs in Node. */
  function cdLayout(spec, mode, warn) {
    const lay = spec.layout || {}, compactGiven = Array.isArray(spec.compact) ? { rows: spec.compact } : spec.compact || lay.compact || null;
    const o = mode === "compact" ? { ...CD.compact, ...(compactGiven || {}) } : { ...CD.wide, ...lay };
    const classes = spec.classes || [], classById = Object.fromEntries(classes.map((c) => [c.id, c]));
    const notes = [];
    classes.forEach((c) => (c.methods || []).forEach((m) => { if (m && m.note) { const key = `${c.id}.${cdMemberName(m.sig)}`; notes.push({ id: key, on: key, html: m.note }); } }));
    (spec.notes || []).forEach((n, i) => notes.push({ id: n.id || `note${i + 1}`, ...n }));
    const noteById = Object.fromEntries(notes.map((n) => [n.id, n]));
    let rows = mode === "compact" ? compactGiven && compactGiven.rows : lay.rows;
    if (!rows) {                                           /* no rows given: the wide rows (or all classes), cut into lines of 2 (compact) or 3 */
      const base = lay.rows || [classes.map((c) => c.id)], per = mode === "compact" ? 2 : 3;
      rows = base.flatMap((row) => { const out = []; for (let i = 0; i < row.length; i += per) out.push(row.slice(i, i + per)); return out; });
    }
    const isA = (r) => r.type === "inherits" || r.type === "implements";
    if (mode === "compact") {
      /* a phone: a parent with more subclasses than fit in one row gets them in SEVERAL rows, all under it. Rows of subclasses that the
         page put above their parent are moved to directly under it (in their order), so the triangle never points down */
      rows = rows.map((row) => row.slice());
      for (let pass = 0; pass < 24; pass += 1) {
        const at = (id) => rows.findIndex((row) => row.includes(id));
        const bad = (spec.relations || []).find((r) => isA(r) && at(r.from) >= 0 && at(r.to) >= 0 && at(r.from) < at(r.to));
        if (!bad) break;
        const parentRow = rows[at(bad.to)], parents = new Set(parentRow.filter(Boolean));
        const above = rows.slice(0, rows.indexOf(parentRow)).filter((row) => row.some((id) => (spec.relations || []).some((r) => isA(r) && r.from === id && parents.has(r.to))));
        rows = rows.filter((row) => !above.includes(row));
        rows.splice(rows.indexOf(parentRow) + 1, 0, ...above);
      }
    }
    const rowOf = {}, colOf = {};
    rows.forEach((row, ri) => row.forEach((id, k) => { if (id) { rowOf[id] = ri; colOf[id] = k; } }));
    const rels = (spec.relations || []).map((r, i) => ({ ...r, ...(mode === "compact" ? r.compact : null), i }));
    const labelW = (r) => (r.label ? String(r.label).length * CD.labelChar + 8 : 0);
    const pairKey = (r) => [r.from, r.to].sort().join("|"), pairCount = {};
    rels.forEach((r) => { pairCount[pairKey(r)] = (pairCount[pairKey(r)] || 0) + 1; });
    const kindOf = (r) => {                                /* how a relation is routed: decided from the rows alone */
      if (rowOf[r.from] === undefined || rowOf[r.to] === undefined || !CD_REL[r.type]) return null;
      if (r.from === r.to) return "self";
      /* a second relation between the same two classes (a Composite's "children" back to its Component): wide = around the side, as in
         the book; compact = a second line next to the first, which costs no width. route: "side" / "direct" says it yourself */
      if (r.route === "side" || (mode === "wide" && rowOf[r.from] !== rowOf[r.to] && pairCount[pairKey(r)] > 1 && !isA(r) && r.route !== "direct")) return "side";
      if (rowOf[r.from] === rowOf[r.to]) return Math.abs(colOf[r.from] - colOf[r.to]) === 1 || !rows[rowOf[r.from]].slice(Math.min(colOf[r.from], colOf[r.to]) + 1, Math.max(colOf[r.from], colOf[r.to])).some(Boolean) ? "h" : "top";
      return isA(r) && r.route !== "direct" ? "bus" : "v";
    };
    rels.forEach((r) => { r.kind = kindOf(r); if (!r.kind) warn(`classDiagram "${spec.id || ""}" (${mode}): relation ${r.i} (${r.from} → ${r.to}, ${r.type}) names a class that is not in the layout, or an unknown type`); });
    rels.forEach((r) => { if (r.kind && isA(r) && rowOf[r.from] < rowOf[r.to]) warn(`classDiagram "${spec.id || ""}" (${mode}): subclass above parent: "${r.from}" is drawn above "${r.to}" (relation ${r.i}, ${r.type}). Put the parent's row first`); });
    /* a subclass two or more rows under its parent: its line runs down a free passage between the boxes of the rows between, or down a
       gutter at the side when there is none (a row of one wide box). The gutter needs room */
    const farBus = (r) => r.kind === "bus" && rowOf[r.from] - rowOf[r.to] > 1;
    const gutterNeed = rels.some((r) => farBus(r) && (rowOf[r.from] - rowOf[r.to] > 2 || rows.slice(rowOf[r.to] + 1, rowOf[r.from]).some((row) => row.filter(Boolean).length < 2))) ? 16 : 0;
    /* room at the side for relations that run around the boxes (a Composite's "children" back to Component), and wider gaps for labels */
    const sideNeed = (r) => Math.max(22, labelW(r) + 16);
    const reserve = rels.filter((r) => r.kind === "side").reduce((sum, r) => sum + sideNeed(r) + 4, 0) + rels.filter((r) => r.kind === "self").length * 30 + gutterNeed;
    const gapOf = (ri, k) => Math.max(o.gapX, ...rels.filter((r) => r.kind === "h" && rowOf[r.from] === ri && Math.min(colOf[r.from], colOf[r.to]) <= k && Math.max(colOf[r.from], colOf[r.to]) > k).map((r) => labelW(r) + 30));

    const measure = (id, maxW) => {
      const c = classById[id], n = noteById[id];
      const limit = Math.min(o.maxChars || 1e3, maxW ? Math.max(12, Math.floor((maxW - 2 * CD.padX) / CD.memChar)) : 1e3);
      if (c) {
        const section = (list, isMethod) => (list || []).map((m) => { const member = typeof m === "string" ? { sig: m } : m; return { ...member, isMethod, name: cdMemberName(member.sig), lines: cdWrap(member.sig, limit) }; });
        const fields = section(c.fields, false), methods = section(c.methods, true), stereotype = c.stereotype ? `«${c.stereotype}»` : "";
        const longest = Math.max(0, ...[...fields, ...methods].flatMap((m) => m.lines.map((line) => line.length)));
        const w = Math.max(CD.minW, String(c.name).length * CD.nameChar + 22, stereotype.length * CD.stChar + 20, longest * CD.memChar + 2 * CD.padX);
        const head = stereotype ? CD.headSt : CD.head, height = (list) => (list.length ? 2 * CD.sec + list.reduce((sum, m) => sum + m.lines.length, 0) * CD.line : 0);
        return { type: "class", id, c, w: Math.ceil(w), h: head + height(fields) + height(methods), head, fields, methods, stereotype, kind: c.kind || (c.abstract ? "abstract" : "concrete") };
      }
      if (n) {
        const lines = String(n.text || stripTags(n.html)).split("\n").flatMap((line) => cdWrap(line, Math.min(limit, n.wrap || 34)));
        return { type: "note", id, n, lines, w: Math.ceil(Math.max(60, Math.max(...lines.map((line) => line.length)) * CD.memChar + 24)), h: lines.length * CD.line + 14 };
      }
      warn(`classDiagram "${spec.id || ""}" (${mode}): the layout names "${id}", which is no class and no note`);
      return null;
    };
    const placed = rows.map((row, ri) => {
      const gaps = row.slice(0, -1).reduce((sum, _, k) => sum + gapOf(ri, k), 0);
      if (mode !== "compact") return row.map((id) => (id ? measure(id, 0) : null));
      /* a phone: the row has o.width units. Boxes that fit keep their own width; only the widest ones give way (their members wrap) */
      const natural = row.map((id) => (id ? measure(id, 0) : null)), widths = natural.map((box) => (box ? box.w : CD.spacer));
      let budget = o.width - reserve - gaps, open = widths.map((_, k) => k), cap = Infinity;
      for (let pass = 0; pass < row.length && open.length; pass += 1) {
        cap = budget / open.length;
        const fits = open.filter((k) => widths[k] <= cap);
        if (!fits.length) break;
        fits.forEach((k) => { budget -= widths[k]; });
        open = open.filter((k) => !fits.includes(k));
        if (!open.length) cap = Infinity;
      }
      return row.map((id, k) => (id && open.includes(k) ? measure(id, Math.max(cap, CD.minW)) : natural[k]));
    });
    const cols = Math.max(1, ...placed.map((row) => row.length));
    const colW = o.grid ? Array.from({ length: cols }, (_, k) => Math.max(0, ...placed.map((row) => (row[k] ? row[k].w : 0)))) : null;
    const slotW = (row, k) => (colW ? colW[k] : row[k] ? row[k].w : CD.spacer);
    const rowW = placed.map((row, ri) => row.reduce((sum, _, k) => sum + slotW(row, k) + (k ? gapOf(ri, k - 1) : 0), 0));
    const total = Math.max(...rowW, 0);
    const rowInfo = [], boxes = {};
    let y = 0;
    placed.forEach((row, ri) => {
      const height = Math.max(0, ...row.map((b) => (b ? b.h : 0)));
      let x = (total - rowW[ri]) / 2;
      row.forEach((b, k) => {
        if (k) x += gapOf(ri, k - 1);
        if (b) { b.x = Math.round(x + (slotW(row, k) - b.w) / 2); b.y = Math.round(y + (o.align === "top" ? 0 : (height - b.h) / 2)); b.row = ri; b.col = k; b.cx = b.x + b.w / 2; b.cy = b.y + b.h / 2; boxes[b.id] = b; }
        x += slotW(row, k);
      });
      rowInfo.push({ top: y, bottom: y + height });
      y += height + o.gapY;
    });

    /* ports: where each relation leaves and enters a box. Several on one side are spread out, in the order of where they go */
    const ports = {};
    const ask = (box, side, want, key, toward = want) => { const list = ports[`${box.id}|${side}`] || (ports[`${box.id}|${side}`] = []); let port = key && list.find((p) => p.key === key); if (!port) { port = { want, key, at: want, toward }; list.push(port); } return port; };
    const routes = [], nth = {};
    for (const r of rels) {
      if (!r.kind) continue;
      const a = boxes[r.from], b = boxes[r.to], R = { r, a, b, def: CD_REL[r.type], kind: r.kind };
      const count = (nth[pairKey(r)] = (nth[pairKey(r)] || 0) + 1);
      if (R.kind === "side") {
        R.side = r.side === "left" ? "W" : r.side === "right" ? "E" : (a.cx + b.cx) / 2 >= total / 2 ? "E" : "W";
        R.pa = ask(a, R.side, a.cy); R.pb = ask(b, R.side, b.cy);
      } else if (R.kind === "top") {
        R.pa = ask(a, "N", a.cx + (b.cx > a.cx ? 12 : -12)); R.pb = ask(b, "N", b.cx + (a.cx > b.cx ? 12 : -12));
      } else if (R.kind === "h") {
        const mid = (Math.max(a.y, b.y) + Math.min(a.y + a.h, b.y + b.h)) / 2 + (count - 1) * 18 - (pairCount[pairKey(r)] - 1) * 9, east = b.cx > a.cx;
        R.pa = ask(a, east ? "E" : "W", mid); R.pb = ask(b, east ? "W" : "E", mid);
      } else if (R.kind === "bus" || R.kind === "v") {
        R.up = a.row > b.row;
        const lo = Math.max(a.x, b.x) + 14, hi = Math.min(a.x + a.w, b.x + b.w) - 14;
        if (R.kind === "bus") {
          R.far = R.up && a.row - b.row > 1;
          R.pb = ask(b, R.up ? "S" : "N", b.cx, `bus:${r.type}`, b.cx);
          R.pa = ask(a, R.up ? "N" : "S", !R.far && b.cx >= a.x + 14 && b.cx <= a.x + a.w - 14 ? b.cx : a.cx, null, b.cx);
        } else {
          const shared = lo <= hi ? clamp((a.cx + b.cx) / 2, lo, hi) : null;
          R.far = Math.abs(a.row - b.row) > 1;
          R.pa = ask(a, R.up ? "N" : "S", shared === null ? a.cx : shared, null, b.cx); R.pb = ask(b, R.up ? "S" : "N", shared === null ? b.cx : shared, null, a.cx);
        }
      }
      routes.push(R);
    }
    for (const key in ports) {
      const cut = key.lastIndexOf("|"), box = boxes[key.slice(0, cut)], side = key.slice(cut + 1), list = ports[key].slice().sort((p, q) => (Math.abs(p.want - q.want) < 14 ? (p.toward - q.toward) || (p.want - q.want) : p.want - q.want));
      const flat = side === "N" || side === "S", lo = (flat ? box.x : box.y) + 12, hi = (flat ? box.x + box.w : box.y + box.h) - 12, gap = Math.min(18, (hi - lo) / Math.max(1, list.length - 1));
      list.forEach((port, k) => { port.at = Math.max(clamp(port.want, lo, hi), k ? list[k - 1].at + gap : -1e9); });
      for (let k = list.length - 1; k >= 0; k -= 1) list[k].at = Math.min(list[k].at, hi - (list.length - 1 - k) * gap);
    }
    const edge = (box, side) => (side === "N" ? box.y : side === "S" ? box.y + box.h : side === "E" ? box.x + box.w : box.x);
    /* lanes: the horizontal runs between two rows. A bus (the shared line of one parent's subclasses) keeps the lane next to its parent */
    const busAt = {}, laneUsers = {};
    routes.forEach((R) => { if (R.kind === "bus") { busAt[`${R.up ? R.b.row : R.b.row - 1}|${R.up ? "top" : "bottom"}`] = true; if (R.up && R.a.row - R.b.row > 1) busAt[`${R.a.row - 1}|bottom`] = true; } });
    /* the trunk of a far relation: the x where its line passes the rows between. A free passage between the boxes of those rows (the gap
       between two columns), or a gutter at the side when there is none. Subclasses of one parent in one row share their trunk; two
       different relations never take the same one */
    const trunks = {}, trunkUsed = [];
    const trunkOf = (R) => {
      const bus = R.kind === "bus", key = bus ? `${R.b.id}|${R.r.type}|${R.a.row}` : `rel${R.r.i}`;
      if (trunks[key] !== undefined) return trunks[key];
      const mates = bus ? routes.filter((S) => S.kind === "bus" && S.b === R.b && S.r.type === R.r.type && S.a.row === R.a.row) : [R];
      const aim = bus ? mates.reduce((sum, S) => sum + S.a.cx, 0) / mates.length : R.pa.at;
      const fromRow = Math.min(R.a.row, R.b.row), toRow = Math.max(R.a.row, R.b.row), y1 = rowInfo[fromRow].bottom, y2 = rowInfo[toRow].top;
      const between = Object.values(boxes).filter((box) => box.row > fromRow && box.row < toRow);
      const free = (x) => !between.some((box) => x > box.x - 6 && x < box.x + box.w + 6);
      const taken = (x) => trunkUsed.some((t) => Math.abs(t.x - x) < 7 && t.y1 < y2 && y1 < t.y2);
      const options = [R.pb.at, aim];
      for (let ri = fromRow + 1; ri < toRow; ri += 1) { const inRow = between.filter((box) => box.row === ri).sort((p, q) => p.x - q.x); inRow.slice(0, -1).forEach((box, k) => { const mid = (box.x + box.w + inRow[k + 1].x) / 2; options.push(mid, mid - 8, mid + 8); }); }
      const west = Math.min(...between.map((box) => box.x)), east = Math.max(...between.map((box) => box.x + box.w));
      const cost = (x) => Math.abs(x - R.pb.at) + Math.abs(x - aim) + (taken(x) ? 1e4 : 0);
      const inner = options.filter(free).sort((p, q) => cost(p) - cost(q));
      let x;
      if (inner.length && cost(inner[0]) < 1e4) x = inner[0];
      else { const sides = [west - 12, east + 12, west - 20, east + 20, west - 28, east + 28].sort((p, q) => cost(p) - cost(q)); x = sides[0]; }
      trunkUsed.push({ x, y1, y2 });
      return (trunks[key] = x);
    };
    /* corner points without doubles and without a point in the middle of a straight run */
    const tidy = (list) => { const pts = list.filter((p, k) => !k || Math.hypot(p[0] - list[k - 1][0], p[1] - list[k - 1][1]) > 0.5); return pts.filter((p, k) => !k || k === pts.length - 1 || !((Math.abs(pts[k - 1][0] - p[0]) < 0.5 && Math.abs(pts[k + 1][0] - p[0]) < 0.5) || (Math.abs(pts[k - 1][1] - p[1]) < 0.5 && Math.abs(pts[k + 1][1] - p[1]) < 0.5))); };
    const snap = (at, trunk, box) => (Math.abs(at - trunk) < 9 && trunk > box.x + 10 && trunk < box.x + box.w - 10 ? trunk : at);
    /* lanes: a relation with a bend runs along the gap between two rows; a far one takes a lane in the gap next to each of its ends */
    const takeLane = (R, gap, name) => (laneUsers[gap] || (laneUsers[gap] = [])).push({ R, name });
    routes.forEach((R) => {
      if (R.kind !== "v") return;
      if (R.far) { takeLane(R, R.up ? R.a.row - 1 : R.a.row, "laneA"); takeLane(R, R.up ? R.b.row : R.b.row - 1, "laneB"); }
      else if (Math.abs(R.pa.at - R.pb.at) > 0.5) takeLane(R, R.up ? R.a.row - 1 : R.a.row, "lane");
    });
    for (const gapIndex in laneUsers) {
      const g = Number(gapIndex), top = rowInfo[g].bottom + (busAt[`${g}|top`] ? 34 : 16), bottom = rowInfo[g + 1].top - (busAt[`${g}|bottom`] ? 34 : 16), users = laneUsers[g];
      users.forEach((user, k) => { user.R[user.name] = top + ((bottom - top) * (k + 1)) / (users.length + 1); });
    }
    const topCount = {};
    let sideE = 0, sideW = 0;
    for (const R of routes) {
      const { a, b, r } = R;
      let points;
      if (R.kind === "self") {
        const x = a.x + a.w, y1 = a.y + Math.min(18, a.h * 0.3), y2 = Math.min(a.y + a.h - 8, y1 + 24);
        points = [[x, y1], [x + 24, y1], [x + 24, y2], [x, y2]];
      } else if (R.kind === "h") {
        const x1 = edge(a, b.cx > a.cx ? "E" : "W"), x2 = edge(b, b.cx > a.cx ? "W" : "E");
        points = Math.abs(R.pa.at - R.pb.at) < 0.5 ? [[x1, R.pa.at], [x2, R.pa.at]] : [[x1, R.pa.at], [(x1 + x2) / 2, R.pa.at], [(x1 + x2) / 2, R.pb.at], [x2, R.pb.at]];
      } else if (R.kind === "top") {
        const lane = rowInfo[a.row].top - 18 - 11 * (topCount[a.row] || 0);
        topCount[a.row] = (topCount[a.row] || 0) + 1;
        points = [[R.pa.at, a.y], [R.pa.at, lane], [R.pb.at, lane], [R.pb.at, b.y]];
      } else if (R.kind === "side") {
        const from = Math.min(a.row, b.row), to = Math.max(a.row, b.row), inRows = Object.values(boxes).filter((box) => box.row >= from && box.row <= to);
        const east = R.side === "E", base = east ? Math.max(...inRows.map((box) => box.x + box.w)) : Math.min(...inRows.map((box) => box.x));
        const offset = (east ? sideE : sideW) + sideNeed(r), x = east ? base + offset : base - offset;
        if (east) sideE = offset + 4; else sideW = offset + 4;
        points = [[edge(a, R.side), R.pa.at], [x, R.pa.at], [x, R.pb.at], [edge(b, R.side), R.pb.at]];
      } else {
        const y1 = edge(a, R.up ? "N" : "S"), y2 = edge(b, R.up ? "S" : "N");
        const lane = R.kind === "bus" ? (R.up ? rowInfo[b.row].bottom + 22 : rowInfo[b.row].top - 22) : R.lane;
        if (R.kind === "bus" && R.up && a.row - b.row > 1) {
          /* far subclass: up to the lane over its own row, along it to the trunk, up the trunk to the parent's bus */
          const trunk = trunkOf(R), near = rowInfo[a.row].top - 22, ax = snap(R.pa.at, trunk, a);
          points = tidy([[ax, y1], [ax, near], [trunk, near], [trunk, lane], [R.pb.at, lane], [R.pb.at, y2]]);
        } else if (R.kind === "v" && R.far) {
          /* any other far relation: a lane next to each end, joined by the trunk */
          const trunk = trunkOf(R), ax = snap(R.pa.at, trunk, a), bx = snap(R.pb.at, trunk, b);
          points = tidy([[ax, y1], [ax, R.laneA], [trunk, R.laneA], [trunk, R.laneB], [bx, R.laneB], [bx, y2]]);
        } else
        points = Math.abs(R.pa.at - R.pb.at) < 0.5 ? [[R.pa.at, y1], [R.pb.at, y2]] : [[R.pa.at, y1], [R.pa.at, lane], [R.pb.at, lane], [R.pb.at, y2]];
      }
      R.points = points;
      /* marks: a diamond at the owner (from), a triangle or an open arrow at the target (to); the line is cut back under a closed mark */
      const unit = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
      const last = points.length - 1, uEnd = unit(points[last - 1], points[last]), uStart = unit(points[1], points[0]);
      R.marks = [];
      const line = points.map((p) => p.slice());
      if (R.def.end) { const mark = cdMark(R.def.end, points[last], uEnd[0], uEnd[1]); R.marks.push(mark); line[last] = [points[last][0] - uEnd[0] * mark.trim, points[last][1] - uEnd[1] * mark.trim]; }
      if (R.def.start) { const mark = cdMark(R.def.start, points[0], uStart[0], uStart[1]); R.marks.push(mark); line[0] = [points[0][0] - uStart[0] * mark.trim, points[0][1] - uStart[1] * mark.trim]; }
      R.reverse = R.kind === "bus";                       /* a bus is drawn from the parent, so the dashes of its shared part lie on each other */
      R.d = cdPath(R.reverse ? line.slice().reverse() : line);
      /* the label sits on the longest run (a side route: over the run that enters the target) */
      if (r.label) {
        let best = 0, bestLen = -1;
        for (let i = 0; i < last; i += 1) { const len = Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]); if (len > bestLen + 0.5) { best = i; bestLen = len; } }
        if (R.kind === "side") best = last - 1;
        if (R.far) {                                         /* a far relation: its label lies along a lane, not along the trunk between two boxes */
          let flatBest = -1, flatLen = 12;
          for (let i = 0; i < last; i += 1) { const len = Math.abs(points[i + 1][0] - points[i][0]); if (Math.abs(points[i + 1][1] - points[i][1]) < 0.5 && len > flatLen) { flatBest = i; flatLen = len; } }
          if (flatBest >= 0) best = flatBest;
        }
        const p = points[best], q = points[best + 1], flat = Math.abs(p[1] - q[1]) < 0.5, w = labelW(r), at = r.labelAt === undefined ? 0.5 : r.labelAt;
        const mx = p[0] + (q[0] - p[0]) * at, my = p[1] + (q[1] - p[1]) * at, off = r.labelOffset || [0, 0];
        const side = r.labelSide || (flat ? "above" : "right");
        const lx = (side === "right" ? mx + 7 + w / 2 : side === "left" ? mx - 7 - w / 2 : mx) + off[0], ly = (side === "above" ? my - 10 : side === "below" ? my + 12 : my) + off[1];
        R.label = { text: String(r.label), x: lx, y: ly, w, rect: { x: lx - w / 2, y: ly - 8, w, h: 15 } };
      }
      if (r.many) {
        const flat = Math.abs(uEnd[1]) < 0.5, tip = points[last], text = r.many === true ? "*" : String(r.many);
        R.many = { text, x: tip[0] - uEnd[0] * 15 + (flat ? 0 : 9 + text.length * 3), y: tip[1] - uEnd[1] * 15 + (flat ? 15 : 5) };
      }
    }
    /* notes: a dashed line from the note to the member (or the class) it explains. A note that is in no row gets a number instead */
    const marks = [];
    let number = 0;
    notes.forEach((n) => {
      const [classId, member] = String(n.on || "").split("."), target = boxes[classId];
      if (!target || target.type !== "class") { warn(`classDiagram "${spec.id || ""}" (${mode}): note "${n.id}" is on "${n.on}", which is not in the layout`); return; }
      let ay = target.y + target.head / 2;
      if (member) {
        let line = target.y + target.head, found = false;
        for (const list of [target.fields, target.methods]) {
          if (!list.length) continue;
          line += CD.sec;
          for (const m of list) { if (cdIsMember(m, member) && !found) { ay = line + CD.line / 2; found = true; } line += m.lines.length * CD.line; }
          line += CD.sec;
        }
        if (!found) warn(`classDiagram "${spec.id || ""}" (${mode}): note "${n.id}" is on "${n.on}", but ${classId} has no member "${member}"`);
      }
      const box = boxes[n.id];
      if (box && box.type === "note") {
        /* a note beside its class: the line leaves the box's edge at the member. A note under / over it: straight down / up from the box */
        const beside = box.x >= target.x + target.w || box.x + box.w <= target.x;
        if (beside) {
          const ax = box.cx < target.x ? target.x : target.x + target.w;
          marks.push({ id: n.id, classId, x: ax, y: ay, line: [[ax, ay], [clamp(ax, box.x, box.x + box.w), clamp(ay, box.y, box.y + box.h)]] });
        } else {
          const below = box.cy > target.cy, ax = clamp(box.cx, target.x + 12, target.x + target.w - 12), edgeY = below ? target.y + target.h : target.y;
          marks.push({ id: n.id, classId, x: ax, y: edgeY, line: [[ax, edgeY], [clamp(ax, box.x + 4, box.x + box.w - 12), below ? box.y : box.y + box.h]] });
        }
      } else {                                             /* the number sits on the box's right edge, or on the left one when a relation starts or ends there */
        const busy = (side) => (ports[`${target.id}|${side}`] || []).some((port) => Math.abs(port.at - ay) < 16) || routes.some((R) => R.kind === "self" && R.a === target && side === "E");
        number += 1;
        /* member notes are lettered ⓐ ⓑ … (role callouts own the numbers ① ② …); noteMarks: "numbers" on the spec = 1 2 … as before */
        marks.push({ id: n.id, classId, x: busy("E") && !busy("W") ? target.x - 3 : target.x + target.w + 3, y: ay, number, mark: spec.noteMarks === "numbers" ? String(number) : cdLetter(number), html: n.html || esc(n.text || "") });
      }
    });

    /* callouts: a numbered, filled circle on a class (its top-left corner) or on one member (the box's left edge at that line; the
       right edge when a relation starts or ends there). The numbers match the page's roles list (ol.cd-roles) */
    const calls = [];
    (spec.callouts || []).forEach((call) => {
      const [classId, member] = String(call.on || "").split("."), target = boxes[classId];
      if (!target || target.type !== "class") { warn(`classDiagram "${spec.id || ""}" (${mode}): callout ${call.n} is on "${call.on}", which is not in the layout`); return; }
      let x = target.x - 3, y = target.y - 3;              /* on the corner, outside the name's line: a short class name stays readable */
      if (member) {
        let line = target.y + target.head, ay = null;
        for (const list of [target.fields, target.methods]) {
          if (!list.length) continue;
          line += CD.sec;
          for (const m of list) { if (cdIsMember(m, member) && ay === null) ay = line + CD.line / 2; line += m.lines.length * CD.line; }
          line += CD.sec;
        }
        if (ay === null) { warn(`classDiagram "${spec.id || ""}" (${mode}): callout ${call.n} is on "${call.on}", but ${classId} has no member "${member}"`); return; }
        const busy = (side) => (ports[`${target.id}|${side}`] || []).some((port) => Math.abs(port.at - ay) < 18) || (side === "E" && (routes.some((R) => R.kind === "self" && R.a === target) || marks.some((m) => m.number && m.classId === classId && Math.abs(m.y - ay) < 18 && m.x > target.cx)));
        const west = target.x - 2, east = target.x + target.w + 2, near = (cx) => calls.some((other) => Math.hypot(other.x - cx, other.y - ay) < 20);
        x = busy("W") && !busy("E") ? east : west; y = ay;
        /* callouts on two members next to each other (one line apart): the second one takes the box's other edge */
        if (near(x)) { const other = x === west ? east : west; if (!near(other) && !busy(other === west ? "W" : "E")) x = other; }
      }
      calls.push({ n: call.n, on: String(call.on), classId, member: member || null, x, y, kind: target.kind });
    });

    /* what is wrong with this layout, from the geometry alone */
    const hit = (p, q, pad = 2) => p.x + pad < q.x + q.w && q.x + pad < p.x + p.w && p.y + pad < q.y + q.h && q.y + pad < p.y + p.h;
    const all = Object.values(boxes), label = (R) => `relation ${R.r.i} (${R.r.from} → ${R.r.to})`;
    /* frames: a package / family box BEHIND its classes ("one factory creates this row"), its label on a tab over the top-left corner */
    const frames = (spec.frames || []).map((f, k) => {
      const fid = f.id || `frame${k + 1}`, members = (f.classes || []).map((cid) => boxes[cid]).filter(Boolean);
      if (!members.length || members.length !== (f.classes || []).length) warn(`classDiagram "${spec.id || ""}" (${mode}): frame "${fid}" names a class that is not in the layout (or has no classes)`);
      if (!members.length) return null;
      const pad = 9, text = String((mode === "compact" && f.compact && f.compact.label) || f.label || ""), x1 = Math.min(...members.map((b) => b.x)) - pad, y1 = Math.min(...members.map((b) => b.y)) - pad - (text ? 14 : 0), x2 = Math.max(...members.map((b) => b.x + b.w)) + pad, y2 = Math.max(...members.map((b) => b.y + b.h)) + pad;
      const frame = { id: fid, f, kind: f.kind || "plumbing", classes: members.map((b) => b.id), x: x1, y: y1, w: x2 - x1, h: y2 - y1, label: text, labelW: text ? Math.ceil(text.length * CD.labelChar + 14) : 0 };
      all.forEach((box) => { if (!members.includes(box) && hit(frame, box, 1)) warn(`classDiagram "${spec.id || ""}" (${mode}): the frame "${fid}" reaches over "${box.id}", which is not in it: put its classes next to each other in the rows`); });
      if (frame.labelW > frame.w - 12) warn(`classDiagram "${spec.id || ""}" (${mode}): the label “${text}” is wider than its frame "${fid}": a shorter label${mode === "compact" ? " (compact: { label })" : ""}`);
      return frame;
    }).filter(Boolean);
    frames.forEach((frame) => {
      const tab = { x: frame.x + 10, y: frame.y - 9, w: frame.labelW, h: 18 };
      if (!frame.label) return;
      routes.forEach((R) => { if (R.label && hit(tab, R.label.rect, 1)) warn(`classDiagram "${spec.id || ""}" (${mode}): the frame label “${frame.label}” lies on the label “${R.label.text}”`); });
      all.forEach((box) => { if (hit(tab, box, 1)) warn(`classDiagram "${spec.id || ""}" (${mode}): the frame label “${frame.label}” lies on "${box.id}": more gapY`); });
    });
    for (const R of routes) {
      for (let i = 0; i < R.points.length - 1; i += 1) {
        const p = R.points[i], q = R.points[i + 1], seg = { x: Math.min(p[0], q[0]) - 0.5, y: Math.min(p[1], q[1]) - 0.5, w: Math.abs(p[0] - q[0]) + 1, h: Math.abs(p[1] - q[1]) + 1 };
        all.forEach((box) => { if (box !== R.a && box !== R.b && hit(seg, box)) warn(`classDiagram "${spec.id || ""}" (${mode}): ${label(R)} runs through "${box.id}": change the rows, or give the relation route: "side"`); });
      }
      if (R.label) {
        all.forEach((box) => { if (hit(R.label.rect, box, 1)) warn(`classDiagram "${spec.id || ""}" (${mode}): the label “${R.label.text}” of ${label(R)} lies on "${box.id}": labelOffset / labelSide, or a shorter label`); });
        routes.forEach((S) => { if (S !== R && S.r.i > R.r.i && S.label && hit(R.label.rect, S.label.rect, 1)) warn(`classDiagram "${spec.id || ""}" (${mode}): the labels “${R.label.text}” and “${S.label.text}” lie on each other`); });
      }
    }
    calls.forEach((call, k) => {
      const rect = { x: call.x - 10, y: call.y - 10, w: 20, h: 20 }, name = `classDiagram "${spec.id || ""}" (${mode}): callout ${call.n} (on ${call.on})`;
      all.forEach((box) => { if (box.id !== call.classId && hit(rect, box, 1)) warn(`${name} lies on "${box.id}"`); });
      routes.forEach((R) => { if (R.label && hit(rect, R.label.rect, 1)) warn(`${name} lies on the label “${R.label.text}”`); });
      marks.forEach((m) => { if (m.number && Math.hypot(m.x - call.x, m.y - call.y) < 19) warn(`${name} lies on the note mark of ${m.id}`); });
      calls.slice(k + 1).forEach((other) => { if (Math.hypot(other.x - call.x, other.y - call.y) < 20) warn(`${name} lies on callout ${other.n}`); });
    });
    /* two relations drawn on top of each other: a stretch of one line lies on a stretch of another (same direction, less than 4 units
       apart, more than 6 units long). The subclasses of one parent share their bus on purpose */
    const segments = (R) => R.points.slice(0, -1).map((p, k) => ({ p, q: R.points[k + 1] }));
    const sameBus = (R, S) => R.kind === "bus" && S.kind === "bus" && R.b === S.b && R.r.type === S.r.type;
    routes.forEach((R, ri) => routes.slice(ri + 1).forEach((S) => {
      if (sameBus(R, S)) return;
      const lying = segments(R).some(({ p, q }) => segments(S).some(({ p: u, q: v }) => {
        const flat = Math.abs(p[1] - q[1]) < 0.5, flat2 = Math.abs(u[1] - v[1]) < 0.5, upright = Math.abs(p[0] - q[0]) < 0.5, upright2 = Math.abs(u[0] - v[0]) < 0.5;
        if (flat && flat2 && Math.abs(p[1] - u[1]) < 4) return Math.min(Math.max(p[0], q[0]), Math.max(u[0], v[0])) - Math.max(Math.min(p[0], q[0]), Math.min(u[0], v[0])) > 6;
        if (upright && upright2 && Math.abs(p[0] - u[0]) < 4) return Math.min(Math.max(p[1], q[1]), Math.max(u[1], v[1])) - Math.max(Math.min(p[1], q[1]), Math.min(u[1], v[1])) > 6;
        return false;
      }));
      if (lying) warn(`classDiagram "${spec.id || ""}" (${mode}): ${label(R)} is drawn on top of ${label(S)} (line on line): change the rows, or give one of them side / route`);
    }));
    /* the picture's edges: everything drawn, plus a margin */
    let x1 = 0, y1 = 0, x2 = total, y2 = Math.max(0, y - o.gapY);
    const grow = (x, yy, pad = 0) => { x1 = Math.min(x1, x - pad); y1 = Math.min(y1, yy - pad); x2 = Math.max(x2, x + pad); y2 = Math.max(y2, yy + pad); };
    routes.forEach((R) => { R.points.forEach((p) => grow(p[0], p[1], 8)); if (R.label) { grow(R.label.rect.x, R.label.rect.y); grow(R.label.rect.x + R.label.rect.w, R.label.rect.y + R.label.rect.h); } if (R.many) grow(R.many.x, R.many.y, 9); });
    marks.forEach((m) => grow(m.x, m.y, 11));
    calls.forEach((call) => grow(call.x, call.y, 12));
    frames.forEach((frame) => { grow(frame.x, frame.y - (frame.label ? 10 : 0), 2); grow(frame.x + frame.w, frame.y + frame.h, 2); });
    const margin = mode === "compact" ? 6 : 10, view = { x: Math.floor(x1 - margin), y: Math.floor(y1 - 10), w: Math.ceil(x2 - x1 + 2 * margin), h: Math.ceil(y2 - y1 + 20) };
    if (mode === "compact" && view.w > o.width + 14) warn(`classDiagram "${spec.id || ""}" (compact): the picture is ${view.w} units wide, a phone shows ${o.width}: it will scroll sideways. Fewer classes per row in compact, shorter names or labels`);
    return { mode, boxes, routes, marks, calls, frames, view, notes };
  }

  function classDiagram(container, spec) {
    const problems = [], warn = (text) => { if (!problems.includes(text)) { problems.push(text); if (typeof console !== "undefined") console.warn(text); } };
    const id = uniqueId(spec.id || container.id, "class-diagram");
    const layouts = { wide: cdLayout({ ...spec, id }, "wide", warn), compact: cdLayout({ ...spec, id }, "compact", warn) };
    const steps = spec.steps || [], relations = spec.relations || [];
    container.classList.add("cd");
    container.innerHTML = "";
    const stage = el("div", "cd-stage"), root = svg("svg", { class: "cd-svg", role: "img", "aria-label": spec.label || `Class diagram: ${(spec.classes || []).map((c) => c.name).join(", ")}` }, stage);
    container.append(stage);
    /* the key: only the relation types this picture uses, each drawn exactly as in the picture */
    const used = Object.keys(CD_REL).filter((type) => relations.some((r) => r.type === type));
    if (used.length && spec.legend !== false) {
      const key = el("div", "cd-key");
      used.forEach((type) => {
        const def = CD_REL[type], item = el("span", "cd-key-item"), pic = svg("svg", { class: "cd-key-pic", viewBox: "0 0 50 16", width: 50, height: 16, "aria-hidden": "true" }, item);
        const end = def.end ? cdMark(def.end, [48, 8], 1, 0) : null, start = def.start ? cdMark(def.start, [2, 8], -1, 0) : null;
        svg("path", { class: `cd-line${def.dashed ? " cd-dashed" : ""}`, d: `M${2 + (start ? start.trim : 0)} 8 L${48 - (end ? end.trim : 0)} 8` }, pic);
        [start, end].forEach((mark) => { if (mark) svg("path", { class: mark.cls, d: mark.d }, pic); });
        item.append(el("span", "", (spec.legend && spec.legend[type]) || def.words));
        key.append(item);
      });
      container.append(key);
    }
    const hasRoles = (spec.classes || []).some((c) => c.role);
    const pickLine = hasRoles ? el("p", "cd-role", '<span class="muted">Tap a class to see its role.</span>') : null;
    if (pickLine) { pickLine.setAttribute("aria-live", "polite"); container.append(pickLine); }
    const noteList = el("ol", "cd-notes");
    container.append(noteList);

    let model = null, picked = null, current = null;
    const phone = typeof matchMedia !== "undefined" ? matchMedia("(max-width: 520px)") : null;
    const wanted = () => { const room = stage.clientWidth; return spec.wide === false || (room ? layouts.wide.view.w > room - 8 : phone && phone.matches) ? "compact" : "wide"; };
    /* a step, callout or note that names something the diagram does not have lights nothing: say so (once, at build time) */
    {
      const boxOf = (cid) => layouts.wide.boxes[cid] || layouts.compact.boxes[cid], others = new Set([...(spec.frames || []).map((f, k) => f.id || `frame${k + 1}`), ...layouts.wide.notes.map((n) => n.id)]);
      steps.forEach((step, k) => {
        (step.highlight || []).forEach((key) => {
          const [cid, member] = String(key).split("."), box = boxOf(cid);
          if (others.has(String(key))) return;
          if (!box || box.type !== "class") { if (!others.has(cid)) warn(`classDiagram "${id}": step ${k + 1} highlights "${key}", but the layout has no class, note or frame "${cid}"`); return; }
          if (member && ![...box.fields, ...box.methods].some((m) => cdIsMember(m, member))) warn(`classDiagram "${id}": step ${k + 1} highlights "${key}", but ${cid} has no member "${member}" (its members: ${[...box.fields, ...box.methods].map((m) => m.name).join(", ") || "none"})`);
        });
        (step.relations || []).forEach((i) => { if (!relations[i]) warn(`classDiagram "${id}": step ${k + 1} lights relation ${i}, but the diagram has relations 0 to ${relations.length - 1}`); });
        (step.notes || []).forEach((nid) => { if (!layouts.wide.notes.some((n) => n.id === nid)) warn(`classDiagram "${id}": step ${k + 1} lights the note "${nid}", which the diagram does not have`); });
      });
    }

    function draw(mode) {
      model = layouts[mode];
      /* the wide layout does not fit a desktop-width box: the page silently shows the phone layout. Say so (wide: false = on purpose) */
      if (mode === "compact" && spec.wide !== false && !spec.mini && stage.clientWidth >= 600) warn(`classDiagram "${id}" (compact): shown at desktop width: the wide layout is ${layouts.wide.view.w} px wide, its box has ${stage.clientWidth}. Fewer classes per row in layout.rows, a smaller gapX, shorter members (or wide: false if the phone layout is what you want)`);
      container.dataset.layout = mode;
      root.innerHTML = "";
      const v = model.view;
      setAttrs(root, { viewBox: `${v.x} ${v.y} ${v.w} ${v.h}` });
      root.style.width = mode === "wide" ? `min(100%, ${Math.round(v.w * 1.3)}px)` : `${v.w}px`;     /* room to spare: up to 130%. Never smaller than 1 : 1 */
      root.style.minWidth = `${v.w}px`;
      const frameLayer = svg("g", { class: "cd-frames" }, root), relLayer = svg("g", { class: "cd-rels" }, root), boxLayer = svg("g", { class: "cd-boxes" }, root), topLayer = svg("g", { class: "cd-top" }, root);
      for (const frame of model.frames) {
        const g = svg("g", { class: `cd-frame c-${toneOf(frame.kind)}`, "data-id": frame.id, "data-classes": frame.classes.join(" ") }, frameLayer);
        svg("rect", { class: "cd-frame-box", x: frame.x, y: frame.y, width: frame.w, height: frame.h, rx: 12 }, g);
        if (frame.label) { svg("rect", { class: "cd-frame-tab", x: frame.x + 10, y: frame.y - 9, width: frame.labelW, height: 18, rx: 9 }, g); svg("text", { class: "cd-frame-label", x: frame.x + 10 + frame.labelW / 2, y: frame.y + 4, "text-anchor": "middle" }, g).textContent = frame.label; }
      }
      for (const R of model.routes) {
        const g = svg("g", { class: `cd-rel cd-${R.r.type}`, "data-rel": R.r.i }, relLayer);
        const line = svg("path", { class: `cd-line${R.def.dashed ? " cd-dashed" : ""}${R.reverse ? " cd-rev" : ""}`, d: R.d }, g);
        if (!R.def.dashed) line.setAttribute("pathLength", "1");
        R.marks.forEach((mark) => svg("path", { class: `cd-mark ${mark.cls}`, d: mark.d }, g));
        if (R.label) svg("text", { class: "cd-label", x: cdRound(R.label.x), y: cdRound(R.label.y + 4), "text-anchor": "middle" }, g).textContent = R.label.text;
        if (R.many) svg("text", { class: "cd-many", x: cdRound(R.many.x), y: cdRound(R.many.y), "text-anchor": "middle" }, g).textContent = R.many.text;
      }
      for (const box of Object.values(model.boxes)) {
        if (box.type === "note") {
          const g = svg("g", { class: "cd-note", "data-id": box.id }, boxLayer), ear = 9, { x, y, w, h } = box;
          svg("path", { class: "cd-note-box", d: `M${x} ${y} H${x + w - ear} L${x + w} ${y + ear} V${y + h} H${x} Z` }, g);
          svg("path", { class: "cd-note-ear", d: `M${x + w - ear} ${y} V${y + ear} H${x + w}` }, g);
          box.lines.forEach((text, k) => { svg("text", { class: "cd-note-text", x: x + 10, y: y + 7 + CD.line * k + 12, "xml:space": "preserve" }, g).textContent = text; });
          continue;
        }
        const { x, y, w, h, c } = box;
        const g = svg("g", { class: `cd-class c-${box.kind}${c.abstract ? " cd-abstract" : ""}${c.external ? " cd-external" : ""}`, "data-id": box.id, tabindex: "0", role: "button", "aria-label": `${c.abstract ? "abstract " : ""}${c.stereotype ? c.stereotype + " " : "class "}${c.name}${c.external ? " (not in our code)" : ""}` }, boxLayer);
        svg("rect", { class: "cd-ring", x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: 11 }, g);
        svg("rect", { class: "cd-box", x, y, width: w, height: h, rx: 7 }, g);
        const flatHead = h - box.head < 1;
        svg("path", { class: "cd-head", d: flatHead ? `M${x + 7} ${y} H${x + w - 7} Q${x + w} ${y} ${x + w} ${y + 7} V${y + h - 7} Q${x + w} ${y + h} ${x + w - 7} ${y + h} H${x + 7} Q${x} ${y + h} ${x} ${y + h - 7} V${y + 7} Q${x} ${y} ${x + 7} ${y} Z`
          : `M${x} ${y + box.head} V${y + 7} Q${x} ${y} ${x + 7} ${y} H${x + w - 7} Q${x + w} ${y} ${x + w} ${y + 7} V${y + box.head} Z` }, g);
        if (box.stereotype) svg("text", { class: "cd-st", x: x + w / 2, y: y + 17, "text-anchor": "middle" }, g).textContent = box.stereotype;
        svg("text", { class: "cd-name", x: x + w / 2, y: y + box.head - (box.stereotype ? 9 : 10), "text-anchor": "middle" }, g).textContent = c.name;
        let line = y + box.head;
        for (const list of [box.fields, box.methods]) {
          if (!list.length) continue;
          svg("path", { class: "cd-div", d: `M${x} ${line} H${x + w}` }, g);
          line += CD.sec;
          for (const m of list) {
            const mg = svg("g", { class: `cd-mem${m.abstract ? " cd-mem-abstract" : ""}${m.static ? " cd-mem-static" : ""}`, "data-key": `${box.id}.${m.name}`, "data-kind": m.isMethod ? "method" : "field" }, g);
            svg("rect", { class: "cd-mem-bg", x: x + 3, y: line - 1, width: w - 6, height: m.lines.length * CD.line + 2, rx: 4 }, mg);
            m.lines.forEach((text, k) => { svg("text", { class: "cd-mem-text", x: x + CD.padX, y: line + CD.line * k + 12, "xml:space": "preserve" }, mg).textContent = text; });
            line += m.lines.length * CD.line;
          }
          line += CD.sec;
        }
      }
      for (const mark of model.marks) {
        const g = svg("g", { class: "cd-notemark", "data-id": mark.id, "data-class": mark.classId }, topLayer);
        if (mark.line) { svg("path", { class: "cd-note-line", d: `M${cdRound(mark.line[0][0])} ${cdRound(mark.line[0][1])} L${cdRound(mark.line[1][0])} ${cdRound(mark.line[1][1])}` }, g); svg("circle", { class: "cd-note-dot", cx: mark.x, cy: mark.y, r: 3.2 }, g); }
        else { svg("circle", { class: "cd-num", cx: mark.x, cy: mark.y, r: 8.5 }, g); svg("text", { class: "cd-num-text", x: mark.x, y: mark.y + 4, "text-anchor": "middle" }, g).textContent = mark.mark; }
      }
      for (const call of model.calls) {
        const g = svg("g", { class: `cd-call c-${call.kind}`, "data-n": call.n, "data-class": call.classId, "data-on": call.on }, topLayer);
        svg("circle", { class: "cd-call-dot", cx: cdRound(call.x), cy: cdRound(call.y), r: 9.5 }, g);
        svg("text", { class: "cd-call-text", x: cdRound(call.x), y: cdRound(call.y + 4), "text-anchor": "middle" }, g).textContent = String(call.n);
      }
      const numbered = model.marks.filter((mark) => mark.number);
      noteList.hidden = !numbered.length;
      noteList.innerHTML = numbered.map((mark) => `<li data-id="${esc(mark.id)}"><span class="cd-num-chip">${mark.mark}</span><span><code class="nb">${esc(mark.id)}</code> ${mark.html}</span></li>`).join("");
      paint(current, false);
      pick(picked, true);
    }

    /* a step lights its classes / members (highlight) and relations; everything else is dimmed. No step = everything lit */
    function paint(step, animate) {
      current = step || null;
      const lit = new Set((step && step.highlight) || []), litClasses = new Set([...lit].map((key) => String(key).split(".")[0]));
      const litRels = step && step.relations ? new Set(step.relations) : new Set(relations.map((r, i) => (litClasses.has(r.from) && litClasses.has(r.to) ? i : -1)));
      const litNotes = new Set((step && step.notes) || []);
      const focus = Boolean(step && (lit.size || (step.relations && step.relations.length)));
      container.classList.toggle("has-focus", focus);
      root.querySelectorAll(".cd-class").forEach((g) => g.classList.toggle("is-lit", focus && litClasses.has(g.dataset.id)));
      root.querySelectorAll(".cd-mem").forEach((g) => g.classList.toggle("is-lit", focus && (lit.has(g.dataset.key) || (g.dataset.kind === "method" && lit.has(`${g.dataset.key}()`)))));
      root.querySelectorAll(".cd-frame").forEach((g) => g.classList.toggle("is-lit", focus && (lit.has(g.dataset.id) || g.dataset.classes.split(" ").some((cid) => litClasses.has(cid)))));
      root.querySelectorAll(".cd-rel").forEach((g) => g.classList.toggle("is-lit", focus && litRels.has(Number(g.dataset.rel))));
      root.querySelectorAll(".cd-call").forEach((g) => g.classList.toggle("is-lit", focus && (lit.has(g.dataset.on) || litClasses.has(g.dataset.class))));
      root.querySelectorAll(".cd-note, .cd-notemark").forEach((g) => g.classList.toggle("is-lit", focus && (litNotes.has(g.dataset.id) || lit.has(g.dataset.id) || (g.dataset.class ? litClasses.has(g.dataset.class) : litClasses.has(String(g.dataset.id).split(".")[0])))));
      container.classList.remove("cd-play");
      if (animate && focus && !reducedMotion()) { void container.offsetWidth; container.classList.add("cd-play"); }
    }

    /* the learner's own pick: a white outline, and the class's role under the picture */
    function pick(classId, quiet) {
      picked = classId || null;
      root.querySelectorAll(".cd-class").forEach((g) => { const on = g.dataset.id === picked; g.classList.toggle("is-picked", on); g.setAttribute("aria-pressed", String(on)); });
      const c = (spec.classes || []).find((item) => item.id === picked);
      if (pickLine && !quiet) pickLine.innerHTML = c ? `<b class="s-${esc(c.kind || (c.abstract ? "abstract" : "concrete"))}">${esc(c.name)}</b> ${c.role || ""}` : '<span class="muted">Tap a class to see its role.</span>';
      if (pickLine && !quiet) keepCode(pickLine);
      roleItems.forEach((item) => item.li.classList.toggle("is-on", item.classId === picked));
    }
    /* the page's roles list: <ol class="cd-roles" data-for="<this diagram's id>"> with one <li> per callout (in the callouts' order, or
       <li data-n="3">). Hover / focus an entry = its class gets a ring; tap = pick the class. Hover / pick a class = its entries light up */
    const roleItems = [];
    const called = (classId, on) => { root.querySelectorAll(".cd-class").forEach((g) => g.classList.toggle("is-called", on && g.dataset.id === classId)); roleItems.forEach((item) => item.li.classList.toggle("is-hover", on && item.classId === classId)); };
    function roles(list) {
      if (!list || list.dataset.cdWired) return;
      list.dataset.cdWired = id;
      [...list.children].filter((li) => li.tagName === "LI").forEach((li, k) => {
        const n = li.dataset.n || String(k + 1), call = (spec.callouts || []).find((c) => String(c.n) === n);
        if (!call) { warn(`classDiagram "${id}": the roles list has entry ${n}, but the diagram has no callout ${n}`); return; }
        const classId = String(call.on).split(".")[0], c = (spec.classes || []).find((item) => item.id === classId) || {};
        li.classList.add(`c-${c.kind || (c.abstract ? "abstract" : "concrete")}`);
        if (!li.querySelector(".cd-call-chip")) { const body = el("div", "cd-role-body"); body.append(...li.childNodes); li.append(el("span", "cd-call-chip", esc(n)), body); }
        li.tabIndex = 0; li.setAttribute("role", "button"); li.setAttribute("aria-label", `${n}: ${c.name || classId}. Show it in the diagram`);
        li.addEventListener("mouseenter", () => called(classId, true)); li.addEventListener("mouseleave", () => called(classId, false));
        li.addEventListener("focus", () => called(classId, true)); li.addEventListener("blur", () => called(classId, false));
        li.addEventListener("click", (event) => { if (event.target.closest("a")) return; pick(classId === picked ? null : classId); });
        li.addEventListener("keydown", (event) => { if (event.key !== "Enter" && event.key !== " ") return; event.preventDefault(); pick(classId === picked ? null : classId); });
        roleItems.push({ li, n, classId });
      });
      keepCode(list);
    }
    root.addEventListener("mouseover", (event) => { const g = event.target.closest(".cd-class"); if (g) called(g.dataset.id, true); });
    root.addEventListener("mouseout", (event) => { const g = event.target.closest(".cd-class"); if (g) called(g.dataset.id, false); });
    const onPick = (event) => { const g = event.target.closest(".cd-class"); if (!g) return; if (event.type === "keydown") { if (event.key !== "Enter" && event.key !== " ") return; event.preventDefault(); } pick(g.dataset.id === picked ? null : g.dataset.id); };
    root.addEventListener("click", onPick);
    root.addEventListener("keydown", onPick);

    const bar = steps.length ? stepBar(container, steps, (step, index, animate) => { paint(step, animate); if (spec.onStep) spec.onStep(step, index, api); }) : null;
    /* tests: what the page shows wrong right now (text wider than its box, text smaller than 11 px, the layout's own warnings) */
    function check() {
      const found = problems.filter((text) => text.includes(`(${model.mode})`));
      const box = root.getBoundingClientRect();
      if (!box.width) return found;
      const scale = box.width / model.view.w;
      if (scale * 11 < 10.95) found.push(`classDiagram "${id}" (${model.mode}): drawn at ${Math.round(scale * 100)}%: 11 px text is ${(scale * 11).toFixed(1)} px`);
      root.querySelectorAll(".cd-class").forEach((g) => {
        const frame = g.querySelector(".cd-box").getBBox();
        g.querySelectorAll("text").forEach((text) => { const t = text.getBBox(); if (t.x < frame.x + 2 || t.x + t.width > frame.x + frame.width - 2) found.push(`classDiagram "${id}" (${model.mode}): “${text.textContent.trim()}” is wider than the box of ${g.dataset.id}`); });
      });
      root.querySelectorAll(".cd-note").forEach((g) => { const frame = g.querySelector(".cd-note-box").getBBox(); g.querySelectorAll("text").forEach((text) => { const t = text.getBBox(); if (t.x + t.width > frame.x + frame.width - 2) found.push(`classDiagram "${id}" (${model.mode}): the note line “${text.textContent.trim()}” is wider than its note`); }); });
      root.querySelectorAll(".cd-call").forEach((g) => {                    /* a callout must not cover a name or a member's text */
        const dot = g.querySelector(".cd-call-dot").getBoundingClientRect();
        root.querySelectorAll(".cd-name, .cd-st, .cd-mem-text, .cd-label, .cd-many, .cd-note-text").forEach((text) => { const t = text.getBoundingClientRect(); if (Math.min(dot.right, t.right) - Math.max(dot.left, t.left) > 2 && Math.min(dot.bottom, t.bottom) - Math.max(dot.top, t.top) > 2) found.push(`classDiagram "${id}" (${model.mode}): callout ${g.dataset.n} covers “${text.textContent.trim()}”`); });
      });
      const texts = [...root.querySelectorAll(".cd-label, .cd-many")], frames = [...root.querySelectorAll(".cd-box, .cd-note-box")];
      texts.forEach((text) => { const t = text.getBoundingClientRect(); frames.forEach((frame) => { const f = frame.getBoundingClientRect(); if (Math.min(t.right, f.right) - Math.max(t.left, f.left) > 2 && Math.min(t.bottom, f.bottom) - Math.max(t.top, f.top) > 2) found.push(`classDiagram "${id}" (${model.mode}): “${text.textContent}” lies on ${frame.parentNode.dataset.id}`); }); });
      return found;
    }
    const api = { kind: "classDiagram", id, el: container, svg: root, layouts, check, pick, roles,
      go: (i, options) => (bar ? bar.go(i, options) : paint(null, false)), next: () => bar && bar.next(), back: () => bar && bar.back(), replay: () => bar && bar.replay(), reset: () => bar && bar.reset(),
      get index() { return bar ? bar.index : 0; }, get count() { return steps.length; }, get card() { return bar ? bar.card : null; }, get layout() { return model.mode; }, get problems() { return problems.slice(); } };
    STEPPED[id] = api;
    container.dataset.stepped = id;
    draw(wanted());
    if (bar) bar.go(spec.start === undefined ? steps.length - 1 : spec.start, { animate: false });      /* like lanes: the page opens on the last step (make it the whole picture) */
    if (typeof document !== "undefined") document.querySelectorAll("ol.cd-roles[data-for], ul.cd-roles[data-for]").forEach((list) => { if (list.dataset.for === id) roles(list); });
    if (typeof window !== "undefined") window.addEventListener("resize", () => { const mode = wanted(); if (mode !== model.mode) draw(mode); });
    return api;
  }
  classDiagram.get = (id) => (STEPPED[id] && STEPPED[id].layouts ? STEPPED[id] : null);
  classDiagram.ids = () => Object.keys(STEPPED).filter((id) => STEPPED[id].layouts);
  classDiagram.check = () => classDiagram.ids().flatMap((id) => STEPPED[id].check());     /* every diagram on the page: tools/check.mjs sweep fails on what it returns */
  classDiagram.layout = (spec, mode = "wide") => { const found = []; const model = cdLayout(spec, mode, (text) => found.push(text)); return { ...model, problems: found }; };   /* no browser needed */
  classDiagram.relations = CD_REL;

  /* ══ CODE: a tiny highlighter for C++, Java and JavaScript (comments, strings, numbers, keywords, Capitalized type names) ══ */
  const CODE_LANGS = {
    cpp: { label: "C++", file: "main.cpp", words: "alignas auto bool break case catch char class concept const constexpr const_cast continue default delete do double dynamic_cast else enum explicit export extern false final float for friend if import inline int long module mutable namespace new noexcept nullptr operator override private protected public requires return short signed sizeof static static_cast struct switch template this throw true try typedef typename union unsigned using virtual void volatile while" },
    java: { label: "Java", file: "Main.java", words: "abstract boolean break byte case catch char class continue default do double else enum extends false final finally float for if implements import instanceof int interface long new null package permits private protected public record return sealed short static super switch synchronized this throw throws true try var void volatile while yield" },
    js: { label: "JavaScript", file: "main.mjs", words: "async await break case catch class const continue default delete do else export extends false finally for from function get if import in instanceof let new null of return set static super switch this throw true try typeof undefined var void while yield" },
    "book-cpp": { label: "C++98, as in the book", like: "cpp" },
    smalltalk: { label: "Smalltalk, as in the book" },
  };
  const CODE_WORDS = {};
  function highlight(code, lang) {
    const base = (CODE_LANGS[lang] && CODE_LANGS[lang].like) || lang, def = CODE_LANGS[base];
    if (!def || !def.words) return esc(code);
    const words = CODE_WORDS[base] || (CODE_WORDS[base] = new Set(def.words.split(" ")));
    const pattern = new RegExp(`(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/${base === "cpp" ? "|^[ \\t]*#[ \\t]*[a-z]+[^\\n]*" : ""})|("(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'${base === "js" ? "|`(?:\\\\.|[^`\\\\])*`" : ""})|(\\b\\d[\\w.']*)|([A-Za-z_$][\\w$]*)`, "gm");
    const wrap = (cls, text) => text.split("\n").map((part) => (part ? `<span class="${cls}">${esc(part)}</span>` : "")).join("\n");
    let out = "", last = 0, m;
    while ((m = pattern.exec(code))) {
      out += esc(code.slice(last, m.index));
      last = m.index + m[0].length;
      if (m[1]) out += wrap(/^[ \t]*#/.test(m[1]) ? "tk-pp" : "tk-cm", m[1]);
      else if (m[2]) out += wrap("tk-str", m[2]);
      else if (m[3]) out += wrap("tk-num", m[3]);
      else if (words.has(m[4])) out += wrap("tk-kw", m[4]);
      else if (/^[A-Z][A-Za-z0-9]*[a-z]/.test(m[4])) out += wrap("tk-ty", m[4]);
      else out += esc(m[4]);
    }
    return out + esc(code.slice(last));
  }
  /* indentation shared by every line is removed, and empty first / last lines: so code can be indented with the page's HTML */
  function dedent(code) {
    const lines = String(code).replace(/\t/g, "  ").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length), 99);
    return lines.map((line) => line.slice(indent).trimEnd()).join("\n");
  }
  function copyText(text, button) {
    const done = (ok) => { const old = button.dataset.label || button.textContent; button.dataset.label = old; button.textContent = ok ? "✓ Copied" : "Select + copy"; button.classList.toggle("is-done", ok); setTimeout(() => { button.textContent = old; button.classList.remove("is-done"); }, 1400); };
    const fallback = () => { const area = el("textarea"); area.value = text; area.setAttribute("readonly", ""); area.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.append(area); area.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (error) { ok = false; } area.remove(); done(ok); };
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done(true), fallback); else fallback();
  }

  /* ══ CODE TABS (see CODE TABS in the header) ══ */
  const LANG_KEY = "goflab.lang", TAB_SETS = [];
  const storedLang = () => { try { return sessionStorage.getItem(LANG_KEY); } catch (error) { return null; } };
  function setLanguage(lang, keepInView) {
    try { sessionStorage.setItem(LANG_KEY, lang); } catch (error) { /* private mode: the choice lasts until the page is left */ }
    const before = keepInView ? keepInView.getBoundingClientRect().top : 0;
    TAB_SETS.forEach((set) => set.show(lang));
    if (keepInView) { const moved = keepInView.getBoundingClientRect().top - before; if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: "instant" }); }
  }
  function codeTabs(box) {
    if (box.codeTabs) return box.codeTabs;
    const pres = [...box.children].filter((node) => node.tagName === "PRE" && node.dataset.lang);
    const example = box.dataset.example || "", uid = `ct${TAB_SETS.length + 1}`;
    const head = el("div", "ct-head"), list = el("div", "ct-tabs"), file = el("span", "ct-file"), copy = el("button", "ct-copy", "⧉ Copy");
    /* data-sketch on a <pre> (or on the box = every tab): code that is not in examples/ and was never compiled (the book's fragments).
       The standard badge "sketch · not compiled" shows while that tab is open; data-sketch="your words" changes its text */
    const sketch = el("span", "ct-sketch"); sketch.hidden = true; sketch.title = "This listing is a sketch: it is not one of the course's compiled and tested examples";
    list.setAttribute("role", "tablist"); list.setAttribute("aria-label", example ? `Code of example ${example}, by language` : "Code, by language");
    copy.type = "button"; copy.setAttribute("aria-label", "Copy this code");
    const tabs = pres.map((pre, k) => {
      const lang = pre.dataset.lang, def = CODE_LANGS[lang] || {}, tab = el("button", "ct-tab", esc(pre.dataset.label || def.label || lang));
      const code = dedent(pre.textContent), marked = pre.children.length > 0;
      if (!marked) pre.innerHTML = highlight(code, lang);
      pre.classList.add("ct-code"); pre.id = pre.id || `${uid}-panel-${k}`; pre.setAttribute("role", "tabpanel"); pre.setAttribute("tabindex", "0");
      tab.type = "button"; tab.id = `${uid}-tab-${k}`; tab.dataset.lang = lang; tab.setAttribute("role", "tab"); tab.setAttribute("aria-controls", pre.id);
      pre.setAttribute("aria-labelledby", tab.id);
      list.append(tab);
      const sketchOf = pre.hasAttribute("data-sketch") ? pre.dataset.sketch : box.hasAttribute("data-sketch") ? box.dataset.sketch : null;
      return { lang, tab, pre, code: marked ? pre.textContent : code, file: def.file || "", sketch: sketchOf === null ? null : sketchOf || "sketch · not compiled" };
    });
    let current = null;
    function show(lang) {
      const next = tabs.find((t) => t.lang === lang);
      if (!next) return false;                              /* this block has no such language: it keeps the one it shows */
      current = next;
      tabs.forEach((t) => { const on = t === next; t.tab.setAttribute("aria-selected", String(on)); t.tab.tabIndex = on ? 0 : -1; t.pre.hidden = !on; });
      file.textContent = example ? `${example}${next.file ? ` · ${next.file}` : ""}` : next.file;
      sketch.hidden = next.sketch === null; sketch.textContent = next.sketch || "";
      box.dataset.lang = next.lang;
      if (box.classList.contains("ct-ready")) fitMore();
      return true;
    }
    list.addEventListener("click", (event) => { const tab = event.target.closest(".ct-tab"); if (tab) setLanguage(tab.dataset.lang, tab); });
    list.addEventListener("keydown", (event) => {
      const at = tabs.findIndex((t) => t.tab === document.activeElement), n = tabs.length;
      const to = event.key === "ArrowRight" ? (at + 1) % n : event.key === "ArrowLeft" ? (at + n - 1) % n : event.key === "Home" ? 0 : event.key === "End" ? n - 1 : -1;
      if (at < 0 || to < 0) return;
      event.preventDefault();
      setLanguage(tabs[to].lang, tabs[to].tab);
      tabs[to].tab.focus();
    });
    copy.addEventListener("click", () => { if (current) copyText(current.code, copy); });
    head.append(list, sketch, file, copy);
    box.prepend(head);
    box.classList.add("ct-ready");
    /* a long listing is capped (CSS: max-height, it scrolls inside its block); "Show all N lines" opens it. data-full on the box = never capped */
    const more = el("button", "ct-more");
    more.type = "button"; more.hidden = true; more.setAttribute("aria-expanded", "false");
    const fitMore = () => {
      if (!current || box.hasAttribute("data-full")) { more.hidden = true; return; }
      const open = box.classList.contains("ct-open"), lines = current.code.split("\n").length;
      box.classList.remove("ct-open", "ct-short");
      const capped = current.pre.scrollHeight > current.pre.clientHeight + 170;      /* only when the cap hides more than about 8 lines */
      box.classList.toggle("ct-short", !capped);
      box.classList.toggle("ct-open", open && capped);
      more.hidden = !capped;
      more.textContent = open && capped ? "▴ Show fewer lines" : `▾ Show all ${lines} lines`;
      more.setAttribute("aria-expanded", String(open && capped));
    };
    more.addEventListener("click", () => { box.classList.toggle("ct-open"); fitMore(); });
    box.append(more);
    const set = { el: box, show, get lang() { return current ? current.lang : null; }, langs: tabs.map((t) => t.lang) };
    TAB_SETS.push(set);
    box.codeTabs = set;
    if (!tabs.length) return set;
    if (!show(storedLang())) show(tabs[0].lang);
    fitMore();
    if (typeof window !== "undefined") window.addEventListener("resize", fitMore);
    return set;
  }
  codeTabs.all = (root = document) => [...root.querySelectorAll(".code-tabs")].map((box) => codeTabs(box));
  codeTabs.set = (lang) => setLanguage(lang);                /* switch every block on the page */
  codeTabs.languages = CODE_LANGS;
  codeTabs.highlight = highlight;

  /* ══ REFACTOR: bad → good, side by side (see REFACTOR in the header) ══ */
  const RF_COLORS = ["message", "creation", "instance", "state", "client", "abstract"];
  function refactor(container, spec) {
    const id = uniqueId(spec.id || container.id, "refactor");
    const side = (value, fallback) => { const v = typeof value === "string" ? { code: value } : value || {}; return { title: fallback, lang: spec.lang || "java", ...v, code: dedent(v.code || "") }; };
    const before = side(spec.before, "Before"), after = side(spec.after, "After"), moves = spec.moved || [];
    const range = (r) => (r == null ? null : Array.isArray(r) ? [Number(r[0]), Number(r[r.length - 1])] : [Number(r), Number(r)]);
    container.classList.add("rf");
    container.innerHTML = "";
    const panes = el("div", "rf-panes");
    const pane = (data, cls, tag) => {
      const box = el("section", `rf-pane ${cls}`), lines = highlight(data.code, data.lang).split("\n");
      box.append(el("header", "rf-head", `<span class="rf-tag">${tag}</span><span class="rf-title">${data.title}</span>`));
      const pre = el("pre", "rf-code"), inner = el("code", "rf-lines");
      inner.innerHTML = lines.map((html, k) => `<span class="rf-ln" data-n="${k + 1}"><i class="rf-no">${k + 1}</i><span class="rf-src">${html || " "}</span></span>`).join("");
      pre.append(inner); pre.setAttribute("tabindex", "0"); pre.setAttribute("aria-label", `${stripTags(tag)}: ${stripTags(data.title)}`);
      box.append(pre);
      panes.append(box);
      return { box, pre, line: (n) => inner.children[n - 1] || null, count: lines.length };
    };
    const left = pane(before, "rf-before", "✗ Before");
    panes.append(el("div", "rf-arrow", '<span aria-hidden="true">➜</span>'));
    const right = pane(after, "rf-after", "✓ After");
    container.append(panes);
    /* each move: its lines on both sides get the same color and the same number */
    const marked = moves.map((move, k) => {
      const kind = move.kind || RF_COLORS[k % RF_COLORS.length], from = range(move.from), to = range(move.to);
      const mark = (paneOf, r, what) => {
        if (!r) return [];
        const out = [];
        for (let n = r[0]; n <= r[1]; n += 1) {
          const line = paneOf.line(n);
          if (!line) { console.warn(`refactor "${id}": move ${k + 1} names line ${n} of the ${what} code, which has ${paneOf.count} lines`); continue; }
          line.classList.add("rf-hit", `rf-m${k}`); line.style.setProperty("--c", `var(--${kind})`);
          if (n === r[0]) { line.classList.add("rf-first"); line.querySelector(".rf-no").insertAdjacentHTML("afterbegin", `<b class="rf-badge">${k + 1}</b>`); }
          if (n === r[1]) line.classList.add("rf-last");
          if (!from && what === "after") line.classList.add("rf-new");
          if (!to && what === "before") line.classList.add("rf-gone");
          out.push(line);
        }
        return out;
      };
      return { move, kind, from: mark(left, from, "before"), to: mark(right, to, "after") };
    });
    const what = (m) => (m.from.length && m.to.length ? "moved / changed" : m.to.length ? "new" : "removed");
    const steps = marked.map((m, k) => ({ title: `<span class="rf-chip" style="--c: var(--${m.kind})">${k + 1}</span> ${m.move.label || `Change ${k + 1}`}`,
      text: `${m.move.text || ""}<p class="muted small rf-what">${what(m) === "moved / changed" ? `${lineWords(m.move.from, true)} on the left became ${lineWords(m.move.to)} on the right.` : what(m) === "new" ? `${lineWords(m.move.to, true)} on the right ${isAre(m.move.to)} new.` : `${lineWords(m.move.from, true)} on the left ${isAre(m.move.from)} gone.`}</p>` }));
    /* "line 9" / "lines 6–10" (capital = at the start of a sentence) */
    function lineWords(r, capital) { const [a, b] = range(r); return `${capital ? "L" : "l"}${a === b ? `ine ${a}` : `ines ${a}–${b}`}`; }
    function isAre(r) { const [a, b] = range(r); return a === b ? "is" : "are"; }
    if (spec.note) steps.push({ title: spec.noteTitle || "The result", text: spec.note });
    let ghost = null;
    const rectOf = (lines) => { const a = lines[0].getBoundingClientRect(), b = lines[lines.length - 1].getBoundingClientRect(); return { left: a.left, top: a.top, width: a.width, height: b.bottom - a.top }; };
    function fly(m) {                                      /* a frame travels from the old lines to the new ones */
      if (ghost) { ghost.remove(); ghost = null; }
      if (!m.from.length || !m.to.length || reducedMotion() || typeof document.body.animate !== "function") return;
      const a = rectOf(m.from), panel = left.pre.getBoundingClientRect(), b = rectOf(m.to), target = right.pre.getBoundingClientRect();
      const clip = (r, p) => ({ left: Math.max(r.left, p.left), top: r.top, width: Math.min(r.left + r.width, p.right) - Math.max(r.left, p.left), height: r.height });
      const s = clip(a, panel), e = clip(b, target);
      if (s.width <= 0 || e.width <= 0) return;
      const node = el("div", "rf-ghost");
      node.style.cssText = `left:${s.left}px;top:${s.top}px;width:${s.width}px;height:${s.height}px;--c: var(--${m.kind})`;
      document.body.append(node);
      ghost = node;
      const run = node.animate([{ transform: "translate(0, 0) scale(1, 1)", opacity: 0.95 }, { transform: `translate(${e.left - s.left}px, ${e.top - s.top}px) scale(${e.width / s.width}, ${e.height / s.height})`, opacity: 0.2 }], { duration: 750, easing: "cubic-bezier(.5, 0, .2, 1)" });
      const end = () => { node.remove(); if (ghost === node) ghost = null; };
      run.onfinish = end; run.oncancel = end;
    }
    const bar = stepBar(container, steps, (step, index, animate) => {
      const m = marked[index] || null;                      /* the last step (the note) lights every change */
      container.classList.toggle("has-focus", Boolean(m));
      container.querySelectorAll(".rf-ln.is-lit").forEach((line) => line.classList.remove("is-lit"));
      if (m) [...m.from, ...m.to].forEach((line) => line.classList.add("is-lit"));
      container.classList.remove("rf-play");
      if (animate && m && !reducedMotion()) { void container.offsetWidth; container.classList.add("rf-play"); fly(m); }
      if (spec.onStep) spec.onStep(step, index, api);
    });
    const api = { kind: "refactor", id, el: container, go: bar.go, next: bar.next, back: bar.back, replay: bar.replay, reset: bar.reset,
      get index() { return bar.index; }, get count() { return bar.count; }, get card() { return bar.card; } };
    STEPPED[id] = api;
    container.dataset.stepped = id;
    bar.go(spec.start === undefined ? bar.count - 1 : spec.start, { animate: false });      /* like lanes: the page opens on the last step (the result, every change lit) */
    return api;
  }
  refactor.get = (id) => (STEPPED[id] && STEPPED[id].kind === "refactor" ? STEPPED[id] : null);
  refactor.ids = () => Object.keys(STEPPED).filter((id) => STEPPED[id].kind === "refactor");

  /* ══ TONES + ICON KIT (see ICONS in the header) ══ */
  const TONE_NAMES = ["client", "abstract", "concrete", "fail", "message", "plumbing", "instance", "creation", "state"];
  const TONE_ALIAS = { object: "instance", data: "state", interface: "abstract", factory: "creation", runtime: "plumbing", ok: "concrete", good: "concrete", bad: "fail", warn: "creation", neutral: "plumbing" };
  const toneOf = (tone, fallback = "plumbing") => { const name = TONE_ALIAS[tone] || tone; return TONE_NAMES.includes(name) ? name : fallback; };
  /* 24 × 24, drawn for this course: one stroked path each (1.8 px, round caps and joins, no fill). A dot is "h.01" */
  const ICONS = {
    person: "M12 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7z M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5",
    team: "M9 5.5a3 3 0 1 0 0 6a3 3 0 0 0 0-6z M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.500 M15.500 5.700a2.800 2.800 0 0 1 0 5.600 M17.500 14.400c2.200.700 3.500 2.500 3.500 5.100",
    box: "M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5l8-4.5 M12 12v9 M8 5.250l8 4.500",
    folder: "M3 7.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    file: "M7 3h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M14 3v4h4 M8.500 12h7 M8.500 15.500h7",
    store: "M4 9.500l1.500-5h13l1.500 5 M4 9.500a2.670 2.670 0 0 0 5.330 0a2.670 2.670 0 0 0 5.340 0a2.670 2.670 0 0 0 5.330 0 M5.500 12.500V20h13v-7.500 M10 20v-4.500h4V20",
    phone: "M8 2.500h8a1.500 1.500 0 0 1 1.500 1.500v16a1.500 1.500 0 0 1-1.500 1.500H8A1.500 1.500 0 0 1 6.500 20V4A1.500 1.500 0 0 1 8 2.500z M10.500 18.500h3",
    laptop: "M5 5.500h14V15H5z M3 18.500h18L19 15H5z",
    server: "M4.500 4h15a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M4.500 13h15a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z M7 7.500h.010 M7 16.500h.010 M11 7.500h6 M11 16.500h6",
    database: "M5 6c0-1.700 3.100-3 7-3s7 1.300 7 3s-3.100 3-7 3s-7-1.300-7-3z M5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6 M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3",
    envelope: "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z M3.500 7.500l8.500 6l8.500-6",
    bell: "M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15z M10 21.500h4 M12 3v2",
    magazine: "M4 5h13v14H5.500A1.500 1.500 0 0 1 4 17.500z M17 9h3v8.500a1.500 1.500 0 0 1-3 0 M7 8.500h7V12H7z M7 15.500h7",
    gear: "M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z M12 5.500a6.500 6.500 0 1 0 0 13a6.500 6.500 0 0 0 0-13z M12 2.500v3 M12 18.500v3 M2.500 12h3 M18.500 12h3 M5.280 5.280l2.120 2.120 M16.600 16.600l2.120 2.120 M5.280 18.720l2.120-2.120 M16.600 7.400l2.120-2.120",
    plug: "M9 2.500v5 M15 2.500v5 M6.500 7.500h11v4a5.500 5.500 0 0 1-11 0z M12 17v4.500",
    layers: "M12 3l9 4.500l-9 4.500l-9-4.500z M3 12l9 4.500l9-4.500 M3 16.500L12 21l9-4.500",
    tree: "M9.500 3h5v4h-5z M3 17h5v4H3z M9.500 17h5v4h-5z M16 17h5v4h-5z M12 7v10 M5.500 17v-5h13v5",
    shield: "M12 3l7.500 3v5.500c0 4.500-3.100 8-7.500 9.500c-4.400-1.500-7.500-5-7.500-9.500V6z M8.500 12l2.500 2.500l4.500-5",
    lock: "M6 10.500h12a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8.500a1 1 0 0 1 1-1z M8 10.500v-3a4 4 0 0 1 8 0v3 M12 14.500v3",
    key: "M7.500 12a4 4 0 1 0 0 8a4 4 0 0 0 0-8z M10.400 13.200L20 3.500 M16.500 7l3 3 M13.700 9.800l2.300 2.300",
    clock: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M12 7.500V12l3.500 2",
    cart: "M2.500 4H5l2.600 11h10.200L20 7H6.200 M9 18.200a1.300 1.300 0 1 0 0 2.600a1.300 1.300 0 0 0 0-2.600z M17 18.200a1.300 1.300 0 1 0 0 2.600a1.300 1.300 0 0 0 0-2.600z",
    coin: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M14.800 9.300c-.500-1-1.500-1.600-2.800-1.600c-1.700 0-2.800.800-2.800 2.100c0 3 5.800 1.400 5.800 4.400c0 1.300-1.200 2.100-3 2.100c-1.400 0-2.500-.600-3-1.700 M12 6v1.700 M12 16.300V18",
    chip: "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M9.500 9.500h5v5h-5z M9 2.500V5 M15 2.500V5 M9 19v2.500 M15 19v2.500 M2.500 9H5 M2.500 15H5 M19 9h2.500 M19 15h2.500",
    cabinet: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M5 9h14 M5 15h14 M10 6h4 M10 12h4 M10 18h4",
    rank: "M5 9l7-4.500L19 9 M5 14l7-4.500l7 4.500 M5 19l7-4.500l7 4.500",
    brush: "M20.500 3.500L11.500 12.500 M14 15L9 10 M9 10c-2.500.300-4 2-4 4.200c0 1.800-.800 3.300-2 4.300c4.200.800 8.800-.500 11-3.500",
    shapes: "M7.500 3.500l4 6.500h-8z M14 4h6.500v6.500H14z M7.500 13.500a3.500 3.500 0 1 0 0 7a3.500 3.500 0 0 0 0-7z M13.500 20.500l7-7",
    undo: "M9 14L4 9l5-5 M4 9h10.500a5.500 5.500 0 0 1 0 11H11",
    eye: "M2 12c2.500-4.500 6-7 10-7s7.500 2.500 10 7c-2.500 4.500-6 7-10 7s-7.500-2.500-10-7z M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    check: "M5 12.500l4.500 4.500L19 7.500",
    cross: "M6 6l12 12 M18 6L6 18",
    alert: "M12 3.500L21.500 20h-19z M12 10v4.500 M12 17.500h.010",
    cloud: "M7 18.500a4.500 4.500 0 0 1-.500-8.970A6 6 0 0 1 18 8.500a5 5 0 0 1-1 10z",
    truck: "M2.500 6h11v10h-11z M13.500 9.500h4l3 3.500v3h-7 M6.500 16.200a1.800 1.800 0 1 0 0 3.600a1.800 1.800 0 0 0 0-3.600z M17 16.200a1.800 1.800 0 1 0 0 3.600a1.800 1.800 0 0 0 0-3.600z",
    factory: "M3 20.500V10l6 3.500V10l6 3.500V4.500h4.500v16z M7 17h2 M12 17h2",
    copy: "M9 8h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z M5 16h-.500a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.500",
    chat: "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-4.500 3.500V17H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
    bolt: "M13 2.500L5 13.500h6l-1 8l8-11h-6z",
    star: "M12 3.500l2.600 5.400l5.900.800l-4.300 4.100l1 5.900L12 16.900l-5.200 2.800l1-5.900l-4.300-4.100l5.900-.800z",
    window: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M3 9h18 M6 7h.010 M8.500 7h.010",
    text: "M5 6.500v-2h14v2 M12 4.500v15 M9 19.500h6",
    branch: "M4 12h5 M9 12c3 0 3-6 6-6h5 M9 12c3 0 3 6 6 6h5 M17.500 3.500L20 6l-2.500 2.500 M17.500 15.500L20 18l-2.500 2.500",
    flag: "M5 21V4 M5 4.500h11l-2 3.500l2 3.500H5",
    gift: "M4 8h16v4H4z M5.500 12v8.500h13V12 M12 8v12.500 M12 8c-1-3-5.500-4-5.500-1.500c0 1.500 2.500 1.500 5.500 1.500c3 0 5.500 0 5.500-1.500C17.500 4 13 5 12 8z",
    list: "M8.500 6.500h11 M8.500 12h11 M8.500 17.500h11 M4.500 6.500h.010 M4.500 12h.010 M4.500 17.500h.010",
    home: "M4 11l8-7l8 7 M6 9.500V20h12V9.500 M10 20v-5.500h4V20",
    code: "M8.500 7l-5 5l5 5 M15.500 7l5 5l-5 5 M13.500 5l-3 14",
    line: "M4 19L20 5 M4 19h.010 M20 5h.010",
    square: "M5 5h14v14H5z",
    circle: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16z",
    picture: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M3.500 16.500l4.500-4.500l3.500 3.500l3-3l6 6 M8 9h.010",
  };
  const ICON_ALIAS = { user: "person", people: "team", group: "team", package: "box", document: "file", doc: "file", shop: "store", mobile: "phone", computer: "laptop", db: "database", message: "envelope", mail: "envelope",
    notification: "bell", newspaper: "magazine", settings: "gear", adapter: "plug", stack: "layers", hierarchy: "tree", key2: "key", time: "clock", price: "coin", money: "coin", card: "chip", board: "chip",
    army: "rank", chevron: "rank", paint: "brush", shape: "shapes", back: "undo", watch: "eye", observer: "eye", ok: "check", no: "cross", warn: "alert", warning: "alert", clone: "copy", wrapper: "gift", decorator: "gift",
    switch: "branch", strategy: "branch", interface: "plug", rectangle: "square" };
  const iconPath = (name) => ICONS[ICON_ALIAS[name] || name] || (/^M[\d\s.-]/.test(String(name)) ? String(name) : null);
  function icon(name, options = {}) {
    const d = iconPath(name), size = Number(options.size) || 24;
    if (!d) return "";
    return `<svg class="gl-icon${options.cls ? ` ${esc(options.cls)}` : ""}" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  }
  icon.names = Object.keys(ICONS);
  icon.aliases = ICON_ALIAS;
  icon.path = iconPath;                                    /* the path data, to draw an icon inside your own <svg> (stroke it: .gl-icon-path) */

  /* every lanes / infographic / compare widget of the page, by id (the stepped ones are in STEPPED too) */
  const WIDGETS = {};
  const widgetId = (wanted, fallback) => { let id = wanted || fallback, k = 2; while (STEPPED[id] || WIDGETS[id]) { id = `${wanted || fallback}-${k}`; k += 1; } return id; };
  const widgetCheck = (kind) => () => Object.values(WIDGETS).filter((api) => api.kind === kind).flatMap((api) => api.check());
  /* the room a picture has: its stage's inner width (without the padding). A stage that is not laid out yet (hidden): a guess */
  const roomOf = (node, fallback) => {
    const w = node && node.clientWidth;
    if (!(w > 40)) return typeof matchMedia !== "undefined" && matchMedia("(max-width: 520px)").matches ? 340 : fallback;
    const style = getComputedStyle(node);
    return Math.floor(w - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0));
  };
  /* lay the picture out again when its box gets another width. Not for a window that is no window (a full-page screenshot shrinks
     the viewport to 1 × 1 px for a moment) */
  function watchRoom(stage, draw) {
    if (typeof window === "undefined") return;
    let room = roomOf(stage, 900);
    window.addEventListener("resize", () => { if (window.innerWidth < 200) return; const next = roomOf(stage, 900); if (next !== room) { room = next; draw(); } });
  }
  const rectHit = (p, q, pad = 1) => p.x + pad < q.x + q.w && q.x + pad < p.x + p.w && p.y + pad < q.y + q.h && q.y + pad < p.y + p.h;
  /* the point at share t of a line through corner points, and whether the line is flat (horizontal) there */
  function pointAlong(points, t) {
    const lens = points.slice(0, -1).map((p, k) => Math.hypot(points[k + 1][0] - p[0], points[k + 1][1] - p[1])), total = lens.reduce((sum, v) => sum + v, 0) || 1;
    let want = clamp(t, 0, 1) * total;
    for (let k = 0; k < lens.length; k += 1) {
      if (want <= lens[k] || k === lens.length - 1) { const p = points[k], q = points[k + 1], s = lens[k] ? want / lens[k] : 0; return { x: p[0] + (q[0] - p[0]) * s, y: p[1] + (q[1] - p[1]) * s, flat: Math.abs(p[1] - q[1]) < 0.5, len: lens[k], total }; }
      want -= lens[k];
    }
    return { x: points[0][0], y: points[0][1], flat: true, len: 0, total };
  }
  /* a filled arrowhead: tip, unit vector towards the tip, length, half width */
  const headPath = (tip, ux, uy, length, half) => `M${cdRound(tip[0])} ${cdRound(tip[1])} L${cdRound(tip[0] - ux * length - uy * half)} ${cdRound(tip[1] - uy * length + ux * half)} L${cdRound(tip[0] - ux * length + uy * half)} ${cdRound(tip[1] - uy * length - ux * half)} Z`;

  /* ══ INFOGRAPHIC (see INFOGRAPHIC in the header) ══ */
  const IG = { labelChar: 6.8, subChar: 5.8, noteChar: 6.4, line: 15, subLine: 13.5, icon: 26, mono: 6.95, screenLine: 15 };
  /* a "screen" item's lines: strings, or lists of parts (a string or { text, tone, id, mark }) → [{ n, parts: [{ text, tone, id, mark }], text }] */
  const igScreenLines = (screen) => (Array.isArray(screen) ? screen : String(screen == null ? "" : screen).split("\n")).map((line, k) => {
    const whole = line && typeof line === "object" && !Array.isArray(line) && line.parts ? line : null;
    const parts = (Array.isArray(line) ? line : whole ? whole.parts : [line]).map((part) => (part && typeof part === "object" ? { ...part, text: String(part.text == null ? "" : part.text) } : { text: String(part == null ? "" : part) }));
    return { n: k + 1, parts, mark: Boolean(whole && whole.mark), text: parts.map((part) => part.text).join("") };
  });
  const IG_BADGES = { ok: { text: "✓", tone: "concrete" }, no: { text: "✗", tone: "fail" }, warn: { text: "!", tone: "creation" } };
  /* All geometry for a box `avail` px wide, from the data alone (no DOM): the wide grid when it fits, else the compact one */
  function igLayout(spec, avail, warn) {
    const id = spec.id || "", name = `infographic "${id}"`;
    const items = spec.items || [], frames = spec.frames || [], hasFrames = frames.length > 0;
    const nest = (f, seen = []) => 1 + Math.max(0, ...(f.items || []).map((m) => { const inner = frames.find((o) => o.id === m); return inner && !seen.includes(m) ? nest(inner, [...seen, m]) : 0; }));
    const depth = Math.max(0, ...frames.map((f) => nest(f, [f.id]))), margin = 4 + 12 * depth;      /* frames inside frames need room at the sides and on top */
    const at = {
      wide: (it) => ({ x: Number(it.x) || 0, y: Number(it.y) || 0 }),
      compact: (it) => (it.compact ? { x: Number(it.compact.x) || 0, y: Number(it.compact.y) || 0 } : spec.compact === "same" ? at.wide(it) : { x: Number(it.y) || 0, y: Number(it.x) || 0 }),
    };
    /* a screen item is several columns wide: span (wide, default 2) · compact: { span } (default: as wide as the other items' columns, 2 to 3) */
    const spanOf = (it, mode) => {
      if (!it.screen) return 1;
      if (mode === "wide") return Math.max(1, Number(it.span) || 2);
      const others = Math.max(0, ...items.filter((o) => !o.screen).map((o) => at.compact(o).x));
      return Math.max(1, Number(it.compact && it.compact.span) || clamp(others + 1 - at.compact(it).x, 2, 3));
    };
    const fit = (mode) => {
      /* far = the last column's x (it may be a fraction): the picture is (far + 1) cards and `far` gaps wide. A grid that is tight for
         its box gives up gap first (down to minGap), then card width (down to min); below that the wide grid gives way to the compact one */
      const far = Math.max(0, ...items.map((it) => at[mode](it).x + spanOf(it, mode) - 1)), room = avail - 2 * margin;
      const o = mode === "wide" ? { gap: spec.gapX || 84, minGap: 64, max: spec.cardW || 140, ease: 124, min: 112 } : { gap: spec.dense ? 30 : 50, minGap: 22, max: 150, ease: 96, min: 66 };
      let gap = o.gap, card = (room - far * gap) / (far + 1);
      if (card < o.ease && far > 0) { gap = clamp((room - (far + 1) * o.ease) / far, o.minGap, o.gap); card = (room - far * gap) / (far + 1); }
      return { mode, far, gap: Math.round(gap), card: Math.floor(clamp(card, o.min, o.max)), ok: card >= o.min - 0.5 };
    };
    let grid = spec.layout === "compact" ? null : fit("wide");
    if (!grid || !grid.ok) grid = fit("compact");
    const { mode, gap, card } = grid, gapY = (mode === "wide" ? spec.gapY : spec.compactGapY) || (spec.dense ? 44 : 58), top = 6 + 26 * depth;
    const cards = items.map((it) => {
      if (it.screen) {                                      /* a screen: real program output, monospace, line by line */
        const span = spanOf(it, mode), w = span * card + (span - 1) * gap, lines = igScreenLines(it.screen), title = it.label == null ? "" : String(it.label);
        const longest = Math.max(title.length, ...lines.map((line) => line.text.length)), need = Math.ceil(longest * IG.mono + 22);
        if (need > w) warn(`${name} (${mode}): the screen "${it.id}" is ${w} px wide, its longest line (${longest} characters) needs ${need}: shorter lines, or ${mode === "compact" ? "compact: { span: 3 }" : "a bigger span"}`);
        return { id: it.id, it, p: at[mode](it), tone: toneOf(it.tone, "plumbing"), d: null, label: [], sub: [], screen: { title, lines }, w, h: (title ? 24 : 9) + lines.length * IG.screenLine + 9 };
      }
      const chars = Math.max(6, Math.floor((card - 14) / IG.labelChar)), subChars = Math.max(8, Math.floor((card - 14) / IG.subChar));
      const d = it.icon ? iconPath(it.icon) : null;
      if (it.icon && !d) warn(`${name}: item "${it.id}" names the icon "${it.icon}", which the kit does not have (GofLab.icon.names)`);
      const label = opWrap(String(it.label == null ? "" : it.label), chars, true), sub = it.sub ? opWrap(String(it.sub), subChars, true) : [];
      return { id: it.id, it, p: at[mode](it), tone: toneOf(it.tone), d, label, sub, w: card, h: 10 + (d ? IG.icon + 5 : 0) + label.length * IG.line + (sub.length ? 2 + sub.length * IG.subLine : 0) + 8 };
    });
    const plainCards = cards.filter((c) => !c.screen), rowH = Math.max(40, ...plainCards.map((c) => c.h));
    /* every row is as tall as the tallest card of the picture; a row that holds a screen is as tall as that screen needs */
    const tallRows = {}, rowAt = (py) => Math.floor(py + 1e-6), heightOf = (row) => tallRows[row] || rowH;
    cards.forEach((c) => { if (c.screen) tallRows[rowAt(c.p.y)] = Math.max(heightOf(rowAt(c.p.y)), c.h); });
    const yOf = (py) => { const row = rowAt(py); let y = top; for (let k = 0; k < row; k += 1) y += heightOf(k) + gapY; return y + (py - row) * (heightOf(row) + gapY); };
    cards.forEach((c) => {                                  /* cards of one row are equally tall */
      if (!c.screen) c.h = Math.max(...plainCards.filter((o) => Math.abs(o.p.y - c.p.y) < 0.01).map((o) => o.h));
      c.x = Math.round(margin + c.p.x * (card + gap)); c.y = Math.round(yOf(c.p.y) + (heightOf(rowAt(c.p.y)) - c.h) / 2);
      c.cx = c.x + c.w / 2; c.cy = c.y + c.h / 2;
    });
    const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
    /* frames: the box around their members (items, or other frames), with room for the label tab on the top edge */
    const frameById = Object.fromEntries(frames.map((f, k) => [f.id || `frame${k + 1}`, f])), frameBox = {};
    const boxOfFrame = (fid, seen = []) => {
      if (frameBox[fid]) return frameBox[fid];
      const f = frameById[fid], members = (f.items || []).map((m) => (byId[m] ? byId[m] : frameById[m] && !seen.includes(m) ? boxOfFrame(m, [...seen, fid]) : null));
      if (members.some((m) => !m) || !members.length) { warn(`${name}: frame "${fid}" names something that is no item and no frame (or has no items)`); }
      const real = members.filter(Boolean);
      if (!real.length) return null;
      const pad = 11, x1 = Math.min(...real.map((m) => m.x)) - pad, y1 = Math.min(...real.map((m) => m.y)) - (f.label ? 24 : pad), x2 = Math.max(...real.map((m) => m.x + m.w)) + pad, y2 = Math.max(...real.map((m) => m.y + m.h)) + pad;
      return (frameBox[fid] = { id: fid, f, tone: toneOf(f.tone), x: x1, y: y1, w: x2 - x1, h: y2 - y1, cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, depth: seen.length, members: f.items || [], tabX: x1 + 12,
        label: f.label ? String(f.label) : "", labelW: f.label ? Math.ceil(String(f.label).length * 6.9 + 18) : 0 });
    };
    const frameList = Object.keys(frameById).map((fid) => boxOfFrame(fid)).filter(Boolean);
    const inFrame = (frame, itemId) => frame.members.some((m) => m === itemId || (frameBox[m] && inFrame(frameBox[m], itemId)));
    const rectOf = (ref) => byId[ref] || frameBox[ref] || null;

    /* arrows: straight when the two boxes face each other, else one bend. Two arrows between the same pair run side by side */
    const pairKey = (a) => [a.from, a.to].sort().join("|"), pairs = {};
    const arrowSpecs = (spec.arrows || []).map((a) => (mode === "compact" && a.compact ? { ...a, ...a.compact, n: a.n, hideN: a.compact.n === false } : a));
    arrowSpecs.forEach((a) => (pairs[pairKey(a)] || (pairs[pairKey(a)] = [])).push(a));
    /* fan-out (route: "fan"): the arrows that share a `from` leave it as ONE stem, run along a shared trunk and branch into their targets.
       Targets beside the source (a column): stem sideways, trunk up / down (h-v-h). Targets above / below it (a row): v-h-v.
       Targets on both sides make one fan per side */
    const fanOf = new Map(), fanSets = {};
    arrowSpecs.forEach((a) => { if (a.route === "fan" && rectOf(a.from) && rectOf(a.to)) (fanSets[a.from] || (fanSets[a.from] = [])).push(a); });
    Object.keys(fanSets).forEach((from) => {
      const A = rectOf(from), set = fanSets[from], rects = set.map((a) => rectOf(a.to));
      const beside = rects.every((B) => B.x >= A.x + A.w || B.x + B.w <= A.x), stacked = rects.every((B) => B.y >= A.y + A.h || B.y + B.h <= A.y);
      const spread = (key) => Math.max(...rects.map((B) => B[key])) - Math.min(...rects.map((B) => B[key])), bend = (set.find((a) => a.bend) || {}).bend;
      const axis = bend === "hv" && beside ? "h" : bend === "vh" && stacked ? "v" : beside && stacked ? (spread("cy") >= spread("cx") ? "h" : "v") : beside ? "h" : stacked ? "v" : "";
      if (!axis) { warn(`${name} (${mode}): the fan from "${from}" has targets beside it AND above / below it: a fan needs its targets in one column or one row (drawn as plain arrows)`); return; }
      [1, -1].forEach((dir) => {
        const side = set.filter((a) => { const B = rectOf(a.to); return (axis === "h" ? B.cx > A.cx : B.cy > A.cy) === (dir > 0); });
        if (!side.length) return;
        const nearOf = (B) => (axis === "h" ? (dir > 0 ? B.x : B.x + B.w) : (dir > 0 ? B.y : B.y + B.h));
        const edge = axis === "h" ? (dir > 0 ? A.x + A.w : A.x) : (dir > 0 ? A.y + A.h : A.y), near = dir * Math.min(...side.map((a) => dir * nearOf(rectOf(a.to))));
        /* one number for the whole fan (or none): it sits on the stem, so the trunk is far from the source. A number per branch: the trunk is near it */
        const shared = side.length > 1 && new Set(side.map((a) => a.n)).size === 1, given = side.find((a) => a.trunk !== undefined);
        const span = Math.abs(near - edge), share = given ? clamp(Number(given.trunk) || 0, 0.1, 0.9) : shared ? 0.6 : 0.32;
        const trunk = near - dir * Math.max((1 - share) * span, Math.min(span - 6, 20));      /* a branch is never shorter than its arrowhead (a tight phone grid) */
        const levels = side.map((a) => (axis === "h" ? rectOf(a.to).cy : rectOf(a.to).cx) + (Number(a.shift) || 0));
        side.forEach((a, k) => fanOf.set(a, { axis, dir, edge, trunk, shared, levels, lead: k === 0, end: nearOf(rectOf(a.to)) }));
      });
    });
    /* a frame's label tab sits on its top edge, left: an arrow that enters a card from above there would run over the label.
       freeOfTabs slides a vertical piece sideways (inside lo … hi) until it is clear */
    const tabs = frameList.filter((f) => f.label).map((f) => ({ id: f.id, x: f.x + 12, y: f.y - 10, w: f.labelW, h: 20 }));
    const tabAt = (x, ya, yb) => tabs.find((t) => x > t.x - 7 && x < t.x + t.w + 7 && Math.max(ya, yb) > t.y && Math.min(ya, yb) < t.y + t.h);
    const freeOfTabs = (x, ya, yb, lo, hi) => {
      if (!tabAt(x, ya, yb)) return x;
      const free = tabs.flatMap((t) => [t.x + t.w + 9, t.x - 9]).filter((c) => c >= lo && c <= hi && !tabAt(c, ya, yb)).sort((p, q) => Math.abs(p - x) - Math.abs(q - x));
      return free.length ? free[0] : x;
    };
    const arrows = [], routed = [];
    arrowSpecs.forEach((a, i) => {
      const A = rectOf(a.from), B = rectOf(a.to), key = a.id || (a.n !== undefined ? `#${a.n}` : `arrow${i + 1}`);
      if (!A || !B) { warn(`${name}: arrow ${key} (${a.from} → ${a.to}) names something that is no item and no frame`); return; }
      const fan = fanOf.get(a);
      const mates = pairs[pairKey(a)], off = (Number(a.shift) || 0) + (mates.indexOf(a) - (mates.length - 1) / 2) * 20;
      const ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x), oy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y), east = B.cx > A.cx, south = B.cy > A.cy;
      let pts;
      if (fan) {                                             /* stem → trunk → branch; a target level with the source gets a straight line */
        const shift = Number(a.shift) || 0, h = fan.axis === "h", from = h ? A.cy : A.cx, to = (h ? B.cy : B.cx) + shift;
        const along = Math.abs(to - from) < 1 ? [[fan.edge, from], [fan.end, from]] : [[fan.edge, from], [fan.trunk, from], [fan.trunk, to], [fan.end, to]];
        pts = h ? along : along.map(([v, u]) => [u, v]);
      }
      else if (oy > 18 && ox <= 0 && !a.bend) { const y = (Math.max(A.y, B.y) + Math.min(A.y + A.h, B.y + B.h)) / 2 + off; pts = [[east ? A.x + A.w : A.x, y], [east ? B.x : B.x + B.w, y]]; }
      else if (ox > 18 && oy <= 0 && !a.bend) { const x = (Math.max(A.x, B.x) + Math.min(A.x + A.w, B.x + B.w)) / 2 + off; pts = [[x, south ? A.y + A.h : A.y], [x, south ? B.y : B.y + B.h]]; }
      else if ((a.bend || "hv") === "hv") pts = [[east ? A.x + A.w : A.x, A.cy + off], [B.cx + off, A.cy + off], [B.cx + off, south ? B.y : B.y + B.h]];
      else pts = [[A.cx + off, south ? A.y + A.h : A.y], [A.cx + off, B.cy + off], [east ? B.x : B.x + B.w, B.cy + off]];
      routed.push({ a, i, A, B, key, fan, pts });
    });
    /* first the label moves: a tab that arrows cross slides along its frame's top edge to the first free place. Then (below) an arrow
       that still crosses a tab slides sideways. What is left, the check reports */
    tabs.forEach((t) => {
      const crossing = [];
      routed.forEach(({ pts }) => pts.slice(0, -1).forEach((p, k) => { const q = pts[k + 1]; if (Math.abs(p[0] - q[0]) < 0.5 && Math.max(p[1], q[1]) > t.y && Math.min(p[1], q[1]) < t.y + t.h) crossing.push(p[0]); }));
      const hit = (x) => crossing.some((v) => v > x - 13 && v < x + t.w + 13), box = frameBox[t.id], lo = box.x + 12, hi = box.x + box.w - 12 - t.w;
      if (!hit(t.x)) return;
      const free = [hi, ...crossing.flatMap((v) => [v + 15, v - 15 - t.w])      /* 15: room for the arrow's number */].filter((x) => x >= lo && x <= hi && !hit(x)).sort((p, q) => p - q);
      if (free.length) { t.x = Math.round(free[0]); box.tabX = t.x; }
    });
    routed.forEach(({ a, i, A, B, key, fan, pts }) => {
      const style = a.style || "solid", fat = style === "fat", blocked = style === "blocked", tone = toneOf(a.tone, blocked ? "fail" : "message");
      const last = pts.length - 1, upright = (k) => Math.abs(pts[k][0] - pts[k + 1][0]) < 0.5 && Math.abs(pts[k][1] - pts[k + 1][1]) > 0.5;
      /* an arrow to a FRAME that comes down onto that frame's own label ends on top of the label: it points at the frame's name */
      const ownTab = tabs.find((t) => t.id === a.to);
      if (ownTab && upright(last - 1) && pts[last][1] > pts[last - 1][1] && Math.abs(pts[last][1] - B.y) < 1 && pts[last][0] > ownTab.x - 7 && pts[last][0] < ownTab.x + ownTab.w + 7) pts[last][1] = ownTab.y;
      if (tabs.length && upright(last - 1)) {                 /* the piece that enters the target (a straight arrow: the whole arrow) */
        const lo = Math.max(B.x, last === 1 ? A.x : -1e9) + 12, hi = Math.min(B.x + B.w, last === 1 ? A.x + A.w : 1e9) - 12;
        const x = freeOfTabs(pts[last][0], pts[last - 1][1], pts[last][1], lo, hi); pts[last - 1][0] = x; pts[last][0] = x;
      }
      if (tabs.length && !fan && last === 2 && upright(0)) { const x = freeOfTabs(pts[0][0], pts[0][1], pts[1][1], A.x + 12, A.x + A.w - 12); pts[0][0] = x; pts[1][0] = x; }   /* the piece that leaves the source */
      const unit = (p, q) => { const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / len, (q[1] - p[1]) / len]; };
      const uEnd = unit(pts[last - 1], pts[last]), uStart = unit(pts[0], pts[1]);
      pts[0] = [pts[0][0] + uStart[0] * 3, pts[0][1] + uStart[1] * 3]; pts[last] = [pts[last][0] - uEnd[0] * 3, pts[last][1] - uEnd[1] * 3];
      const headLen = blocked ? 9 : fat ? 15 : 11, line = pts.map((p) => p.slice());
      line[last] = [pts[last][0] - uEnd[0] * headLen, pts[last][1] - uEnd[1] * headLen];
      const R = { i, key, a, from: a.from, to: a.to, n: a.n, tone, style, points: pts, d: cdPath(line, 10), fat, blocked };
      if (blocked) R.stop = { x: pts[last][0] - uEnd[0] * 9, y: pts[last][1] - uEnd[1] * 9 };
      else R.head = headPath(pts[last], uEnd[0], uEnd[1], headLen, fat ? 9 : 6.5);
      let pos = pointAlong(pts, a.at === undefined ? 0.5 : a.at), numPos = pos;
      if (fan && a.at === undefined) {                       /* a fan's marks: the label on its own branch; the number there too, or (one number for the whole fan) once, on the stem */
        const mid = (p, q) => ({ x: (p[0] + q[0]) / 2, y: (p[1] + q[1]) / 2, flat: fan.axis === "h" }), h = fan.axis === "h", tip = pts[last];
        pos = mid(h ? [fan.trunk, tip[1]] : [tip[0], fan.trunk], h ? [tip[0] - fan.dir * headLen, tip[1]] : [tip[0], tip[1] - fan.dir * headLen]);
        numPos = fan.shared ? (fan.lead ? mid(h ? [fan.edge, A.cy] : [A.cx, fan.edge], h ? [fan.trunk, A.cy] : [A.cx, fan.trunk]) : null) : pos;
        /* a short stem (a phone: two columns close together) has no room for the number: it sits on the trunk, half-way to the
           nearest branch that is not level with the source */
        if (fan.shared && fan.lead && Math.abs(fan.trunk - fan.edge) < 26) {
          const level = h ? A.cy : A.cx, branch = fan.levels.filter((v) => Math.abs(v - level) >= 26).sort((p, q) => Math.abs(p - level) - Math.abs(q - level))[0];
          if (branch !== undefined) numPos = h ? { x: fan.trunk, y: (level + branch) / 2, flat: false } : { x: (level + branch) / 2, y: fan.trunk, flat: true };
        }
      }
      if (fan) R.fan = { axis: fan.axis, trunk: fan.trunk, shared: fan.shared };
      R.setMarks = (at, numAt) => {
        delete R.num; delete R.label;
        if (a.n !== undefined && numAt && !a.hideN) R.num = { x: numAt.x, y: numAt.y, text: String(a.n) };
        if (!a.label) return;
        const text = String(a.label), w = Math.ceil(text.length * IG.noteChar + 6), side = a.labelSide || (at.flat ? "above" : "right"), clear = R.num && numAt === at ? 15 : 8;
        const lx = side === "right" ? at.x + clear : side === "left" ? at.x - clear : at.x, ly = side === "above" ? at.y - clear - 3 : side === "below" ? at.y + clear + 11 : at.y + 4;
        const anchor = side === "right" ? "start" : side === "left" ? "end" : "middle", offset = a.labelOffset || [0, 0];
        R.label = { text, x: lx + offset[0], y: ly + offset[1], anchor, w, rect: { x: (anchor === "start" ? lx : anchor === "end" ? lx - w : lx - w / 2) + offset[0], y: ly - 11 + offset[1], w, h: 14 } };
      };
      R.setMarks(pos, numPos);
      arrows.push(R);
    });
    /* two arrows that meet (the same bend, the same side of one card): their numbers would be stacked. The later one moves along its
       own line to the first free place (an arrow with its own `at`, and a fan, stay where they are) */
    arrows.forEach((R, k) => {
      const stacked = (num) => arrows.slice(0, k).some((S) => S.num && Math.hypot(S.num.x - num.x, S.num.y - num.y) < 20);
      if (!R.num || R.fan || R.a.at !== undefined || !stacked(R.num)) return;
      for (const t of [0.3, 0.7, 0.2, 0.8, 0.12, 0.88]) {
        const spot = pointAlong(R.points, t);
        if (stacked(spot) || cards.some((c) => rectHit({ x: spot.x - 10, y: spot.y - 10, w: 20, h: 20 }, c, 1))) continue;
        R.setMarks(spot, spot);
        break;
      }
    });
    /* badges: ✓ / ✗ / ! (or your own short text) on a card's top-right corner */
    const badges = (spec.badges || []).map((b) => {
      const c = byId[b.on], known = IG_BADGES[b.mark];
      if (!c) { warn(`${name}: badge on "${b.on}", which is no item`); return null; }
      const text = known ? known.text : String(b.mark == null ? "" : b.mark), w = Math.max(20, text.length * 6.6 + 10);
      return { on: b.on, text, tone: toneOf(b.tone, known ? known.tone : "plumbing"), x: c.x + c.w - 4 - w / 2 + 8, y: c.y - 1, w };
    }).filter(Boolean);

    /* what is wrong with this layout, from the geometry alone */
    cards.forEach((c, k) => cards.slice(k + 1).forEach((o) => { if (rectHit(c, o, 0)) warn(`${name} (${mode}): the items "${c.id}" and "${o.id}" lie on each other: give them different x / y${mode === "compact" ? " (compact: { x, y })" : ""}`); }));
    frameList.forEach((frame) => {
      cards.forEach((c) => { if (!inFrame(frame, c.id) && rectHit(frame, c, 0)) warn(`${name} (${mode}): the frame "${frame.id}" reaches over the item "${c.id}", which is not in it`); });
      if (frame.labelW > frame.w - 16) warn(`${name} (${mode}): the label “${frame.label}” is wider than its frame "${frame.id}"`);
      frameList.forEach((other) => { if (other !== frame && other.id > frame.id && !other.members.includes(frame.id) && !frame.members.includes(other.id) && rectHit(frame, other, 0)) warn(`${name} (${mode}): the frames "${frame.id}" and "${other.id}" lie on each other`); });
    });
    arrows.forEach((R, k) => {
      const what = `${name} (${mode}): arrow ${R.key} (${R.from} → ${R.to})`;
      for (let s = 0; s < R.points.length - 1; s += 1) {
        const p = R.points[s], q = R.points[s + 1], seg = { x: Math.min(p[0], q[0]) - 1, y: Math.min(p[1], q[1]) - 1, w: Math.abs(p[0] - q[0]) + 2, h: Math.abs(p[1] - q[1]) + 2 };
        cards.forEach((c) => { if (c.id !== R.from && c.id !== R.to && !(frameBox[R.from] && inFrame(frameBox[R.from], c.id)) && !(frameBox[R.to] && inFrame(frameBox[R.to], c.id)) && rectHit(seg, c, 2)) warn(`${what} runs through the item "${c.id}": move the items, or give the arrow bend: "vh" / "hv"`); });
        tabs.forEach((t) => { if (rectHit(seg, t, 0)) warn(`${what} crosses the label “${frameBox[t.id].label}” of the frame "${t.id}": move the item out from under the label, give the arrow shift / bend, or shorten the label`); });
      }
      const marks = [R.label && { rect: R.label.rect, what: `the label “${R.label.text}”` }, R.num && { isNumber: true, rect: { x: R.num.x - 10, y: R.num.y - 10, w: 20, h: 20 }, what: `the number ${R.num.text}` }].filter(Boolean);
      marks.forEach((m) => {
        if (m.isNumber) tabs.forEach((t) => { if (rectHit(m.rect, t, 1)) warn(`${what}: ${m.what} lies on the label of the frame "${t.id}": at`); });
        cards.forEach((c) => { if (rectHit(m.rect, c, 1)) warn(`${what}: ${m.what} lies on the item "${c.id}"${R.label ? ": a shorter label, labelSide or labelOffset" : ""}`); });
        arrows.slice(k + 1).forEach((S) => { [S.label && S.label.rect, S.num && { x: S.num.x - 10, y: S.num.y - 10, w: 20, h: 20 }].filter(Boolean).forEach((rect) => { if (rectHit(m.rect, rect, 1)) warn(`${what}: ${m.what} lies on a mark of arrow ${S.key}: at / labelSide / labelOffset`); }); });
      });
    });
    let x1 = 0, y1 = 0, x2 = 2 * margin + card + grid.far * (card + gap), y2 = 0;
    const grow = (r) => { x1 = Math.min(x1, r.x); y1 = Math.min(y1, r.y); x2 = Math.max(x2, r.x + r.w); y2 = Math.max(y2, r.y + r.h); };
    cards.forEach(grow); frameList.forEach((f) => grow({ x: f.x - 2, y: f.y - 10, w: f.w + 4, h: f.h + 12 }));
    arrows.forEach((R) => { R.points.forEach((p) => grow({ x: p[0] - 8, y: p[1] - 8, w: 16, h: 16 })); if (R.label) grow(R.label.rect); if (R.num) grow({ x: R.num.x - 11, y: R.num.y - 11, w: 22, h: 22 }); });
    badges.forEach((b) => grow({ x: b.x - b.w / 2 - 1, y: b.y - 11, w: b.w + 2, h: 22 }));
    const view = { x: Math.floor(x1), y: Math.floor(y1 - 2), w: Math.ceil(x2 - x1), h: Math.ceil(y2 - y1 + 10) };
    if (view.w > avail + 1) warn(`${name} (${mode}): the picture is ${view.w} px wide, its box has ${Math.round(avail)}: it will scroll sideways. ${mode === "compact" ? "Fewer columns in compact: { x, y }, or shorter arrow labels" : "Fewer columns"}`);
    return { mode, avail, grid, cards, byId, frames: frameList, arrows, badges, view };
  }

  function infographic(container, spec) {
    let layoutProblems = [];
    const seen = new Set(), warn = (text) => { if (!layoutProblems.includes(text)) layoutProblems.push(text); if (!seen.has(text)) { seen.add(text); if (typeof console !== "undefined") console.warn(text); } };
    const id = widgetId(spec.id || container.id, "infographic"), steps = spec.steps || [], data = { ...spec, id, dense: spec.dense || spec.mini };
    container.classList.add("ig");
    container.classList.toggle("ig-mini", Boolean(spec.mini));
    container.innerHTML = "";
    if (spec.title) container.append(el("div", "ig-head", `<span class="ig-title">${spec.title}</span>${spec.sub ? `<span class="ig-sub">${spec.sub}</span>` : ""}`));
    const stage = el("div", "ig-stage"), root = svg("svg", { class: "ig-svg", role: "img", "aria-label": spec.label || stripTags(spec.title || "Infographic") }, stage);
    container.append(stage);
    const noted = (spec.arrows || []).filter((a) => a.n !== undefined && a.note).sort((a, b) => a.n - b.n);
    if (noted.length) {
      const list = el("ol", "ig-flow", noted.map((a) => `<li data-n="${esc(a.n)}"><span class="ig-chip c-${toneOf(a.tone, a.style === "blocked" ? "fail" : "message")}">${esc(a.n)}</span><span>${a.note}</span></li>`).join(""));
      container.append(list); keepCode(list);
    }
    let model = null, current = null;
    function draw() {
      layoutProblems = [];
      model = igLayout(data, roomOf(stage, spec.mini ? 280 : 900) - 2, warn);
      container.dataset.layout = model.mode;
      root.innerHTML = "";
      const v = model.view;
      setAttrs(root, { viewBox: `${v.x} ${v.y} ${v.w} ${v.h}`, width: v.w, height: v.h });
      const frameLayer = svg("g", { class: "ig-frames" }, root), arrowLayer = svg("g", { class: "ig-arrows" }, root), itemLayer = svg("g", { class: "ig-items" }, root), topLayer = svg("g", { class: "ig-top" }, root);
      model.frames.slice().sort((a, b) => b.w * b.h - a.w * a.h).forEach((f) => {
        const g = svg("g", { class: `ig-frame c-${f.tone}`, "data-id": f.id }, frameLayer);
        svg("rect", { class: "ig-frame-box", x: f.x, y: f.y, width: f.w, height: f.h, rx: 16 }, g);
        if (f.label) { svg("rect", { class: "ig-frame-tab", x: f.tabX, y: f.y - 10, width: f.labelW, height: 20, rx: 10 }, g); svg("text", { class: "ig-frame-label", x: f.tabX + f.labelW / 2, y: f.y + 4, "text-anchor": "middle" }, g).textContent = f.label; }
      });
      model.arrows.forEach((R) => {
        const g = svg("g", { class: `ig-arrow ig-${R.style} c-${R.tone}`, "data-key": R.key, "data-from": R.from, "data-to": R.to }, arrowLayer);
        if (R.n !== undefined) g.dataset.n = R.n;
        const line = svg("path", { class: "ig-line", d: R.d }, g);
        if (R.style === "solid" || R.style === "fat") line.setAttribute("pathLength", "1");
        if (R.head) svg("path", { class: "ig-headmark", d: R.head }, g);
        if (R.stop) { svg("circle", { class: "ig-stop", cx: cdRound(R.stop.x), cy: cdRound(R.stop.y), r: 8.5 }, g); svg("path", { class: "ig-stop-x", d: `M${cdRound(R.stop.x - 3.2)} ${cdRound(R.stop.y - 3.2)} l6.4 6.4 M${cdRound(R.stop.x + 3.2)} ${cdRound(R.stop.y - 3.2)} l-6.4 6.4` }, g); }
        const marks = svg("g", { class: `ig-mark c-${R.tone}`, "data-key": R.key }, topLayer);
        if (R.label) svg("text", { class: "ig-label", x: cdRound(R.label.x), y: cdRound(R.label.y), "text-anchor": R.label.anchor }, marks).textContent = R.label.text;
        if (R.num) { svg("circle", { class: "ig-num", cx: cdRound(R.num.x), cy: cdRound(R.num.y), r: 9.5 }, marks); svg("text", { class: "ig-num-text", x: cdRound(R.num.x), y: cdRound(R.num.y + 4), "text-anchor": "middle" }, marks).textContent = R.num.text; }
      });
      model.cards.forEach((c) => {
        const g = svg("g", { class: `ig-item${c.screen ? " ig-screen" : ""} c-${c.tone}`, "data-id": c.id }, itemLayer);
        if (c.it.title) svg("title", {}, g).textContent = c.it.title;
        if (c.screen) {                                      /* a terminal screen: a title bar, then the lines (each with a highlight bar behind it) */
          svg("rect", { class: "ig-card ig-screen-box", x: c.x, y: c.y, width: c.w, height: c.h, rx: 9 }, g);
          let y = c.y + 9;
          if (c.screen.title) { svg("text", { class: "ig-screen-title", x: c.x + 11, y: c.y + 16 }, g).textContent = c.screen.title; svg("path", { class: "ig-screen-rule", d: `M${c.x} ${c.y + 23.5} H${c.x + c.w}` }, g); y = c.y + 27; }
          c.screen.lines.forEach((line, k) => {
            const row = svg("g", { class: `ig-screen-row${line.mark ? " is-mark" : ""}`, "data-line": line.n }, g), top = y + IG.screenLine * k;
            svg("rect", { class: "ig-screen-hl", x: c.x + 4, y: cdRound(top - 0.5), width: c.w - 8, height: IG.screenLine, rx: 4 }, row);
            const text = svg("text", { class: "ig-screen-line", x: c.x + 11, y: cdRound(top + 11), "xml:space": "preserve" }, row);
            line.parts.forEach((part) => { const span = svg("tspan", { class: `ig-screen-part${part.tone ? ` has-tone c-${toneOf(part.tone)}` : ""}${part.mark ? " is-mark" : ""}` }, text); if (part.id) span.setAttribute("data-part", part.id); span.textContent = part.text; });
          });
          return;
        }
        svg("rect", { class: "ig-card", x: c.x, y: c.y, width: c.w, height: c.h, rx: 12 }, g);
        let y = c.y + 10 + (c.h - (10 + (c.d ? IG.icon + 5 : 0) + c.label.length * IG.line + (c.sub.length ? 2 + c.sub.length * IG.subLine : 0) + 8)) / 2;
        if (c.d) { svg("path", { class: "ig-icon", d: c.d, transform: `translate(${cdRound(c.cx - IG.icon / 2)} ${cdRound(y)}) scale(${IG.icon / 24})` }, g); y += IG.icon + 5; }
        c.label.forEach((text, k) => { svg("text", { class: "ig-name", x: c.cx, y: cdRound(y + IG.line * k + 11.5), "text-anchor": "middle" }, g).textContent = text; });
        y += c.label.length * IG.line + 2;
        c.sub.forEach((text, k) => { svg("text", { class: "ig-subtext", x: c.cx, y: cdRound(y + IG.subLine * k + 10), "text-anchor": "middle" }, g).textContent = text; });
      });
      model.badges.forEach((b) => {
        const g = svg("g", { class: `ig-badge c-${b.tone}`, "data-on": b.on }, topLayer);
        svg("rect", { class: "ig-badge-box", x: cdRound(b.x - b.w / 2), y: b.y - 10, width: b.w, height: 20, rx: 10 }, g);
        svg("text", { class: "ig-badge-text", x: cdRound(b.x), y: b.y + 4, "text-anchor": "middle" }, g).textContent = b.text;
      });
      paint(current, false);
    }
    /* a step lights the items, frames and arrows it names (an arrow by its number or its id) and dims the rest. Arrows are not named:
       every arrow between two lit things is lit. No highlight = everything lit */
    function paint(step, animate) {
      current = step || null;
      const named = new Set(((step && step.highlight) || []).map(String)), focus = named.size > 0, gone = new Set(((step && step.hide) || []).map(String));
      const isScreen = (ref) => Boolean(model.byId[ref] && model.byId[ref].screen);
      const litItem = (ref) => named.has(ref) || (isScreen(ref) && [...named].some((key) => key.startsWith(`${ref}.`))) || model.frames.some((f) => named.has(f.id) && (f.members.includes(ref) || f.members.some((m) => model.frames.some((g) => g.id === m && g.members.includes(ref)))));
      const arrowNamed = model.arrows.some((R) => named.has(R.key) || (R.n !== undefined && named.has(String(R.n))) || named.has(`#${R.n}`));
      const litArrow = (R) => (arrowNamed ? named.has(R.key) || (R.n !== undefined && (named.has(String(R.n)) || named.has(`#${R.n}`))) : litItem(R.from) && litItem(R.to));
      container.classList.toggle("has-focus", focus);
      root.querySelectorAll(".ig-item").forEach((g) => g.classList.toggle("is-lit", focus && litItem(g.dataset.id)));
      root.querySelectorAll(".ig-frame").forEach((g) => { const f = model.frames.find((frame) => frame.id === g.dataset.id); g.classList.toggle("is-lit", focus && (named.has(g.dataset.id) || f.members.some(litItem))); });
      let order = 0;
      model.arrows.slice().sort((a, b) => (a.n === undefined ? 1e3 + a.i : a.n) - (b.n === undefined ? 1e3 + b.i : b.n)).forEach((R) => {
        const on = focus && litArrow(R);
        root.querySelectorAll(`[data-key="${R.key}"]`).forEach((g) => { g.classList.toggle("is-lit", on); g.style.setProperty("--i", String(on || !focus ? order : 0)); });
        if (on || !focus) order += 1;
      });
      root.querySelectorAll(".ig-badge").forEach((g) => g.classList.toggle("is-lit", focus && litItem(g.dataset.on)));
      /* a screen follows the steps: screen: { <id>: 3 } shows its first 3 lines; "<id>.2" / "<id>.<part id>" in highlight marks a line / a part */
      root.querySelectorAll(".ig-screen").forEach((g) => {
        const sid = g.dataset.id, upto = step && step.screen && step.screen[sid] !== undefined ? Number(step.screen[sid]) : Infinity;
        g.querySelectorAll(".ig-screen-row").forEach((row) => { row.classList.toggle("is-later", Number(row.dataset.line) > upto); row.classList.toggle("is-now", named.has(`${sid}.${row.dataset.line}`)); });
        g.querySelectorAll("[data-part]").forEach((part) => part.classList.toggle("is-now", named.has(`${sid}.${part.dataset.part}`)));
      });
      /* hide: ["id", 3]: items, frames and arrows (by number or id) that are not in the picture in this step. An arrow goes with its ends */
      const goneItem = (ref) => gone.has(ref) || model.frames.some((f) => gone.has(f.id) && f.members.includes(ref));
      const goneArrow = (R) => gone.has(R.key) || (R.n !== undefined && (gone.has(String(R.n)) || gone.has(`#${R.n}`))) || goneItem(R.from) || goneItem(R.to);
      root.querySelectorAll(".ig-item, .ig-frame").forEach((g) => g.classList.toggle("is-hidden", goneItem(g.dataset.id)));
      root.querySelectorAll(".ig-badge").forEach((g) => g.classList.toggle("is-hidden", goneItem(g.dataset.on)));
      model.arrows.forEach((R) => root.querySelectorAll(`[data-key="${R.key}"]`).forEach((g) => g.classList.toggle("is-hidden", goneArrow(R))));
      container.querySelectorAll(".ig-flow li").forEach((li) => li.classList.toggle("is-hidden", model.arrows.some((R) => String(R.n) === li.dataset.n) && model.arrows.filter((R) => String(R.n) === li.dataset.n).every(goneArrow)));
      container.querySelectorAll(".ig-flow li").forEach((li) => li.classList.toggle("is-lit", focus && model.arrows.some((R) => String(R.n) === li.dataset.n && litArrow(R))));
      container.classList.remove("ig-play");
      if (animate && !reducedMotion()) { void container.offsetWidth; container.classList.add("ig-play"); }
    }
    const bar = steps.length ? stepBar(container, steps, (step, index, animate) => { paint(step, animate); if (spec.onStep) spec.onStep(step, index, api); }) : null;
    /* tests: what the page shows wrong right now */
    function check() {
      const found = layoutProblems.slice(), box = root.getBoundingClientRect();
      if (!box.width) return found;
      const scale = box.width / model.view.w, name = `infographic "${id}" (${model.mode})`;
      if (scale * 11 < 10.95) found.push(`${name}: drawn at ${Math.round(scale * 100)}%: 11 px text is ${(scale * 11).toFixed(1)} px`);
      if (stage.scrollWidth > stage.clientWidth + 1) found.push(`${name}: the picture is wider than its box (it scrolls sideways)`);
      root.querySelectorAll(".ig-item").forEach((g) => { const frame = g.querySelector(".ig-card").getBBox(); g.querySelectorAll("text").forEach((text) => { const t = text.getBBox(); if (t.x < frame.x + 2 || t.x + t.width > frame.x + frame.width - 2) found.push(`${name}: “${text.textContent}” is wider than the card of ${g.dataset.id}: a shorter label`); }); });
      root.querySelectorAll(".ig-frame").forEach((g) => { const tab = g.querySelector(".ig-frame-tab"), text = g.querySelector(".ig-frame-label"); if (tab && text.getBBox().width > tab.getBBox().width - 6) found.push(`${name}: the frame label “${text.textContent}” is wider than its tab`); });
      const labels = [...root.querySelectorAll(".ig-label")], solids = [...root.querySelectorAll(".ig-card, .ig-num, .ig-badge-box, .ig-frame-tab")];
      labels.forEach((text, k) => {
        const t = text.getBoundingClientRect(), over = (r) => Math.min(t.right, r.right) - Math.max(t.left, r.left) > 2 && Math.min(t.bottom, r.bottom) - Math.max(t.top, r.top) > 2;
        if (t.left < box.left - 1 || t.right > box.right + 1) found.push(`${name}: the arrow label “${text.textContent}” is cut off at the picture's edge`);
        solids.forEach((node) => { if (node.parentNode !== text.parentNode && over(node.getBoundingClientRect())) found.push(`${name}: the arrow label “${text.textContent}” lies on ${node.getAttribute("class").replace("ig-", "the ").replace("-box", "").replace("card", `item ${node.parentNode.dataset.id || ""}`)}`); });
        labels.slice(k + 1).forEach((other) => { if (over(other.getBoundingClientRect())) found.push(`${name}: the arrow labels “${text.textContent}” and “${other.textContent}” lie on each other`); });
      });
      return [...new Set(found)];
    }
    const api = { kind: "infographic", id, el: container, svg: root, check,
      go: (i, options) => (bar ? bar.go(i, options) : paint(null, false)), next: () => bar && bar.next(), back: () => bar && bar.back(), replay: () => bar && bar.replay(), reset: () => bar && bar.reset(),
      get index() { return bar ? bar.index : 0; }, get count() { return steps.length; }, get card() { return bar ? bar.card : null; }, get layout() { return model.mode; }, get model() { return model; }, get problems() { return layoutProblems.slice(); } };
    WIDGETS[id] = api;
    if (bar) { STEPPED[id] = api; container.dataset.stepped = id; }
    container.dataset.widget = id;
    draw();
    if (bar) bar.go(spec.start === undefined ? steps.length - 1 : spec.start, { animate: false });      /* like lanes: the page opens on the finished picture */
    if (typeof console !== "undefined" && model.mode === "wide" && !spec.mini) igLayout(data, 338, (text) => { if (!seen.has(text)) { seen.add(text); console.warn(text); } });   /* a desktop run also reports a bad phone layout */
    watchRoom(stage, draw);
    return api;
  }
  infographic.get = (id) => (WIDGETS[id] && WIDGETS[id].kind === "infographic" ? WIDGETS[id] : null);
  infographic.ids = () => Object.keys(WIDGETS).filter((id) => WIDGETS[id].kind === "infographic");
  infographic.check = widgetCheck("infographic");           /* every infographic on the page: tools/check.mjs sweep fails on what it returns */
  infographic.layout = (spec, width = 900) => { const found = []; const model = igLayout(spec, width, (text) => found.push(text)); return { ...model, problems: found }; };   /* no browser needed */
  infographic.badges = IG_BADGES;

  /* ══ LANES: a sequence diagram as lanes (see LANES in the header) ══ */
  const LN = { char: 6.95, headChar: 7.3, subChar: 6.7, noteChar: 5.9 };
  const LN_KINDS = { call: { tone: "message", words: "calls" }, return: { tone: "message", words: "returns to" }, create: { tone: "creation", words: "creates" }, self: { tone: "message", words: "calls itself" }, async: { tone: "instance", words: "notifies (does not wait)" }, destroy: { tone: "plumbing", words: "destroys" } };
  const LN_GROUPS = { loop: "loop", alt: "alt", opt: "opt", par: "par", frame: "frame" };      /* frame = a plain labeled frame: only its label on the tab */
  function lnLayout(spec, avail, warn, options = {}) {
    const id = spec.id || "", name = `lanes "${id}"`, lanes = spec.lanes || [], messages = spec.messages || [], n = lanes.length;
    const at = Object.fromEntries(lanes.map((lane, k) => [lane.id, k]));
    const isSelf = (m) => m.kind === "self" || m.from === m.to;
    const selfLast = messages.some((m) => isSelf(m) && at[m.from] === n - 1), anySub = lanes.some((lane) => lane.sub);
    const natural = Math.min(150, Math.max(92, ...lanes.map((lane) => Math.ceil(Math.max(String(lane.label).length * LN.headChar, lane.sub ? String(lane.sub).length * LN.subChar : 0) + 22 + (lane.icon ? 26 : 0)))));
    const wideNeed = Math.max(0, n - 1) * (natural + 26) + natural + 10 + (selfLast ? 50 : 0);
    const mode = spec.layout === "compact" || avail < wideNeed ? "compact" : "wide", selfRoom = selfLast ? (mode === "wide" ? 50 : 42) : 0;
    let head, gap, headH;
    if (mode === "wide") { head = natural; gap = n > 1 ? clamp((avail - head - 10 - selfRoom) / (n - 1), head + 26, spec.gap || 200) : 0; headH = anySub ? 46 : 32; }
    else { gap = Math.max(60, (avail - 2 - selfRoom) / Math.max(1, n)); head = Math.floor(Math.min(gap - 8, 96)); headH = 30; }
    const left = head / 2 + 4, W = Math.ceil(left + Math.max(0, n - 1) * gap + head / 2 + 4 + selfRoom);
    const cols = lanes.map((lane, k) => ({ id: lane.id, lane, k, x: Math.round(left + k * gap), tone: toneOf(lane.kind, "concrete"), label: String(mode === "compact" ? lane.short || lane.label : lane.label), sub: mode === "wide" && lane.sub ? String(lane.sub) : "",
      icon: mode === "wide" && lane.icon ? iconPath(lane.icon) : null, top: 6 }));
    const colOf = (ref) => cols[at[ref]];
    const groups = (spec.groups || []).map((g, k) => ({ g, k, from: Number(g.from), to: Number(g.to === undefined ? g.from : g.to), kind: LN_GROUPS[g.kind] || g.kind || "loop", label: String(g.label || "") }));
    const gone = {};                                        /* lane id → the number of the message that destroyed it */
    groups.forEach((G) => { if (!(G.from >= 1 && G.to >= G.from && G.to <= messages.length)) warn(`${name}: group ${G.k + 1} (“${G.label}”) names messages ${G.from}–${G.to}; the diagram has 1–${messages.length}`); });
    /* rows: one per message, top to bottom. A group's tab takes a strip above its first message */
    let y = 6 + headH + 20;
    const rows = messages.map((m, i) => {
      const num = i + 1, from = colOf(m.from), to = colOf(m.to), destroy = m.kind === "destroy", self = isSelf(m) && !destroy, kind = self ? "self" : LN_KINDS[m.kind] ? m.kind : "call";
      if (!from || !to) { warn(`${name}: message ${num} (${m.from} → ${m.to}) names a lane that does not exist`); return null; }
      [m.from, m.to].forEach((ref) => { if (gone[ref]) warn(`${name}: message ${num} (${m.from} → ${m.to}) uses the lane "${ref}", which message ${gone[ref]} destroyed`); });
      if (destroy) gone[m.to] = num;
      y += groups.filter((G) => G.from === num).length * 24;
      const top = y, lineY = top + (kind === "create" ? Math.max(24, headH / 2 + 4) : 24), dir = to.x >= from.x ? 1 : -1;
      const R = { i, num, m, kind, from, to, dir, top, lineY, tone: toneOf(m.tone, LN_KINDS[kind].tone), label: String(m.label == null ? "" : m.label), note: m.note ? String(m.note) : "" };
      const labelW = Math.ceil(R.label.length * LN.char + 4), noteW = Math.ceil(R.note.length * LN.noteChar + 4);
      const place = (start, w, towards) => clamp(towards > 0 ? start : start - w, 3, Math.max(3, W - 3 - w));
      if (self) {
        const x = from.x, out = 34;
        R.points = [[x + 6, lineY], [x + 6 + out, lineY], [x + 6 + out, lineY + 22], [x + 8, lineY + 22]];
        R.numAt = { x: x + 21, y: lineY };
        const right = x + out + 14 + labelW <= W - 3;
        R.labelAt = { x: right ? x + out + 14 : x - 12 - labelW, y: lineY + 15, w: labelW };
        if (R.note) R.noteAt = { x: right ? x + out + 14 : x - 12 - noteW, y: lineY + 29, w: noteW };
        y = lineY + (R.note ? 44 : 36);
      } else if (destroy && from === to) {                  /* an object that ends itself: only the ✗ on its own lifeline */
        R.points = null; R.cross = { x: to.x, y: lineY }; to.end = lineY;
        R.numAt = { x: to.x - 24, y: lineY };
        const right = to.x + 16 + labelW <= W - 3;
        R.labelAt = { x: right ? to.x + 16 : Math.max(3, to.x - 38 - labelW), y: lineY + 4, w: labelW };
        if (R.note) R.noteAt = { x: right ? to.x + 16 : Math.max(3, to.x - 38 - noteW), y: lineY + 19, w: noteW };
        y = lineY + (R.note ? 30 : 18);
      } else {
        const tail = from.x + dir * 6, tip = kind === "create" ? to.x - dir * (head / 2 + 3) : destroy ? to.x - dir * 13 : to.x - dir * 7;
        if (kind === "create") to.top = lineY - headH / 2;
        if (destroy) { R.cross = { x: to.x, y: lineY }; to.end = lineY; }      /* the lifeline of "to" ends in a ✗ at this message */
        R.points = [[tail, lineY], [tip, lineY]];
        R.numAt = { x: tail + dir * 12, y: lineY };
        R.labelAt = { x: place(tail + dir * 26, labelW, dir), y: lineY - 8, w: labelW };
        if (R.note) R.noteAt = { x: place(tail + dir * 26, noteW, dir), y: lineY + 19, w: noteW };
        y = Math.max(lineY + (R.note ? 30 : 18), kind === "create" ? lineY + headH / 2 + 8 : 0);
      }
      if (labelW > W - 6) warn(`${name} (${mode}): the label “${R.label}” of message ${num} is wider than the picture: a shorter label${mode === "compact" ? " (or short: on the message)" : ""}`);
      R.bottom = y;
      y += groups.filter((G) => G.to === num).length * 10;
      return R;
    }).filter(Boolean);
    const H = y + 16;
    /* activation bars: a call opens one on its target, the matching return closes it; what is still open ends with the diagram */
    const acts = [], open = {}, stack = (ref) => open[ref] || (open[ref] = []);
    if (rows.length && spec.activateCaller !== false) stack(rows[0].from.id).push({ y1: rows[0].lineY - 8, depth: 0 });
    rows.forEach((R) => {
      if (R.kind === "self") { acts.push({ col: R.from, y1: R.lineY + 16, y2: R.lineY + 30, depth: stack(R.from.id).length }); return; }
      if (R.kind === "return") { const a = stack(R.from.id).pop(); if (a) acts.push({ col: R.from, y1: a.y1, y2: R.lineY + 5, depth: a.depth }); return; }
      if (R.kind === "create") return;                       /* a new object is not busy yet: its bar starts with the first call it gets */
      if (R.kind === "destroy") { stack(R.to.id).splice(0).forEach((a) => acts.push({ col: R.to, y1: a.y1, y2: R.lineY - 9, depth: a.depth })); return; }      /* its bars end with it */
      /* the same caller calls again and the earlier call got no return arrow: that call is over (its bar ends above this message) */
      const mine = stack(R.to.id), before = mine[mine.length - 1];
      if (before && before.by === R.from.id) { mine.pop(); acts.push({ col: R.to, y1: before.y1, y2: Math.max(before.y1 + 12, R.top - 2), depth: before.depth }); }
      mine.push({ y1: R.lineY - 5, depth: mine.length, by: R.from.id });
    });
    const lastY = rows.length ? rows[rows.length - 1].bottom : y;
    Object.keys(open).forEach((ref) => open[ref].forEach((a) => acts.push({ col: colOf(ref), y1: a.y1, y2: lastY + 4, depth: a.depth })));
    /* group frames: around the lanes and rows of their messages */
    const frames = groups.filter((G) => G.from >= 1 && G.to <= rows.length && G.to >= G.from).map((G) => {
      const inside = rows.slice(G.from - 1, G.to), xs = inside.flatMap((R) => [R.from.x, R.to.x, ...(R.kind === "self" ? [R.from.x + 46] : [])]);
      const depth = groups.filter((O) => O !== G && O.from <= G.from && O.to >= G.to).length, pad = Math.max(12, 30 - depth * 8);
      const x1 = clamp(Math.min(...xs) - pad, 2 + depth * 4, W), x2 = clamp(Math.max(...xs) + pad, 0, W - 2 - depth * 4), tabW = Math.ceil(((G.kind === "frame" ? 0 : G.kind.length) + (G.label ? G.label.length + (G.kind === "frame" ? 0 : 1) : 0)) * 6.4 + 16);
      const frame = { id: `group${G.k + 1}`, kind: G.kind, label: G.label, from: G.from, to: G.to, x: x1, y: inside[0].top - 20, w: x2 - x1, h: inside[inside.length - 1].bottom - inside[0].top + 26, tabW };
      if (tabW > frame.w - 8) warn(`${name} (${mode}): the label “${G.kind === "frame" ? "" : `${G.kind} `}${G.label}” is wider than its group frame: a shorter label`);
      return frame;
    });
    if (W > avail + 1) warn(`${name} (${mode}): the picture is ${W} px wide, its box has ${Math.round(avail)}: it will scroll sideways. Fewer lanes, or short: labels`);
    /* without a page (GofLab.lanes.layout in Node): what the browser's check() measures, estimated from character widths. A lane's
       header text wider than its header, a label or note on a number / on a header / on a group's tab / on another label */
    if (options.estimate) {
      const what = `${name} (${mode})`;
      cols.forEach((c) => { const need = Math.max(c.label.length * LN.headChar, c.sub.length * LN.subChar) + (c.icon ? 22 : 0); if (need > head - 4) warn(`${what}: “${c.label}” is wider than the header of lane ${c.id} (about ${Math.ceil(need)} px in ${head}): give the lane a short: label`); });
      const texts = rows.flatMap((R) => [R.label && { R, text: R.label, rect: { x: R.labelAt.x, y: R.labelAt.y - 10, w: R.labelAt.w, h: 13 } }, R.note && { R, text: R.note, rect: { x: R.noteAt.x, y: R.noteAt.y - 9, w: R.noteAt.w, h: 12 } }].filter(Boolean));
      const solids = [...rows.map((R) => ({ rect: { x: R.numAt.x - 9.5, y: R.numAt.y - 9.5, w: 19, h: 19 }, words: `the number ${R.num}` })),
        ...cols.map((c) => ({ rect: { x: c.x - head / 2, y: c.top, w: head, h: headH }, words: `the header of ${c.id}` })), ...frames.map((f) => ({ rect: { x: f.x, y: f.y, w: f.tabW, h: 18 }, words: "a group's tab" }))];
      texts.forEach((t, k) => {
        solids.forEach((s) => { if (rectHit(t.rect, s.rect, 2)) warn(`${what}: “${t.text}” (message ${t.R.num}) lies on ${s.words}`); });
        texts.slice(k + 1).forEach((o) => { if (rectHit(t.rect, o.rect, 2)) warn(`${what}: “${t.text}” and “${o.text}” lie on each other`); });
      });
    }
    return { mode, avail, cols, rows, acts, frames, head, headH, gap, view: { x: 0, y: 0, w: W, h: H } };
  }

  function lanes(container, spec) {
    let layoutProblems = [];
    const seen = new Set(), warn = (text) => { if (!layoutProblems.includes(text)) layoutProblems.push(text); if (!seen.has(text)) { seen.add(text); if (typeof console !== "undefined") console.warn(text); } };
    const id = widgetId(spec.id || container.id, "lanes"), messages = spec.messages || [], laneById = Object.fromEntries((spec.lanes || []).map((lane) => [lane.id, lane]));
    container.classList.add("ln");
    container.innerHTML = "";
    if (spec.title) container.append(el("div", "ig-head", `<span class="ig-title">${spec.title}</span>${spec.sub ? `<span class="ig-sub">${spec.sub}</span>` : ""}`));
    const stage = el("div", "ln-stage"), root = svg("svg", { class: "ln-svg", role: "img", "aria-label": spec.label || `Sequence: ${(spec.lanes || []).map((lane) => lane.label).join(", ")}` }, stage);
    container.append(stage);
    const used = [...new Set(messages.map((m) => (m.kind === "destroy" ? "destroy" : m.kind === "self" || m.from === m.to ? "self" : LN_KINDS[m.kind] ? m.kind : "call")))].filter((kind) => kind !== "self");
    if (spec.legend !== false && used.length > 1) {
      const words = { call: "call", return: "return", create: "create", async: "async (no wait)", destroy: "destroy (✗ = the object is gone)" };
      container.append(el("div", "ln-key", used.map((kind) => `<span class="ln-key-item ln-${kind} c-${LN_KINDS[kind].tone}"><svg viewBox="0 0 46 14" width="46" height="14" aria-hidden="true"><path class="ln-line" d="M2 7 H${kind === "return" || kind === "async" ? 42 : 34}"/><path class="ln-head" d="${kind === "return" || kind === "async" ? "M35 2 L43 7 L35 12" : "M44 7 L33 1.500 L33 12.500 Z"}"/></svg>${(spec.legend && spec.legend[kind]) || words[kind]}</span>`).join("")));
    }
    /* the steps: yours, or one per message + "the whole exchange" */
    const nameOf = (ref) => esc((laneById[ref] || {}).label || ref);
    const steps = spec.steps ? spec.steps.map((step) => ({ ...step })) : [
      ...messages.map((m, i) => { const kind = m.kind === "destroy" ? "destroy" : m.kind === "self" || m.from === m.to ? "self" : LN_KINDS[m.kind] ? m.kind : "call", tone = toneOf(m.tone, LN_KINDS[kind].tone);
        return { upto: i + 1, title: `<span class="ln-chip c-${tone}">${i + 1}</span> <b>${nameOf(m.from)}</b> ${kind === "self" ? "calls itself" : `${kind === "return" ? "returns to" : kind === "create" ? "creates" : kind === "destroy" ? "destroys" : "→"} <b>${nameOf(m.to)}</b>`}${m.label ? ` · <code>${esc(m.label)}</code>` : ""}`, text: m.text || (m.note ? esc(m.note) : "") }; }),
      { all: true, title: spec.doneTitle || "The whole exchange", text: spec.done || `${messages.length} messages. Read the numbers in order: each arrow is one call or one answer.` }];
    let model = null, current = null;
    function draw() {
      layoutProblems = [];
      model = lnLayout({ ...spec, id }, roomOf(stage, 900) - 2, warn);
      container.dataset.layout = model.mode;
      root.innerHTML = "";
      const v = model.view;
      setAttrs(root, { viewBox: `0 0 ${v.w} ${v.h}`, width: v.w, height: v.h });
      const groupLayer = svg("g", { class: "ln-groups" }, root), laneLayer = svg("g", { class: "ln-lanes" }, root), actLayer = svg("g", { class: "ln-acts" }, root), tabLayer = svg("g", { class: "ln-tabs" }, root), msgLayer = svg("g", { class: "ln-msgs" }, root);
      model.frames.forEach((f) => {
        const g = svg("g", { class: `ln-group ln-group-${f.kind}`, "data-id": f.id, "data-from": f.from, "data-to": f.to }, groupLayer);
        svg("rect", { class: "ln-group-box", x: f.x, y: f.y, width: f.w, height: f.h, rx: 10 }, g);
        const tab = svg("g", { class: `ln-group ln-group-${f.kind}`, "data-from": f.from, "data-to": f.to }, tabLayer);      /* the tab lies above the activation bars */
        svg("path", { class: "ln-group-tab", d: `M${f.x} ${f.y + 10} Q${f.x} ${f.y} ${f.x + 10} ${f.y} H${f.x + f.tabW} V${f.y + 11} L${f.x + f.tabW - 7} ${f.y + 18} H${f.x} Z` }, tab);
        const text = svg("text", { class: "ln-group-label", x: f.x + 7, y: f.y + 13 }, tab);
        if (f.kind !== "frame") svg("tspan", { class: "ln-group-kind" }, text).textContent = f.kind;
        if (f.label) svg("tspan", { dx: f.kind === "frame" ? 0 : 5 }, text).textContent = f.label;
      });
      model.cols.forEach((c) => {
        const g = svg("g", { class: `ln-lane c-${c.tone}`, "data-id": c.id }, laneLayer), h = model.headH, w = model.head;
        svg("path", { class: "ln-life", d: `M${c.x} ${c.top + h} V${c.end === undefined ? v.h - 8 : c.end}` }, g);
        svg("rect", { class: "ln-head-box", x: cdRound(c.x - w / 2), y: cdRound(c.top), width: w, height: h, rx: 10 }, g);
        const tx = c.icon ? c.x + 11 : c.x;
        if (c.icon) svg("path", { class: "ln-icon", d: c.icon, transform: `translate(${cdRound(c.x - w / 2 + 8)} ${cdRound(c.top + h / 2 - 10)}) scale(${20 / 24})` }, g);
        svg("text", { class: "ln-name", x: tx, y: cdRound(c.top + (c.sub ? 19 : h / 2 + 4.5)), "text-anchor": "middle" }, g).textContent = c.label;
        if (c.sub) svg("text", { class: "ln-sub", x: tx, y: cdRound(c.top + 35), "text-anchor": "middle" }, g).textContent = c.sub;
      });
      model.acts.forEach((a) => svg("rect", { class: `ln-act c-${a.col.tone}`, x: cdRound(a.col.x - 5 + a.depth * 4), y: cdRound(a.y1), width: 10, height: cdRound(Math.max(8, a.y2 - a.y1)), rx: 4 }, actLayer));
      model.rows.forEach((R) => {
        const g = svg("g", { class: `ln-msg ln-${R.kind} c-${R.tone}`, "data-n": R.num }, msgLayer), open = R.kind === "return" || R.kind === "async";
        if (R.points) {
          const pts = R.points, last = pts.length - 1, ux = Math.sign(pts[last][0] - pts[last - 1][0]) || 1, tip = pts[last], line = pts.map((p) => p.slice());
          if (!open) line[last] = [tip[0] - ux * 10, tip[1]];
          const path = svg("path", { class: "ln-line", d: cdPath(line, 9) }, g);
          if (R.kind !== "return") path.setAttribute("pathLength", "1");
          svg("path", { class: `ln-head${open ? " ln-head-open" : ""}`, d: open ? `M${cdRound(tip[0] - ux * 9)} ${tip[1] - 6} L${cdRound(tip[0])} ${tip[1]} L${cdRound(tip[0] - ux * 9)} ${tip[1] + 6}` : headPath(tip, ux, 0, 12, 6.5) }, g);
        }
        if (R.cross) svg("path", { class: "ln-cross", d: `M${R.cross.x - 6.5} ${R.cross.y - 6.5} l13 13 M${R.cross.x + 6.5} ${R.cross.y - 6.5} l-13 13` }, g);      /* destroy: the lifeline ends here */
        svg("circle", { class: "ln-num", cx: cdRound(R.numAt.x), cy: R.numAt.y, r: 9.5 }, g);
        svg("text", { class: "ln-num-text", x: cdRound(R.numAt.x), y: R.numAt.y + 4, "text-anchor": "middle" }, g).textContent = String(R.num);
        if (R.label) svg("text", { class: "ln-label", x: cdRound(R.labelAt.x + 2), y: cdRound(R.labelAt.y) }, g).textContent = R.label;
        if (R.note) svg("text", { class: "ln-note", x: cdRound(R.noteAt.x + 2), y: cdRound(R.noteAt.y) }, g).textContent = R.note;
      });
      paint(current, false);
    }
    /* a step: the messages up to step.upto are drawn; step.highlight (default: the last of them) is "now"; later ones are faint.
       all: true (or no upto) = everything lit: the diagram as a whole */
    function paint(step, animate) {
      current = step || null;
      const all = !step || step.all || step.upto === undefined, upto = all ? messages.length : Number(step.upto), now = new Set((step && step.highlight ? step.highlight : all ? [] : [upto]).map(Number));
      container.classList.toggle("has-focus", !all);
      root.querySelectorAll(".ln-msg").forEach((g) => { const n = Number(g.dataset.n); g.classList.toggle("is-now", !all && now.has(n)); g.classList.toggle("is-done", !all && n <= upto && !now.has(n)); g.classList.toggle("is-next", !all && n > upto); });
      root.querySelectorAll(".ln-group").forEach((g) => g.classList.toggle("is-next", !all && Number(g.dataset.from) > upto));
      container.classList.remove("ln-play");
      if (animate && !all && !reducedMotion()) { void container.offsetWidth; container.classList.add("ln-play"); }
    }
    const bar = stepBar(container, steps, (step, index, animate) => { paint(step, animate); if (spec.onStep) spec.onStep(step, index, api); }, { play: true, hold: spec.hold || 1500 });
    function check() {
      const found = layoutProblems.slice(), box = root.getBoundingClientRect(), name = `lanes "${id}" (${model.mode})`;
      if (!box.width) return found;
      const scale = box.width / model.view.w;
      if (scale * 11 < 10.95) found.push(`${name}: drawn at ${Math.round(scale * 100)}%: 11 px text is ${(scale * 11).toFixed(1)} px`);
      if (stage.scrollWidth > stage.clientWidth + 1) found.push(`${name}: the picture is wider than its box (it scrolls sideways)`);
      root.querySelectorAll(".ln-lane").forEach((g) => { const frame = g.querySelector(".ln-head-box").getBBox(); g.querySelectorAll("text").forEach((text) => { const t = text.getBBox(); if (t.x < frame.x + 2 || t.x + t.width > frame.x + frame.width - 2) found.push(`${name}: “${text.textContent}” is wider than the header of lane ${g.dataset.id}: give the lane a short: label`); }); });
      root.querySelectorAll(".ln-tabs .ln-group").forEach((g) => { const text = g.querySelector(".ln-group-label").getBBox(), tab = g.querySelector(".ln-group-tab").getBBox(); if (text.x + text.width > tab.x + tab.width - 4) found.push(`${name}: the group label “${g.querySelector(".ln-group-label").textContent}” is wider than its tab`); });
      const texts = [...root.querySelectorAll(".ln-label, .ln-note")], solids = [...root.querySelectorAll(".ln-num, .ln-head-box, .ln-group-tab")];
      texts.forEach((text, k) => {
        const t = text.getBoundingClientRect(), over = (r) => Math.min(t.right, r.right) - Math.max(t.left, r.left) > 2 && Math.min(t.bottom, r.bottom) - Math.max(t.top, r.top) > 2, n = text.parentNode.dataset.n;
        if (t.left < box.left - 1 || t.right > box.right + 1) found.push(`${name}: “${text.textContent}” (message ${n}) is cut off at the picture's edge: a shorter label`);
        solids.forEach((node) => { if (over(node.getBoundingClientRect())) found.push(`${name}: “${text.textContent}” (message ${n}) lies on ${node.classList.contains("ln-num") ? `the number ${node.parentNode.dataset.n}` : node.classList.contains("ln-head-box") ? `the header of ${node.parentNode.dataset.id}` : "a group's tab"}`); });
        texts.slice(k + 1).forEach((other) => { if (over(other.getBoundingClientRect())) found.push(`${name}: “${text.textContent}” and “${other.textContent}” lie on each other`); });
      });
      return [...new Set(found)];
    }
    const api = { kind: "lanes", id, el: container, svg: root, check, go: bar.go, next: bar.next, back: bar.back, replay: bar.replay, reset: bar.reset, play: bar.play, pause: bar.pause,
      get index() { return bar.index; }, get count() { return bar.count; }, get card() { return bar.card; }, get playing() { return bar.playing; }, get layout() { return model.mode; }, get model() { return model; }, get problems() { return layoutProblems.slice(); } };
    WIDGETS[id] = api; STEPPED[id] = api;
    container.dataset.stepped = id; container.dataset.widget = id;
    draw();
    bar.go(spec.start === undefined ? steps.length - 1 : spec.start, { animate: false });
    if (typeof console !== "undefined" && model.mode === "wide") lnLayout({ ...spec, id }, 338, (text) => { if (!seen.has(text)) { seen.add(text); console.warn(text); } });   /* a desktop run also reports a bad phone layout */
    watchRoom(stage, draw);
    return api;
  }
  lanes.get = (id) => (WIDGETS[id] && WIDGETS[id].kind === "lanes" ? WIDGETS[id] : null);
  lanes.ids = () => Object.keys(WIDGETS).filter((id) => WIDGETS[id].kind === "lanes");
  lanes.check = widgetCheck("lanes");
  /* no browser needed. It also estimates what the browser's check() measures (text on a number / header / tab / other text) */
  lanes.layout = (spec, width = 900) => { const found = []; const model = lnLayout(spec, width, (text) => { if (!found.includes(text)) found.push(text); }, { estimate: true }); return { ...model, problems: found }; };
  lanes.kinds = LN_KINDS;

  /* ══ LESSON LIST: the lesson pages that exist, as paths below lessons/ (see LESSON LINKS in the header) ══
     Written by `node tools/check.mjs lessons` (and by tools/build-site.mjs into the public copy): do not edit it by hand. */
  const LESSON_PAGES = [/* lessons:start */
    "00-oo-foundations/00-01-objects-interfaces-dispatch.html",
    "00-oo-foundations/00-02-classes-and-class-diagrams.html",
    "00-oo-foundations/00-03-class-vs-interface-inheritance.html",
    "00-oo-foundations/00-04-composition-and-delegation.html",
    "00-oo-foundations/00-05-object-and-sequence-diagrams.html",
    "01-introduction/01-01-what-is-a-pattern.html",
    "01-introduction/01-02-mvc.html",
    "01-introduction/01-03-template-and-catalog.html",
    "01-introduction/01-04-program-to-an-interface.html",
    "01-introduction/01-05-designing-for-change.html",
    "01-introduction/01-06-select-and-use.html",
    "02-lexi/02-01-document-structure.html",
    "02-lexi/02-02-formatting.html",
    "02-lexi/02-03-embellishment.html",
    "02-lexi/02-04-look-and-feel.html",
    "02-lexi/02-05-window-systems.html",
    "02-lexi/02-06-user-operations.html",
    "02-lexi/02-07-traversal.html",
    "02-lexi/02-08-analysis.html",
    "03-creational/03-01-abstract-factory.html",
    "03-creational/03-02-builder.html",
    "03-creational/03-03-factory-method.html",
    "03-creational/03-04-prototype.html",
    "03-creational/03-05-singleton.html",
    "03-creational/03-06-creational-discussion.html",
    "04-structural/04-01-adapter.html",
    "04-structural/04-02-bridge.html",
    "04-structural/04-03-composite.html",
    "04-structural/04-04-decorator.html",
    "04-structural/04-05-facade.html",
    "04-structural/04-06-flyweight.html",
    "04-structural/04-07-proxy.html",
    "04-structural/04-08-structural-discussion.html",
    "05-behavioral/05-01-chain-of-responsibility.html",
    "05-behavioral/05-02-command.html",
    "05-behavioral/05-03-interpreter.html",
    "05-behavioral/05-04-iterator.html",
    "05-behavioral/05-05-mediator.html",
    "05-behavioral/05-06-memento.html",
    "05-behavioral/05-07-observer.html",
    "05-behavioral/05-08-state.html",
    "05-behavioral/05-09-strategy.html",
    "05-behavioral/05-10-template-method.html",
    "05-behavioral/05-11-visitor.html",
    "05-behavioral/05-12-behavioral-discussion.html",
    "06-conclusion/06-01-what-to-expect.html",
    "06-conclusion/06-02-history-and-community.html",
    "06-conclusion/06-03-overuse-and-language-features.html",
    "07-games-and-modern-cpp/07-01-game-loop.html",
    "07-games-and-modern-cpp/07-02-update-method.html",
    "07-games-and-modern-cpp/07-03-component-ecs.html",
    "07-games-and-modern-cpp/07-04-object-pool.html",
    "07-games-and-modern-cpp/07-05-event-queue.html",
    "07-games-and-modern-cpp/07-06-raii-and-ownership.html",
    "07-games-and-modern-cpp/07-07-crtp-and-policies.html",
    "07-games-and-modern-cpp/07-08-type-erasure.html",
    "07-games-and-modern-cpp/07-09-delegates-and-signals.html",
    "08-backend/08-01-dependency-injection.html",
    "08-backend/08-02-repository.html",
    "08-backend/08-03-unit-of-work.html",
    "08-backend/08-04-null-object.html",
    "08-backend/08-05-middleware-pipelines.html",
    "08-backend/08-06-mvc-mvvm.html",
    "08-backend/08-07-circuit-breaker.html",
    "08-backend/08-08-retry-backoff.html",
    "08-backend/08-09-outbox-and-reactive.html",
    "09-capstone/09-01-finish-lexi.html",
    "09-capstone/09-02-pattern-hunt.html",
    "glossary.html",
  /* lessons:end */];
  /* "04-structural/04-04-decorator.html" for a link to one of this course's lesson pages (href as written in the page; base = that page's
     address), "" for anything else (another site, index.html, a bare #anchor, a file that is no page) */
  function lessonPath(href, base) {
    try {
      const from = new URL(base || (typeof location !== "undefined" ? location.href : "http://course.invalid/lessons/00-module/page.html")), to = new URL(String(href), from);
      const found = /\/lessons\/((?:[^/]+\/)?[^/]+\.html)$/.exec(decodeURIComponent(to.pathname));
      return found && to.protocol === from.protocol && to.host === from.host ? found[1] : "";
    } catch (error) { return ""; }
  }
  const lessons = {
    list: () => LESSON_PAGES.slice(), path: lessonPath,
    has: (href, base) => LESSON_PAGES.includes(lessonPath(href, base)),
    coming: (href, base) => { const page = lessonPath(href, base); return Boolean(page) && !LESSON_PAGES.includes(page); },     /* a lesson page that is not written yet */
    /* <a href>label →</a>, or for a lesson that is not written yet: the label as plain text + "(coming)" */
    link: (href, label, base) => (String(href)[0] === "#" ? `<a href="${esc(href)}">${label} ↓</a>`      /* a place on this page: always a link */
      : lessons.coming(href, base)
      ? `<span class="lesson-coming" data-coming="${esc(href)}">${label} <em>(coming)</em></span>`
      : `<a href="${esc(href)}">${label} →</a>`),
  };

  /* ══ COMPARE: N cards side by side (see COMPARE in the header) ══ */
  function compare(container, spec) {
    const id = widgetId(spec.id || container.id, "compare"), cards = spec.cards || [], problems = [];
    container.classList.add("cmp");
    container.innerHTML = "";
    const labels = [];
    cards.forEach((card) => (card.rows || []).forEach((row) => { if (!labels.includes(row.label)) labels.push(row.label); }));
    const plain = (html) => stripTags(html).toLowerCase().replace(/\s+/g, " ").trim(), rowOf = (card, label) => (card.rows || []).find((row) => row.label === label) || { label, items: [] };
    const itemsOf = (card, label) => { const items = rowOf(card, label).items; return items == null ? [] : Array.isArray(items) ? items : [items]; };
    const same = Object.fromEntries(labels.map((label) => [label, new Set(cards.map((card) => itemsOf(card, label).map(plain).join("|"))).size <= 1]));
    const shared = (label, item) => cards.every((card) => itemsOf(card, label).some((other) => plain(other) === plain(item)));
    const canDiff = spec.diff !== false && cards.length > 1 && labels.length > 0;
    let toggle = null;
    if (spec.title || canDiff) {
      const head = el("div", "cmp-bar", spec.title ? `<span><span class="ig-title">${spec.title}</span>${spec.sub ? ` <span class="ig-sub">${spec.sub}</span>` : ""}</span>` : "<span></span>");
      if (canDiff) { toggle = el("button", "cmp-toggle", "≠ Highlight the differences"); toggle.type = "button"; toggle.setAttribute("aria-pressed", "false"); head.append(toggle); }
      container.append(head);
    }
    /* filter: true = a search box · filter: { search: false, tags: [{ id, label, text }], all: "All", placeholder } = tag buttons (a card
       names its tags: tags: ["creational", "starter"]) and / or the search box. Cards that do not match are taken out of the grid */
    const filterSpec = spec.filter === true ? {} : spec.filter || null, tags = (filterSpec && filterSpec.tags) || [];
    let filterBar = null, countLine = null, searchBox = null;
    if (filterSpec) {
      filterBar = el("div", "cmp-filter");
      if (tags.length) {
        const pick = el("div", "pick cmp-tags", [{ id: "", label: filterSpec.all || "All" }, ...tags].map((tag) => `<button type="button" data-tag="${esc(tag.id)}" aria-pressed="${tag.id ? "false" : "true"}">${tag.label || esc(tag.id)}</button>`).join(""));
        pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "Filter the cards");
        filterBar.append(pick);
      }
      if (filterSpec.search !== false) {
        searchBox = el("input", "cmp-search"); searchBox.type = "search"; searchBox.placeholder = filterSpec.placeholder || "Search the cards…"; searchBox.setAttribute("aria-label", filterSpec.placeholder || "Search the cards");
        filterBar.append(searchBox);
      }
      countLine = el("p", "cmp-count muted small"); countLine.setAttribute("aria-live", "polite");
      container.append(filterBar, countLine);
    }
    const grid = el("div", "cmp-grid"), hasMini = cards.some((card) => card.mini), hasLink = cards.some((card) => card.link), span = 1 + (hasMini ? 1 : 0) + labels.length + (hasLink ? 1 : 0);
    grid.style.setProperty("--cols", String(clamp(Number(spec.cols) || Math.min(cards.length, 3), 1, 4)));
    const minis = [];
    cards.forEach((card, k) => {
      const tone = toneOf(card.tone, "plumbing"), box = el("article", `cmp-card c-${tone}${card.picked ? " is-picked" : ""}`);
      box.style.gridRow = `span ${span}`;
      if (card.id) box.dataset.card = card.id;
      /* picked: true / "This lesson" = the card the page is about: an outline in the "picked" color and a small flag */
      box.append(el("header", "cmp-head", `${card.icon ? icon(card.icon, { size: 22 }) : ""}<div><h4>${card.title || ""}</h4>${card.sub ? `<p class="cmp-sub">${card.sub}</p>` : ""}</div>${card.picked ? `<span class="cmp-flag">${card.picked === true ? "this lesson" : card.picked}</span>` : ""}`));
      if (hasMini) { const mini = el("div", "cmp-mini"); box.append(mini); if (card.mini) minis.push({ mini, spec: card.mini, k }); }
      labels.forEach((label) => {
        const items = itemsOf(card, label), row = el("section", `cmp-row ${same[label] ? "is-same" : "is-diff"}`);
        row.dataset.label = label;
        row.innerHTML = `<span class="cmp-label">${esc(label)}</span>${items.length ? `<ul>${items.map((item) => `<li class="${shared(label, item) ? "is-shared" : "is-own"}">${item}</li>`).join("")}</ul>` : '<p class="muted cmp-none">—</p>'}`;
        box.append(row);
      });
      if (hasLink) box.append(el("footer", "cmp-foot", card.link ? lessons.link(card.link.href || card.link, card.link.label || "Open the lesson") : ""));
      grid.append(box);
    });
    container.append(grid);
    if (canDiff) container.append(el("p", "cmp-hint muted small", "Highlighted = what only this card says. Faded = the same in every card."));
    keepCode(grid);
    /* the mini pictures are built once the cards are in the page: they measure their own box */
    const built = minis.map(({ mini, spec: m, k }) => {
      if (typeof m === "string") { mini.innerHTML = m; return null; }
      const own = el("div"); mini.append(own);
      if (m.html) { own.innerHTML = m.html; return null; }
      if (m.classes) return classDiagram(own, { legend: false, ...m, mini: true, id: m.id || `${id}-mini${k + 1}` });
      if (m.lanes) return lanes(own, { legend: false, ...m, mini: true, id: m.id || `${id}-mini${k + 1}` });
      return infographic(own, { ...m, mini: true, id: m.id || `${id}-mini${k + 1}` });
    });
    const setDiff = (on) => { container.classList.toggle("cmp-diff", Boolean(on)); if (toggle) toggle.setAttribute("aria-pressed", String(Boolean(on))); };
    /* the filter: a tag (its id, "" = all) and / or words (every word must be in the card's text) */
    const boxes = [...grid.children], cardText = boxes.map((box) => box.textContent.toLowerCase());
    let tagNow = "", wordsNow = "";
    function applyFilter(tag = tagNow, words = wordsNow) {
      tagNow = tags.some((t) => t.id === tag) ? tag : ""; wordsNow = String(words || "");
      const needles = wordsNow.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      boxes.forEach((box, k) => { const keep = (!tagNow || (cards[k].tags || []).includes(tagNow)) && needles.every((word) => cardText[k].includes(word)); box.hidden = !keep; if (keep) shown += 1; });
      container.classList.toggle("cmp-empty", shown === 0);
      if (filterBar) filterBar.querySelectorAll("[data-tag]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.tag === tagNow)));
      if (searchBox && searchBox.value !== wordsNow) searchBox.value = wordsNow;
      const tagInfo = tags.find((t) => t.id === tagNow);
      if (countLine) countLine.innerHTML = `Showing ${shown} of ${cards.length}${tagInfo && tagInfo.text ? `: ${tagInfo.text}` : ""}${shown ? "" : ". Nothing matches: clear the search."}`;
      return shown;
    }
    if (filterBar) {
      filterBar.addEventListener("click", (event) => { const button = event.target.closest("[data-tag]"); if (button) applyFilter(button.dataset.tag, wordsNow); });
      if (searchBox) searchBox.addEventListener("input", () => applyFilter(tagNow, searchBox.value));
      applyFilter(filterSpec.tag || "", "");
    }
    const pickCard = (ref) => boxes.forEach((box, k) => box.classList.toggle("is-picked", ref !== null && ref !== undefined && (ref === k || ref === cards[k].id)));
    if (toggle) toggle.addEventListener("click", () => setDiff(!container.classList.contains("cmp-diff")));
    if (spec.diffOn) setDiff(true);
    function check() {
      const found = problems.slice();
      grid.querySelectorAll(".cmp-card").forEach((box, k) => {
        const name = `compare "${id}": card ${k + 1} (${stripTags(cards[k].title || "")})`, mini = box.querySelector(".cmp-mini");
        if (!box.clientWidth) return;
        if (mini && mini.scrollWidth > mini.clientWidth + 1) found.push(`${name}: its mini picture is ${mini.scrollWidth} px wide, the card has ${mini.clientWidth}: a smaller picture`);
        box.querySelectorAll(".cd-stage, .ig-stage, .ln-stage").forEach((stage) => { if (stage.scrollWidth > stage.clientWidth + 1) found.push(`${name}: its mini picture scrolls sideways (${stage.scrollWidth} px in ${stage.clientWidth})`); });
        if (box.scrollWidth > box.clientWidth + 1) found.push(`${name}: its text is wider than the card`);
      });
      return found;
    }
    const api = { kind: "compare", id, el: container, check, minis: built, toggle: setDiff, filter: applyFilter, pick: pickCard,
      get diff() { return container.classList.contains("cmp-diff"); }, get count() { return cards.length; }, get shown() { return boxes.filter((box) => !box.hidden).length; } };
    WIDGETS[id] = api;
    container.dataset.widget = id;
    return api;
  }
  compare.get = (id) => (WIDGETS[id] && WIDGETS[id].kind === "compare" ? WIDGETS[id] : null);
  compare.ids = () => Object.keys(WIDGETS).filter((id) => WIDGETS[id].kind === "compare");
  compare.check = widgetCheck("compare");

  /* ══ GRAPH: a node-link map on a grid (see GRAPH in the header) ══ */
  const GR = { wide: { w: 150, h: 40, gapX: 77, gapY: 40, char: 6.6 }, compact: { w: 92, h: 40, gapX: 34, gapY: 38, char: 6.3 } };
  /* The grid, from the data alone (no DOM; nominal cell sizes): which node is where, each edge as a straight line from box edge to
     box edge, and what is wrong (an unknown id, two nodes in one cell, an edge through a node, a label too long for its node) */
  function grLayout(spec, mode = "wide", warn = () => {}) {
    const compact = mode === "compact", o = GR[compact ? "compact" : "wide"], name = `graph "${spec.id || ""}" (${compact ? "compact" : "wide"})`;
    const cols = Math.max(1, Number((compact && spec.compact && spec.compact.cols) || spec.cols) || 3), cells = {};
    const nodes = (spec.nodes || []).map((node) => {
      const at = (compact && node.compact && node.compact.at) || node.at || [1, 1], col = Number(at[0]) || 1, row = Number(at[1]) || 1;
      const label = String(compact && node.short ? node.short : node.label == null ? node.id : node.label);
      const box = { id: node.id, node, col, row, label, tone: toneOf(node.kind || node.tone), x: (col - 1) * (o.w + o.gapX), y: (row - 1) * (o.h + o.gapY), w: o.w, h: o.h };
      box.cx = box.x + box.w / 2; box.cy = box.y + box.h / 2;
      if (col > cols) warn(`${name}: node "${node.id}" is in column ${col}; the grid has ${cols} (cols)`);
      if (cells[`${col}|${row}`]) warn(`${name}: the nodes "${cells[`${col}|${row}`]}" and "${node.id}" are in the same cell (column ${col}, row ${row})`); else cells[`${col}|${row}`] = node.id;
      const lines = opWrap(label, Math.max(4, Math.floor((o.w - 10) / o.char)), false);
      if (lines.length > 2 || lines.some((line) => line.length * o.char > o.w - 6)) warn(`${name}: the label “${label}” may not fit its node "${node.id}"${compact ? ": give the node a short: label" : ": a shorter label"}`);
      return box;
    });
    const byId = Object.fromEntries(nodes.map((box) => [box.id, box]));
    const clip = (a, b) => { const dx = b.cx - a.cx, dy = b.cy - a.cy, t = Math.min(dx ? (a.w / 2 + 3) / Math.abs(dx) : Infinity, dy ? (a.h / 2 + 3) / Math.abs(dy) : Infinity); return [a.cx + dx * t, a.cy + dy * t]; };
    const edges = (spec.edges || []).map((edge, k) => {
      const a = byId[edge.from], b = byId[edge.to], n = edge.n === undefined ? k + 1 : edge.n;
      if (!a || !b) { warn(`${name}: edge ${n} (${edge.from} → ${edge.to}) names a node that does not exist`); return null; }
      if (a === b) { warn(`${name}: edge ${n} joins "${edge.from}" to itself: a graph edge needs two nodes`); return null; }
      const p = clip(a, b), q = clip(b, a), length = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      for (let s = 4; s < length - 4; s += 4) {
        const x = p[0] + ((q[0] - p[0]) * s) / length, y = p[1] + ((q[1] - p[1]) * s) / length;
        const over = nodes.find((box) => box !== a && box !== b && x > box.x - 2 && x < box.x + box.w + 2 && y > box.y - 2 && y < box.y + box.h + 2);
        if (over) { warn(`${name}: edge ${n} (${edge.from} → ${edge.to}) runs through the node "${over.id}": put the two nodes in neighboring cells, or move "${over.id}"`); break; }
      }
      return { k, n, edge, from: edge.from, to: edge.to, both: Boolean(edge.both), tone: toneOf(edge.tone, "message"), points: [p, q] };
    }).filter(Boolean);
    const rows = Math.max(1, ...nodes.map((box) => box.row), ...(spec.captions || []).map((c) => Number(c.row) || 1));
    return { mode: compact ? "compact" : "wide", cols, rows, nodes, byId, edges, view: { x: 0, y: 0, w: cols * o.w + (cols - 1) * o.gapX, h: rows * o.h + (rows - 1) * o.gapY } };
  }

  function graph(container, spec) {
    const problems = [], warn = (text) => { if (!problems.includes(text)) { problems.push(text); if (typeof console !== "undefined") console.warn(text); } };
    const id = widgetId(spec.id || container.id, "graph"), data = { ...spec, id }, steps = spec.steps || [];
    const layouts = { wide: grLayout(data, "wide", warn), compact: grLayout(data, "compact", warn) };
    const nodeSpecs = spec.nodes || [], nodeById = Object.fromEntries(nodeSpecs.map((node) => [node.id, node]));
    const edgeList = layouts.wide.edges, words = { out: "Refers to", in: "Referred to by", none: "No arrows.", ...(spec.words || {}) };
    const nameOf = (ref) => esc((nodeById[ref] || {}).label || ref);
    container.classList.add("gr");
    container.innerHTML = "";
    if (spec.title) container.append(el("p", "gr-head", `${spec.title}${spec.sub ? ` <small>${spec.sub}</small>` : ""}`));
    const stage = el("div", "gr-stage"), grid = el("div", "gr-grid"), root = svg("svg", { class: "gr-svg", "aria-hidden": "true" });
    grid.setAttribute("role", "group"); grid.setAttribute("aria-label", spec.label || stripTags(spec.title || "Graph"));
    const buttons = {};
    nodeSpecs.forEach((node) => {
      const label = node.label == null ? node.id : node.label;
      const button = el("button", `gr-node c-${toneOf(node.kind || node.tone)}`, node.short ? `<span class="gr-full">${esc(label)}</span><span class="gr-short">${esc(node.short)}</span>` : esc(label));
      button.type = "button"; button.dataset.id = node.id; button.setAttribute("aria-pressed", "false"); button.setAttribute("aria-label", stripTags(`${label}${node.meta ? `, ${node.meta}` : ""}`));
      grid.append(button); buttons[node.id] = button;
    });
    const captions = (spec.captions || []).map((caption) => { const p = el("p", "gr-caption", esc(caption.label || "")); grid.append(p); return { p, caption }; });
    stage.append(grid, root);
    container.append(stage);
    if (spec.legend && spec.legend.length) container.append(el("ul", "gr-key", spec.legend.map((item) => `<li class="c-${toneOf(item.kind || item.tone)}"><i></i>${item.label}</li>`).join("")));
    const info = el("div", "gr-info"); info.setAttribute("aria-live", "polite");
    container.append(info);
    const numbered = spec.numbers !== false, listed = spec.list === undefined ? edgeList.some((E) => E.edge.label) : Boolean(spec.list);
    const refs = listed ? el("ol", "gr-refs", edgeList.map((E) => `<li data-k="${E.k}" class="c-${E.tone}"><b class="gr-chip">${esc(E.n)}</b><span><b>${nameOf(E.from)} ${E.both ? "↔" : "→"} ${nameOf(E.to)}</b>${E.edge.label ? ` <span class="gr-why">${esc(E.edge.label)}</span>` : ""}</span></li>`).join("")) : null;
    if (refs) container.append(refs);
    const edgeEls = {};
    edgeList.forEach((E) => {
      const g = svg("g", { class: `gr-edge c-${E.tone}`, "data-k": E.k, "data-n": E.n }, root);
      svg("line", { class: "gr-line" }, g); svg("polygon", { class: "gr-tip" }, g);
      if (E.both) svg("polygon", { class: "gr-tail" }, g);
      if (numbered) { svg("circle", { class: "gr-num", r: 10 }, g); svg("text", { class: "gr-num-text" }, g).textContent = String(E.n); }
      edgeEls[E.k] = g;
    });

    /* the grid's places: the wide ones, or on a phone (≤ 560 px) a node's compact: { at } and the spec's compact: { cols } */
    const phone = typeof matchMedia !== "undefined" ? matchMedia("(max-width: 560px)") : null;
    let mode = "";
    function place() {
      mode = phone && phone.matches ? "compact" : "wide";
      const model = layouts[mode];
      container.dataset.layout = mode;
      grid.style.setProperty("--cols", String(model.cols));
      model.nodes.forEach((box) => { buttons[box.id].style.gridColumn = String(box.col); buttons[box.id].style.gridRow = String(box.row); });
      captions.forEach(({ p, caption }) => { p.style.gridRow = String((mode === "compact" && caption.compact && caption.compact.row) || caption.row || model.rows + 1); });
    }
    /* the arrows are measured from the page: from box edge to box edge, the numbered circle near the tail (in the middle of a two-way one) */
    let drawn = [];
    function draw() {
      const base = stage.getBoundingClientRect();
      if (!base.width) return;
      setAttrs(root, { viewBox: `0 0 ${cdRound(base.width)} ${cdRound(base.height)}` });
      const boxOf = (ref) => { const r = buttons[ref].getBoundingClientRect(); return { cx: r.left - base.left + r.width / 2, cy: r.top - base.top + r.height / 2, hw: r.width / 2 + 3, hh: r.height / 2 + 3 }; };
      const edgePoint = (a, b) => { const dx = b.cx - a.cx, dy = b.cy - a.cy, t = Math.min(dx ? a.hw / Math.abs(dx) : Infinity, dy ? a.hh / Math.abs(dy) : Infinity); return { x: a.cx + dx * t, y: a.cy + dy * t }; };
      const head = (tip, ux, uy) => { const bx = tip.x - ux * 9, by = tip.y - uy * 9; return `${cdRound(tip.x)},${cdRound(tip.y)} ${cdRound(bx - uy * 4.5)},${cdRound(by + ux * 4.5)} ${cdRound(bx + uy * 4.5)},${cdRound(by - ux * 4.5)}`; };
      drawn = edgeList.map((E) => {
        const a = boxOf(E.from), b = boxOf(E.to), p = edgePoint(a, b), q = edgePoint(b, a), length = Math.hypot(q.x - p.x, q.y - p.y) || 1, ux = (q.x - p.x) / length, uy = (q.y - p.y) / length;
        const g = edgeEls[E.k], start = E.both ? { x: p.x + ux * 7, y: p.y + uy * 7 } : p;
        setAttrs(g.querySelector(".gr-line"), { x1: cdRound(start.x), y1: cdRound(start.y), x2: cdRound(q.x - ux * 7), y2: cdRound(q.y - uy * 7) });
        g.querySelector(".gr-tip").setAttribute("points", head(q, ux, uy));
        if (E.both) g.querySelector(".gr-tail").setAttribute("points", head(p, -ux, -uy));
        const at = E.edge.at !== undefined ? Number(E.edge.at) : E.both ? 0.5 : Math.min(0.5, 14 / length + 0.04), cx = p.x + (q.x - p.x) * at, cy = p.y + (q.y - p.y) * at;
        if (numbered) { setAttrs(g.querySelector(".gr-num"), { cx: cdRound(cx), cy: cdRound(cy) }); setAttrs(g.querySelector(".gr-num-text"), { x: cdRound(cx), y: cdRound(cy + 0.5) }); }
        return { E, p, q, cx, cy };
      });
    }

    /* what is lit: the picked node with its edges and neighbors, else the step's focus. null = everything */
    let picked = null, current = null;
    const touching = (ref) => edgeList.filter((E) => E.from === ref || E.to === ref);
    function litNow() {
      if (picked) { const mine = touching(picked); return { nodes: new Set([picked, ...mine.flatMap((E) => [E.from, E.to])]), edges: new Set(mine.map((E) => E.k)) }; }
      const step = current;
      if (!step || (!step.focus && !step.edges && !step.around)) return null;
      const around = step.around ? touching(step.around) : [];
      const nodes = new Set([...(step.focus || []), ...(step.around ? [step.around, ...around.flatMap((E) => [E.from, E.to])] : [])]);
      let edges = step.edges ? edgeList.filter((E) => step.edges.map(String).includes(String(E.n))) : step.around ? around : edgeList.filter((E) => nodes.has(E.from) && nodes.has(E.to));
      if (step.edges && step.around) edges = [...new Set([...edges, ...around])];
      if (!step.focus && !step.around) edges.forEach((E) => { nodes.add(E.from); nodes.add(E.to); });
      return { nodes, edges: new Set(edges.map((E) => E.k)) };
    }
    function describe(node) {
      const line = (list, word) => (list.length ? `<p><b>${esc(word)}:</b> ${list.join(" · ")}</p>` : "");
      const out = edgeList.filter((E) => E.from === node.id).map((E) => `${nameOf(E.to)}${E.edge.label ? ` (${esc(E.edge.label)})` : ""}`);
      const back = edgeList.filter((E) => E.to === node.id).map((E) => `${nameOf(E.from)}${E.edge.label ? ` (${esc(E.edge.label)})` : ""}`);
      const link = node.link ? `<p>${lessons.link(node.link.href || node.link, node.link.label || esc(node.label || node.id))}</p>` : "";
      info.className = `gr-info c-${toneOf(node.kind || node.tone)}`;
      info.innerHTML = `<h4>${esc(node.label == null ? node.id : node.label)}${node.meta ? ` <span class="muted small">${node.meta}</span>` : ""}</h4>${node.info ? `<p>${node.info}</p>` : ""}`
        + line(out, words.out) + line(back, words.in) + (out.length + back.length ? "" : `<p>${words.none}</p>`) + link;
      keepCode(info);
    }
    function paint() {
      const lit = litNow();
      nodeSpecs.forEach((node) => { const button = buttons[node.id], on = node.id === picked; button.classList.toggle("is-picked", on); button.setAttribute("aria-pressed", String(on)); button.classList.toggle("is-dim", Boolean(lit) && !lit.nodes.has(node.id)); });
      edgeList.forEach((E) => edgeEls[E.k].classList.toggle("is-dim", Boolean(lit) && !lit.edges.has(E.k)));
      if (refs) refs.querySelectorAll("li").forEach((li) => li.classList.toggle("is-dim", Boolean(lit) && !lit.edges.has(Number(li.dataset.k))));
      container.classList.toggle("has-focus", Boolean(lit));
      if (picked && nodeById[picked]) describe(nodeById[picked]);
      else { info.className = "gr-info"; info.innerHTML = `<p class="muted">${spec.hint || "Tap a node: its arrows light up, and what it is, its links and its lesson show here."}</p>`; }
    }
    function pick(ref) { picked = ref && nodeById[ref] ? ref : null; paint(); }
    grid.addEventListener("click", (event) => { const button = event.target.closest(".gr-node"); if (button) pick(picked === button.dataset.id ? null : button.dataset.id); });

    const bar = steps.length ? stepBar(container, steps, (step, index) => { current = step; picked = null; paint(); if (spec.onStep) spec.onStep(step, index, api); }) : null;
    /* tests: what the page shows wrong right now (measured: an edge through a node, a number on a node or on another number, a label cut off) */
    function check() {
      const found = problems.filter((text) => text.includes(`(${mode})`) || !/\((wide|compact)\)/.test(text)), base = stage.getBoundingClientRect(), name = `graph "${id}" (${mode})`;
      if (!base.width) return found;
      if (stage.scrollWidth > stage.clientWidth + 1) found.push(`${name}: the grid is wider than its box (it scrolls sideways): fewer columns, or short: labels`);
      const rects = nodeSpecs.map((node) => { const r = buttons[node.id].getBoundingClientRect(); return { id: node.id, x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height }; });
      nodeSpecs.forEach((node) => { const button = buttons[node.id]; if (button.scrollWidth > button.clientWidth + 1 || button.scrollHeight > button.clientHeight + 1) found.push(`${name}: the label “${button.textContent.trim()}” does not fit its node "${node.id}"${mode === "compact" ? ": give the node a short: label" : ": a shorter label"}`); });
      drawn.forEach(({ E, p, q, cx, cy }, k) => {
        const what = `${name}: edge ${E.n} (${E.from} → ${E.to})`, length = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        for (let s = 3; s < length - 3; s += 3) {
          const x = p.x + ((q.x - p.x) * s) / length, y = p.y + ((q.y - p.y) * s) / length, over = rects.find((r) => r.id !== E.from && r.id !== E.to && x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h);
          if (over) { found.push(`${what} runs through the node "${over.id}"`); break; }
        }
        if (!numbered) return;
        rects.forEach((r) => { if (cx + 5 > r.x && cx - 5 < r.x + r.w && cy + 5 > r.y && cy - 5 < r.y + r.h)      /* the circle (r = 10) covers the node by more than 5 px */ found.push(`${what}: its number lies on the node "${r.id}"`); });
        drawn.slice(k + 1).forEach((other) => { if (Math.hypot(other.cx - cx, other.cy - cy) < 17) found.push(`${what}: its number lies on the number of edge ${other.E.n}: give one of them at: 0.3 … 0.7`); });
      });
      return [...new Set(found)];
    }
    const api = { kind: "graph", id, el: container, svg: root, layouts, check, pick, draw,
      go: (i, options) => (bar ? bar.go(i, options) : paint()), next: () => bar && bar.next(), back: () => bar && bar.back(), replay: () => bar && bar.replay(), reset: () => bar && bar.reset(),
      get picked() { return picked; }, get index() { return bar ? bar.index : 0; }, get count() { return steps.length; }, get card() { return bar ? bar.card : null; }, get layout() { return mode; }, get problems() { return problems.slice(); } };
    WIDGETS[id] = api;
    if (bar) { STEPPED[id] = api; container.dataset.stepped = id; }
    container.dataset.widget = id;
    place(); draw();
    if (bar) bar.go(spec.start || 0, { animate: false }); else paint();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => draw()).observe(stage);
    if (typeof window !== "undefined") window.addEventListener("resize", () => { const before = mode; place(); if (mode !== before) paint(); draw(); });
    return api;
  }
  graph.get = (id) => (WIDGETS[id] && WIDGETS[id].kind === "graph" ? WIDGETS[id] : null);
  graph.ids = () => Object.keys(WIDGETS).filter((id) => WIDGETS[id].kind === "graph");
  graph.check = widgetCheck("graph");                       /* every graph on the page: tools/check.mjs sweep fails on what it returns */
  graph.layout = (spec, mode = "wide") => { const found = []; const model = grLayout(spec, mode, (text) => found.push(text)); return { ...model, problems: found }; };   /* no browser needed */

  /* every stepped widget of the page (class diagrams, refactor views, lanes, stepped infographics, scenes) by id: tests click through them with one loop */
  /* ids(): what --every-step can walk = everything with at least one step (a class diagram without steps, such as a compare card's mini
     picture, is not listed). ids({ minis: false }) also leaves out the stepped mini pictures inside compare cards */
  const stepped = { get: (id) => STEPPED[id] || scene.get(id),
    ids: (options = {}) => [...scene.ids(), ...Object.keys(STEPPED).filter((id) => STEPPED[id].count > 0 && (options.minis !== false || !STEPPED[id].el.closest(".cmp-mini")))] };

  /* ══ QUIZ: step ③ "Check it" (see QUIZ in the header) ══ */
  const QUIZ_TAGS = {
    what: { label: "What is it?", kind: "client" }, why: { label: "Why was it built?", kind: "abstract" }, where: { label: "Where is it used?", kind: "concrete" },
    how: { label: "How does it work?", kind: "message" }, notfor: { label: "What is it NOT for?", kind: "fail" }, scenario: { label: "Real scenario", kind: "creation" },
  };
  let quizCount = 0;
  function quiz(container, questions) {
    quizCount += 1;
    const quizId = container.id || `quiz${quizCount}`;
    const tagChip = (tag) => { const info = QUIZ_TAGS[tag] || { label: tag, kind: "plumbing" }; return `<span class="chip quiz-tag c-${info.kind}">${esc(info.label)}</span>`; };
    container.classList.add("quiz");
    container.innerHTML = "";
    container.append(el("p", "quiz-coverage muted", `Covers: ${[...new Set(questions.map((q) => q.tag))].map(tagChip).join(" ")} · nothing is saved or scored.`));
    questions.forEach((question, index) => {
      const qid = `${quizId}-q${index + 1}`, card = el("section", "quiz-q");
      card.setAttribute("aria-labelledby", `${qid}-prompt`);
      card.append(el("div", "quiz-head", `<span class="quiz-num">Q${index + 1}</span>${tagChip(question.tag)}`));
      const prompt = el("div", "quiz-prompt", question.prompt);
      prompt.id = `${qid}-prompt`;
      card.append(prompt);
      if (question.options) {
        const list = el("div", "quiz-options"), status = el("p", "quiz-status"), retry = el("button", "quiz-retry", "↺ Try again");
        list.setAttribute("role", "group"); list.setAttribute("aria-labelledby", prompt.id); status.setAttribute("aria-live", "polite");
        retry.type = "button"; retry.hidden = true;
        const letter = (k) => String.fromCharCode(65 + k);
        const rows = question.options.map((option, k) => {
          const row = el("div", "quiz-option"), button = el("button", "quiz-choice", `<span class="quiz-mark" aria-hidden="true">${letter(k)}</span><span class="quiz-text">${option.text}</span>`);
          const explain = el("div", "quiz-explain", option.explain || "");
          button.type = "button"; button.setAttribute("aria-pressed", "false"); explain.id = `${qid}-o${k}`; explain.hidden = true; button.setAttribute("aria-describedby", explain.id);
          row.append(button, explain); list.append(row);
          button.addEventListener("click", () => {
            if (card.classList.contains("answered")) return;
            card.classList.add("answered");
            rows.forEach((r, j) => { r.row.classList.toggle("chosen", j === k); r.row.classList.add(r.option.correct ? "right" : "wrong"); r.button.setAttribute("aria-pressed", String(j === k)); r.button.querySelector(".quiz-mark").textContent = r.option.correct ? "✔" : "✗"; r.explain.hidden = false; });
            status.className = `quiz-status ${option.correct ? "right" : "wrong"}`;
            status.textContent = option.correct ? "✔ Right. Read the other explanations too: each one teaches something." : "✗ Not quite. Every option now explains itself; the ✔ one is correct.";
            retry.hidden = false;
          });
          return { row, button, explain, option };
        });
        retry.addEventListener("click", () => {
          card.classList.remove("answered");
          rows.forEach((r, j) => { r.row.classList.remove("chosen", "right", "wrong"); r.button.setAttribute("aria-pressed", "false"); r.button.querySelector(".quiz-mark").textContent = letter(j); r.explain.hidden = true; });
          status.className = "quiz-status"; status.textContent = ""; retry.hidden = true;
        });
        card.append(list, status, retry);
      } else {
        if (question.hint) card.append(el("p", "quiz-hint muted", `💡 Hint: ${question.hint}`));
        const notes = el("textarea", "quiz-notes"), button = el("button", "quiz-reveal", "🤔 Reveal the model answer"), answer = el("div", "quiz-answer", `<strong>Model answer</strong>${question.reveal || ""}`);
        notes.rows = 2; notes.placeholder = "Think first. Type your answer here if it helps (it isn't saved)."; notes.setAttribute("aria-label", "Your answer (not saved)");
        button.type = "button"; answer.id = `${qid}-answer`; answer.hidden = true; button.setAttribute("aria-expanded", "false"); button.setAttribute("aria-controls", answer.id);
        button.addEventListener("click", () => { const open = answer.hidden; answer.hidden = !open; button.setAttribute("aria-expanded", String(open)); button.textContent = open ? "🙈 Hide the model answer" : "🤔 Reveal the model answer"; card.classList.toggle("answered", open); });
        card.append(notes, button, answer);
      }
      container.append(card);
    });
    keepCode(container);
    return { el: container, count: questions.length };
  }
  quiz.tags = QUIZ_TAGS;

  if (typeof document !== "undefined") {                  /* code tabs need no page script: every .code-tabs is set up when the page has loaded */
    const bootTabs = () => codeTabs.all(document);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootTabs); else bootTabs();
  }

  return { sleep, fmt, num, signed, clamp, smoothstep, $, setText, setHtml, el, svg, rng, shuffled,
    stepper, slider, arrowhead, pointerToSvg,
    replay, wireAnimations, ticker, tween, player, pressOne, markCurrentNav, esc, chip, keepCode, explain, fillTokens, scene, onePicture,
    classDiagram, codeTabs, refactor, quiz, stepped, highlight, dedent, lanes, infographic, compare, graph, icon, lessons, stepBar };
})();

if (typeof module !== "undefined") module.exports = GofLab;
