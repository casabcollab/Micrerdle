// Micrerdle case 038: Listeria monocytogenes (Christmas case).
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "listeria-monocytogenes",
  banner: "Merry Christmas!",
  hints: [
    { type: "biology",
      text: "Putting your Christmas leftovers in the fridge won't stop it. It keeps growing at refrigerator temperatures." },
    { type: "biology",
      text: "Like Santa going house to house, it travels from cell to cell without ever going outside. It escapes the phagosome with a toxin, then rides comet tails of host actin into the next cell." },
    { type: "lab",
      text: "It's a gram-positive rod with narrow beta-hemolysis, and it tumbles end over end when it swims at room temperature." },
    { type: "special",
      text: "It's been on Micrerdle's title screen this whole time: the thin streak meeting the Staph aureus streak in an arrowhead of hemolysis is its positive CAMP test." },
    { type: "exposure",
      text: "At the holiday party, pregnant guests should skip the soft unpasteurized cheeses and the cold deli meats because of it." },
    { type: "treatment",
      text: "A newborn born on Christmas Day has sepsis and meningitis. The team gives ampicillin, because cephalosporins don't cover this bug." }
  ],
  reveal: {
    // Christmas Eve: a Listeria rod in a Santa hat rides its actin comet tail across the night sky like a sleigh.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="A Listeria rod in a Santa hat flies across a snowy night sky on its actin comet tail, like a sleigh, over the words Merry Christmas."></canvas>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const F = {
        M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], E: ["###", "#..", "##.", "#..", "###"], R: ["##.", "#.#", "##.", "#.#", "#.#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
        C: ["###", "#..", "#..", "#..", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"], S: ["###", "#..", "###", "..#", "###"],
        T: ["###", ".#.", ".#.", ".#.", ".#."], A: ["###", "#.#", "###", "#.#", "#.#"], "!": ["#", "#", "#", ".", "#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length * 2 + 1, -1);
      const write2 = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") rect(x + rx * 2, y + ry * 2, 2, 2, c); })); x += f[0].length * 2 + 1; }); };
      const stars = []; for (let i = 0; i < 26; i++) stars.push([(i * 47) % W, (i * 19) % 34]);
      const flakes = []; for (let i = 0; i < 40; i++) flakes.push({ x: (i * 29) % W, y: (i * 13) % H, v: 4 + (i % 4) * 2, ph: i });
      function rod(x, y, t) {
        // the bacterium: a short purple (Gram+) rod, tilted a little, with a Santa hat
        const body = "#4B1E8C", hi = "#7B52C2";
        rect(x - 5, y - 2, 11, 4, body); rect(x - 4, y - 3, 9, 1, body); rect(x - 4, y + 2, 9, 1, body); rect(x - 3, y - 2, 6, 1, hi);
        px(x + 2, y - 1, "#FFFFFF"); px(x + 3, y - 1, "#FFFFFF"); px(x + 3, y, "#2E0821");      // an eye, looking ahead
        rect(x - 2, y - 5, 7, 2, "#FFFFFF");                                                     // hat brim
        rect(x - 1, y - 8, 5, 3, "#D7263D"); rect(x, y - 10, 3, 2, "#D7263D"); px(x - 1, y - 11, "#D7263D"); px(x - 2, y - 11, "#FFFFFF"); px(x - 3, y - 10, "#FFFFFF");   // hat and pom-pom
      }
      function tail(x, y, t) {
        // the actin comet tail, trailing behind like sleigh runners and sparkle
        for (let i = 1; i <= 44; i++) {
          const yy = y + Math.round(Math.sin(i / 6 - t * 3) * 1.5);
          const c = i < 14 ? "#F6C343" : i < 28 ? "#E8792E" : "#B33A3A";
          if (i % 2 === 0 || i < 14) px(x - 5 - i, yy, c);
          if (i < 30 && (i + Math.floor(t * 10)) % 5 === 0) px(x - 5 - i, yy - 2, "#FFF1B8");
        }
      }
      const LOOP = 7;
      function draw(t) {
        rect(0, 0, W, H, "#0F1A3A"); rect(0, 46, W, 18, "#F2F6FA"); rect(0, 46, W, 1, "#C9D8E8");
        stars.forEach(([x, y], i) => px(x, y, Math.sin(t * 2 + i) > 0.6 ? "#FFF1B8" : "#7A86A8"));
        for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 10) px(112 + x, 8 + y, "#F4F1E8");   // the moon
        // a little house with a lit window and a chimney (for the house-to-house joke)
        rect(14, 36, 18, 10, "#7A2E2E"); for (let i = 0; i < 10; i++) rect(14 + i, 36 - i, 18 - i * 2, 1, "#4A2A2A"); rect(26, 28, 3, 6, "#5A3030"); rect(20, 40, 4, 4, "#F6C343");
        rect(92, 38, 16, 8, "#2E5A3A"); for (let i = 0; i < 8; i++) rect(92 + i, 38 - i, 16 - i * 2, 1, "#244A30"); rect(104, 40, 3, 3, "#F6C343");
        flakes.forEach(f => px((f.x + Math.sin(t + f.ph) * 2) % W, (f.y + t * f.v) % H, "#FFFFFF"));
        const k = (t % LOOP) / LOOP, x = -20 + k * (W + 70), y = 26 - Math.sin(k * Math.PI) * 10;
        tail(x, y, t); rod(x, y, t);
        const msg = "MERRY CHRISTMAS!", x0 = Math.round((W - tw(msg)) / 2);
        write2(msg, x0 + 1, 51, "#7A86A8"); write2(msg, x0, 50, "#D7263D");
      }
      if (still) { draw(3); return; }
      const t0 = performance.now();
      (function frame(now) { if (!cv.isConnected) return; draw((now - t0) / 1000); requestAnimationFrame(frame); })(t0);
    },
    summary:
      "Merry Christmas from Micrerdle! Please don't give your pregnant relatives the brie.\n\n" +
      "**Listeria monocytogenes** is a **gram-positive rod**, **facultative intracellular**, with **narrow β-hemolysis**, **tumbling motility** at room temp and a **positive CAMP test**. It grows in the **cold** (cold enrichment), so refrigerated foods are classic: **deli meats**, **soft unpasteurized cheeses**, unpasteurized milk.\n\n" +
      "**Listeriolysin O** lets it escape the phagosome, and it spreads cell to cell on **actin rockets**, so it avoids antibodies. Clearance needs **cell-mediated immunity**, so it hits **pregnant women**, **neonates**, the **elderly** and the **immunocompromised**. It causes **amnionitis**, stillbirth and **granulomatosis infantiseptica**; **neonatal sepsis and meningitis**; and **meningitis** in older adults and transplant patients. Healthy people get mild gastroenteritis.\n\n" +
      "Treat with **ampicillin** (plus gentamicin in severe disease); use **TMP-SMX** if penicillin-allergic. **Cephalosporins don't work**, which is why ampicillin is added to empiric meningitis coverage in neonates and adults over 50."
    ,
    chart: {
      type: "Gram+ rod, facultative intracellular, narrow β-hemolysis, tumbling motility",
      transmission: "**Cold foods**: deli meats, soft unpasteurized cheese; **transplacental** or at birth",
      treatment: "**Ampicillin** (± gentamicin); TMP-SMX if allergic; **not cephalosporins**",
      association: "**Actin rockets**, listeriolysin O; **pregnancy**, **neonatal meningitis**, elderly and immunocompromised"
    }
  }
});
