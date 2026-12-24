// Micrerdle case 036: Clostridioides difficile.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "clostridioides-difficile",
  hints: [
    { type: "biology",
      text: "It survives in the gut as a spore, and alcohol hand sanitizer can't kill it. Hospital staff have to wash with soap and water, and rooms get cleaned with bleach." },
    { type: "biology",
      text: "Its two toxins inactivate Rho GTPases, so the actin skeleton of colon cells falls apart and the cells die." },
    { type: "exposure",
      text: "It's the most common cause of hospital-acquired diarrhea. Risk factors include older age, nursing home stays and proton pump inhibitors." },
    { type: "presentation",
      text: "A 74-year-old inpatient on day 6 of clindamycin develops profuse watery diarrhea, a fever and a WBC of 28,000." },
    { type: "lab",
      text: "On colonoscopy, the colon is dotted with raised yellow-white plaques. On histology, fibrin and neutrophils erupt from the crypts like little volcanoes." },
    { type: "treatment",
      text: "Give oral vancomycin or fidaxomicin, never IV vanc. If it keeps coming back, consider a fecal transplant." }
  ],
  reveal: {
    // Hall & O'Toole, 1935: they find a slow-growing bug, name it "difficult," and the duo splits up.
    // Bubbles about 2.5 s each, then Hall walks off. Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Two scientists in 1935 find a slow-growing bacterium and call it difficult. When asked to keep growing it, one says I can't go for that and walks out."></canvas>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: ["###", "#..", "#..", "#..", "###"], D: ["##.", "#.#", "#.#", "#.#", "##."],
        E: ["###", "#..", "##.", "#..", "###"], F: ["###", "#..", "##.", "#..", "#.."], G: ["###", "#..", "#.#", "#.#", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"],
        I: ["###", ".#.", ".#.", ".#.", "###"], J: ["..#", "..#", "..#", "#.#", "###"], K: ["#.#", "#.#", "##.", "#.#", "#.#"], L: ["#..", "#..", "#..", "#..", "###"],
        M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: ["###", "#.#", "#.#", "#.#", "###"], P: ["###", "#.#", "###", "#..", "#.."],
        R: ["##.", "#.#", "##.", "#.#", "#.#"], S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], U: ["#.#", "#.#", "#.#", "#.#", "###"],
        V: ["#.#", "#.#", "#.#", "#.#", ".#."], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], X: ["#.#", "#.#", ".#.", "#.#", "#.#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
        "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "3": ["###", "..#", ".##", "..#", "###"], "5": ["###", "#..", "###", "..#", "###"], "9": ["###", "#.#", "###", "..#", "###"],
        "!": ["#", "#", "#", ".", "#"], ".": [".", ".", ".", ".", "#"], "'": ["#", "#", ".", ".", "."], "?": ["###", "..#", ".##", "...", ".#."], "&": [".#.", "#.#", ".#.", "#.#", ".##"], "-": ["...", "...", "###", "...", "..."], ",": [".", ".", ".", "#", "#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      const INK = "#2E0821";
      // a speech bubble above (cx, footY), with a little tail pointing down at the speaker
      function bubble(lines, cx, footY) {
        const w = Math.max(...lines.map(tw)) + 6, h = lines.length * 7 + 3;
        let x = Math.round(cx - w / 2); x = Math.max(1, Math.min(W - w - 1, x));
        const y = footY - h - 3;
        rect(x - 1, y, w + 2, h, INK); rect(x, y - 1, w, h + 2, INK); rect(x, y, w, h, "#FFFFFF");
        rect(cx - 1, y + h + 1, 3, 1, INK); px(cx, y + h, "#FFFFFF"); px(cx, y + h + 1, "#FFFFFF"); px(cx, y + h + 2, INK);
        lines.forEach((l, i) => write(l, x + 3, y + 2 + i * 7, INK));
      }
      // a scientist in a lab coat; hair styles: "short" or "bun"
      function scientist(x, hair, hairC, face, walk) {
        const coat = "#F4F1E8", coatSh = "#CFC8B8", skin = "#E8B48A", pants = "#3A3F45";
        const step = walk ? Math.floor(walk * 6) % 2 : 0;
        rect(x - 2, 30, 5, 5, skin); px(x + face, 32, INK);                                   // head and an eye (face = -1 looks left, 1 looks right)
        if (hair === "bun") { rect(x - 2, 29, 5, 2, hairC); rect(x - 3, 30, 1, 4, hairC); rect(x + 3, 30, 1, 4, hairC); rect(x - 1, 27, 3, 2, hairC); }
        else { rect(x - 2, 29, 5, 2, hairC); px(x - face * 2, 31, hairC); }
        rect(x - 3, 35, 7, 10, coat); rect(x + 3, 35, 1, 10, coatSh); px(x, 36, coatSh); px(x, 38, coatSh);   // lab coat
        rect(x - 2, 45, 2, 6 - step, pants); rect(x + 1, 45, 2, 5 + step, pants); rect(x - 3, 51 - step, 3, 1, INK); rect(x + 1, 50 + step, 3, 1, INK);
      }
      function lab() {
        rect(0, 0, W, 52, "#DCE6E2"); rect(0, 52, W, 12, "#8A7560"); rect(0, 52, W, 1, "#6E5C4A");
        for (let x = 0; x < W; x += 16) rect(x, 0, 1, 52, "#CBD8D3");                              // tiled wall
        rect(30, 8, 22, 12, "#FFFFFF"); rect(31, 9, 20, 10, "#EDE6D3"); write("1935", 34, 12, INK);  // a calendar
        rect(44, 40, 40, 3, "#6E5C4A"); rect(46, 43, 2, 9, "#6E5C4A"); rect(80, 43, 2, 9, "#6E5C4A");   // the bench
        rect(52, 34, 2, 6, "#3A3F45"); rect(50, 39, 7, 1, "#3A3F45"); rect(53, 32, 3, 2, "#3A3F45"); rect(55, 36, 3, 1, "#3A3F45");   // microscope
        rect(66, 38, 9, 2, "#C4212C"); rect(65, 37, 11, 1, "#E9F1F0"); px(69, 38, "#F4E9D2"); px(72, 38, "#F4E9D2");   // a plate with two lonely colonies
        rect(98, 26, 10, 26, "#7A5A3A"); rect(99, 27, 8, 24, "#8E6B48"); px(105, 39, "#E2C15A");    // the door
      }
      const SCRIPT = [                                // [start s, speaker, lines]
        [0.6, "O", ["IT GROWS SO", "SLOWLY..."]],
        [3.1, "H", ["IT'S SO", "DIFFICULT."]],
        [5.6, "O", ["THEN LET'S NAME", "IT DIFFICILIS."]],
        [8.1, "O", ["10 MORE YEARS", "OF GROWING IT?"]],
        [10.6, "H", ["I CAN'T GO", "FOR THAT."]]
      ];
      const LOOP = 19;
      function draw(t) {
        lab();
        const HX0 = 40, OX = 88;
        const walkT = t - 13.1, hx = walkT < 0 ? HX0 : HX0 - walkT * 16;   // Hall turns and walks off to the left
        scientist(OX, "bun", "#6B3A22", -1, 0);
        if (hx > -6) scientist(hx, "short", "#2A1E16", walkT < 0 ? 1 : -1, walkT >= 0 ? walkT : 0);
        for (const [s, who, lines] of SCRIPT) if (t >= s && t < s + 2.5) bubble(lines, who === "H" ? HX0 : OX, 27);
        if (t >= 15.4) {
          rect(14, 4, 100, 17, INK); rect(15, 5, 98, 15, "#FFF6E6");
          write("HALL & O'TOOLE", 64 - Math.round(tw("HALL & O'TOOLE") / 2), 7, "#7A2E83");
          write("1935 - 1935", 64 - Math.round(tw("1935 - 1935") / 2), 14, INK);
        }
      }
      if (still) { draw(11.5); return; }
      const t0 = performance.now();
      (function frame(now) { if (!cv.isConnected) return; draw(((now - t0) / 1000) % LOOP); requestAnimationFrame(frame); })(t0);
    },
    summary:
      "While I'll stop putting history in the hints for a while, I couldn't resist putting it in the summary. The people who discovered C. diff? Their names were Hall and O'Toole: a precursor to the (now, sadly, split up) hit yacht rock band Hall & Oates! They saw how slowly it grew and said, \"It's difficult to grow!\", so they named it after the Latin for difficult, difficilis. Watch out, it's a real colAneater! Ok yes, that was a stretch, but I tried my best. No one reads these summaries anyway. Yes, I like Hall & Oates, but not as much as Steely Dan.\n\n" +
      "**Clostridioides difficile** is a **gram-positive**, **spore-forming**, **obligate anaerobic** rod. It overgrows when **antibiotics wipe out normal gut flora**, classically **clindamycin**, plus **fluoroquinolones** and **cephalosporins**. **PPIs**, older age and hospital stays add risk. It's the #1 cause of **nosocomial diarrhea**.\n\n" +
      "**Toxin A** (enterotoxin) and **toxin B** (cytotoxin) glucosylate **Rho GTPases**, leading to **actin depolymerization** and colonocyte death. This causes watery diarrhea, fever and **marked leukocytosis**, and in severe cases **pseudomembranous colitis** (yellow-white plaques, \"volcano\" lesions) and **toxic megacolon**. Diagnose with stool **PCR for toxin genes** or **toxin EIA**.\n\n" +
      "Treat with **oral fidaxomicin** or **oral vancomycin** (not absorbed, so it stays in the gut; IV vanc doesn't work). Older sources list **metronidazole** first-line. For recurrence, use fidaxomicin or a vanc taper, then **fecal microbiota transplant**. Spores resist alcohol, so use **soap and water**, **bleach** and **contact precautions**."
    ,
    chart: {
      type: "Gram+ rod, spore-forming obligate anaerobe",
      transmission: "**Fecal-oral spores**, mostly in hospitals; disease after **antibiotics**",
      treatment: "**Oral vancomycin** or **fidaxomicin**; FMT for recurrence",
      association: "**Clindamycin**, **pseudomembranous colitis**, toxins A/B (**Rho GTPase**), **toxic megacolon**; soap and water, not alcohol"
    }
  }
});
