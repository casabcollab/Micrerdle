// Micrerdle case 028: Escherichia coli K1 (neonatal meningitis).
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "escherichia-coli-upec-k1",
  hints: [
    { type: "history",
      text: "Its genus is named after a German-Austrian pediatrician who found it in babies' stool in 1885." },
    { type: "special",
      text: "A harmless strain of it is the most-used lab organism in the world, the workhorse of genetic engineering." },
    { type: "biology",
      text: "This strain's capsule is made of the same sugar chains found on our own developing nerve cells, so the immune system barely recognizes it." },
    { type: "exposure",
      text: "Newborns pick it up from their mother's birth canal during delivery. It's the second most common cause of meningitis in newborns, and the most common in premature babies." },
    { type: "lab",
      text: "It's a gram-negative rod that ferments lactose: pink on MacConkey agar, with a green metallic sheen on EMB agar." },
    { type: "special",
      text: "Its close relatives cause most urinary tract infections, using P fimbriae to climb up to the kidneys." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    summary:
      "**E. coli K1** is the strain behind **neonatal meningitis**. It's a **gram-negative rod**: a **lactose fermenter** (pink on MacConkey, **green metallic sheen on EMB**), **indole-positive** and motile. Its **K1 capsule** is polysialic acid that mimics the sugars on human nerve cells (**NCAM**), helping it dodge the immune system and reach the CNS.\n\n" +
      "Neonatal meningitis \"big three\": **GBS, E. coli K1 and Listeria**. E. coli is **#2 overall** and **#1 in preterm** babies, picked up from mom's **birth canal**. Empiric treatment is **ampicillin + gentamicin** (or ampicillin + **cefotaxime** for meningitis; **ceftriaxone is avoided in newborns**).\n\n" +
      "The other E. coli to know: **UPEC**, the #1 cause of **UTIs** (**P fimbriae** → pyelonephritis); **EHEC** (O157:H7, Shiga-like toxin, **HUS**, doesn't ferment sorbitol); **ETEC** (traveler's diarrhea, heat-labile and heat-stable toxins); **EIEC** (invasive, dysentery); and **EPEC** (diarrhea in young kids, no toxin)."
    ,
    chart: {
      type: "Gram-negative rod; **lactose fermenter** (green sheen on EMB); indole-positive; **K1 capsule**",
      transmission: "**Vertical**: from mom's birth canal during delivery",
      treatment: "**Ampicillin + gentamicin** (or + **cefotaxime**) for neonatal sepsis/meningitis",
      association: "**Neonatal meningitis** (#2 after GBS, #1 in preterm). Relatives: UPEC (UTIs), EHEC (HUS)."
    }
  }
});
