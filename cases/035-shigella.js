// Micrerdle case 035: Shigella.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "shigella",
  hints: [
    { type: "special",
      text: "It's one of the leading causes of bacterial diarrhea worldwide, and one of the top causes of diarrhea deaths in young children." },
    { type: "history",
      text: "In 1897, Japan was hit by an epidemic of sekiri (dysentery) that sickened more than 91,000 people and killed over 20% of them. A young Japanese doctor found the bacterium behind it, and it was named after him." },
    { type: "presentation",
      text: "A 3-year-old who goes to daycare has a fever of 103°F and crampy belly pain. By the next day he's passing frequent, small stools with blood and mucus, and keeps straining even when nothing comes out." },
    { type: "exposure",
      text: "Two other kids in his daycare class are sick too. It takes as few as 10 bacteria to cause infection, so it spreads easily from person to person, with no animal reservoir." },
    { type: "lab",
      text: "His stool grows gram-negative rods that don't ferment lactose, don't make H2S and aren't motile." },
    { type: "biology",
      text: "It invades the cells lining his colon through M cells, then spreads cell to cell by building actin tails. One species makes a toxin that can lead to hemolytic uremic syndrome." }
  ],
  reveal: {
    summary:
      "**Shigella** is a **gram-negative rod** that is **non-lactose fermenting**, **non-motile** and **H2S-negative** (vs. Salmonella, which is motile and makes H2S). It spreads **fecal-oral, person to person**, with **humans as the only reservoir**. A **very low infectious dose** (10–200 organisms) makes **daycare** outbreaks classic.\n\n" +
      "It **invades M cells** in the colon and spreads **cell to cell via actin rockets**, causing **dysentery**: fever, cramps, **tenesmus** and small, **bloody, mucoid stools**. **Shiga toxin** (*S. dysenteriae*) inactivates the **60S ribosome** (cleaves 28S rRNA) and can cause **HUS**. Kids can have **febrile seizures**. Reactive arthritis can follow.\n\n" +
      "Treat with **fluids**. Give antibiotics (**azithromycin** or **ciprofloxacin**) for severe cases. They shorten illness and spread. **Avoid antimotility drugs** (loperamide), which can make it worse."
    ,
    chart: {
      type: "Gram− rod: non-lactose fermenter, non-motile, H2S−",
      transmission: "**Fecal-oral**, person to person (humans only); tiny infective dose",
      treatment: "**Fluids**; **azithromycin** or **ciprofloxacin** if severe",
      association: "**Bloody dysentery** + **tenesmus**, daycare outbreaks; **Shiga toxin → HUS**; **actin-based** cell-to-cell spread"
    }
  }
});
