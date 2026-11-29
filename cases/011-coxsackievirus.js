// Micrerdle case 011: Coxsackievirus A (owls, baby mice and hand, foot and mouth)
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
// A hint can also show a picture: image (the file, kept in cases/), alt (describes it for screen readers), credit (shown under it).
MICRERDLE_CASES.push({
  answer: "coxsackievirus-a",
  hints: [
    { type: "etymology",
      text: "Most people pronounce its Native American-derived name wrong. It's named after a place in New York, and the name means \"place of owls.\"" },
    { type: "history",
      text: "A scientist hunting for polio in 1948 found this instead, because it paralyzed newborn mice. Its two groups are still split by what they did to those mice: one left them floppy, the other left them stiff." },
    { type: "exposure",
      text: "Daycares dread it. It spreads through stool and saliva, and outbreaks peak in summer and fall." },
    { type: "lab",
      text: "It's a small, non-enveloped, positive-sense RNA virus, in the same family as polio and the common cold." },
    { type: "presentation",
      text: "In toddlers it can cause herpangina: fever, plus little blisters across the soft palate and the back of the throat." },
    { type: "presentation",
      text: "It's the classic cause of hand, foot and mouth disease." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End card: a very serious poll. Pick an answer and get judged. The vote is remembered on this device.
    art: function (host) {
      const KEY = "micrerdle-poll-011";
      const RESULT = { yes: "Free thinker.", no: "No, you're stupid." };
      host.innerHTML = `
        <div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;background:var(--stain-soft);box-shadow:0 0 0 3px var(--line)">
          <p style="margin:0;font-family:var(--font-pixel-small);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--stain)">Quick poll</p>
          <p style="margin:0;font-size:16px;line-height:1.5">If we lived in a world where hands and feet were switched, would we say "foot me that drink," "I can footle this," "I'll hand the bill," and "need a foot?"</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-main" type="button" data-v="yes">Yes</button>
            <button class="btn-ghost" type="button" data-v="no">No, that's stupid</button>
          </div>
          <p class="poll-out" aria-live="polite" style="margin:0;min-height:1.4em;font-family:var(--font-pixel);font-size:13px;line-height:1.5;color:var(--stain)"></p>
        </div>`;
      const out = host.querySelector(".poll-out"), btns = host.querySelectorAll("button");
      function show(v) {
        out.textContent = RESULT[v];
        btns.forEach(b => { b.disabled = true; b.style.opacity = b.dataset.v === v ? "1" : ".45"; b.style.cursor = "default"; });
      }
      btns.forEach(b => b.addEventListener("click", () => { try { localStorage.setItem(KEY, b.dataset.v); } catch (e) {} show(b.dataset.v); }));
      try { const v = localStorage.getItem(KEY); if (RESULT[v]) show(v); } catch (e) {}
    },
    summary:
      "Did you know it's pronounced \"cook-SOCK-ee\"? I didn't. Does anyone even read these summaries? Anyway, case 011 is **Coxsackievirus A**, named after Coxsackie, New York, where the first samples came from in 1948.\n\n" +
      "It's a **picornavirus** (genus **enterovirus**): small, **non-enveloped, +ssRNA**, the same family as polio, rhinovirus and hep A. It spreads **fecal-oral** and through **respiratory secretions**, mostly in kids, peaking in **summer and fall**.\n\n" +
      "**Coxsackie A** causes **hand, foot and mouth disease** (oral ulcers plus vesicles on the palms and soles, classically A16) and **herpangina** (fever with vesicles on the soft palate and posterior pharynx). Treatment is **supportive**. The mouse split from hint 2: group A gives newborn mice **flaccid** paralysis, group B gives **spastic** paralysis.\n\n" +
      "Don't mix it up with **Coxsackie B**, the one that goes for the **heart and chest**: **myocarditis and pericarditis** (think a young adult with chest pain and heart failure after a viral illness), **pleurodynia** (\"devil's grip\", sudden chest wall pain), **aseptic meningitis**, and a possible link to **type 1 diabetes**."
    ,
    chart: {
      type: "Picornavirus (enterovirus); non-enveloped +ssRNA",
      transmission: "**Fecal-oral** and respiratory secretions; kids, daycares; summer and fall",
      treatment: "**Supportive**",
      association: "**Hand, foot and mouth disease** and **herpangina**. (Coxsackie **B** is the heart one: myocarditis/pericarditis, pleurodynia.)"
    }
  }
});
