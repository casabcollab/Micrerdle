// Micrerdle case 019: Hepatitis B virus.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "hepatitis-b-virus",
  hints: [
    { type: "history",
      text: "In 1965, a researcher studying blood proteins found a mystery antigen in the blood of an Aboriginal Australian man and named it after the country. It turned out to be a piece of this virus, and it helped win him a Nobel Prize." },
    { type: "special",
      text: "It's one of six viruses of its type, although people usually only know of five, since one is frequently ignored." },
    { type: "biology",
      text: "It's a DNA virus that copies itself through an RNA middleman using reverse transcriptase. It can survive on surfaces for at least a week and is far more infectious than HIV." },
    { type: "treatment",
      text: "Its vaccine was the first ever made with recombinant DNA (grown in yeast), and it's often called the first vaccine against cancer." },
    { type: "exposure",
      text: "Babies infected by their mothers at birth have about a 90% chance of carrying it for life, which is why newborns of infected mothers get the vaccine plus immune globulin within 12 hours of birth." },
    { type: "lab",
      text: "Its surface antigen means current infection, the antibody against that antigen means immunity, and IgM against its core is the only marker during the \"window period.\"" }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: a frat party at the house with HEP on the front (in Greek letters: eta, epsilon, rho).
    // Hep B is the bouncer at the door, sunglasses on, arms crossed. A few girl viruses walk right in. Then Hep G
    // walks up, and Hep B just says "Name 5 strains." Hep G walks off. Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: at a frat house with HEP written in Greek letters on the front, hepatitis B stands at the door as the bouncer. A few girl viruses walk right in. Then hepatitis G walks up, Hep B says name 5 strains, and Hep G walks away sad."></canvas>
        <p class="art-caption">Brothers A through E only</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const C = {
        sky: "#1E1638", star: "#F7E1F1", house: "#7A4E3A", houseDark: "#5A3828", trim: "#F4F1E8", roof: "#3A2A3A",
        door: "#3A2418", doorLight: "#FFD97A", step: "#8A8296", grass: "#2E5E3A", grassHi: "#3E7A4A", path: "#9A9080",
        hb: "#E8A33C", hbDark: "#B8762A", hbSpike: "#8A5A1C", shades: "#140A10", hg: "#7FD3DC", hgDark: "#4FA3C4", hgSpike: "#2F6F8F",
        tag: "#FFFFFF", eye: "#140A10", mouth: "#140A10",
        bubble: "#FFFFFF", bubbleEdge: "#2E0821", text: "#2E0821", note: "#F6C343",
        party: ["#E53935", "#2E9D4F", "#F6C343", "#2F6FDB", "#C45FA6"], silhouette: "#140A10"
      };
      // 3x5 pixel font
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: ["###", "#..", "#..", "#..", "###"],
        E: ["###", "#..", "##.", "#..", "###"], F: ["###", "#..", "##.", "#..", "#.."], H: ["#.#", "#.#", "###", "#.#", "#.#"],
        I: ["###", ".#.", ".#.", ".#.", "###"], L: ["#..", "#..", "#..", "#..", "###"], M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
        N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: ["###", "#.#", "#.#", "#.#", "###"], P: ["###", "#.#", "###", "#..", "#.."],
        R: ["##.", "#.#", "##.", "#.#", "#.#"], S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."],
        U: ["#.#", "#.#", "#.#", "#.#", "###"], G: ["###", "#..", "#.#", "#.#", "###"], "5": ["###", "#..", "###", "..#", "###"],
        "?": ["##.", "..#", ".#.", "...", ".#."], ".": [".", ".", ".", ".", "#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + F[ch][0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      function bubble(lines, tailX, bottomY, left) {          // lines of text; the tail points down at tailX
        const w = Math.max(...lines.map(tw)) + 6, h = lines.length * 7 + 3;
        let bx = left ? tailX - 4 : tailX - w + 5; bx = Math.max(1, Math.min(W - w - 1, bx));
        const by = bottomY - h;
        rect(bx, by, w, h, C.bubbleEdge); rect(bx + 1, by + 1, w - 2, h - 2, C.bubble);
        rect(tailX - 1, bottomY - 1, 3, 1, C.bubble); px(tailX, bottomY, C.bubble);
        px(tailX - 2, bottomY - 1, C.bubbleEdge); px(tailX + 2, bottomY - 1, C.bubbleEdge); px(tailX - 1, bottomY, C.bubbleEdge); px(tailX + 1, bottomY, C.bubbleEdge); px(tailX, bottomY + 1, C.bubbleEdge);
        lines.forEach((l, i) => write(l, bx + 3, by + 2 + i * 7));
      }

      const GY = 57;                                            // ground level
      const stars = []; for (let i = 0; i < 18; i++) stars.push([(i * 41) % W, (i * 13) % 14]);
      function scene(t) {
        rect(0, 0, W, GY, C.sky); stars.forEach(([x, y], i) => { if ((t + i * 7) % 40 < 34) px(x, y, C.star); });
        // the house: two party windows, a sign, an open door spilling light
        rect(4, 14, 72, GY - 14, C.house); rect(4, 14, 72, 1, C.houseDark);
        for (let k = 0; k < 40; k++) { rect(2 + k, 14 - Math.floor(k / 3.6), 1, 1, C.roof); rect(78 - k, 14 - Math.floor(k / 3.6), 1, 1, C.roof); }
        for (let y = 4; y < 15; y++) rect(40 - (14 - y) * 3.6, y, (14 - y) * 7.2, 1, C.roof);
        // the letters over the door: eta, epsilon, rho (they look just like H, E, P), drawn at double size
        const GREEK = [["#.#", "#.#", "###", "#.#", "#.#"], ["###", "#..", "##.", "#..", "###"], ["###", "#.#", "###", "#..", "#.."]];
        GREEK.forEach((gl, i) => gl.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") rect(27 + i * 9 + rx * 2, 17 + ry * 2, 2, 2, C.trim); })));
        [[10, 30], [24, 30]].forEach(([wx, wy], n) => {           // party windows: flashing lights and dancing silhouettes
          const c = C.party[(Math.floor(t / 6) + n * 2) % C.party.length];
          rect(wx - 1, wy - 1, 12, 12, C.trim); rect(wx, wy, 10, 10, c);
          const b = Math.floor(t / 4 + n) % 2;
          rect(wx + 2, wy + 4 + b, 2, 6 - b, C.silhouette); rect(wx + 2, wy + 2 + b, 2, 2, C.silhouette);
          rect(wx + 6, wy + 5 - b, 2, 5 + b, C.silhouette); rect(wx + 6, wy + 3 - b, 2, 2, C.silhouette);
        });
        rect(52, 30, 14, GY - 30, C.trim); rect(53, 31, 12, GY - 31, C.doorLight);              // open door, light inside
        rect(53, 31, 3, GY - 31, C.door);                                                         // the door, swung open
        if (t % 16 < 8) { px(62, 28 - (t % 8), C.note); px(62, 29 - (t % 8), C.note); px(63, 28 - (t % 8), C.note); }   // music notes
        if ((t + 8) % 16 < 8) { px(68, 27 - ((t + 4) % 8), C.note); px(68, 28 - ((t + 4) % 8), C.note); px(69, 27 - ((t + 4) % 8), C.note); }
        rect(0, GY, W, H - GY, C.grass); for (let x = 0; x < W; x += 3) px(x, GY, C.grassHi);
        rect(50, GY, 18, H - GY, C.path); rect(50, GY - 1, 18, 1, C.step);
      }
      // a virus character: a round envelope with spikes, a face, legs, and a name tag with its letter
      function virus(x, y, r, col, dark, spike, letter, opts) {
        x = Math.round(x); y = Math.round(y);
        for (let a = 0; a < 8; a++) { const ang = a * Math.PI / 4; px(x + Math.cos(ang) * (r + 1), y + Math.sin(ang) * (r + 1), spike); px(x + Math.cos(ang) * (r + 2), y + Math.sin(ang) * (r + 2), spike); }
        for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r) px(x + dx, y + dy, (dx + dy > r * 0.6) ? dark : col);
        const face = opts.face || 1;                              // 1 faces right, -1 faces left
        if (opts.shades) { rect(x - 3 + face, y - 3 + (opts.nod ? 1 : 0), 7, 2, C.shades); }
        else { px(x - 1 + face, y - 2, C.eye); px(x + 2 + face, y - 2, C.eye); }
        if (opts.lashes) { px(x - 2 + face, y - 3, C.eye); px(x + 3 + face, y - 3, C.eye); }
        if (opts.bow) { const by = y - r - 2; px(x - 1, by, opts.bow); px(x - 2, by - 1, opts.bow); px(x - 2, by + 1, opts.bow); px(x - 3, by, opts.bow); px(x + 1, by, opts.bow); px(x + 2, by - 1, opts.bow); px(x + 2, by + 1, opts.bow); px(x + 3, by, opts.bow); px(x, by, C.trim); }
        if (opts.talk) rect(x + face, y + 1, 2, 2, C.mouth);
        else if (opts.sad) { px(x + face - 1, y + 2, C.mouth); px(x + face, y + 1, C.mouth); px(x + face + 1, y + 1, C.mouth); px(x + face + 2, y + 2, C.mouth); }
        else rect(x - 1 + face, y + 2, 4, 1, C.mouth);
        if (opts.arms) rect(x - r + 1, y + r - 3, r * 2 - 1, 2, dark);   // arms crossed
        if (letter) { rect(x - 3, y - r - 10, 7, 7, C.tag); write(letter, x - 1, y - r - 9, C.text); }   // name tag floating over its head
        const step = opts.walk ? Math.floor(opts.walk) % 2 : 0;
        rect(x - 2, y + r + 1, 1, GY - (y + r + 1) - step, dark); rect(x + 2, y + r + 1, 1, GY - (y + r + 1) - (1 - step) * (opts.walk ? 1 : 0), dark);
      }

      // timeline (~12 fps)
      const LOOP = 310, BX = 78, BY = 41, GYc = 46, DOOR = 59;
      const GIRLS = [{ c: "#F2A6DC", d: "#C45FA6", s: "#9B2A7C", bow: "#E53935", t0: 0 },
                     { c: "#C9B8FF", d: "#8F7AD6", s: "#5A3E8A", bow: "#F6C343", t0: 26 },
                     { c: "#8FE3B0", d: "#4FB87A", s: "#2E7A4A", bow: "#2F6FDB", t0: 52 }];
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? 200 : f % LOOP;
          scene(t);
          // the girls walk right past the bouncer and in the door
          let nod = false;
          GIRLS.forEach(gl => {
            const x = 136 - (t - gl.t0) * 1.0;
            if (t < gl.t0 || x < DOOR) return;
            if (Math.abs(x - BX) < 6) nod = true;
            virus(x, GYc, 5, gl.c, gl.d, gl.s, null, { face: -1, lashes: true, bow: gl.bow, walk: t / 3 });
          });
          // then Hep G walks up, gets the question, and walks away
          const gx = t < 140 ? 140 : t < 175 ? 136 - 36 * ((t - 140) / 35) : t < 255 ? 100 : 100 + (t - 255) * 0.9;
          const walking = (t >= 140 && t < 175) || t >= 255;
          virus(BX, BY, 7, C.hb, C.hbDark, C.hbSpike, "B", { face: 1, shades: true, arms: true, nod: nod && t % 8 < 4, talk: t >= 182 && t < 236 && t % 6 < 3 });
          if (gx < 134) virus(gx, GYc, 5, C.hg, C.hgDark, C.hgSpike, "G", { face: -1, sad: t >= 240, walk: walking ? t / 3 : 0 });
          if (t >= 182 && t < 240) bubble(["NAME 5 STRAINS."], BX + 2, BY - 19, true);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Did you know there is a hepatitis G? You learn something new every day! Or in my case, every night 30 minutes before midnight when I make these cases.\n\n" +
      "Anyway, case 019 is **hepatitis B virus**, and the \"Australia antigen\" from hint 1 is what we now call **HBsAg**.\n\n" +
      "It's a **hepadnavirus**: **enveloped, partially double-stranded circular DNA**, and it replicates through an **RNA intermediate** with its own **reverse transcriptase**. Spread by **blood, sex and birth** (perinatal). The younger you get it, the more likely it goes **chronic**: about **90% of infected newborns** vs **under 5% of adults**.\n\n" +
      "Serology: **HBsAg** = current infection. **Anti-HBs** = immunity (from recovery or vaccine). **HBeAg** = high infectivity. **IgM anti-HBc** = acute infection, and the **only positive marker in the window period**. **IgG anti-HBc** = past or chronic infection (never from the vaccine).\n\n" +
      "Chronic infection leads to **cirrhosis** and **hepatocellular carcinoma** (even without cirrhosis, because it integrates into the host DNA). Extrahepatic: **polyarteritis nodosa** and **membranous nephropathy**. Biopsy shows **ground-glass hepatocytes**. Treat chronic HBV with **tenofovir or entecavir** (or interferon). It's also the helper **hepatitis D** needs: HDV uses **HBsAg** as its coat."
    ,
    chart: {
      type: "Hepadnavirus: enveloped, partially dsDNA, circular; replicates via **reverse transcriptase**",
      transmission: "**Blood**, **sex** and **perinatal**; ~90% of infected newborns become chronic",
      treatment: "Chronic: **tenofovir, entecavir** (or interferon). **Recombinant vaccine**; newborns of HBsAg+ moms get **vaccine + HBIG**",
      association: "**Serology**: HBsAg (infection), anti-HBs (immunity), IgM anti-HBc (window). **HCC**, PAN, membranous nephropathy."
    }
  }
});
