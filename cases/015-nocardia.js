// Micrerdle case 015: Nocardia (dirt, BCYE and a pen on fire)
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
// A hint can also show a picture: image (the file, kept in cases/), alt (describes it for screen readers), credit (shown under it).
MICRERDLE_CASES.push({
  answer: "nocardia",
  hints: [
    { type: "history",
      text: "It's named after a French veterinarian who found it in 1888 in cattle on the Caribbean island of Guadeloupe, sick with a skin disease called \"farcy.\"" },
    { type: "exposure",
      text: "It lives in two places: dirt and your mouth (although less so than its close cousin)." },
    { type: "lab",
      text: "Will you ever need to know the pedantics of culture media in your practice? Probably not, but Step doesn't know that. It can be grown on buffered charcoal yeast extract (BCYE) agar, the same medium used for Legionella." },
    { type: "presentation",
      text: "In a kidney transplant patient on steroids, it causes a cavitary lung lesion that looks just like TB, though the TB test comes back negative. From there, it loves to spread to the brain, where it shows up as ring-enhancing lesions." },
    { type: "lab",
      text: "Under the microscope it's a gram-positive, branching filament that's weakly acid-fast." },
    { type: "treatment",
      text: "In the classic mnemonic SNAP, it's the N: treat it with sulfonamides (TMP-SMX)." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End card: a Step 1 question writer at a desk, scribbling away with their writing hand on fire,
    // then a quick poll underneath. The vote is remembered on this device.
    art: function (host, { still }) {
      const W = 128, H = 64, KEY = "micrerdle-poll-015";
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: a test writer at a desk scribbling a question with their writing hand on fire"></canvas>
        <p class="art-caption">How Step 1 test writers feel cooking up a devious question on what medium is best suited for a bacterium you will see twice in your life</p>
        <div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;margin-top:10px;background:var(--stain-soft);box-shadow:0 0 0 3px var(--line)">
          <p style="margin:0;font-family:var(--font-pixel-small);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--stain)">Quick poll</p>
          <p style="margin:0;font-size:16px;line-height:1.5">Do you know what a ring-enhancing lesion actually is?</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-main" type="button" data-v="yes">Yes</button>
            <button class="btn-ghost" type="button" data-v="no">No</button>
          </div>
          <p class="poll-out" aria-live="polite" style="margin:0;min-height:1.4em;font-family:var(--font-pixel);font-size:13px;line-height:1.5;color:var(--stain)"></p>
        </div>`;
      // the poll
      const RESULT = { yes: "Cap.", no: "Same." };
      const out = host.querySelector(".poll-out"), btns = host.querySelectorAll("button");
      function show(v) { out.textContent = RESULT[v]; btns.forEach(b => { b.disabled = true; b.style.opacity = b.dataset.v === v ? "1" : ".45"; b.style.cursor = "default"; }); }
      btns.forEach(b => b.addEventListener("click", () => { try { localStorage.setItem(KEY, b.dataset.v); } catch (e) {} show(b.dataset.v); }));
      try { const v = localStorage.getItem(KEY); if (RESULT[v]) show(v); } catch (e) {}

      // the animation
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
      const C = {
        wall: "#3A2A44", wallHi: "#463352", lampShade: "#2E8455", lampLight: "#FFE9A8", lampPole: "#8A8A8A",
        desk: "#7A4A3A", deskHi: "#94604C", deskDark: "#5A3428",
        paper: "#FFFDF4", paperLine: "#C9D8E8", ink: "#1E1E3A",
        skin: "#F0C8A8", skinDark: "#D9A684", hair: "#5E3B24", shirt: "#4A6FA8", shirtDark: "#365582", glasses: "#1A1A1A", lens: "#CFE8F4", mouth: "#7A2A2A",
        flame1: "#FFD45A", flame2: "#FF8A2A", flame3: "#E53935", smoke: "#6E5E72", pen: "#1A1A1A"
      };
      const PAPER = { x: 50, y: 44, w: 44, h: 16 };
      function scene(t) {
        rect(0, 0, W, H, C.wall);
        for (let x = 4; x < W; x += 16) rect(x, 0, 1, 40, C.wallHi);
        // desk lamp on the right, glowing
        rect(112, 14, 2, 26, C.lampPole); rect(104, 10, 14, 6, C.lampShade);
        g.globalAlpha = 0.12; for (let i = 0; i < 18; i++) rect(100 - i, 16 + i, 22 + i * 2, 1, C.lampLight); g.globalAlpha = 1;
        // the test writer: hunched over the desk, glasses, a devious grin
        const bob = Math.floor(t / 4) % 2;
        rect(42, 22 + bob, 34, 20, C.shirt); rect(42, 36 + bob, 34, 6, C.shirtDark);       // shoulders and body
        rect(51, 6 + bob, 16, 16, C.skin); rect(51, 5 + bob, 16, 4, C.hair); rect(50, 7 + bob, 2, 8, C.hair); rect(66, 7 + bob, 2, 8, C.hair);
        rect(53, 11 + bob, 5, 4, C.glasses); rect(60, 11 + bob, 5, 4, C.glasses); rect(54, 12 + bob, 3, 2, C.lens); rect(61, 12 + bob, 3, 2, C.lens); rect(58, 12 + bob, 2, 1, C.glasses);
        rect(54, 17 + bob, 9, 1, C.mouth); px(53, 16 + bob, C.mouth); px(63, 16 + bob, C.mouth);   // the grin
        // the desk and the paper, filling up with scribbles
        rect(0, 42, W, 22, C.desk); rect(0, 42, W, 1, C.deskHi); rect(0, 60, W, 4, C.deskDark);
        rect(PAPER.x, PAPER.y, PAPER.w, PAPER.h, C.paper);
        for (let y = PAPER.y + 3; y < PAPER.y + PAPER.h; y += 3) rect(PAPER.x + 2, y, PAPER.w - 4, 1, C.paperLine);
        const prog = (t % 120) / 120 * 4 * (PAPER.w - 6);                                   // ink written so far
        let pen = { x: PAPER.x + 3, y: PAPER.y + 2 };
        for (let row = 0; row < 4; row++) {
          const n = Math.max(0, Math.min(PAPER.w - 6, prog - row * (PAPER.w - 6)));
          for (let i = 0; i < n; i++) px(PAPER.x + 3 + i, PAPER.y + 2 + row * 3 + ((i * 7 + row) % 3 === 0 ? -1 : 0), C.ink);
          if (n > 0 && n < PAPER.w - 6) pen = { x: PAPER.x + 3 + n, y: PAPER.y + 2 + row * 3 };
          if (n >= PAPER.w - 6 && row === 3) pen = { x: PAPER.x + PAPER.w - 3, y: PAPER.y + 11 };
        }
        // the writing arm and hand, with the pen at the ink
        const hx = pen.x + 2, hy = pen.y - 4;
        for (let i = 0; i <= 10; i++) rect(70 + (hx - 70) * i / 10, 32 + (hy - 32) * i / 10, 4, 3, C.shirt);
        rect(hx - 1, hy - 1, 5, 4, C.skin); rect(hx - 1, hy + 2, 5, 1, C.skinDark);
        rect(pen.x, pen.y - 3, 1, 4, C.pen);
        // the hand is ON FIRE: a big flickering blaze, hottest at the base
        for (let i = 0; i < 34; i++) {
          const seed = (i * 37 + Math.floor(t / 2) * 13) % 17, life = (t * 2 + i * 5) % 16;
          const spread = 9 - life * 0.45, fx = hx + 1 + Math.round(Math.sin(i * 2.3 + t * 0.4) * spread * 0.6) + ((seed % 3) - 1);
          const fy = hy + 1 - life - (seed % 3);
          const c = life < 4 ? C.flame1 : life < 9 ? C.flame2 : C.flame3;
          if (life < 7) rect(fx, fy, 2, 2, c); else px(fx, fy, c);
        }
        for (let k = 0; k < 14; k++) {                                                     // a solid, flickering blaze over the hand
          const w = Math.max(0, Math.round(4.5 * (1 - k / 14) + Math.sin(t * 0.9 + k * 1.3) * 1.2));
          const sway = Math.round(Math.sin(t * 0.5 + k * 0.4) * (k / 6));
          const c = k < 4 ? C.flame1 : k < 9 ? C.flame2 : C.flame3;
          if (w > 0) rect(hx + 1 - w + sway, hy - k, w * 2 + 1, 1, c);
          if (k < 9 && w > 2) rect(hx + 1 - Math.floor(w / 2) + sway, hy - k, w + 1, 1, k < 5 ? "#FFF6C8" : C.flame1);   // hot core
        }
        rect(hx - 1, hy, 5, 2, C.flame1);                                                  // the hand glows white-hot
        for (let i = 0; i < 6; i++) { const s = (t + i * 9) % 24; px(hx + 1 + Math.round(Math.sin((t + i * 5) / 4) * 3), Math.min(hy - 18 - s, 30 - s), C.smoke); }
      }
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 70 || still) { last = now; scene(still ? 60 : f); f++; }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Case 015 is **Nocardia** (N. asteroides): a bug you might see twice in your life, but at least once on Step. (It really is rare: roughly 500 to 1,000 US cases a year, mostly in transplant, oncology and immunocompromised patients.)\n\n" +
      "It's a **gram-positive, branching filamentous rod** that's **weakly (partially) acid-fast** on a modified acid-fast stain. It's **aerobic**, **catalase-positive** and **urease-positive**, and lives in **soil**. You get it by **inhaling it** or through **skin wounds**, not from other people. It can be grown on **BCYE** (yes, the Legionella medium).\n\n" +
      "It hits the **immunocompromised** (transplant, **steroids**, AIDS, and CGD since it's catalase-positive): a **cavitary pneumonia that mimics TB** with a negative TB test, which can spread to the **brain as abscesses (ring-enhancing lesions)**. It can also cause skin infections after a cut.\n\n" +
      "Don't mix it up with **Actinomyces**: **anaerobic**, **not acid-fast**, **normal oral flora**, and it causes **jaw/face abscesses with draining sinus tracts and yellow sulfur granules**. **SNAP**: **S**ulfonamides (TMP-SMX) for **N**ocardia, **A**ctinomyces gets **P**enicillin."
    ,
    chart: {
      type: "Gram-positive **branching filaments**; **weakly acid-fast**; aerobic; catalase-positive",
      transmission: "**Soil**: inhaled or through skin wounds; not person to person",
      treatment: "**TMP-SMX** (sulfonamides). SNAP: Sulfonamides for Nocardia, Actinomyces gets Penicillin",
      association: "**TB-like cavitary pneumonia** in the immunocompromised; **brain abscesses (ring-enhancing lesions)**. Grows on BCYE."
    }
  }
});
