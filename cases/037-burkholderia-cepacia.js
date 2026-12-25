// Micrerdle case 037: Burkholderia cepacia.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "burkholderia-cepacia",
  hints: [
    { type: "biology",
      text: "It's catalase-positive, which puts it on the list of organisms that cause recurrent infections in chronic granulomatous disease, along with Staph aureus, Serratia, Nocardia and Aspergillus." },
    { type: "lab",
      text: "It's an aerobic gram-negative rod that doesn't ferment lactose. It's naturally resistant to many antibiotics, including aminoglycosides and polymyxins." },
    { type: "exposure",
      text: "It lives in soil and water, can survive in some disinfectants, and contaminates hospital equipment like nebulizers. It can also spread from patient to patient in clinics." },
    { type: "presentation",
      text: "A 19-year-old with cystic fibrosis and long-standing Pseudomonas colonization suddenly gets much worse, with a necrotizing pneumonia and bacteremia." },
    { type: "special",
      text: "CF clinics keep patients apart to stop it from spreading, and colonization with some strains can make transplant centers turn down a patient for a lung transplant." },
    { type: "treatment",
      text: "TMP-SMX is a go-to treatment, since it shrugs off polymyxins and aminoglycosides." }
  ],
  reveal: {
    // The nitroblue tetrazolium (NBT) test for chronic granulomatous disease: add yellow NBT dye to neutrophils.
    // Normal neutrophils make superoxide (NADPH oxidase) and reduce it to dark blue formazan; CGD neutrophils can't, so they stay yellow. Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="The NBT test: yellow dye is added to neutrophils. Normal neutrophils turn dark blue; neutrophils from a patient with chronic granulomatous disease stay yellow."></canvas>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: ["###", "#..", "#..", "#..", "###"], D: ["##.", "#.#", "#.#", "#.#", "##."],
        E: ["###", "#..", "##.", "#..", "###"], G: ["###", "#..", "#.#", "#.#", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"],
        L: ["#..", "#..", "#..", "#..", "###"], M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: ["###", "#.#", "#.#", "#.#", "###"],
        R: ["##.", "#.#", "##.", "#.#", "#.#"], S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], U: ["#.#", "#.#", "#.#", "#.#", "###"],
        W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."], ":": [".", "#", ".", "#", "."], ".": [".", ".", ".", ".", "#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      const center = (s, cx, y, c) => write(s, Math.round(cx - tw(s) / 2), y, c);
      const INK = "#2E0821";
      const mix = (a, b, k) => { const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
      // neutrophils in each well, with a fixed layout
      const CELLS = [[-13, -6], [0, -9], [13, -5], [-8, 6], [7, 7], [-15, 10], [16, 9]];
      function neutrophil(x, y, blue, t, ph) {
        const cyto = mix("#F3D6E6", "#1E2F8C", blue), nuc = mix("#7A2E83", "#0E1550", blue);
        for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) if (dx * dx + dy * dy <= 17) px(x + dx, y + dy, dx * dx + dy * dy > 12 ? mix(cyto, "#000000", 0.18) : cyto);
        [[-2, -1], [0, 1], [2, -1]].forEach(([a, b]) => { px(x + a, y + b, nuc); px(x + a + 1, y + b, nuc); px(x + a, y + b + 1, nuc); });   // a 3-lobed nucleus
        if (blue > 0.3) [[-3, 2], [2, 2], [1, -3], [-1, 3]].forEach(([a, b], i) => { if (blue > 0.3 + i * 0.15) px(x + a, y + b, "#05092E"); });   // formazan granules
      }
      function well(cx, cy, label, dye, blue, t) {
        for (let dy = -21; dy <= 21; dy++) for (let dx = -27; dx <= 27; dx++) {
          const r = (dx * dx) / 729 + (dy * dy) / 441;
          if (r <= 1) px(cx + dx, cy + dy, r > 0.88 ? "#B9C4C8" : mix("#EEF3F4", "#F4D23C", dye * 0.85));
        }
        CELLS.forEach(([dx, dy], i) => neutrophil(cx + dx, cy + dy, blue, t, i));
        center(label, cx, 2, INK);
      }
      const LOOP = 11;
      function draw(t) {
        rect(0, 0, W, H, "#FBE7F5");
        const dye = Math.max(0, Math.min(1, (t - 1.5) / 1.2));
        const blue = Math.max(0, Math.min(1, (t - 3.2) / 2.2));
        well(32, 31, "NORMAL", dye, blue, t);
        well(96, 31, "CGD", dye, 0, t);
        if (t > 1.2 && t < 3) center("ADD NBT DYE...", 64, 57, INK);
        if (t >= 6 && t < LOOP) {
          rect(0, 53, W, 11, INK);
          center(t < 8.5 ? "NORMAL: BLUE. CGD: STAYS YELLOW." : "NO NADPH OXIDASE, NO BLUE.", 64, 56, "#FFFFFF");
        }
      }
      if (still) { draw(7); return; }
      const t0 = performance.now();
      (function frame(now) { if (!cv.isConnected) return; draw(((now - t0) / 1000) % LOOP); requestAnimationFrame(frame); })(t0);
    },
    summary:
      "When I first saw TMP-SMX on an Anki card, I thought it meant \"just treat the symptoms.\" How far I have come.\n\n" +
      "**Burkholderia cepacia** is an **aerobic gram-negative rod**, **non-lactose fermenting** and **catalase-positive**. It lives in **soil and water** and contaminates hospital equipment and disinfectants.\n\n" +
      "It's a big pathogen in **cystic fibrosis**, where it can cause rapid decline, **necrotizing pneumonia** and bacteremia (\"cepacia syndrome\"). It spreads between CF patients, so clinics **separate patients**, and some strains can rule out **lung transplant**. As a **catalase-positive** organism, it also infects patients with **chronic granulomatous disease** (NADPH oxidase deficiency).\n\n" +
      "It's **intrinsically multidrug resistant** (aminoglycosides, **polymyxins**). Treat with **TMP-SMX**; meropenem or ceftazidime are alternatives. Don't confuse it with its cousin **B. pseudomallei**, which causes melioidosis in Southeast Asia."
    ,
    chart: {
      type: "Gram− rod, aerobic, non-lactose fermenter, catalase+",
      transmission: "**Environment** (soil, water, hospital equipment); **CF patient to patient**",
      treatment: "**TMP-SMX** (resists aminoglycosides and polymyxins)",
      association: "**Cystic fibrosis** pneumonia (\"cepacia syndrome\"); **CGD** (catalase+)"
    }
  }
});
