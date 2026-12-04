// Micrerdle case 016: Variola virus (smallpox). Oops! All History.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// banner: optional text shown in a banner above the hints.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "variola-virus",
  banner: "Oops! All History",
  hints: [
    { type: "history",
      text: "Hindus worshipped it as the goddess Shitala, the Yoruba feared it as the god Sopona, and in Japan families hung red objects to keep its demons away." },
    { type: "history",
      text: "George Washington survived it as a teenager on a trip to Barbados. Abraham Lincoln caught it right after the Gettysburg Address and, tired of people asking him for jobs, reportedly joked that he finally had something he could give everybody." },
    { type: "history",
      text: "For centuries, doctors \"treated\" it by wrapping patients in red cloth and hanging red curtains, believing the color drew the disease out. The real progress was prevention: in China people blew powdered scabs up the nose, in India and Africa they scratched pus from a sore into the skin, and in 1721 the practice reached England through Lady Mary Wortley Montagu and Boston through an enslaved man named Onesimus." },
    { type: "history",
      text: "In 1980 it became the only human disease ever eradicated, and only two labs in the world (one in Atlanta, one in Russia) are allowed to keep it. Even so, the last person to die of it was a medical photographer in England in 1978, who caught it from a lab one floor below her, and in 2014 forgotten vials turned up in an NIH storage room." },
    { type: "history",
      text: "In 1796, an English country doctor took material from a milkmaid's sore and put it into an 8-year-old boy, then later exposed him to this disease. He never got sick. The cow involved was named Blossom, and her hide still hangs in a London medical school library." },
    { type: "history",
      text: "It got its name to tell it apart from the \"great\" version, which was syphilis." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: a medieval sickroom. The nurse begs the doctor for a treatment; he thinks, pulls a red
    // curtain across the window, the room goes red, and he says "RED." Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: in a medieval sickroom, a nurse asks the doctor what the treatment is for a very sick smallpox patient. The doctor pulls a red curtain across the window, the room turns red, and he says red."></canvas>
        <p class="art-caption">Prescription: red. (This was a real treatment.)</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const C = {
        wall: "#8C8378", wallHi: "#A39A8E", wallDark: "#6E665C", floor: "#5E4A3A", floorHi: "#735A46", floorDark: "#4A3A2E",
        sky: "#9FD3E8", skyHi: "#CDEAF4", frame: "#4A3424", rod: "#2E2016",
        curtain: "#C4212C", curtainDark: "#8E1420", curtainHi: "#E0434A",
        wood: "#7A4E2C", woodDark: "#5A3820", linen: "#F2EBDD", linenShade: "#D8CDB8", blanket: "#4E6B3A", blanketHi: "#62844A",
        skin: "#F0C8A8", skinPale: "#E8C8B0", hair: "#5E3B24", pox: "#B8323A", poxHi: "#E0606A",
        dress: "#4A4E6A", dressHi: "#5E6488", wimple: "#FFFFFF", wimpleShade: "#DCDCE4",
        robe: "#2A2833", robeHi: "#454253", trim: "#8A8296", beard: "#6B4A2E", hat: "#FFFFFF", shoe: "#140A10",
        bubble: "#FFFFFF", bubbleEdge: "#2E0821", text: "#2E0821"
      };
      // 3x5 pixel font
      const F = {
        A: ["###", "#.#", "###", "#.#", "#.#"], C: ["###", "#..", "#..", "#..", "###"], D: ["##.", "#.#", "#.#", "#.#", "##."],
        E: ["###", "#..", "##.", "#..", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"],
        K: ["#.#", "#.#", "##.", "#.#", "#.#"], M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
        O: ["###", "#.#", "#.#", "#.#", "###"], P: ["###", "#.#", "###", "#..", "#.."], R: ["##.", "#.#", "##.", "#.#", "#.#"],
        S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], V: ["#.#", "#.#", "#.#", "#.#", ".#."],
        W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
        "?": ["##.", "..#", ".#.", "...", ".#."], "!": ["#", "#", "#", ".", "#"], ",": [".", ".", ".", "#", "#"], ".": [".", ".", ".", ".", "#"],
        " ": ["..", "..", "..", "..", ".."]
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

      const GY = 56;                                           // floor level
      const WIN = { x: 72, y: 12, w: 22, h: 22 };               // the window on the back wall
      function room() {
        rect(0, 0, W, GY, C.wall);                              // stone wall
        for (let y = 2; y < GY; y += 5) for (let x = (y % 10 === 2 ? 0 : 5); x < W; x += 10) { rect(x, y, 9, 1, C.wallHi); px(x + 9, y + 1, C.wallDark); rect(x, y + 4, 10, 1, C.wallDark); }
        rect(0, GY, W, H - GY, C.floor);                        // wooden floor
        for (let x = 0; x < W; x += 9) rect(x, GY, 1, H - GY, C.floorDark);
        rect(0, GY, W, 1, C.floorHi);
        rect(WIN.x - 2, WIN.y - 2, WIN.w + 4, WIN.h + 4, C.frame);   // window
        rect(WIN.x, WIN.y, WIN.w, WIN.h, C.sky);
        rect(WIN.x + 2, WIN.y + 2, 5, 2, C.skyHi); rect(WIN.x + 13, WIN.y + 6, 6, 2, C.skyHi);
        rect(WIN.x + WIN.w / 2 - 1, WIN.y, 2, WIN.h, C.frame); rect(WIN.x, WIN.y + WIN.h / 2 - 1, WIN.w, 2, C.frame);
        rect(WIN.x - 4, WIN.y - 4, WIN.w + 8, 1, C.rod);         // curtain rod
      }
      // the curtain: bunched at the right of the window, then drawn leftward across it (p: 0 open, 1 closed)
      function curtain(p) {
        const right = WIN.x + WIN.w + 3, full = WIN.w + 6, w = Math.round(4 + (full - 4) * p), left = right - w;
        for (let x = left; x < right; x++) {
          const fold = (x - left) % 4;
          rect(x, WIN.y - 3, 1, WIN.h + 6, fold === 0 ? C.curtainDark : fold === 2 && p >= 1 ? C.curtainHi : C.curtain);
        }
        rect(left, WIN.y + WIN.h + 2, w, 1, C.curtainDark);
        return left;
      }
      function bed(t) {
        rect(2, 32, 3, GY - 32, C.woodDark); rect(2, 31, 4, 2, C.wood);      // headboard
        rect(48, 40, 3, GY - 40, C.woodDark);                                // footboard
        rect(5, 44, 43, 4, C.wood); rect(6, 48, 2, GY - 48, C.woodDark); rect(45, 48, 2, GY - 48, C.woodDark);
        rect(5, 41, 43, 3, C.linen); rect(5, 43, 43, 1, C.linenShade);       // mattress
        rect(6, 37, 9, 5, C.linen); rect(6, 41, 9, 1, C.linenShade);         // pillow
        rect(14, 37, 34, 5, C.blanket); rect(14, 37, 34, 1, C.blanketHi);   // blanket
        rect(40, 36, 6, 2, C.blanket);                                       // feet under the blanket
        // the patient: head on the pillow, one arm out on the blanket. Pox all at the same stage (like the real thing)
        rect(8, 32, 6, 6, C.skinPale); rect(8, 31, 6, 2, C.hair); rect(7, 32, 1, 4, C.hair);
        rect(10, 34, 2, 1, C.text);                                          // eyes shut
        rect(16, 36, 8, 2, C.skinPale);                                      // arm
        const pc = Math.floor(t / 8) % 2 ? C.poxHi : C.pox;
        [[9, 33], [12, 33], [9, 36], [12, 36], [11, 35], [17, 36], [20, 37], [22, 36]].forEach(([x, y]) => px(x, y, pc));
        if (Math.floor(t / 20) % 3 === 0) { px(15, 29, C.wallHi); px(16, 28, C.wallHi); }   // a little sweat/steam
      }
      function nurse(x, talk) {                                 // faces right: dark dress, white apron and wimple
        rect(x - 4, GY - 20, 9, 19, C.dress); rect(x - 4, GY - 20, 1, 19, C.dressHi);
        rect(x - 1, GY - 16, 5, 14, C.wimple); rect(x - 1, GY - 16, 5, 1, C.wimpleShade);
        rect(x - 3, GY - 1, 4, 1, C.shoe); rect(x + 1, GY - 1, 4, 1, C.shoe);
        rect(x - 1, GY - 26, 5, 6, C.skin);
        rect(x - 3, GY - 28, 7, 2, C.wimple); rect(x - 3, GY - 26, 2, 8, C.wimple); rect(x - 3, GY - 20, 4, 2, C.wimpleShade);
        px(x + 2, GY - 24, C.text);
        if (talk) rect(x + 2, GY - 22, 2, 1, C.text); else px(x + 2, GY - 22, C.text);
        rect(x + 4, GY - 17, 2, 6, C.dress);                     // arm (pleading)
        if (talk) rect(x + 5, GY - 19, 2, 2, C.skin);
      }
      function doctor(x, talk, reachTo) {                       // faces left: black physician's gown, white coif cap, short brown beard
        rect(x - 5, GY - 22, 11, 21, C.robe); rect(x + 5, GY - 22, 1, 21, C.robeHi);
        rect(x - 5, GY - 2, 11, 1, C.trim); rect(x, GY - 22, 1, 20, C.trim);
        rect(x - 4, GY - 1, 4, 1, C.shoe); rect(x + 1, GY - 1, 4, 1, C.shoe);
        rect(x - 3, GY - 29, 6, 7, C.skin);
        rect(x - 3, GY - 31, 7, 3, C.hat); rect(x + 2, GY - 29, 2, 6, C.hat); rect(x - 2, GY - 32, 5, 1, C.hat);   // coif
        rect(x - 3, GY - 24, 4, 3, C.beard); rect(x - 2, GY - 21, 2, 1, C.beard);
        px(x - 2, GY - 27, C.text);
        if (talk) rect(x - 2, GY - 24, 2, 1, C.text);
        if (reachTo != null) { const ax = Math.min(reachTo, x - 7); rect(ax, GY - 23, x - 5 - ax, 2, C.robe); rect(ax - 1, GY - 24, 2, 3, C.skin); }
        else rect(x - 6, GY - 19, 2, 8, C.robe);
      }

      // timeline (~12 fps)
      const LOOP = 290;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? 230 : f % LOOP;
          room();
          const p = t < 170 ? 0 : t < 200 ? (t - 170) / 30 : 1;          // curtain closing
          const left = curtain(p);
          bed(t);
          const dx = Math.round(104 - 18 * p);
          nurse(58, (t >= 20 && t < 140 && t % 6 < 3));
          doctor(dx, (t >= 205 && t < 270 && t % 8 < 4), t >= 166 && t < 204 ? left : null);
          if (p >= 1) { g.globalAlpha = 0.18; rect(0, 0, W, H, "#D7263D"); g.globalAlpha = 1; }   // the room goes red
          if (t >= 20 && t < 55) bubble(["DOCTOR, DOCTOR!"], 61, GY - 30, false);
          if (t >= 55 && t < 97) bubble(["WHAT IS THE TREATMENT?"], 61, GY - 30, false);
          if (t >= 97 && t < 140) bubble(["THIS PATIENT", "IS VERY SICK!"], 61, GY - 30, false);
          if (t >= 145 && t < 166) bubble([".".repeat(1 + Math.min(2, Math.floor((t - 145) / 6)))], dx - 1, GY - 37, false);
          if (t >= 208 && t < 282) bubble(["RED."], dx - 1, GY - 37, false);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Will these history facts help you for Step? Probably not. But why does Step want us to know this virus anyway? It's been eradicated for like 50 years. Anyway, it's a **poxvirus**: the **largest DNA virus**, **enveloped and double-stranded**, and the **only DNA virus that replicates in the cytoplasm** (it brings its own DNA-dependent RNA polymerase). Infected cells show **Guarnieri bodies**, eosinophilic cytoplasmic inclusions.\n\n" +
      "It spreads by **respiratory droplets** and close contact. After a febrile prodrome comes a rash of deep, firm pustules that are **all at the same stage**, concentrated on the **face and extremities, including palms and soles**. Compare **chickenpox**: lesions at **different stages** at once, starting on the **trunk**.\n\n" +
      "It was eradicated with **ring vaccination** using **live vaccinia virus**, which still prevents or softens disease if given within a few days of exposure; **tecovirimat** is the antiviral. Today it's a **Category A bioterrorism agent**. Its Step 1 cousins are **molluscum contagiosum** and **mpox**.\n\n" +
      "(And yes, red really was a treatment: as late as the 1890s, doctors were still putting smallpox patients under red light to try to prevent scarring.)"
    ,
    chart: {
      type: "Poxvirus: enveloped dsDNA, the largest DNA virus; replicates in the cytoplasm (Guarnieri bodies)",
      transmission: "**Respiratory droplets** and close contact; also contaminated bedding and clothing",
      treatment: "**Vaccinia vaccine** (also after exposure); **tecovirimat**; supportive care",
      association: "**Only human disease ever eradicated** (1980). Synchronous rash on face and extremities incl. palms/soles (vs chickenpox). Jenner and cowpox."
    }
  }
});
