// Micrerdle case 014: Coccidioides immitis (Valley fever after Thanksgiving in San Diego)
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
// A hint can also show a picture: image (the file, kept in cases/), alt (describes it for screen readers), credit (shown under it).
MICRERDLE_CASES.push({
  answer: "coccidioides-immitis",
  hints: [
    { type: "exposure",
      text: "A second-year medical student spends Thanksgiving break back home in San Diego, eating his way through El Gordo tacos and California burritos." },
    { type: "exposure",
      text: "Over break, he visits the historic, beautiful Joshua Tree National Park." },
    { type: "presentation",
      text: "On the plane ride back to school in Philadelphia, he starts feeling tired and feverish, with a dry cough he chalks up to traveling." },
    { type: "presentation",
      text: "His symptoms don't improve. One night after a long day of studying, he plays some Call of Duty Zombies with his friends and goes down a lot. He blames it on the painful red bumps that just popped up on his shins and the new ache in his knees." },
    { type: "presentation",
      text: "After a rough game of pickup basketball where he shoots 1 for 11 from three, he checks into the student health center, where the third-year medical student on his family med rotation flexes his history knowledge: this sounds like the disease nicknamed \"desert rheumatism.\"" },
    { type: "lab",
      text: "A biopsy shows huge, round spherules packed with endospores, much bigger than a red blood cell." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: the Zombies session. A student on a couch plays a retro zombie game on the TV. Zombies shuffle in,
    // his little guy goes down ("DOWNED"), gets revived, and goes right back down. The down counter keeps climbing.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: a student on a couch plays a zombie video game and keeps going down while the down counter climbs"></canvas>
        <p class="art-caption">He went down a lot</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
      const line = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); };
      const C = {
        wall: "#2A1A36", wallHi: "#34223F", floor: "#3A2638", rug: "#5A2E4A",
        tvFrame: "#1A1A1A", tvEdge: "#3A3A3A", stand: "#4A3428", glow: "#3A3A5A",
        sky: "#1E2A3A", ground: "#3E4A2E", groundHi: "#55623E", moon: "#E8E2C0",
        hero: "#4FA3E8", heroDark: "#2B6CA8", skin: "#F0C8A8",
        zombie: "#6FBF4A", zombieDark: "#3E7A2A", eye: "#FF4A4A", flash: "#FFD45A",
        down: "#D7263D", downText: "#FFFFFF", revive: "#FFD45A",
        couch: "#7A4A3A", couchDark: "#5A3428", couchHi: "#94604C",
        hoodie: "#C79AB9", hoodieDark: "#9B6A8E", pants: "#2E3A5A", hair: "#3A2414", pad: "#1A1A1A", sock: "#E8E8E8"
      };
      const FONT = {
        D: ["##.", "#.#", "#.#", "#.#", "##."], O: ["###", "#.#", "#.#", "#.#", "###"], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"],
        N: ["#..#", "##.#", "#.##", "#..#", "#..#"], E: ["###", "#..", "##.", "#..", "###"], R: ["##.", "#.#", "##.", "#.#", "#.#"],
        V: ["#.#", "#.#", "#.#", "#.#", ".#."], I: ["###", ".#.", ".#.", ".#.", "###"], S: ["###", "#..", "###", "..#", "###"],
        X: ["#.#", "#.#", ".#.", "#.#", "#.#"], " ": ["..", "..", "..", "..", ".."],
        0: ["###", "#.#", "#.#", "#.#", "###"], 1: [".#", "##", ".#", ".#", ".#"], 2: ["###", "..#", "###", "#..", "###"],
        3: ["###", "..#", "###", "..#", "###"], 4: ["#.#", "#.#", "###", "..#", "..#"], 5: ["###", "#..", "###", "..#", "###"],
        6: ["###", "#..", "###", "#.#", "###"], 7: ["###", "..#", "..#", "..#", "..#"], 8: ["###", "#.#", "###", "#.#", "###"], 9: ["###", "#.#", "###", "..#", "###"]
      };
      const tw = s => [...String(s)].reduce((w, ch) => w + FONT[ch][0].length + 1, -1);
      const write = (s, x, y, c) => { [...String(s)].forEach(ch => { const f = FONT[ch]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };

      // the TV screen: x 10..73, y 8..41
      const SX = 10, SY = 8, SW = 64, SH = 34, GROUND = SY + 28;
      function room() {
        rect(0, 0, W, H, C.wall);
        for (let x = 0; x < W; x += 12) rect(x, 0, 1, 50, C.wallHi);
        rect(0, 50, W, H - 50, C.floor); rect(6, 54, 86, 8, C.rug);
        rect(SX - 3, SY - 3, SW + 6, SH + 6, C.tvFrame); rect(SX - 3, SY + SH + 2, SW + 6, 1, C.tvEdge);
        rect(SX + SW / 2 - 8, SY + SH + 3, 16, 3, C.tvFrame);                      // TV foot
        rect(SX - 6, 47, SW + 12, 3, C.stand); rect(SX - 4, 50, 3, 5, C.stand); rect(SX + SW + 1, 50, 3, 5, C.stand);
      }
      function screen(t, cyc, phase, k) {
        g.save(); g.beginPath(); g.rect(SX, SY, SW, SH); g.clip();
        rect(SX, SY, SW, SH, C.sky);
        for (let i = 0; i < 6; i++) px(SX + 6 + i * 11, SY + 3 + (i * 7) % 9, C.moon);
        rect(SX + SW - 10, SY + 3, 4, 4, C.moon);
        rect(SX, GROUND, SW, SY + SH - GROUND, C.ground); for (let x = SX; x < SX + SW; x += 4) px(x, GROUND, C.groundHi);
        const hx = SX + 12;
        // zombies shuffle in from the right
        const zs = [0, 9];
        zs.forEach((off, i) => {
          let zx;
          if (phase === "fight") zx = SX + SW + 2 + off - (SX + SW + 2 + off - (hx + 5 + i * 4)) * Math.min(1, k / 36);
          else zx = hx + 5 + i * 4 + (phase === "revive" ? 10 + k * 3 : 0);
          const bob = Math.floor((t + i * 3) / 3) % 2;
          rect(zx, GROUND - 8 + bob, 4, 6, C.zombie); rect(zx, GROUND - 2, 1, 2, C.zombieDark); rect(zx + 3, GROUND - 2, 1, 2, C.zombieDark);
          rect(zx - 3, GROUND - 6 + bob, 3, 1, C.zombie);                          // arms out
          px(zx, GROUND - 7 + bob, C.eye);
        });
        // the hero: shooting, or flat on the ground
        if (phase === "down") {
          rect(hx - 3, GROUND - 2, 7, 2, C.hero); rect(hx - 5, GROUND - 3, 2, 2, C.skin);
        } else {
          rect(hx, GROUND - 8, 4, 6, C.hero); rect(hx, GROUND - 10, 4, 2, C.skin); rect(hx, GROUND - 2, 1, 2, C.heroDark); rect(hx + 3, GROUND - 2, 1, 2, C.heroDark);
          rect(hx + 4, GROUND - 6, 3, 1, C.heroDark);                              // gun
          if (phase === "fight" && t % 4 < 2) { px(hx + 8, GROUND - 6, C.flash); px(hx + 9, GROUND - 7, C.flash); px(hx + 9, GROUND - 5, C.flash); }
        }
        // the down counter, top left
        write("X" + cyc, SX + 2, SY + 2, C.downText);
        if (phase === "down") {
          if (k % 6 < 4) { g.globalAlpha = 0.35; rect(SX, SY, SW, SH, C.down); g.globalAlpha = 1; }
          const s = "DOWNED"; if (k % 8 < 6) write(s, SX + (SW - tw(s)) / 2, SY + 11, C.downText);
        }
        if (phase === "revive") { const s = "REVIVED"; write(s, SX + (SW - tw(s)) / 2, SY + 11, C.revive); }
        g.restore();
        // the TV's glow on the room
        g.globalAlpha = 0.18; rect(SX - 6, 44, SW + 12, 4, phase === "down" ? C.down : C.glow); g.globalAlpha = 1;
      }
      function gamer(phase, t) {
        // the couch
        rect(84, 30, 6, 22, C.couchDark); rect(120, 30, 6, 22, C.couchDark);
        rect(88, 40, 34, 8, C.couch); rect(88, 40, 34, 1, C.couchHi); rect(114, 22, 10, 20, C.couch); rect(114, 22, 10, 1, C.couchHi);
        rect(88, 48, 34, 4, C.couchDark);
        // him, sitting, facing the TV (left)
        const up = phase === "down";
        rect(102, 26, 10, 14, C.hoodie); rect(110, 26, 2, 14, C.hoodieDark);       // torso
        rect(92, 38, 14, 4, C.pants); rect(90, 42, 4, 9, C.pants); rect(89, 50, 5, 2, C.sock);   // legs, feet on the floor
        const hy = up ? 17 : 18;
        rect(101, hy, 8, 8, C.skin); rect(101, hy - 1, 8, 3, C.hair); rect(107, hy, 2, 6, C.hair);   // head, facing left
        px(102, hy + 3, C.pad);
        if (up) {                                                                   // throws his arms up: "NOOO"
          line(103, 29, 98, 20, C.hoodie); line(109, 29, 113, 20, C.hoodie);
          rect(96, 17, 5, 3, C.pad); rect(101, hy + 6, 2, 2, C.pad);               // controller up high, mouth open
        } else {
          line(103, 30, 97, 35, C.hoodie); rect(93, 34, 6, 3, C.pad);
          if (phase === "fight" && t % 2) px(94, 33, C.flash);                     // button mashing
          rect(102, hy + 6, 1, 1, C.pad);
        }
      }

      // timeline (~12 fps): fight 40 frames, down 22, revive 8; every cycle adds one to the counter
      const FIGHT = 40, DOWN = 22, REV = 8, CYC = FIGHT + DOWN + REV;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? FIGHT + 6 : f;
          const n = Math.floor(t / CYC), k0 = t % CYC;
          const phase = k0 < FIGHT ? "fight" : k0 < FIGHT + DOWN ? "down" : "revive";
          const k = phase === "fight" ? k0 : phase === "down" ? k0 - FIGHT : k0 - FIGHT - DOWN;
          const downs = (n % 9) + (phase === "fight" ? 0 : 1);
          room(); screen(t, downs, phase, k); gamer(phase, t);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Don't you just love Joshua Tree? It's been called the most beautiful place on Earth by probably at least one person.\n\n" +
      "**Coccidioides immitis** (**Valley fever**) is a **dimorphic fungus**. In the soil of the **Southwest US** (California's San Joaquin Valley, the Southern California deserts, Arizona) it grows as a **mold** that breaks into **barrel-shaped arthroconidia**. Kick up the dust and you breathe them in: think **dust storms, construction and earthquakes** (the 1994 Northridge earthquake caused an outbreak). In tissue it becomes **spherules filled with endospores**, not yeast. It **doesn't spread person to person**.\n\n" +
      "Most infections are silent or **flu-like / pneumonia**. **Erythema nodosum + arthralgias = \"desert rheumatism.\"** It can **disseminate** to **skin, bone and meninges**, with higher risk in the **immunocompromised**, **pregnancy (3rd trimester)**, and people of **Filipino or African descent**.\n\n" +
      "Mild cases usually clear on their own. Treat with **fluconazole or itraconazole**; use **amphotericin B** for severe or disseminated disease (meningitis needs long-term fluconazole)."
    ,
    chart: {
      type: "**Dimorphic fungus**: mold with barrel-shaped arthroconidia in soil; **spherules with endospores** in tissue",
      transmission: "**Inhaled arthroconidia** from desert dust (Southwest US); not person to person",
      treatment: "Often none; **fluconazole / itraconazole**; **amphotericin B** if severe or disseminated",
      association: "**Spherules with endospores**. **Erythema nodosum + arthralgias** (\"desert rheumatism\"). Outbreaks after dust storms and earthquakes."
    }
  }
});
