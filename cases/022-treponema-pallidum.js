// Micrerdle case 022: Treponema pallidum (syphilis).
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "treponema-pallidum",
  hints: [
    { type: "etymology",
      text: "It's named after a shepherd in a 1530 Latin poem who was punished by the god Apollo for insulting him." },
    { type: "history",
      text: "When it swept through Europe in the 1490s, every country blamed its enemies. The Italians called it the French disease, the French called it the Neapolitan disease, the Russians called it the Polish disease, and the Turks called it the Christian disease." },
    { type: "history",
      text: "In 1927, a doctor won the Nobel Prize for treating the late, brain-destroying form of this infection by deliberately giving patients malaria. The high fevers killed off the organism." },
    { type: "lab",
      text: "It's too thin to see on a Gram stain and still can't be grown on standard lab media. To see it, you need dark-field microscopy." },
    { type: "treatment",
      text: "Penicillin has worked on it for more than 80 years, and it has never become resistant. But within hours of the first dose, some patients get fever, chills and aches as the dying organisms flood the bloodstream." },
    { type: "presentation",
      text: "First comes a painless ulcer. Weeks later, a rash on the palms and soles. Years later, pupils that focus up close but don't react to light. Back in case 016, it was the \"great\" version of something." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: an English royal court. The king's adviser rushes in: a new disease is sweeping the land, and
    // they need new protocols to save the people. The king thinks for a second: "Blame it on the French." Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: in an English royal court, the king's adviser says a new disease is sweeping the land and they must make new protocols to save the people. The king thinks, then says blame it on the French."></canvas>
        <p class="art-caption">The official public health response, 1490s</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const C = {
        wall: "#8C8378", wallHi: "#A39A8E", wallDark: "#6E665C", floor: "#5E4A3A", carpet: "#A8182A", carpetHi: "#C4212C", gold: "#D4AC2B", goldHi: "#F6D56A",
        banner: "#FFFFFF", cross: "#C4212C", pole: "#4A3424",
        throne: "#7A2E83", throneHi: "#9B4AA4", wood: "#5A3820",
        skin: "#F0C8A8", robe: "#B8182A", robeHi: "#D7263D", ermine: "#FFFFFF", spot: "#140A10", beard: "#C8C8C8",
        adv: "#2E5E3A", advHi: "#3E7A4A", scroll: "#F4E9D2", scrollDark: "#D6C7A6", shoe: "#140A10",
        bubble: "#FFFFFF", bubbleEdge: "#2E0821", text: "#2E0821"
      };
      // 3x5 pixel font
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: ["###", "#..", "#..", "#..", "###"],
        D: ["##.", "#.#", "#.#", "#.#", "##."], E: ["###", "#..", "##.", "#..", "###"], F: ["###", "#..", "##.", "#..", "#.."],
        G: ["###", "#..", "#.#", "#.#", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"],
        K: ["#.#", "#.#", "##.", "#.#", "#.#"], L: ["#..", "#..", "#..", "#..", "###"], M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
        N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: ["###", "#.#", "#.#", "#.#", "###"], P: ["###", "#.#", "###", "#..", "#.."],
        R: ["##.", "#.#", "##.", "#.#", "#.#"], S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."],
        U: ["#.#", "#.#", "#.#", "#.#", "###"], V: ["#.#", "#.#", "#.#", "#.#", ".#."], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"],
        "!": ["#", "#", "#", ".", "#"], ".": [".", ".", ".", ".", "#"], ",": [".", ".", ".", "#", "#"], " ": ["..", "..", "..", "..", ".."]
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

      const GY = 58;                                            // floor level
      function hall() {
        rect(0, 0, W, GY, C.wall);
        for (let y = 2; y < GY; y += 5) for (let x = (y % 10 === 2 ? 0 : 5); x < W; x += 10) { rect(x, y, 9, 1, C.wallHi); rect(x, y + 4, 10, 1, C.wallDark); }
        rect(0, GY, W, H - GY, C.floor);
        rect(20, GY, 90, H - GY, C.carpet); rect(20, GY, 90, 1, C.carpetHi);
        // two St George's cross banners
        [[10, 6], [56, 6]].forEach(([x, y]) => {
          rect(x - 1, y - 2, 14, 2, C.pole);
          rect(x, y, 12, 16, C.banner); rect(x + 5, y, 2, 16, C.cross); rect(x, y + 6, 12, 2, C.cross);
          px(x, y + 16, C.banner); px(x + 11, y + 16, C.banner); rect(x + 1, y + 16, 10, 1, C.wallDark);
        });
      }
      function throne() {
        rect(86, 18, 26, 40, C.throne); rect(86, 18, 26, 2, C.throneHi); rect(84, 16, 30, 3, C.gold);
        rect(84, 40, 4, 18, C.wood); rect(110, 40, 4, 18, C.wood); rect(84, 38, 30, 3, C.gold);
      }
      function king(talk, think) {                              // seated, facing left: crown, red robe with ermine, gray beard
        const x = 99;
        rect(x - 7, 34, 15, 20, C.robe); rect(x - 7, 34, 2, 20, C.robeHi);
        rect(x - 7, 34, 15, 3, C.ermine); for (let k = 0; k < 15; k += 3) px(x - 7 + k, 35, C.spot);   // ermine collar
        rect(x - 7, 50, 15, 4, C.ermine); for (let k = 1; k < 15; k += 3) px(x - 7 + k, 52, C.spot);
        rect(x - 5, 54, 4, 4, C.shoe); rect(x + 1, 54, 4, 4, C.shoe);
        rect(x - 3, 25, 7, 9, C.skin);
        rect(x - 3, 30, 6, 5, C.beard); rect(x - 2, 35, 4, 2, C.beard);
        rect(x - 4, 22, 9, 3, C.gold); px(x - 4, 21, C.gold); px(x, 20, C.gold); px(x, 21, C.goldHi); px(x + 4, 21, C.gold); px(x - 2, 21, C.gold); px(x + 2, 21, C.gold);
        px(x - 2, 27, C.text);                                   // eye (looking at the adviser)
        if (talk) rect(x - 3, 31, 2, 1, C.text);
        if (think) { rect(x + 5, 29, 2, 2, C.skin); }            // hand on chin
        else rect(x + 6, 40, 3, 6, C.robe);
      }
      function adviser(x, talk, bow) {                          // standing, facing right: green robe, bald, holding a scroll
        const lean = bow ? 1 : 0;
        rect(x - 4, GY - 22, 9, 22, C.adv); rect(x - 4, GY - 22, 1, 22, C.advHi);
        rect(x - 3, GY - 1, 3, 1, C.shoe); rect(x + 1, GY - 1, 3, 1, C.shoe);
        rect(x - 2 + lean, GY - 29 + lean, 6, 7, C.skin); rect(x - 3 + lean, GY - 27 + lean, 1, 3, C.wallDark);   // bald head, a little hair at the back
        px(x + 2 + lean, GY - 27 + lean, C.text);
        if (talk) rect(x + 2 + lean, GY - 24 + lean, 2, 1, C.text);
        rect(x + 5, GY - 16, 3, 2, C.adv); rect(x + 7, GY - 19, 3, 8, C.scroll); rect(x + 7, GY - 19, 3, 1, C.scrollDark); rect(x + 7, GY - 12, 3, 1, C.scrollDark);
      }

      // timeline (~12 fps); the lines go by quicker than in older cases
      const LOOP = 170;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? 112 : f % LOOP;
          hall(); throne();
          const ax = t < 10 ? 20 + t * 1.5 : 35;               // the adviser hurries in
          king(t >= 92 && t < 140 && t % 6 < 3, t >= 74 && t < 92);
          adviser(ax, (t >= 12 && t < 70) && t % 6 < 3, t >= 142);
          if (t >= 12 && t < 40) bubble(["SIRE! A NEW DISEASE", "IS SWEEPING THE LAND!"], Math.round(ax) + 2, GY - 31, true);
          if (t >= 40 && t < 72) bubble(["WE MUST MAKE NEW", "PROTOCOLS TO SAVE", "THE PEOPLE!"], Math.round(ax) + 2, GY - 31, true);
          if (t >= 76 && t < 92) bubble([".".repeat(1 + Math.min(2, Math.floor((t - 76) / 5)))], 97, 19, false);
          if (t >= 92 && t < 150) bubble(["BLAME IT ON", "THE FRENCH."], 97, 19, false);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "When in doubt, blame it on the French. It's a motto I have vived by, and jusqu'ici, tout va bien.\n\n" +
      "**Treponema pallidum** is a **spirochete**: too thin for a Gram stain, it can't be cultured on standard media, and you see it with **dark-field microscopy**. It spreads through **sex** and **across the placenta**.\n\n" +
      "**Primary**: a **painless chancre** with painless lymph nodes. **Secondary**: a rash that includes the **palms and soles**, **condylomata lata**, fever and lymphadenopathy. **Tertiary** (years later): **gummas**, **aortitis** (ascending aortic aneurysm), and **neurosyphilis**: **tabes dorsalis** (dorsal columns, positive Romberg), **general paresis**, and the **Argyll Robertson pupil** (accommodates but doesn't react to light). **Congenital**: snuffles, **saddle nose**, **Hutchinson teeth**, mulberry molars, **saber shins** and deafness.\n\n" +
      "Screen with **RPR/VDRL** (nontreponemal; falls with treatment, false positives in pregnancy, viral infections, drugs and lupus), confirm with **FTA-ABS/TP-PA** (treponemal; positive for life). Treat with **penicillin G** (benzathine IM; **IV for neurosyphilis**), and watch for the **Jarisch-Herxheimer reaction**."
    ,
    chart: {
      type: "Spirochete; too thin for Gram stain; dark-field microscopy; can't be cultured",
      transmission: "**Sexual contact**; **congenital** (across the placenta)",
      treatment: "**Penicillin G** (benzathine IM; IV for neurosyphilis). Watch for the **Jarisch-Herxheimer** reaction",
      association: "Painless **chancre**, then a **palms and soles rash**, then **tabes dorsalis**, **Argyll Robertson pupil**, aortitis. RPR/VDRL, then FTA-ABS."
    }
  }
});
