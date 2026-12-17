// Micrerdle case 029: Human immunodeficiency virus.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "human-immunodeficiency-virus",
  minigame: true,
  hints: [
    { type: "history",
      text: "In 2018, a scientist in China shocked the world by announcing he had used CRISPR to edit twin girls as embryos, trying to make them immune to this virus. He went to prison for it." },
    { type: "history",
      text: "In 2008, an American man living in Berlin became the first person cured of it, after a bone marrow transplant from a donor born without a working copy of that same gene." },
    { type: "biology",
      text: "Its genome is two copies of single-stranded RNA, and it has an unusually error-prone copying enzyme, so it mutates fast enough to slip past both antibodies and drugs." },
    { type: "lab",
      text: "Modern screening tests look for both antibodies against it and one of its core proteins, p24." },
    { type: "treatment",
      text: "It's treated with a daily combination of drugs, some ending in \"-navir\" and some in \"-gravir.\"" },
    { type: "biology",
      text: "Its gp120 grabs CD4 plus a coreceptor (CCR5 or CXCR4) to get into helper T cells." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // Minigame: a CD4 gauge keeps falling from 1000 toward 0 and starting over. Tap (or Space/Enter) to stop it.
    // Wherever it stops, you get that CD4 count's opportunistic infections. Each band (≥500, 200-499, 100-199,
    // 50-99, <50) takes the same time to fall through, so every band is just as easy to land on. Tap again to replay.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" tabindex="0" role="img" aria-label="Minigame: a CD4 count keeps falling. Tap or press Space to stop it, and see which opportunistic infections show up at that count."></canvas>
        <p class="art-caption">Tap to stop the CD4 count</p>
        <div class="hiv-out" aria-live="polite" style="width:100%;max-width:520px;margin-top:4px;padding:10px 14px 12px;background:var(--stain-soft);box-shadow:0 0 0 3px var(--line);min-height:3em;font-size:15px;line-height:1.5"></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d"), out = host.querySelector(".hiv-out");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.cursor = "pointer"; cv.style.touchAction = "manipulation";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const F = {
        "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"],
        "3": ["###", "..#", ".##", "..#", "###"], "4": ["#.#", "#.#", "###", "..#", "..#"], "5": ["###", "#..", "###", "..#", "###"],
        "6": ["###", "#..", "###", "#.#", "###"], "7": ["###", "..#", ".#.", ".#.", ".#."], "8": ["###", "#.#", "###", "#.#", "###"],
        "9": ["###", "#.#", "###", "..#", "###"], C: ["###", "#..", "#..", "#..", "###"], D: ["##.", "#.#", "#.#", "#.#", "##."],
        T: ["###", ".#.", ".#.", ".#.", ".#."], A: ["###", "#.#", "###", "#.#", "#.#"], P: ["###", "#.#", "###", "#..", "#.."],
        O: ["###", "#.#", "#.#", "#.#", "###"], G: ["###", "#..", "#.#", "#.#", "###"], I: ["###", ".#.", ".#.", ".#.", "###"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], S: ["###", "#..", "###", "..#", "###"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = (s, k = 1) => [...s].reduce((w, ch) => w + (F[ch][0].length + 1) * k, -k);
      const write = (s, x, y, c, k = 1) => { [...s].forEach(ch => { const f = F[ch]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") rect(x + rx * k, y + ry * k, k, k, c); })); x += (f[0].length + 1) * k; }); };

      // the bands, top to bottom; each gets the same height on the gauge
      const BANDS = [
        { hi: 1000, lo: 500, c: "#2C8455", name: "Normal range",
          text: "Still in the normal range, so no opportunistic infections yet. Keep taking that ART!" },
        { hi: 500, lo: 200, c: "#D4AC2B", name: "CD4 under 500",
          text: "Oral thrush (Candida), shingles (VZV), oral hairy leukoplakia (EBV, case 027), Kaposi sarcoma (HHV-8, case 018) and TB." },
        { hi: 200, lo: 100, c: "#E8792E", name: "CD4 under 200: that's AIDS",
          text: "Pneumocystis pneumonia (start TMP-SMX prophylaxis), PML (JC virus, case 017) and HIV-associated dementia." },
        { hi: 100, lo: 50, c: "#D7263D", name: "CD4 under 100",
          text: "Toxoplasma brain abscesses, Cryptococcus meningitis (case 026), Candida esophagitis and histoplasmosis." },
        { hi: 50, lo: 0, c: "#7A2E83", name: "CD4 under 50",
          text: "MAC (start azithromycin prophylaxis), CMV retinitis (case 009), primary CNS lymphoma (EBV) and Aspergillus." }
      ];
      const G = { x: 8, y: 4, w: 14, h: 55 };                 // the gauge
      const BH = G.h / BANDS.length;
      // p runs 0 (top, 1000) to 1 (bottom, 0); within each band the count falls evenly
      const countAt = p => { const i = Math.min(BANDS.length - 1, Math.floor(p * BANDS.length)), b = BANDS[i], f = p * BANDS.length - i; return Math.max(0, Math.round(b.hi - (b.hi - b.lo) * f)); };
      const bandOf = n => BANDS.find(b => n >= b.lo && (n < b.hi || b.hi === 1000));

      let p = 0, stopped = false, t0 = null;
      const SWEEP = 3.2;                                        // seconds to fall from 1000 to 0
      function draw(now) {
        g.fillStyle = "#1A0915"; g.fillRect(0, 0, W, H);
        // gauge: dim bands behind, lit fill from the bottom up to the current count
        BANDS.forEach((b, i) => { rect(G.x, G.y + i * BH, G.w, BH, "#3A1631"); });
        const top = G.y + p * G.h;
        BANDS.forEach((b, i) => { const y0 = Math.max(top, G.y + i * BH), y1 = G.y + (i + 1) * BH; if (y1 > y0) rect(G.x, y0, G.w, y1 - y0, b.c); });
        rect(G.x - 1, G.y - 1, G.w + 2, 1, "#F7E1F1"); rect(G.x - 1, G.y + G.h, G.w + 2, 1, "#F7E1F1"); rect(G.x - 1, G.y - 1, 1, G.h + 2, "#F7E1F1"); rect(G.x + G.w, G.y - 1, 1, G.h + 2, "#F7E1F1");
        [500, 200, 100, 50].forEach((v, i) => { const y = G.y + (i + 1) * BH; rect(G.x + G.w + 1, y, 3, 1, "#F7E1F1"); write(String(v), G.x + G.w + 6, Math.round(y) - 2, "#C79AB9"); });
        rect(G.x - 3, Math.round(top), G.w + 6, 1, "#FFFFFF");   // the falling marker
        // the big readout
        const n = countAt(p), s = String(n);
        write("CD4", 60, 8, "#C79AB9", 2);
        write(s, 60, 24, bandOf(n).c, 3);
        if (!stopped && Math.floor((now || 0) / 400) % 2) write("TAP TO STOP", 60, 50, "#F7E1F1");
        if (stopped) write("TAP AGAIN", 60, 50, "#C79AB9");
      }
      function show() {
        const n = countAt(p), b = bandOf(n);
        out.innerHTML = `<p style="margin:0 0 4px;font-family:var(--font-pixel-small);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:${b.c}"></p><p style="margin:0"></p>`;
        out.children[0].textContent = `CD4 ${n} · ${b.name}`;
        out.children[1].textContent = b.text;
        out.hidden = false;
      }
      function tap() {
        if (!stopped) { stopped = true; show(); draw(); }
        else { stopped = false; t0 = null; out.textContent = ""; out.hidden = true; }
      }
      cv.addEventListener("pointerdown", e => { e.preventDefault(); cv.focus({ preventScroll: true }); tap(); });
      cv.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tap(); } });
      out.hidden = true;

      function frame(now) {
        if (!cv.isConnected) return;
        if (!stopped) {
          if (t0 == null) t0 = now;
          p = still ? 0.5 : (((now - t0) / 1000) % SWEEP) / SWEEP;
          draw(now);
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "**HIV** is a **retrovirus**: **enveloped**, with **two copies of +ssRNA**, and it carries its own **reverse transcriptase**, **integrase** and **protease**. **gp120** binds **CD4** plus **CCR5** (early, macrophage-tropic) or **CXCR4** (later, T-cell-tropic), and **gp41** drives fusion. Genes: **env** (gp120, gp41), **gag** (p24 capsid), **pol** (reverse transcriptase, integrase, protease). People **homozygous for CCR5-Δ32** are resistant.\n\n" +
      "It spreads through **sex, blood and from mother to baby** (including breastfeeding). Acute infection can look like mono, then there's a long quiet stretch while CD4 cells slowly fall. **AIDS** = **CD4 < 200** or an AIDS-defining illness.\n\n" +
      "Diagnosis: a **4th-generation antigen/antibody test** (HIV-1/2 antibodies plus **p24**), confirmed with a differentiation test. **Viral load (PCR)** is used for monitoring and to test **infants**, since mom's antibodies cross the placenta.\n\n" +
      "Treatment: **ART**, usually **2 NRTIs + an integrase inhibitor** (-gravir); protease inhibitors end in -navir. **PrEP** prevents infection. Opportunistic infections by CD4 count: **< 200** Pneumocystis (TMP-SMX prophylaxis); **< 100** toxoplasmosis and Cryptococcus; **< 50** MAC and CMV retinitis."
    ,
    chart: {
      type: "Retrovirus: enveloped, diploid +ssRNA; reverse transcriptase",
      transmission: "**Sex**, **blood**, **mother to baby** (birth, breastfeeding)",
      treatment: "**ART** (2 NRTIs + integrase inhibitor); **PrEP** to prevent",
      association: "**gp120 → CD4 + CCR5/CXCR4**. **AIDS at CD4 < 200**; opportunistic infections by CD4 count. Screen with p24 + antibodies."
    }
  }
});
