// Micrerdle case 027: Epstein-Barr virus. A Jets quarterback, September 2019.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "epstein-barr-virus",
  hints: [
    { type: "history",
      text: "In September 2019, the then starting quarterback of the New York Jets was ruled out for a game due to an illness." },
    { type: "presentation",
      text: "He'd felt run down during the season opener, and the team first held him out of practice for what they called strep throat. It turned out to be something else." },
    { type: "exposure",
      text: "At the next home game, a fan in his jersey held up a sign covered in lipstick kisses, claiming she gave it to him. He said he'd never seen her in his life." },
    { type: "history",
      text: "The virus behind it is named after two of the scientists who spotted it under an electron microscope in 1964, in tumor cells from African children with a cancer of the jaw." },
    { type: "lab",
      text: "The classic bloodwork shows lots of atypical lymphocytes (reactive T cells) and a positive heterophile antibody test." },
    { type: "presentation",
      text: "Even after he felt better, he couldn't play: his spleen was still enlarged, and one hit to the midsection could rupture it." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // No animation, just a poll: "Will the Jets ever be good?" No / no.
    art: function (host) {
      const KEY = "micrerdle-poll-027";
      host.innerHTML = `
        <div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;background:var(--stain-soft);box-shadow:0 0 0 3px var(--line)">
          <p style="margin:0;font-family:var(--font-pixel-small);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--stain)">Quick poll</p>
          <p style="margin:0;font-size:16px;line-height:1.5">Will the Jets ever be good?</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-main" type="button" data-v="a" style="text-transform:none">No</button>
            <button class="btn-main" type="button" data-v="b" style="text-transform:none">no</button>
          </div>
        </div>`;
      const btns = host.querySelectorAll("button");
      function show(v) { btns.forEach(b => { b.style.opacity = b.dataset.v === v ? "1" : ".55"; }); }
      btns.forEach(b => b.addEventListener("click", () => { try { localStorage.setItem(KEY, b.dataset.v); } catch (e) {} show(b.dataset.v); }));
      try { const v = localStorage.getItem(KEY); if (v) show(v); } catch (e) {}
    },
    summary:
      "**Epstein-Barr virus** (HHV-4) is a **gammaherpesvirus** (like HHV-8): **enveloped, dsDNA**. It infects **B cells** through **CD21** and stays latent in them for life. It spreads through **saliva** (the \"kissing disease\"), classically in teens and young adults.\n\n" +
      "**Infectious mononucleosis**: fever, **exudative pharyngitis** (easy to mistake for strep), **posterior cervical lymphadenopathy** and **hepatosplenomegaly**. Labs show **atypical lymphocytes** (reactive **CD8+ T cells**, not infected B cells) and a positive **heterophile antibody (Monospot)** test, which can be falsely negative early on and in young kids. Giving **amoxicillin or ampicillin** causes a **maculopapular rash**. Treatment is supportive, with **no contact sports** for weeks because of the risk of **splenic rupture**.\n\n" +
      "EBV was the **first virus linked to a human cancer**. It's associated with **Burkitt lymphoma** (t(8;14), c-myc, \"starry sky\"), **nasopharyngeal carcinoma**, **Hodgkin lymphoma**, **post-transplant lymphoproliferative disorder**, **primary CNS lymphoma** in AIDS, and **oral hairy leukoplakia** in HIV."
    ,
    chart: {
      type: "Gammaherpesvirus (HHV-4): enveloped dsDNA; infects B cells via **CD21**",
      transmission: "**Saliva** (\"kissing disease\")",
      treatment: "**Supportive**; avoid contact sports (**splenic rupture**). Amoxicillin causes a rash",
      association: "**Mono**: pharyngitis, posterior cervical nodes, **splenomegaly**, atypical lymphocytes, **Monospot**. **Burkitt**, nasopharyngeal carcinoma."
    }
  }
});
