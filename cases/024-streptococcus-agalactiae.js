// Micrerdle case 024: Streptococcus agalactiae (Group B strep). The day after Group A.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "streptococcus-agalactiae",
  hints: [
    { type: "etymology",
      text: "Its species name means \"no milk,\" because it was first known as a cause of udder infections that dried up dairy cows." },
    { type: "presentation",
      text: "A 2-day-old baby becomes sleepy and floppy, stops feeding well, grunts with each breath, and can't hold a steady temperature." },
    { type: "history",
      text: "An intern flexes the baby's neck, looking for the sign where the hips and knees bend on their own, named after a Polish pediatrician who described it in 1909. The attending tells him that sign is unreliable in newborns; a bulging soft spot is the better clue." },
    { type: "exposure",
      text: "Mom felt completely fine. About 1 in 4 pregnant women carry this bacterium in their gut or vagina without any symptoms." },
    { type: "lab",
      text: "It's beta-hemolytic like its more famous cousin, but bacitracin-resistant, hippurate-positive and CAMP-positive." },
    { type: "treatment",
      text: "Pregnant women are swabbed for it at 36 to 37 weeks, and carriers get IV penicillin during labor to protect the baby." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // No animation, just a poll: "Is Micrerdle a good name?" Yes → "Correct!" No → straight back to the title screen.
    art: function (host) {
      const KEY = "micrerdle-poll-024";
      host.innerHTML = `
        <div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;background:var(--stain-soft);box-shadow:0 0 0 3px var(--line)">
          <p style="margin:0;font-family:var(--font-pixel-small);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--stain)">Quick poll</p>
          <p style="margin:0;font-size:16px;line-height:1.5">Is Micrerdle a good name?</p>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button class="btn-main" type="button" data-v="yes" style="text-align:left">Yes, it rolls off the tongue!</button>
            <button class="btn-ghost" type="button" data-v="no" style="text-align:left">No, it's hard to spell, so when I tell my friends about it they can never find the site</button>
          </div>
          <p class="poll-out" aria-live="polite" style="margin:0;min-height:1.4em;font-family:var(--font-pixel);font-size:13px;line-height:1.5;color:var(--hit)"></p>
        </div>`;
      const out = host.querySelector(".poll-out");
      host.querySelector('[data-v="yes"]').addEventListener("click", () => {
        out.textContent = "Correct!";
        try { localStorage.setItem(KEY, "yes"); } catch (e) {}
      });
      host.querySelector('[data-v="no"]').addEventListener("click", () => {
        const home = document.getElementById("homeBtn");             // wrong answer: back to the title screen you go
        if (home) home.click();
      });
      try { if (localStorage.getItem(KEY) === "yes") out.textContent = "Correct!"; } catch (e) {}
    },
    summary:
      "Surely he wouldn't do Group B strep right after Group A. What's next? Group C?! Also, who knew that fun fact about the name origin? I sure didn't! Isn't Micrerdle so cool? So much better than that other site Micrordle... I bet they don't have cool history facts.\n\n" +
      "**Streptococcus agalactiae** (Group B strep) is a **gram-positive coccus in chains**: **beta-hemolytic**, **bacitracin-resistant**, **hippurate-positive** and **CAMP-positive** (it boosts S. aureus hemolysis into an arrowhead). Its main virulence factor is its **polysaccharide capsule**.\n\n" +
      "It colonizes the **vagina and GI tract** of about **1 in 4 pregnant women** and is the top cause of **neonatal sepsis, pneumonia and meningitis** (the big three for neonatal meningitis: **GBS, E. coli K1 and Listeria**). **Early-onset** disease (first week, picked up during birth) is mostly sepsis and pneumonia; **late-onset** (up to 3 months) is more often meningitis. In adults it causes postpartum infections and disease in the elderly and diabetics.\n\n" +
      "Prevention: a **rectovaginal swab at 36 to 37 weeks**, and **IV penicillin (or ampicillin) during labor** for carriers. Sick newborns get **ampicillin + gentamicin** empirically (covering Listeria too); confirmed GBS is treated with penicillin or ampicillin."
    ,
    chart: {
      type: "Gram-positive cocci in chains; beta-hemolytic; **bacitracin-resistant**, **CAMP-positive**, hippurate-positive",
      transmission: "**Vertical**: from mom's vaginal or GI colonization during birth",
      treatment: "**Penicillin/ampicillin during labor** for carriers; sick newborns: **ampicillin + gentamicin**",
      association: "Top cause of **neonatal sepsis and meningitis**. Screen moms at **36 to 37 weeks**."
    }
  }
});
