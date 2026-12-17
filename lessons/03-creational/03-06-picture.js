/* 03-06 Discussion of creational patterns: the lesson in one picture. Format: ONE PICTURE in assets/lab.js.
   Its own file, so this lesson's cheat sheet (module 03) can load it like the other five.
   This lesson has no scene: the numbers are the picture's own reading order (the list under it). */
GofLab.onePicture.define("03-06", {
  title: "Creational patterns: subclass the creator, or pass a factory object",
  label: "The creational patterns compared: Factory Method subclasses the creator; Abstract Factory, Builder and Prototype pass a factory object; the cost of one new Graphic in each; how designs evolve",
  page: "03-06-creational-discussion.html",
  legend: { client: "client: GraphicTool", abstract: "abstract type, a factory interface", creation: "creation by subclassing", instance: "a factory object, a prototype", fail: "what it costs" },
  root: { gap: 24, items: [
    { label: "The question", n: 1, sub: "GraphicTool must create a Graphic whose class it cannot know. Who decides the class?", wrap: 90, narrow: { wrap: 40 } },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "Subclass the creator", n: 2, kind: "creation", icon: "switch", wrap: 40, sub: [
        "Factory Method (03-03)",
        "a new subclass only to change the product's class",
        "it can cascade to the creator's creator" ] },
      { label: "Pass a factory object", n: 3, kind: "instance", icon: "factory", wrap: 40, sub: [
        "Abstract Factory: a family, one call per product",
        "Builder: one complex product, step by step",
        "Prototype: the factory is the prototype, clone()" ] },
    ] },
    { id: "ways", label: "GraphicTool four ways: the cost of one new Graphic", n: 4, cols: 4, mid: { cols: 2 }, narrow: { cols: 1 }, items: [
      { label: "Factory Method", sub: "1 tool subclass", kind: "creation" },
      { label: "Abstract Factory", sub: "1 factory class", kind: "abstract" },
      { label: "Prototype", sub: "0 classes + clone()", kind: "instance" },
      { label: "Function, today", sub: "0 classes + a lambda", kind: "client" },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "The verdict for the editor", n: 5, wrap: 40, lines: [
        "Factory Method: easiest at first; subclasses multiply.",
        "Abstract Factory: no gain unless the factory hierarchy exists already.",
        "Prototype: probably the best fit; clone() also gives Duplicate." ] },
      { label: "Designs evolve", n: 6, wrap: 40, lines: [
        "Factory Method needs a new operation; the others need new classes.",
        "Start with Factory Method. Move to Abstract Factory, Prototype or Builder where more flexibility is needed." ] },
    ] },
    { plain: true, gap: 26, narrow: { cols: 1 }, items: [
      { label: "What each lets you vary", n: 7, wrap: 44, lines: [
        "Abstract Factory: families of product objects.",
        "Builder: how a composite object gets created.",
        "Factory Method: the subclass that is instantiated.",
        "Prototype: the class that is instantiated.",
        "Singleton: the sole instance of a class." ] },
      { label: "Today", n: 8, wrap: 44, lines: [
        "A lambda is often the whole factory.",
        "A DI container is a configurable factory for the application.",
        "A lambda gives no family, no steps, no Duplicate." ] },
    ] },
    { label: "What it costs", tone: "fail", wrap: 90, narrow: { wrap: 40 }, lines: [
      "Subclassing: a class per product, and changes that cascade upward.",
      "Factory objects: more classes and more indirection than the problem may need. If the class never changes, call the constructor." ] },
  ] },
  flow: [
    "<b>The question.</b> Who decides the class of the object your code creates?",
    "<b>Subclass.</b> Factory Method: a subclass of the creator overrides one operation.",
    "<b>Compose.</b> Pass a factory object: a family factory, a builder, or a prototype.",
    "<b>Four ways.</b> One new graphic costs a tool subclass, a factory class, nothing but <code>clone()</code>, or a lambda.",
    "<b>Verdict.</b> For the drawing editor, Prototype fits best and gives Duplicate.",
    "<b>Evolve.</b> Start with Factory Method; move on where the design needs more.",
    "<b>Five patterns.</b> What each one lets you vary.",
    "<b>Today.</b> Lambdas and DI containers are factories too; the patterns still cover what they cannot.",
  ],
});
