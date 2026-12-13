// Micrerdle case 025: West Nile virus.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "west-nile-virus",
  hints: [
    { type: "treatment",
      text: "There's a vaccine against it for horses, but not for humans. Also, it was rumored to have killed Alexander the Great." },
    { type: "history",
      text: "In the summer of 1999, dead crows started turning up all over New York City. A Bronx Zoo pathologist noticed the zoo's birds were dying too, and connected them to a cluster of people in Queens with brain infections." },
    { type: "exposure",
      text: "Birds are its real hosts. Humans and horses are dead ends: we never carry enough virus in our blood to pass it back to the insect that bit us." },
    { type: "biology",
      text: "About 8 in 10 infected people never feel a thing. Fewer than 1 in 100 get brain or spinal cord disease, mostly older adults." },
    { type: "presentation",
      text: "In its worst form, it can cause sudden, polio-like weakness of a limb by attacking the motor neurons in the spinal cord." },
    { type: "etymology",
      text: "It's named after a district in Uganda, near a famous African river, where it was first found in 1937. Today it's the most common mosquito-borne illness in the continental US." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: Babylon, 323 BC. Alexander the Great marches toward the blue city gate while ravens circle
    // overhead. One raven wobbles, drops out of the sky and lands dead at his feet. He stops, looks down:
    // "That can't be good." Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: Alexander the Great marches toward the blue gate of Babylon while ravens circle overhead. One raven falls out of the sky and lands dead at his feet. He looks down and says, that can't be good."></canvas>
        <p class="art-caption">Babylon, 323 BC</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const C = {
        sky: "#F6E3B4", skyHi: "#FBF0D2", sand: "#D9B370", sandDark: "#B8904E", sandHi: "#E8C88A",
        brick: "#2F5FB8", brickDark: "#234890", brickHi: "#4A7AD0", gold: "#E8B83C", arch: "#1A1430", palm: "#3E7A4A", trunk: "#8A5A2C",
        skin: "#E8B48F", bronze: "#C9973C", bronzeDark: "#9A6E24", bronzeHi: "#F0C870", crest: "#C4212C", cape: "#A8182A", tunic: "#F4F1E8", sandal: "#6E4422", spear: "#7A4E2C", tip: "#B8C0C8",
        raven: "#1E1A24", ravenHi: "#3A3448", beak: "#3A3F45", eye: "#FFFFFF",
        bubble: "#FFFFFF", bubbleEdge: "#2E0821", text: "#2E0821"
      };
      const F = {
        T: ["###", ".#.", ".#.", ".#.", ".#."], H: ["#.#", "#.#", "###", "#.#", "#.#"], A: ["###", "#.#", "###", "#.#", "#.#"],
        C: ["###", "#..", "#..", "#..", "###"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], "'": ["#", "#", ".", ".", "."],
        B: ["##.", "#.#", "##.", "#.#", "##."], E: ["###", "#..", "##.", "#..", "###"], G: ["###", "#..", "#.#", "#.#", "###"],
        O: ["###", "#.#", "#.#", "#.#", "###"], D: ["##.", "#.#", "#.#", "#.#", "##."], ".": [".", ".", ".", ".", "#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + F[ch][0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      function bubble(lines, tailX, bottomY) {
        const w = Math.max(...lines.map(tw)) + 6, h = lines.length * 7 + 3;
        const bx = Math.max(1, Math.min(W - w - 1, tailX - 6)), by = bottomY - h;
        rect(bx, by, w, h, C.bubbleEdge); rect(bx + 1, by + 1, w - 2, h - 2, C.bubble);
        rect(tailX - 1, bottomY - 1, 3, 1, C.bubble); px(tailX, bottomY, C.bubble); px(tailX - 2, bottomY - 1, C.bubbleEdge); px(tailX + 2, bottomY - 1, C.bubbleEdge); px(tailX, bottomY + 1, C.bubbleEdge);
        lines.forEach((l, i) => write(l, bx + 3, by + 2 + i * 7, C.text));
      }

      const GY = 56;
      function scene() {
        rect(0, 0, W, GY, C.sky); rect(0, 30, W, 3, C.skyHi);
        // a palm on the left
        for (let k = 0; k < 22; k++) rect(10 + Math.round(Math.sin(k / 9) * 2), GY - k, 2, 1, C.trunk);
        [[-7, -2], [-5, 1], [5, 1], [7, -2], [0, -4]].forEach(([dx, dy]) => { for (let k = 0; k <= 6; k++) px(11 + dx * k / 6, GY - 22 + dy * k / 6 + (k * k) / 10, C.palm); });
        // the gate of Babylon: blue glazed brick, crenellations, a gold animal frieze, a dark arch
        rect(86, 10, 42, GY - 10, C.brick);
        for (let y = 12; y < GY; y += 3) for (let x = 86 + ((y / 3) % 2 ? 0 : 2); x < W; x += 4) px(x, y, C.brickDark);
        for (let x = 86; x < W; x += 5) rect(x, 6, 3, 4, C.brick);
        rect(86, 10, 42, 1, C.brickHi);
        [[90, 18], [118, 18], [90, 32], [118, 32]].forEach(([x, y]) => { rect(x, y, 6, 3, C.gold); rect(x + 1, y + 3, 1, 2, C.gold); rect(x + 4, y + 3, 1, 2, C.gold); px(x + 6, y - 1, C.gold); });   // little gold bulls
        rect(100, 26, 14, GY - 26, C.arch); for (let k = 0; k < 7; k++) rect(100 + k, 26 - Math.round(Math.sqrt(49 - (7 - k) ** 2) * 0.6), 14 - k * 2, 1, C.arch);
        rect(0, GY, W, H - GY, C.sand); rect(0, GY, W, 1, C.sandHi); for (let x = 3; x < W; x += 9) px(x, GY + 4, C.sandDark);
      }
      // Alexander: bronze helmet with a red crest, bronze breastplate, red cape, spear; faces right
      function alexander(x, step, lookDown) {
        x = Math.round(x);
        const legA = step ? 1 : 0;
        rect(x - 6, GY - 22, 4, 16, C.cape);                                           // cape behind
        rect(x - 2, GY - 7, 2, 7 - legA, C.skin); rect(x + 2, GY - 7, 2, 7 - (1 - legA), C.skin);   // legs
        rect(x - 3, GY - 1, 3, 1, C.sandal); rect(x + 2, GY - 1, 3, 1, C.sandal);
        rect(x - 3, GY - 10, 8, 4, C.tunic);                                           // tunic skirt
        rect(x - 3, GY - 20, 8, 10, C.bronze); rect(x - 3, GY - 20, 8, 1, C.bronzeHi); rect(x + 1, GY - 18, 1, 6, C.bronzeDark);   // breastplate
        const hy = GY - 27 + (lookDown ? 1 : 0);
        rect(x - 2, hy, 6, 6, C.skin);
        rect(x - 3, hy - 2, 7, 4, C.bronze); rect(x - 3, hy - 2, 7, 1, C.bronzeHi); rect(x - 3, hy + 2, 2, 4, C.bronze);   // helmet and cheek guard
        rect(x - 2, hy - 5, 5, 3, C.crest); px(x - 3, hy - 4, C.crest); px(x + 3, hy - 4, C.crest);                         // crest
        px(x + 2, hy + 2 + (lookDown ? 1 : 0), C.text);
        rect(x + 6, GY - 34, 1, 33, C.spear); rect(x + 5, GY - 37, 3, 3, C.tip); px(x + 6, GY - 38, C.tip);                 // spear
        rect(x + 4, GY - 18, 2, 2, C.skin);                                                                                 // hand on the spear
      }
      function raven(x, y, flap, dead) {
        x = Math.round(x); y = Math.round(y);
        if (dead) {                                              // on its back, feet up
          rect(x - 3, y - 2, 7, 3, C.raven); px(x + 4, y - 1, C.beak); px(x + 3, y - 2, C.eye);
          px(x - 1, y - 3, C.beak); px(x + 1, y - 3, C.beak); px(x - 1, y - 4, C.beak); px(x + 1, y - 4, C.beak);
          return;
        }
        rect(x - 2, y, 5, 2, C.raven); px(x + 3, y, C.raven); px(x + 4, y, C.beak); px(x - 3, y + 1, C.raven);
        if (flap) { px(x - 1, y - 1, C.raven); px(x - 2, y - 2, C.raven); px(x + 1, y - 1, C.raven); px(x + 2, y - 2, C.raven); }
        else { px(x - 1, y + 2, C.ravenHi); px(x - 2, y + 3, C.raven); px(x + 1, y + 2, C.ravenHi); px(x + 2, y + 3, C.raven); }
      }

      // timeline (~12 fps); the line goes by on the quicker pace
      const LOOP = 160;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? 110 : f % LOOP;
          scene();
          const ax = t < 62 ? -10 + t * 1.05 : 55;              // he marches in, then stops
          const DROP = 68;                                       // where the unlucky raven lands
          // two healthy ravens keep circling
          [[0, 1.0], [2.4, 0.8]].forEach(([ph, sp]) => raven(64 + Math.cos(t / 9 * sp + ph) * 16, 12 + Math.sin(t / 9 * sp + ph) * 5, Math.floor(t / 2 + ph) % 2));
          // the third one: circles, wobbles, falls, lands
          if (t < 54) raven(70 + Math.cos(t / 8 + 4) * 12, 16 + Math.sin(t / 8 + 4) * 4, Math.floor(t / 2) % 2);
          else if (t < 62) raven(DROP + Math.sin(t * 2) * 2, 18 + (t - 54) * 0.5, t % 3 === 0);                 // wobbling
          else if (t < 72) raven(DROP, 22 + (t - 62) * (t - 62) * 0.34, 0);                                     // dropping
          else raven(DROP, GY, 0, true);                                                                       // dead at his feet
          alexander(ax, t < 62 && Math.floor(t / 4) % 2, t >= 74);
          if (t >= 82 && t < 140) bubble(["THAT CAN'T", "BE GOOD."], Math.round(ax) + 3, GY - 35);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Not so great, Alexander! That story is super cool though: he apparently walked into Babylon and a group of ravens died at his feet. He then died a few weeks later. Talk about a bad omen.\n\n" +
      "Case 025 is **West Nile virus**, a **flavivirus**: **enveloped, +ssRNA** (same family as dengue, Zika, yellow fever and hepatitis C).\n\n" +
      "**Birds** are the reservoir (crows and jays die from it, so **dead birds** are the warning sign), **Culex mosquitoes** are the vector, and **humans and horses are dead-end hosts**. It's the most common mosquito-borne illness in the continental US and peaks in **late summer**. It can also spread through **blood transfusions and organ transplants**, so donated blood is screened.\n\n" +
      "About **80% are asymptomatic**, about 20% get **West Nile fever** (fever, headache, sometimes a rash), and **under 1%** get **neuroinvasive disease**: **encephalitis**, meningitis, or **acute flaccid paralysis** from damage to the **anterior horn cells** (polio-like). Risk is highest in **older adults** and the immunocompromised.\n\n" +
      "Diagnose with **West Nile IgM in the CSF or serum**. Treatment is **supportive**, and there's **no human vaccine** (horses have one). Prevention is mosquito control and repellent."
    ,
    chart: {
      type: "Flavivirus: enveloped, +ssRNA (an arbovirus)",
      transmission: "**Culex mosquitoes**; **birds** are the reservoir; humans and horses are dead-end hosts. Rarely transfusion or transplant",
      treatment: "**Supportive**; no human vaccine",
      association: "**Encephalitis** and **flaccid paralysis** in older adults, late summer, **dead crows**. Arrived in the US in NYC in 1999."
    }
  }
});
