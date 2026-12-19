// Micrerdle case 031: Poliovirus.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "poliovirus",
  hints: [
    { type: "history",
      text: "At its peak, some doctors specialized in treating only its very worst cases. Once it nearly disappeared, so did their specialty." },
    { type: "presentation",
      text: "In August 1921, a 39-year-old man goes for a swim on vacation. That night he has a fever and back pain, and over the next few days both legs become weak and floppy, even though he can still feel them." },
    { type: "history",
      text: "He never walked on his own again, but 12 years later he became President of the United States." },
    { type: "history",
      text: "When asked who owned the patent on his vaccine against it, its inventor answered, \"Could you patent the sun?\"" },
    { type: "treatment",
      text: "There are two vaccines: a killed shot and a live oral drop. The live one can, very rarely, mutate back and cause the disease itself." },
    { type: "presentation",
      text: "It destroys motor neurons in the spinal cord's anterior horns, causing asymmetric, floppy weakness with no loss of sensation." },
    { type: "special",
      text: "Wild versions of it now survive in only two countries: Pakistan and Afghanistan." }
  ],
  reveal: {
    summary:
      "**Poliovirus** is a **picornavirus** (an enterovirus): **naked, +ssRNA**. It spreads **fecal-oral**, replicates in the **oropharynx and gut**, and in a small minority of infections reaches the CNS. **Most infections are asymptomatic**.\n\n" +
      "It destroys **anterior horn motor neurons**, giving **asymmetric flaccid paralysis** with **lower motor neuron signs** (weakness, **hyporeflexia**, fasciculations, atrophy) and **no sensory loss**. Bulbar involvement can paralyze breathing (the reason for **iron lungs**). Survivors can develop **post-polio syndrome** decades later. CSF shows lymphocytes with normal glucose.\n\n" +
      "Vaccines: **Salk = IPV**, killed and injected; the US has used only IPV since 2000. **Sabin = OPV**, live and oral, gives gut (IgA) immunity and spreads to contacts, but can rarely revert to **vaccine-derived poliovirus**. Treatment is supportive."
    ,
    chart: {
      type: "Picornavirus (enterovirus): naked +ssRNA",
      transmission: "**Fecal-oral**",
      treatment: "**Supportive**. Prevent with **IPV (Salk, killed)** or **OPV (Sabin, live)**",
      association: "**Anterior horn** destruction: **asymmetric flaccid paralysis**, LMN signs, no sensory loss. Iron lungs, FDR."
    }
  }
});
