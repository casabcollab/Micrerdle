// Micrerdle case 030: Norovirus. A night out at Franky Bradley's with Jake.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "norovirus",
  hints: [
    { type: "presentation",
      text: "A med student is out at a bar called Franky Bradley's with his buddy Jake." },
    { type: "exposure",
      text: "Jake mentions his roommate has had sudden vomiting and watery diarrhea for two days. By the end of the night, Jake does too." },
    { type: "biology",
      text: "It has no envelope, so alcohol hand sanitizer barely touches it (sorry, Jake: you need soap and water). As few as about 18 virus particles can make you sick." },
    { type: "presentation",
      text: "In the UK it's nicknamed the \"winter vomiting bug,\" and it usually clears in 1 to 3 days." },
    { type: "exposure",
      text: "It's the classic cause of outbreaks on cruise ships and in nursing homes." },
    { type: "etymology",
      text: "Its original name came from a town in Ohio, where it tore through an elementary school in 1968." }
  ],
  reveal: {
    summary:
      "**Norovirus** is a **calicivirus**: **naked (no envelope), +ssRNA**. It's the **#1 cause of acute gastroenteritis** in US adults and the classic **cruise ship and nursing home** outbreak bug, peaking in **winter**.\n\n" +
      "Spread is **fecal-oral**: contaminated food (especially **shellfish** and produce), surfaces and person to person. The **infectious dose is tiny**, and because it has no envelope, **alcohol sanitizer doesn't work well**. Use **soap and water** or **bleach**.\n\n" +
      "Sudden **vomiting and watery diarrhea** that last **1 to 3 days**. Treatment is **supportive (fluids)**, and there's **no vaccine**. Compare **rotavirus**: young kids, and there is a vaccine."
    ,
    chart: {
      type: "Calicivirus: naked +ssRNA",
      transmission: "**Fecal-oral**: food (shellfish), surfaces, person to person; tiny infectious dose",
      treatment: "**Supportive** (fluids); no vaccine. Soap and water or bleach, not alcohol",
      association: "**#1 cause of adult gastroenteritis**; cruise ships, nursing homes, winter. Norwalk, Ohio, 1968."
    }
  }
});
