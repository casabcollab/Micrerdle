// Micrerdle case 040: Corynebacterium diphtheriae.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "corynebacterium-diphtheriae",
  hints: [
    { type: "history",
      text: "In January 1925, an outbreak hit Nome, Alaska, and the town's only doctor was running out of the treatment. Twenty mushers and about 150 sled dogs relayed a fresh supply roughly 674 miles through blizzards in five and a half days." },
    { type: "history",
      text: "The dog who led the final leg got a statue in Central Park that same year. But the dog who ran the longest and most dangerous stretch, Togo, didn't get one for decades." },
    { type: "history",
      text: "The very first Nobel Prize in Physiology or Medicine, in 1901, went to Emil von Behring for an antitoxin serum against it." },
    { type: "lab",
      text: "Gram-positive club-shaped rods that line up like Chinese characters, with metachromatic granules. Colonies grow black on tellurite agar." },
    { type: "presentation",
      text: "An unvaccinated 6-year-old has a sore throat and a low fever. There's a gray membrane on his tonsils that bleeds when it's scraped, and his neck is badly swollen." },
    { type: "biology",
      text: "Its toxin, carried in by a bacteriophage, ADP-ribosylates elongation factor 2 and shuts down protein synthesis in the heart and nerves." }
  ],
  reveal: {
    summary:
      "If you've ever done all the work while someone else got the credit, just know: Togo understands. Balto got the statue, Togo ran the hard part, and the real MVP was the antitoxin in the box.\n\n" +
      "**Corynebacterium diphtheriae** is a **gram-positive club-shaped rod** arranged in a \"**Chinese character**\" pattern, with **metachromatic (Babes-Ernst) granules**. It grows black on **tellurite agar** and cystine-tellurite (Tinsdale) media; confirm toxin with the **Elek test**. It spreads by **respiratory droplets**.\n\n" +
      "**Diphtheria toxin** is encoded by a **β-prophage** (lysogenic conversion). It **ADP-ribosylates EF-2**, stopping protein synthesis, just like Pseudomonas exotoxin A. It causes a **gray pseudomembrane** that bleeds when scraped, **\"bull neck\"** lymphadenopathy, **myocarditis** (arrhythmias) and **neuropathy**.\n\n" +
      "Treat with **antitoxin** plus **erythromycin** or **penicillin**. Prevent with the **toxoid** vaccine (the \"D\" in **DTaP**/Tdap)."
    ,
    chart: {
      type: "Gram+ club-shaped rod, metachromatic granules",
      transmission: "**Respiratory droplets**",
      treatment: "**Antitoxin** + **erythromycin** or penicillin; **DTaP** toxoid vaccine",
      association: "**Gray pseudomembrane**, **bull neck**, myocarditis; toxin **ADP-ribosylates EF-2** (β-prophage)"
    }
  }
});
