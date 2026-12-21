// Micrerdle case 033: Mycobacterium tuberculosis.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "mycobacterium-tuberculosis",
  minigame: true,
  hints: [
    { type: "exposure",
      text: "It isn't spread evenly across the world. About 87% of new cases come from 30 high-burden countries, and over two-thirds come from just eight: Bangladesh, China, the DR Congo, India, Indonesia, Nigeria, Pakistan and the Philippines. It is also more common in men and in people with lower literacy." },
    { type: "history",
      text: "In 1905, posters in Dublin warned \"DO NOT SPIT\" to stop its spread ([see one here](https://en.wikipedia.org/wiki/File:Notice_Do_not_spit_-_National_Association_for_the_Prevention_of_Tuberculosis_Dublin_Branch.jpg)). In the United States, fear of it helped drive laws banning public spitting except into spittoons." },
    { type: "special",
      text: "It is usually curable with prompt treatment. Without treatment, about two-thirds of people with the active disease die of it, usually within three years of diagnosis." },
    { type: "presentation",
      text: "A 45-year-old man who stays at a homeless shelter has had a cough for three months, with night sweats, a 15-pound weight loss and some blood in his sputum. His chest X-ray shows a cavity in the right upper lobe." },
    { type: "lab",
      text: "His sputum shows thin rods that hold onto red carbol fuchsin even after an acid-alcohol wash. A culture on Löwenstein-Jensen medium takes weeks to grow." },
    { type: "treatment",
      text: "He is put in a negative-pressure room and started on four drugs. His doctor adds vitamin B6 so one of them doesn't cause a peripheral neuropathy." }
  ],
  reveal: {
    // Minigame: a Western quick-draw duel against a TB bacillus in a cowboy hat. Wait for "DRAW!", then tap
    // (or Space/Enter) before it shoots. Tap too early and it's a foul. Three rounds, and the bacillus draws
    // faster each round. Win all three to cure it. Tap to play again.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" tabindex="0" role="img" aria-label="Minigame: a Western quick-draw duel against a tuberculosis bacillus. Wait for DRAW, then tap before it shoots."></canvas>
        <p class="art-caption">Wait for DRAW, then tap. Beat it 3 times</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.cursor = "pointer"; cv.style.touchAction = "manipulation";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: ["###", "#..", "#..", "#..", "###"], D: ["##.", "#.#", "#.#", "#.#", "##."],
        E: ["###", "#..", "##.", "#..", "###"], F: ["###", "#..", "##.", "#..", "#.."], G: ["###", "#..", "#.#", "#.#", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"],
        I: ["###", ".#.", ".#.", ".#.", "###"], J: ["..#", "..#", "..#", "#.#", "###"], K: ["#.#", "#.#", "##.", "#.#", "#.#"], L: ["#..", "#..", "#..", "#..", "###"],
        M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: ["###", "#.#", "#.#", "#.#", "###"], P: ["###", "#.#", "###", "#..", "#.."],
        Q: ["###", "#.#", "#.#", "###", "..#"], R: ["##.", "#.#", "##.", "#.#", "#.#"], S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], U: ["#.#", "#.#", "#.#", "#.#", "###"],
        V: ["#.#", "#.#", "#.#", "#.#", ".#."], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], X: ["#.#", "#.#", ".#.", "#.#", "#.#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
        "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"], "3": ["###", "..#", ".##", "..#", "###"],
        "4": ["#.#", "#.#", "###", "..#", "..#"], "5": ["###", "#..", "###", "..#", "###"], "6": ["###", "#..", "###", "#.#", "###"], "7": ["###", "..#", ".#.", ".#.", ".#."],
        "8": ["###", "#.#", "###", "#.#", "###"], "9": ["###", "#.#", "###", "..#", "###"], "!": ["#", "#", "#", ".", "#"], ".": [".", ".", ".", ".", "#"],
        "'": ["#", "#", ".", ".", "."], ":": [".", "#", ".", "#", "."], "/": ["..#", "..#", ".#.", "#..", "#.."], "(": [".#", "#.", "#.", "#.", ".#"], ")": ["#.", ".#", ".#", ".#", "#."], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      const center = (s, y, c) => write(s, Math.round((W - tw(s)) / 2), y, c);
      function panel(lines, y0) {
        const w = Math.max(...lines.map(l => tw(l[0]))) + 8, h = lines.length * 7 + 4, x = Math.round((W - w) / 2);
        rect(x - 1, y0 - 1, w + 2, h + 2, "#2E0821"); rect(x, y0, w, h, "#FFF6E6");
        lines.forEach(([s, c], i) => center(s, y0 + 3 + i * 7, c));
      }

      // the scene: a desert at high noon
      function backdrop(clock) {
        rect(0, 0, W, 40, "#F7C873"); rect(0, 30, W, 10, "#F2B25E");
        for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 10) px(64 + x, 8 + y, "#FFF1B8");
        rect(0, 40, W, 24, "#D99A55"); rect(0, 40, W, 1, "#C4823F");
        for (let x = 3; x < W; x += 11) px(x, 46 + (x % 3) * 4, "#C4823F");
        // mesas far off
        rect(4, 32, 18, 8, "#C9774A"); rect(8, 29, 10, 3, "#C9774A"); rect(104, 33, 20, 7, "#C9774A"); rect(108, 30, 12, 3, "#C9774A");
        // a cactus
        rect(62, 30, 3, 14, "#4E8A3A"); rect(59, 34, 2, 4, "#4E8A3A"); rect(59, 33, 1, 2, "#4E8A3A"); rect(66, 32, 2, 5, "#4E8A3A"); rect(67, 31, 1, 2, "#4E8A3A");
      }
      // you: a plain cowboy, facing right
      function cowboy(x, armOut, down, clock) {
        const hat = "#5A3A1E", skin = "#E8B48A", shirt = "#3F6FA8", pants = "#4A3B2E", boot = "#2A1E16";
        if (down) {                                             // lying in the dirt
          rect(x - 8, 49, 16, 3, shirt); rect(x + 8, 49, 4, 3, skin); rect(x - 14, 50, 6, 2, pants); rect(x + 11, 47, 6, 2, hat);
          return;
        }
        rect(x - 4, 27, 9, 1, hat); rect(x - 2, 24, 5, 3, hat);  // hat: brim and crown
        rect(x - 2, 28, 5, 4, skin); px(x + 1, 29, "#2E0821");   // face and an eye
        rect(x - 2, 32, 5, 1, "#B33A3A");                        // bandana
        rect(x - 3, 33, 7, 9, shirt); rect(x - 3, 41, 7, 1, "#6B4A2A");   // shirt and belt
        rect(x - 2, 42, 2, 8, pants); rect(x + 1, 42, 2, 8, pants); rect(x - 3, 50, 3, 2, boot); rect(x + 1, 50, 3, 2, boot);
        if (armOut) { rect(x + 4, 35, 5, 2, shirt); rect(x + 9, 35, 1, 2, skin); rect(x + 10, 34, 4, 2, "#8A9096"); }   // gun drawn
        else { rect(x + 4, 34, 2, 6, shirt); rect(x + 4, 40, 2, 1, skin); rect(x + 5, 41, 2, 4, "#6B6F75"); }          // hand by the holster
      }
      // the outlaw: a red, acid-fast rod in a black hat, facing left
      function bacillus(x, armOut, down, clock) {
        const red = "#D7263D", dark = "#8E1027", hi = "#F27A8A", hat = "#1E1A1C";
        if (down) {
          rect(x - 9, 48, 18, 5, red); rect(x - 9, 48, 18, 1, hi); rect(x - 10, 49, 1, 3, red); rect(x + 9, 49, 1, 3, red);
          rect(x - 16, 50, 7, 2, hat); px(x - 4, 49, dark); px(x - 6, 49, dark);
          return;
        }
        const bob = Math.sin(clock * 3) > 0.6 ? 1 : 0;
        rect(x - 3, 28 + bob, 7, 17, red); rect(x - 2, 27 + bob, 5, 1, red); rect(x - 2, 45 + bob, 5, 1, red);   // the rod, rounded at the ends
        rect(x - 3, 28 + bob, 1, 17, dark); rect(x + 2, 29 + bob, 1, 14, hi);
        rect(x - 5, 26 + bob, 11, 1, hat); rect(x - 3, 22 + bob, 7, 4, hat); rect(x - 3, 25 + bob, 7, 1, "#7A2E83");   // hat with a band
        px(x - 2, 30 + bob, "#FFFFFF"); px(x - 2, 31 + bob, "#2E0821"); px(x + 1, 30 + bob, "#FFFFFF"); px(x + 1, 31 + bob, "#2E0821");   // mean little eyes
        rect(x - 3, 33 + bob, 5, 1, "#2E0821"); px(x - 4, 34 + bob, "#2E0821"); px(x + 2, 34 + bob, "#2E0821");   // a mustache
        rect(x - 2, 46, 1, 5, dark); rect(x + 1, 46, 1, 5, dark); rect(x - 3, 51, 2, 1, hat); rect(x + 1, 51, 2, 1, hat);
        if (armOut) { rect(x - 8, 36 + bob, 5, 2, red); rect(x - 12, 35 + bob, 4, 2, "#8A9096"); }
        else { rect(x - 5, 35 + bob, 2, 6, red); rect(x - 6, 41, 2, 4, "#6B6F75"); }
      }
      function tumbleweed(clock, t) {
        const x = ((t * 34) % 170) - 20, y = 47 - Math.abs(Math.sin(t * 6)) * 3;
        for (let a = 0; a < 6.28; a += 0.5) px(x + Math.cos(a + clock * 4) * 3, y + Math.sin(a + clock * 4) * 3, "#9A6B36");
        px(x, y, "#9A6B36"); px(x + 1, y - 1, "#9A6B36"); px(x - 1, y + 1, "#9A6B36");
      }

      const YOU = 24, BAD = 103;
      const REACT = [520, 400, 310];                 // how fast the bacillus draws in each round (ms)
      let state = "ready", round = 0, wins = 0, phaseT = 0, waitMs = 0, drawAt = 0, yourMs = 0, endT = 0, msg = "";
      function newRound() { state = "wait"; phaseT = 0; waitMs = 1500 + Math.random() * 2500; }
      function startGame() { round = 0; wins = 0; newRound(); }
      function tap() {
        if (state === "ready") { startGame(); return; }
        if (state === "wait") { state = "foul"; endT = 0; return; }                         // jumped the gun
        if (state === "draw") { yourMs = Math.round(phaseT); state = "youwin"; endT = 0; return; }
        if ((state === "youwin" || state === "theywin") && endT > 1.2) {
          if (state === "youwin") { wins++; round++; if (round >= 3) { state = "champ"; endT = 0; return; } newRound(); }
          else { state = "dead"; endT = 0; }
          return;
        }
        if ((state === "foul" && endT > 1.2) || ((state === "champ" || state === "dead") && endT > 1.5)) startGame();
      }
      cv.addEventListener("pointerdown", e => { e.preventDefault(); cv.focus({ preventScroll: true }); tap(); });
      cv.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tap(); } });

      let last = null, clock0 = null;
      function frame(now) {
        if (!cv.isConnected) return;
        if (clock0 == null) clock0 = now;
        const dtMs = last == null ? 0 : Math.min(50, now - last); last = now;
        const clock = (now - clock0) / 1000;
        phaseT += dtMs; endT += dtMs / 1000;
        if (state === "wait" && phaseT >= waitMs) { state = "draw"; phaseT = 0; }
        if (state === "draw" && phaseT >= REACT[round]) { state = "theywin"; endT = 0; }

        backdrop(clock);
        if (state === "wait") tumbleweed(clock, phaseT / 1000);
        const youDown = state === "theywin" || state === "dead" || state === "foul";
        const badDown = state === "youwin" || state === "champ";
        cowboy(YOU, state === "youwin" || state === "champ", youDown, clock);
        bacillus(BAD, state === "theywin" || state === "dead" || state === "foul", badDown, clock);
        // the shot: a muzzle flash and a streak for a moment
        const shotT = (state === "youwin" || state === "theywin" || state === "foul") ? endT : 9;
        if (shotT < 0.18) {
          const fromYou = state === "youwin";
          for (let x = fromYou ? YOU + 14 : BAD - 12; fromYou ? x < BAD - 3 : x > YOU + 3; x += fromYou ? 2 : -2) px(x, 35, "#FFF1B8");
          const fx = fromYou ? YOU + 15 : BAD - 13;
          rect(fx - 1, 33, 3, 4, "#FFE14D"); px(fx, 32, "#FFFFFF"); px(fx, 37, "#FFFFFF");
        }
        // scoreboard: one star per round won
        for (let i = 0; i < 3; i++) { const c = i < wins ? "#FFE14D" : "#9A6B36"; const x = 54 + i * 8; px(x + 1, 55, c); rect(x, 56, 3, 1, c); px(x + 1, 57, c); px(x, 58, c); px(x + 2, 58, c); }

        if (state === "ready") panel([["HIGH NOON DUEL", "#2E0821"], ["WAIT FOR 'DRAW!'", "#8E1027"], ["THEN TAP. TAP TO START", "#2C8455"]], 8);
        if (state === "wait") center("ROUND " + (round + 1) + " OF 3...", 12, "#2E0821");
        if (state === "draw") { rect(44, 9, 40, 11, "#2E0821"); rect(45, 10, 38, 9, "#D7263D"); center("DRAW!", 12, "#FFFFFF"); }
        if (state === "youwin" && endT > 0.4) panel([["GOT IT! " + yourMs + " MS", "#2C8455"], [round < 2 ? "TAP FOR NEXT ROUND" : "TAP TO FINISH IT", "#2E0821"]], 9);
        if (state === "theywin" && endT > 0.4) panel([["TOO SLOW.", "#D7263D"], ["TAP", "#2E0821"]], 9);
        if (state === "foul" && endT > 0.4) panel([["TOO EARLY! FOUL.", "#D7263D"], ["IT SHOT YOU. TAP TO RETRY", "#2E0821"]], 9);
        if (state === "dead" && endT > 0.3) panel([["YOU GOT TB.", "#D7263D"], ["HOPE YOU LIKE COUGHING.", "#2E0821"], ["TAP TO TRY AGAIN", "#2E0821"]], 6);
        if (state === "champ" && endT > 0.4) panel([["YOU CURED IT!", "#2C8455"], ["(AFTER 6 MONTHS OF RIPE)", "#2E0821"], ["TAP TO PLAY AGAIN", "#2E0821"]], 6);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "I can't think about TB without remembering American legend Arthur Morgan. The last true cowboy.\n\n" +
      "**Mycobacterium tuberculosis** is an **acid-fast**, **obligate aerobe** rod with a waxy **mycolic acid** wall. **Cord factor** activates macrophages and drives granulomas, and **sulfatides** block phagolysosome fusion. It spreads by **airborne droplet nuclei**, so patients need a **negative-pressure room** and staff need **N95s**.\n\n" +
      "**Primary TB**: a **Ghon focus** (lower/mid lobe) plus hilar nodes is a **Ghon complex**; most people control it as **latent TB**. Control needs **Th1 cells, IFN-γ and TNF-α**, so **HIV** and **TNF-α inhibitors** cause **reactivation**. **Secondary TB** hits the **apices** (high O2), with **caseating granulomas** and **cavities**. Spread beyond the lungs gives **miliary TB**, **Pott disease** (vertebrae), **TB meningitis** and adrenal failure.\n\n" +
      "Screening: **PPD** (false + after **BCG**) or **IGRA** (not affected by BCG). Treat active TB with **RIPE**: **Rifampin** (red-orange body fluids, CYP450 inducer), **Isoniazid** (hepatotoxic, **neuropathy**, so give **B6**), **Pyrazinamide** (hyperuricemia, gout) and **Ethambutol** (**optic neuritis**, red-green color loss)."
    ,
    chart: {
      type: "Acid-fast rod, obligate aerobe (mycolic acid wall)",
      transmission: "**Airborne** droplet nuclei",
      treatment: "**RIPE** (rifampin, isoniazid + B6, pyrazinamide, ethambutol)",
      association: "**Ghon complex**, apical **cavitation**, **caseating granulomas**; reactivation with **HIV** or **TNF-α inhibitors**"
    }
  }
});
