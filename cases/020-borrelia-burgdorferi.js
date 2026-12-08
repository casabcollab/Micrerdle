// Micrerdle case 020: Borrelia burgdorferi (Lyme disease). A med student's rotation in Altoona, PA.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "borrelia-burgdorferi",
  hints: [
    { type: "presentation",
      text: "A third-year medical student arrives in Altoona, PA, for his first clinical rotation: internal medicine. He loves the hospital work, but he finds himself looking for new hobbies in the small town he now calls home." },
    { type: "exposure",
      text: "He takes up hiking in the woods around the (unironically very beautiful) Horseshoe Curve." },
    { type: "history",
      text: "In 1764, a naturalist visiting Jura, a Scottish island whose name means \"Deer Island,\" described \"exquisite pain [in] the interior parts of the limbs\" and a reddish \"worm\" with \"a row of feet on each side\" that \"penetrates the skin.\"" },
    { type: "biology",
      text: "It's one of the rare pathogens that doesn't need iron, so it sidesteps one of the body's main ways of starving invaders." },
    { type: "presentation",
      text: "A few weeks after a hike, he notices an expanding red rash with a pale center on his calf. A week later, half of his face won't move." },
    { type: "history",
      text: "It's named after a Connecticut town where, in the 1970s, a cluster of children diagnosed with \"juvenile arthritis\" made two determined mothers start asking questions." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // No animation this time, just a poll: "Is it: Lymes or Lyme?" Whatever you pick: "Are you sure?"
    art: function (host) {
      const KEY = "micrerdle-poll-020";
      host.innerHTML = `
        <div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;background:var(--stain-soft);box-shadow:0 0 0 3px var(--line)">
          <p style="margin:0;font-family:var(--font-pixel-small);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--stain)">Quick poll</p>
          <p style="margin:0;font-size:16px;line-height:1.5">Is it:</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-main" type="button" data-v="lymes">Lymes</button>
            <button class="btn-main" type="button" data-v="lyme">Lyme</button>
          </div>
          <p class="poll-out" aria-live="polite" style="margin:0;min-height:1.4em;font-family:var(--font-pixel);font-size:13px;line-height:1.5;color:var(--stain)"></p>
        </div>`;
      const out = host.querySelector(".poll-out"), btns = host.querySelectorAll("button");
      function show(v) { out.textContent = "Are you sure?"; btns.forEach(b => { b.style.opacity = b.dataset.v === v ? "1" : ".55"; }); }
      btns.forEach(b => b.addEventListener("click", () => {
        try { localStorage.setItem(KEY, b.dataset.v); } catch (e) {}
        out.textContent = ""; setTimeout(() => show(b.dataset.v), 120);   // blink, so a second click still feels like an answer
      }));
      try { const v = localStorage.getItem(KEY); if (v) show(v); } catch (e) {}
    },
    summary:
      "Ah, the great outdoors. The famous Horseshoe Curve! What could be better? After the hike, the med student can try some of the world-renowned [Altoona pizza](https://en.wikipedia.org/wiki/Altoona-style_pizza). (Disclaimer: From pictures online, Altoona seems like a beautiful place, but as an Italian, they really have to fix their pizza.)\n\n" +
      "Case 020 is **Borrelia burgdorferi**, a **spirochete** that causes **Lyme disease**. It's spread by the **Ixodes (deer) tick**, usually a tiny nymph in late spring and summer; the **white-footed mouse** is the reservoir, and deer keep the ticks going. The tick usually has to be attached for **more than 36 hours**. Same tick can also give you **Babesia** and **Anaplasma**.\n\n" +
      "Stages: **early localized** = **erythema migrans** (expanding bull's-eye rash) with flu-like symptoms. **Early disseminated** = multiple EM rashes, **facial nerve palsy** (can be **bilateral**), **AV block**/carditis, and meningitis. **Late** = **migratory oligoarthritis** (classically the **knee**) and encephalopathy.\n\n" +
      "Diagnose EM clinically; otherwise **two-tier serology** (ELISA, then Western blot). Treat with **doxycycline**; **ceftriaxone** for CNS disease or high-grade heart block."
    ,
    chart: {
      type: "Spirochete (Borrelia burgdorferi)",
      transmission: "**Ixodes (deer) tick**; white-footed mouse reservoir. Northeast and upper Midwest; Pennsylvania leads the US",
      treatment: "**Doxycycline**; **ceftriaxone** for CNS disease or high-grade AV block",
      association: "**Erythema migrans** (bull's-eye rash), **facial nerve palsy**, AV block, migratory **oligoarthritis** of the knee"
    }
  }
});
