// Micrerdle case 017: JC virus (PML).
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "jc-virus",
  minigame: true,
  hints: [
    { type: "special",
      text: "Its strains stick so closely to the populations that carry them that researchers have used it to trace ancient human migrations, like the settling of the Pacific islands." },
    { type: "lab",
      text: "It's a small virus with no envelope and a circular, double-stranded DNA genome." },
    { type: "treatment",
      text: "There's no antiviral that works against it. The only fix is getting the immune system back, like starting HIV treatment or stopping certain multiple sclerosis drugs." },
    { type: "biology",
      text: "More than half of adults already carry it, quietly hiding in their kidneys. It's harmless unless the immune system stops keeping it in check." },
    { type: "presentation",
      text: "It infects the brain's oligodendrocytes. MRI shows patchy white matter lesions that don't enhance and don't push on anything around them." },
    { type: "etymology",
      text: "It's named after the initials of the patient whose brain it was first found in, in 1971. Its kidney-loving cousin is named after another patient's initials." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // Minigame: keep the CD4 count above 200. It drains faster and faster; tap (or Space/Enter) when the ART pill
    // sliding along the bar is in the green zone to push it back up. Last 30 seconds and JC stays asleep. Drop
    // under 200 and JC virus gets in: the oligodendrocyte is infected, the myelin falls off, PML, game over.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" tabindex="0" role="img" aria-label="Minigame: keep the CD4 count above 200 for 30 seconds by tapping when the ART pill is in the green zone. If it drops below 200, JC virus infects the oligodendrocyte and the myelin falls off. Tap or press Space to play."></canvas>
        <p class="art-caption">Keep CD4 above 200: tap when the pill is in the green</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.cursor = "pointer"; cv.style.touchAction = "manipulation";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const line = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); };
      const C = {
        bg: "#F3DCEB", bgDot: "#EACBDF", axon: "#B04A92", axonDark: "#8E2C7A",
        myelin: "#FFFFFF", myelinShade: "#E2D6E8", oligo: "#9FD3E8", oligoEdge: "#4FA3C4", nucleus: "#2F6F8F",
        sick: "#B9A3D6", sickEdge: "#7A5FA8", sickNuc: "#5A3E8A", glass: "#D9CCEB",
        virus: "#D7263D", virusHi: "#F07080",
        hud: "#2E0821", barBg: "#5A2A4A", good: "#2C8455", goodHi: "#5CC48A", warn: "#D4AC2B", bad: "#D7263D",
        zone: "#2C8455", zoneHi: "#5CC48A", track: "#5A2A4A", pill: "#FFFFFF", pillRed: "#D7263D",
        box: "#FFFFFF", text: "#2E0821"
      };
      // 3x5 pixel font
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: ["###", "#..", "#..", "#..", "###"],
        D: ["##.", "#.#", "#.#", "#.#", "##."], E: ["###", "#..", "##.", "#..", "###"], F: ["###", "#..", "##.", "#..", "#.."],
        G: ["###", "#..", "#.#", "#.#", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"],
        J: ["..#", "..#", "..#", "#.#", "###"], K: ["#.#", "#.#", "##.", "#.#", "#.#"], L: ["#..", "#..", "#..", "#..", "###"],
        M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: ["###", "#.#", "#.#", "#.#", "###"],
        P: ["###", "#.#", "###", "#..", "#.."], R: ["##.", "#.#", "##.", "#.#", "#.#"], S: ["###", "#..", "###", "..#", "###"],
        T: ["###", ".#.", ".#.", ".#.", ".#."], U: ["#.#", "#.#", "#.#", "#.#", "###"], V: ["#.#", "#.#", "#.#", "#.#", ".#."],
        W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
        "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"],
        "3": ["###", "..#", ".##", "..#", "###"], "4": ["#.#", "#.#", "###", "..#", "..#"], "5": ["###", "#..", "###", "..#", "###"],
        "6": ["###", "#..", "###", "#.#", "###"], "7": ["###", "..#", ".#.", ".#.", ".#."], "8": ["###", "#.#", "###", "#.#", "###"],
        "9": ["###", "#.#", "###", "..#", "###"], "!": ["#", "#", "#", ".", "#"], "+": ["...", ".#.", "###", ".#.", "..."], "-": ["...", "...", "###", "...", "..."],
        ":": [".", "#", ".", "#", "."], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      const center = (s, y, c) => write(s, Math.round((W - tw(s)) / 2), y, c);
      function panel(lines, y0) {                              // a white box of centred lines over the scene
        const w = Math.max(...lines.map(l => tw(l[0]))) + 10, h = lines.length * 7 + 5, x = Math.round((W - w) / 2);
        rect(x - 1, y0 - 1, w + 2, h + 2, C.text); rect(x, y0, w, h, C.box);
        lines.forEach(([s, c], i) => center(s, y0 + 3 + i * 7, c));
      }

      // ---------- the scene: an oligodendrocyte myelinating an axon ----------
      const AY = 55, OL = { x: 62, y: 33 };
      const SEGS = [8, 30, 52, 74, 96].map(x => ({ x, w: 18 }));
      const ORDER = [2, 1, 3, 0, 4];                            // the order the myelin falls off in
      const dots = []; for (let i = 0; i < 28; i++) dots.push([(i * 37) % W, 20 + (i * 23 + 7) % 44]);
      function scene(infected, lost, sinceLoss) {
        rect(0, 19, W, H - 19, C.bg); dots.forEach(([x, y]) => px(x, y, C.bgDot));
        const gone = new Set(ORDER.slice(0, lost));
        rect(0, AY - 1, W, 3, C.axon); rect(0, AY + 1, W, 1, C.axonDark);
        SEGS.forEach((s, i) => { if (!gone.has(i)) line(OL.x, OL.y + 5, s.x + s.w / 2, AY - 4, infected ? C.sickEdge : C.oligoEdge); });
        SEGS.forEach((s, i) => {
          if (gone.has(i)) {
            const k = ORDER.indexOf(i), since = sinceLoss - k * 0.4;
            if (since < 0.6) { const dy = since * 14; rect(s.x + 2, AY - 3 + dy, 5, 3, C.myelinShade); rect(s.x + 10, AY - 2 + dy * 0.8, 5, 3, C.myelinShade); }
            return;
          }
          rect(s.x, AY - 4, s.w, 7, C.myelin); rect(s.x, AY + 2, s.w, 2, C.myelinShade);
          for (let x = s.x + 3; x < s.x + s.w; x += 4) px(x, AY - 2, C.myelinShade);
        });
        for (let dy = -6; dy <= 6; dy++) for (let dx = -7; dx <= 7; dx++) {
          const r = (dx * dx) / 49 + (dy * dy) / 36;
          if (r <= 1) px(OL.x + dx, OL.y + dy, r > 0.72 ? (infected ? C.sickEdge : C.oligoEdge) : (infected ? C.sick : C.oligo));
        }
        if (infected) { for (let dy = -3; dy <= 3; dy++) for (let dx = -4; dx <= 4; dx++) if ((dx * dx) / 16 + (dy * dy) / 9 <= 1) px(OL.x + dx, OL.y + dy, (dx + dy) % 3 ? C.glass : C.sickNuc); }
        else { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dy * dy <= 5) px(OL.x + dx, OL.y + dy, C.nucleus); }
      }
      function virus(x, y) { x = Math.round(x); y = Math.round(y); rect(x - 1, y - 2, 3, 5, C.virus); rect(x - 2, y - 1, 5, 3, C.virus); px(x - 1, y - 1, C.virusHi); }
      // JC virus waiting at the edges: more of them, and closer, the lower the CD4 count gets
      const LURK = [[118, 26, 0], [8, 28, 1.3], [112, 42, 2.1], [14, 44, 3.4]];
      function lurkers(cd4, t) {
        const n = cd4 < 260 ? 4 : cd4 < 330 ? 3 : cd4 < 420 ? 2 : cd4 < 520 ? 1 : 0;
        const pull = Math.max(0, Math.min(1, (520 - cd4) / 320));
        LURK.slice(0, n).forEach(([x, y, ph]) => virus(x + (OL.x - x) * pull * 0.35 + Math.sin(t * 2 + ph) * 1.5, y + (OL.y - y) * pull * 0.2 + Math.cos(t * 1.7 + ph) * 1.5));
      }

      // ---------- the HUD: CD4 health bar and the ART timing bar ----------
      const BAR = { x: 20, w: 84, max: 1000 };
      const TRACK = { x: 20, w: 104, y: 12 };
      function hud(cd4, timeLeft, cursor, zone, flash) {
        rect(0, 0, W, 19, C.hud);
        write("CD4", 2, 3, "#FFFFFF");
        rect(BAR.x, 2, BAR.w, 7, C.barBg);
        const fill = Math.max(0, Math.min(1, cd4 / BAR.max)) * BAR.w;
        const col = cd4 < 200 ? C.bad : cd4 < 350 ? C.warn : C.good;
        rect(BAR.x, 2, fill, 7, col); rect(BAR.x, 2, fill, 1, cd4 >= 350 ? C.goodHi : "#FFFFFF");
        const mark = BAR.x + BAR.w * 200 / BAR.max; rect(mark, 1, 1, 9, C.bad);   // the line you can't cross
        write(String(Math.max(0, Math.round(cd4))), BAR.x + 2, 3, "#FFFFFF");
        if (timeLeft != null) { const s = String(Math.ceil(timeLeft)); write(s, W - 2 - tw(s), 3, "#FFFFFF"); }
        write("ART", 2, 12, "#FFFFFF");
        rect(TRACK.x, TRACK.y, TRACK.w, 5, C.track);
        if (zone) { rect(zone.x, TRACK.y, zone.w, 5, flash ? C.zoneHi : C.zone); rect(zone.x, TRACK.y, zone.w, 1, C.zoneHi); }
        if (cursor != null) { const x = Math.round(cursor); rect(x - 3, TRACK.y, 3, 5, C.pill); rect(x, TRACK.y, 3, 5, C.pillRed); rect(x - 3, TRACK.y + 4, 6, 1, "#C9C2D0"); }
      }

      // ---------- the game ----------
      const DURATION = 30;
      let state = "ready", cd4 = 600, t = 0, cursor = TRACK.x, dir = 1, zone = null, endT = 0, pop = null, flash = 0, best = null;
      function newZone() { const w = Math.max(11, 18 - t / 4); zone = { w: Math.round(w), x: Math.round(TRACK.x + 4 + Math.random() * (TRACK.w - w - 8)) }; }
      function start() { state = "play"; cd4 = 600; t = 0; cursor = TRACK.x; dir = 1; pop = null; flash = 0; newZone(); }
      function tap() {
        if (state === "ready") { start(); return; }
        if (state === "play") {
          if (cursor >= zone.x - 1 && cursor <= zone.x + zone.w + 1) { cd4 = Math.min(BAR.max, cd4 + 100); pop = { s: "+100", c: C.good, t: 0 }; flash = 0.15; newZone(); }
          else { cd4 -= 25; pop = { s: "MISS", c: C.bad, t: 0 }; }
          return;
        }
        if ((state === "lost" && endT > 2.2) || (state === "won" && endT > 0.8)) start();
      }
      cv.addEventListener("pointerdown", e => { e.preventDefault(); cv.focus({ preventScroll: true }); tap(); });
      cv.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tap(); } });

      let lastNow = null;
      function frame(now) {
        if (!cv.isConnected) return;
        const dt = lastNow == null ? 0 : Math.min(0.05, (now - lastNow) / 1000); lastNow = now;
        const clock = now / 1000;
        g.clearRect(0, 0, W, H);
        if (state === "play") {
          t += dt;
          cd4 -= (40 + 3 * t + 0.15 * t * t) * dt;                      // HIV keeps eating CD4 cells, faster and faster (about 6x faster by the end)
          const speed = 60 + 3.5 * t;
          cursor += dir * speed * dt;
          if (cursor > TRACK.x + TRACK.w - 1) { cursor = TRACK.x + TRACK.w - 1; dir = -1; }
          if (cursor < TRACK.x + 1) { cursor = TRACK.x + 1; dir = 1; }
          flash = Math.max(0, flash - dt);
          if (pop) pop.t += dt;
          if (cd4 < 200) { state = "lost"; endT = 0; cd4 = Math.max(150, cd4); }
          else if (t >= DURATION) { state = "won"; endT = 0; }
        } else if (state !== "ready") endT += dt;

        if (state === "ready") {
          scene(false, 0, 0); hud(600, DURATION, TRACK.x + 30, { x: 60, w: 18 }, false);
          panel([["KEEP CD4 ABOVE 200", C.text], ["TAP WHEN THE PILL", C.text], ["IS IN THE GREEN", C.text], ["TAP TO START", C.good]], 24);
        } else if (state === "play") {
          scene(false, 0, 0); lurkers(cd4, clock); hud(cd4, DURATION - t, cursor, zone, flash > 0);
          if (pop && pop.t < 0.6) write(pop.s, Math.round(cursor) - 6, 21 - Math.round(pop.t * 4) + 1, pop.c);
        } else if (state === "lost") {
          // the virus moves in, the cell is infected, the myelin falls off: PML
          const infected = endT > 0.7, lost = endT < 1.0 ? 0 : Math.min(5, Math.floor((endT - 1.0) / 0.4) + 1);
          scene(infected, lost, endT - 1.0);
          if (endT < 0.7) LURK.forEach(([x, y]) => { const q = endT / 0.7; virus(x + (OL.x - x) * q, y + (OL.y - y) * q); });
          hud(cd4, null, null, null, false);
          if (endT > 3.0) panel([["CD4 UNDER 200", C.bad], ["JC GOT IN: PML", C.bad], ["TAP TO TRY AGAIN", C.text]], 25);
        } else if (state === "won") {
          scene(false, 0, 0); hud(cd4, 0, null, null, false);
          panel([["YOU MADE IT 30 SECONDS!", C.good], ["JC STAYS ASLEEP", C.text], ["TAP TO PLAY AGAIN", C.text]], 25);
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "**JC virus** is a **polyomavirus**: **naked, circular dsDNA**. Most people pick it up in childhood, and it stays **latent in the kidneys**. With **immunosuppression** it reactivates, infects **oligodendrocytes**, and causes **progressive multifocal leukoencephalopathy (PML)**: **demyelination** with subacute, progressive focal deficits (weakness, vision loss, cognitive decline).\n\n" +
      "Who gets it: **AIDS (CD4 < 200)**, and patients on **natalizumab** (MS, Crohn's) or **rituximab**. MRI shows **multifocal, non-enhancing white matter lesions without mass effect**. Diagnose with **JC virus PCR of the CSF**; on histology, oligodendrocytes have enlarged nuclei with **ground-glass viral inclusions**.\n\n" +
      "There's **no antiviral**: treat by **restoring immunity** (start ART, stop natalizumab) and watch for **IRIS**. Its cousin **BK virus**, also named after a patient's initials, causes **nephropathy and hemorrhagic cystitis** in transplant patients."
    ,
    chart: {
      type: "Polyomavirus: naked, circular dsDNA",
      transmission: "Picked up in childhood (probably respiratory or oral); stays latent in the kidneys",
      treatment: "**No antiviral**. **Restore immunity** (ART in HIV, stop natalizumab); watch for IRIS",
      association: "**PML**: demyelination from infected **oligodendrocytes** in **AIDS** or on **natalizumab**. Non-enhancing white matter lesions."
    }
  }
});
