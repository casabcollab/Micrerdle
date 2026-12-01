// Micrerdle case 013: Vibrio cholerae (John Snow and the Broad Street pump)
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
// A hint can also show a picture: image (the file, kept in cases/), alt (describes it for screen readers), credit (shown under it).
MICRERDLE_CASES.push({
  answer: "vibrio-cholerae",
  hints: [
    { type: "history",
      text: "In 1854, John Snow (the doctor, not the King in the North) mapped London's deaths from this disease, traced them to a single water pump on Broad Street, and got its handle removed, helping give birth to the field we now call epidemiology." },
    { type: "history",
      text: "That same year, an Italian anatomist first described the bacterium and named it after the Latin for \"to quiver,\" for the way it darts around. Thirty years later, Robert Koch found it again and got most of the credit." },
    { type: "treatment",
      text: "Its most important treatment isn't an antibiotic. It's sugar, salt and water by mouth, a fix that has saved millions of lives." },
    { type: "lab",
      text: "It's comma-shaped and oxidase-positive, and it loves alkaline conditions. On TCBS agar it grows as yellow colonies." },
    { type: "biology",
      text: "Its toxin permanently switches on the gut's adenylyl cyclase, so cAMP soars and the intestines pump out chloride and water." },
    { type: "presentation",
      text: "It causes massive watery diarrhea that looks like rice water, and people can lose liters of fluid a day." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: Broad Street, 1854. Dr. Snow walks up to the pump and asks to take it out of service; the
    // parish official scoffs. Snow pulls the handle off anyway. Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: on a London street in 1854, Dr. John Snow asks to remove a water pump, a parish official says you know nothing John Snow, and Snow pulls the pump handle off anyway"></canvas>
        <p class="art-caption">Spoiler: he got the handle taken off anyway</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
      const C = {
        sky: "#C9C3D6", fog: "#DAD5E3", brick: "#8A4A3A", brickDark: "#6E3A2E", mortar: "#A86A58", window: "#3A3550", sill: "#D8CFC0",
        cobble: "#7A7480", cobbleHi: "#958E9C", cobbleDark: "#5E5866",
        pump: "#2E3A34", pumpHi: "#4A5A50", water: "#9FD3E8",
        skin: "#F0C8A8", hair: "#5E3B24", coat: "#1E1E2A", coatHi: "#3A3A4C", collar: "#FFFFFF", trousers: "#3A3A44", shoe: "#140A10",
        offCoat: "#6E4A2E", offCoatHi: "#8A6040", hat: "#2A1A12", mustache: "#3A2414",
        bubble: "#FFFFFF", bubbleEdge: "#2E0821", text: "#2E0821", spark: "#FFD45A", red: "#D7263D"
      };
      // 3x5 pixel font
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: ["###", "#..", "#..", "#..", "###"],
        D: ["##.", "#.#", "#.#", "#.#", "##."], E: ["###", "#..", "##.", "#..", "###"], G: ["###", "#..", "#.#", "#.#", "###"],
        H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"], J: ["..#", "..#", "..#", "#.#", "###"],
        K: ["#.#", "#.#", "##.", "#.#", "#.#"], M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
        O: ["###", "#.#", "#.#", "#.#", "###"], P: ["###", "#.#", "###", "#..", "#.."], R: ["##.", "#.#", "##.", "#.#", "#.#"],
        S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], U: ["#.#", "#.#", "#.#", "#.#", "###"],
        V: ["#.#", "#.#", "#.#", "#.#", ".#."], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
        "?": ["##.", "..#", ".#.", "...", ".#."], "!": ["#", "#", "#", ".", "#"], ",": [".", ".", ".", "#", "#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + F[ch][0].length + 1, -1);
      const write = (s, x, y) => { [...s].forEach(ch => { const f = F[ch]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, C.text); })); x += f[0].length + 1; }); };
      function bubble(lines, tailX, bottomY, left) {          // lines of text; the tail points down at tailX
        const w = Math.max(...lines.map(tw)) + 6, h = lines.length * 7 + 3;
        let bx = left ? tailX - 4 : tailX - w + 5; bx = Math.max(1, Math.min(W - w - 1, bx));
        const by = bottomY - h;
        rect(bx, by, w, h, C.bubbleEdge); rect(bx + 1, by + 1, w - 2, h - 2, C.bubble);
        rect(tailX - 1, bottomY - 1, 3, 1, C.bubble); px(tailX, bottomY, C.bubble);
        px(tailX - 2, bottomY - 1, C.bubbleEdge); px(tailX + 2, bottomY - 1, C.bubbleEdge); px(tailX - 1, bottomY, C.bubbleEdge); px(tailX + 1, bottomY, C.bubbleEdge); px(tailX, bottomY + 1, C.bubbleEdge);
        lines.forEach((l, i) => write(l, bx + 3, by + 2 + i * 7));
      }
      const GY = 54;                                          // street level
      function scene() {
        rect(0, 0, W, H, C.sky);
        // brick row houses
        rect(0, 8, W, GY - 8, C.brick);
        for (let y = 10; y < GY; y += 3) for (let x = (y % 6 ? 0 : 3); x < W; x += 6) px(x, y, C.mortar);
        for (let x = 0; x < W; x += 42) rect(x + 40, 8, 2, GY - 8, C.brickDark);
        [6, 24, 48, 70, 92, 112].forEach(x => { rect(x, 14, 8, 10, C.window); rect(x - 1, 24, 10, 1, C.sill); rect(x + 3, 14, 1, 10, C.sill); });
        rect(0, 6, W, 2, C.brickDark);
        // cobblestones
        rect(0, GY, W, H - GY, C.cobble);
        for (let y = GY + 1; y < H; y += 3) for (let x = (y % 2 ? 1 : 3); x < W; x += 5) { rect(x, y, 3, 1, C.cobbleHi); px(x + 3, y + 1, C.cobbleDark); }
      }
      function pump(handleOn, t) {
        const x = 62;
        rect(x, GY - 22, 6, 22, C.pump); rect(x, GY - 22, 1, 22, C.pumpHi);
        rect(x - 1, GY - 24, 8, 2, C.pump); rect(x + 1, GY - 26, 4, 2, C.pump);   // cap
        rect(x + 6, GY - 14, 4, 2, C.pump); rect(x + 9, GY - 13, 1, 2, C.pump);    // spout
        if (handleOn) { rect(x - 7, GY - 20, 7, 2, C.pump); rect(x - 8, GY - 22, 2, 3, C.pumpHi); }
        rect(x - 2, GY - 2, 10, 2, C.pumpHi);                                        // base
        if (handleOn && Math.floor(t / 6) % 3 === 0) px(x + 9, GY - 10, C.water);   // a drip
      }
      function snow(x, talk, handleInHand) {                  // Dr. Snow: dark frock coat, white collar, side whiskers; faces right
        rect(x - 3, GY - 8, 3, 8, C.trousers); rect(x + 1, GY - 8, 3, 8, C.trousers);
        rect(x - 4, GY - 1, 4, 1, C.shoe); rect(x + 1, GY - 1, 4, 1, C.shoe);
        rect(x - 4, GY - 20, 9, 13, C.coat); rect(x - 4, GY - 20, 1, 13, C.coatHi); rect(x + 4, GY - 9, 1, 3, C.coat);
        rect(x - 1, GY - 20, 3, 2, C.collar);
        rect(x - 2, GY - 27, 6, 7, C.skin); rect(x - 2, GY - 28, 6, 2, C.hair); rect(x - 3, GY - 27, 2, 6, C.hair);   // head, hair, whiskers
        px(x + 2, GY - 25, C.text); if (talk) rect(x + 2, GY - 22, 2, 1, C.text); else px(x + 2, GY - 22, C.text);
        if (handleInHand) { rect(x + 5, GY - 23, 2, 6, C.coat); rect(x + 4, GY - 31, 7, 2, C.pump); rect(x + 3, GY - 33, 2, 3, C.pumpHi); }
        else rect(x + 5, GY - 17, 2, 6, C.coat);
      }
      function official(x, talk, mad) {                       // the parish official: brown coat, bowler hat, big mustache; faces left
        rect(x - 3, GY - 8, 3, 8, C.trousers); rect(x + 1, GY - 8, 3, 8, C.trousers);
        rect(x - 5, GY - 1, 4, 1, C.shoe); rect(x, GY - 1, 4, 1, C.shoe);
        rect(x - 5, GY - 21, 11, 14, C.offCoat); rect(x + 5, GY - 21, 1, 14, C.offCoatHi);
        rect(x - 2, GY - 28, 6, 7, C.skin);
        rect(x - 3, GY - 29, 8, 1, C.hat); rect(x - 2, GY - 32, 6, 3, C.hat);    // bowler
        px(x - 1, GY - 26, C.text); rect(x - 2, GY - 24, 4, 1, C.mustache);
        if (talk) rect(x - 1, GY - 23, 2, 1, C.red);
        if (mad) { rect(x - 8, GY - 22, 3, 2, C.offCoat); rect(x - 9, GY - 24, 2, 2, C.skin); }   // pointing arm
        else rect(x - 6, GY - 18, 2, 6, C.offCoat);
      }

      // timeline (~12 fps)
      const LOOP = 260;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? 150 : f % LOOP;
          scene();
          const handleOff = t >= 205;
          pump(!handleOff, t);
          const sx = t < 30 ? -8 + (48 + 8) * (t / 30) : 48;
          snow(Math.round(sx), (t >= 40 && t < 95 && t % 6 < 3), handleOff);
          official(92, (t >= 95 && t < 185 && t % 6 < 3), t >= 95 && t < 200);
          if (t >= 40 && t < 95) bubble(["CAN WE REMOVE", "THIS PUMP?"], 52, GY - 31, true);
          if (t >= 95 && t < 118) bubble(["WHAT?!"], 90, GY - 34, false);
          if (t >= 118 && t < 190) bubble(["YOU KNOW NOTHING,", "JOHN SNOW!"], 90, GY - 34, false);
          if (t >= 196 && t < 212) { const k = t - 196; [[0, -1], [1, 1], [-1, 1]].forEach(([dx, dy], i) => px(56 + dx * (2 + k % 3), GY - 21 + dy * (2 + k % 3), C.spark)); }   // yank!
          if (t >= 212 && t < 250) { rect(97, GY - 42, 1, 6, C.red); px(97, GY - 34, C.red); }   // the official: "!"
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Case 013 is **Vibrio cholerae**. Fun bonus fact: John Snow was also one of the first anesthesiologists, and he gave Queen Victoria chloroform during childbirth.\n\n" +
      "It's a **comma-shaped, gram-negative rod** with a polar flagellum: **oxidase-positive**, it **grows in alkaline media**, and it makes **yellow colonies on TCBS agar**. It spreads through **contaminated water and undercooked shellfish**. It's **acid-sensitive**, so it needs a **large inoculum** (people on PPIs are at higher risk).\n\n" +
      "**Cholera toxin** is an AB toxin that **ADP-ribosylates Gs**, locking **adenylyl cyclase** on. **cAMP rises**, **CFTR pumps out Cl⁻**, and water follows, giving **rice-water stools** (up to liters a day), dehydration and electrolyte loss. It **doesn't invade**, so there's no blood or fever to speak of.\n\n" +
      "Treat with **oral rehydration solution** (it works because the **Na⁺-glucose cotransporter** still works); add **doxycycline or azithromycin** in severe cases to shorten the illness."
    ,
    chart: {
      type: "Comma-shaped gram-negative rod; oxidase-positive; grows in alkaline media (TCBS: yellow)",
      transmission: "**Contaminated water**, undercooked shellfish; large inoculum (acid-sensitive)",
      treatment: "**Oral rehydration solution** first; doxycycline or azithromycin if severe",
      association: "**Rice-water stools**. Toxin **ADP-ribosylates Gs → ↑cAMP → Cl⁻ and water out**. John Snow and the Broad Street pump."
    }
  }
});
