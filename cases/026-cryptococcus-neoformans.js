// Micrerdle case 026: Cryptococcus neoformans.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "cryptococcus-neoformans",
  hints: [
    { type: "special",
      text: "After melanin-rich fungi were found growing on the walls of the ruined Chernobyl reactor, scientists tested this one, and it grew faster when blasted with radiation." },
    { type: "history",
      text: "In 1999, a close cousin of it started making healthy people and animals sick on Vancouver Island, Canada, where it had never been seen before." },
    { type: "exposure",
      text: "It thrives in pigeon droppings and soil, and you catch it by breathing it in." },
    { type: "treatment",
      text: "Treatment starts with amphotericin B plus flucytosine, followed by months of fluconazole." },
    { type: "presentation",
      text: "A man with AIDS and a CD4 count of 60 has had weeks of headache and fever. His spinal tap shows a sky-high opening pressure, and his MRI shows \"soap bubble\" lesions." },
    { type: "lab",
      text: "A drop of India ink on his spinal fluid shows yeast surrounded by clear halos: its thick sugar capsule." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // No animation, just a poll: "Tag yourself." Crypt or Coccus.
    art: function (host) {
      const KEY = "micrerdle-poll-026";
      const SAY = {
        crypt: "Interesting.",
        coccus: "Interesting."
      };
      host.innerHTML = `
        <div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;background:var(--stain-soft);box-shadow:0 0 0 3px var(--line)">
          <p style="margin:0;font-family:var(--font-pixel-small);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--stain)">Quick poll</p>
          <p style="margin:0;font-size:16px;line-height:1.5">Tag yourself:</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-main" type="button" data-v="crypt">Crypt</button>
            <button class="btn-main" type="button" data-v="coccus">Coccus</button>
          </div>
          <p class="poll-out" aria-live="polite" style="margin:0;min-height:1.4em;font-size:15px;line-height:1.5;color:var(--stain)"></p>
        </div>`;
      const out = host.querySelector(".poll-out"), btns = host.querySelectorAll("button");
      function show(v) { out.textContent = SAY[v] || ""; btns.forEach(b => { b.style.opacity = b.dataset.v === v ? "1" : ".55"; }); }
      btns.forEach(b => b.addEventListener("click", () => { try { localStorage.setItem(KEY, b.dataset.v); } catch (e) {} show(b.dataset.v); }));
      try { const v = localStorage.getItem(KEY); if (v) show(v); } catch (e) {}
    },
    summary:
      "**Cryptococcus neoformans** is an **encapsulated yeast** (not dimorphic) with **narrow-based budding**. It lives in **soil and pigeon droppings**, gets **inhaled**, and in the **immunocompromised** (**AIDS with CD4 < 100**, transplant, steroids) spreads to the **meninges**.\n\n" +
      "Lab: its **thick polysaccharide capsule** shows up as a clear halo on **India ink**, stains red with **mucicarmine**, and is picked up by the **cryptococcal antigen (CrAg) latex agglutination** test, the most sensitive option. It's **urease-positive** and makes **melanin**, which turns colonies brown on birdseed agar.\n\n" +
      "Disease: subacute **meningitis/meningoencephalitis** (headache and fever, sometimes subtle) with a **very high opening pressure** (treated with **serial lumbar punctures**) and **\"soap bubble\" lesions** in the basal ganglia. It can also cause pneumonia and skin lesions.\n\n" +
      "Treat with **amphotericin B + flucytosine**, then **fluconazole**. Its cousin **C. gattii** infects **healthy people**, mostly in the Pacific Northwest."
    ,
    chart: {
      type: "Encapsulated yeast (not dimorphic); narrow-based budding; urease-positive",
      transmission: "**Inhaled** from **soil and pigeon droppings**",
      treatment: "**Amphotericin B + flucytosine**, then **fluconazole**",
      association: "**Meningitis in AIDS (CD4 < 100)**: high opening pressure, soap bubble lesions. **India ink**, mucicarmine, CrAg."
    }
  }
});
