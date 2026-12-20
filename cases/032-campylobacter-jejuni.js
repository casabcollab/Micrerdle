// Micrerdle case 032: Campylobacter jejuni.
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "campylobacter-jejuni",
  minigame: true,
  hints: [
    { type: "biology",
      text: "It grows best at 42°C, which happens to be about the body temperature of its favorite host: chickens." },
    { type: "exposure",
      text: "Undercooked chicken is the classic source, but unpasteurized milk and new puppies can give it to you too." },
    { type: "special",
      text: "It's the most common cause of bacterial food poisoning in the US." },
    { type: "lab",
      text: "Under the microscope it's a comma- or S-shaped gram-negative rod, often paired up to look like seagull wings. It's oxidase-positive." },
    { type: "presentation",
      text: "A few days after a backyard barbecue, a man gets fever, crampy belly pain and bloody diarrhea." },
    { type: "presentation",
      text: "Weeks after it clears, about 1 in 1,000 patients develop ascending paralysis, because their antibodies cross-react with gangliosides on their own nerves." }
  ],
  reveal: {
    // Minigame: cook the chicken before Campy wins. Tap (or Space/Enter) as fast as you can to turn up the heat.
    // The thermometer climbs with every tap and cools off when you stop; Campy's bar fills on its own. Hit 165°F
    // before the bar fills and Campy's toast. Don't, and enjoy the next three days. Tap to play again.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" tabindex="0" role="img" aria-label="Minigame: tap as fast as you can to cook a chicken leg to 165 degrees Fahrenheit before the Campylobacter bar fills up."></canvas>
        <p class="art-caption">Tap fast: cook it to 165°F before Campy wins</p>`;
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
        R: ["##.", "#.#", "##.", "#.#", "#.#"], S: ["###", "#..", "###", "..#", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], U: ["#.#", "#.#", "#.#", "#.#", "###"],
        V: ["#.#", "#.#", "#.#", "#.#", ".#."], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], X: ["#.#", "#.#", ".#.", "#.#", "#.#"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
        "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"], "3": ["###", "..#", ".##", "..#", "###"],
        "4": ["#.#", "#.#", "###", "..#", "..#"], "5": ["###", "#..", "###", "..#", "###"], "6": ["###", "#..", "###", "#.#", "###"], "7": ["###", "..#", ".#.", ".#.", ".#."],
        "8": ["###", "#.#", "###", "#.#", "###"], "9": ["###", "#.#", "###", "..#", "###"], "!": ["#", "#", "#", ".", "#"], ".": [".", ".", ".", ".", "#"],
        "'": ["#", "#", ".", ".", "."], ":": [".", "#", ".", "#", "."], "*": ["###", "#.#", "###", "...", "..."], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      function panel(lines, y0) {
        const w = Math.max(...lines.map(l => tw(l[0]))) + 8, h = lines.length * 7 + 4, x = Math.round((W - w) / 2);
        rect(x - 1, y0 - 1, w + 2, h + 2, "#2E0821"); rect(x, y0, w, h, "#FFFFFF");
        lines.forEach(([s, c], i) => write(s, Math.round((W - tw(s)) / 2), y0 + 3 + i * 7, c));
      }
      const mix = (a, b, k) => { const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, "0")).join(""); };

      const GOAL = 165, START = 40, TIME = 10;
      let state = "ready", temp = START, t = 0, endT = 0, flare = 0, taps = 0;
      function start() { state = "play"; temp = START; t = 0; flare = 0; taps = 0; }
      function tap() {
        if (state === "ready") { start(); return; }
        if (state === "play") { temp += 4; flare = 1; taps++; return; }
        if (endT > 1.5) start();
      }
      cv.addEventListener("pointerdown", e => { e.preventDefault(); cv.focus({ preventScroll: true }); tap(); });
      cv.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tap(); } });

      const BUGS = [[44, 36, 0], [54, 32, 1.3], [62, 38, 2.2], [50, 41, 3.1], [70, 34, 4.4], [58, 43, 5.0]];
      function scene(clock, k, cooked) {
        rect(0, 0, W, H, "#F6E3C8"); for (let x = 0; x < W; x += 8) rect(x, 0, 3, 40, "#EED3B0");                // kitchen wall
        rect(0, 50, W, 14, "#3A3F45"); rect(0, 50, W, 1, "#5A6066");                                             // stovetop
        // flames: bigger the faster you tap
        const fl = 2 + Math.round(flare * 6);
        for (let x = 34; x < 84; x += 4) { const h = fl + ((x + Math.floor(clock * 12)) % 3); rect(x, 50 - h, 2, h, "#F6C343"); rect(x, 50 - Math.max(1, h - 2), 2, Math.max(1, h - 2), "#E8792E"); }
        rect(30, 45, 58, 4, "#2A2833"); rect(88, 46, 16, 2, "#2A2833");                                           // pan and handle
        // the chicken leg: pink when raw, golden when cooked
        const meat = mix("#F2A6A0", "#C98F4E", k), meatHi = mix("#F8C8C0", "#E3AE6E", k);
        for (let dy = -7; dy <= 7; dy++) for (let dx = -14; dx <= 14; dx++) if ((dx * dx) / 196 + (dy * dy) / 49 <= 1) px(58 + dx, 38 + dy, (dy < -3 && dx < 4) ? meatHi : meat);
        rect(70, 35, 10, 3, "#F4F1E8"); rect(79, 34, 3, 2, "#F4F1E8"); rect(79, 37, 3, 2, "#F4F1E8");               // the bone
        // Campy on the chicken: little S-shaped rods that wiggle, and vanish as it cooks
        BUGS.forEach(([x, y, ph], i) => {
          if (cooked || i / BUGS.length < k) return;
          const w = Math.sin(clock * 8 + ph) > 0 ? 1 : 0;
          px(x, y + w, "#7A2E83"); px(x + 1, y + 1 - w, "#7A2E83"); px(x + 2, y + w, "#7A2E83"); px(x + 3, y + 1 - w, "#7A2E83");
        });
        if (k > 0.5) for (let s = 0; s < 3; s++) { const sx = 50 + s * 8, ph = (clock * 10 + s * 5) % 12; for (let j = 0; j < 4; j++) px(sx + Math.round(Math.sin((j + ph) / 2)), 28 - j - Math.floor(ph / 3), "#FFFFFF"); }   // steam
        // the meat thermometer stuck in the leg, with its readout
        rect(64, 22, 1, 12, "#8A9096"); rect(92, 4, 32, 11, "#2E0821"); rect(93, 5, 30, 9, "#E8F4E8");
        const s = Math.round(temp) + "*F"; write(s, 108 - Math.round(tw(s) / 2), 7, temp >= GOAL ? "#2C8455" : "#2E0821");
        rect(64, 15, 28, 1, "#8A9096");
      }
      function campyBar(frac) {
        write("CAMPY", 3, 3, "#7A2E83");
        rect(24, 3, 62, 5, "#3A1631"); rect(24, 3, Math.round(62 * Math.min(1, frac)), 5, "#7A2E83"); rect(24, 3, Math.round(62 * Math.min(1, frac)), 1, "#C98BD3");
      }

      let lastNow = null;
      function frame(now) {
        if (!cv.isConnected) return;
        const dt = lastNow == null ? 0 : Math.min(0.05, (now - lastNow) / 1000); lastNow = now;
        const clock = now / 1000;
        if (state === "play") {
          t += dt;
          temp -= (temp - START) * 0.15 * dt;              // it cools off when you stop tapping
          temp = Math.max(START, temp);
          flare = Math.max(0, flare - dt * 3);
          if (temp >= GOAL) { temp = GOAL; state = "won"; endT = 0; }
          else if (t >= TIME) { state = "lost"; endT = 0; }
        } else if (state !== "ready") endT += dt;
        const k = Math.max(0, Math.min(1, (temp - START) / (GOAL - START)));
        scene(clock, k, state === "won");
        campyBar(state === "ready" ? 0 : state === "won" ? t / TIME : Math.min(1, t / TIME));
        if (state === "ready") panel([["COOK IT TO 165*F", "#2E0821"], ["BEFORE CAMPY WINS", "#7A2E83"], ["TAP TO START", "#2C8455"]], 20);
        if (state === "won" && endT > 0.4) panel([["165*F! CAMPY'S TOAST.", "#2C8455"], ["TAP TO PLAY AGAIN", "#2E0821"]], 22);
        if (state === "lost" && endT > 0.4) panel([["CAMPY WINS.", "#D7263D"], ["ENJOY THE NEXT 3 DAYS.", "#2E0821"], ["TAP TO TRY AGAIN", "#2E0821"]], 20);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "**Campylobacter jejuni** is a **comma/S-shaped gram-negative rod** (\"**seagull wings**\"): **oxidase-positive**, motile, and it grows best at **42°C** (\"Campy likes it hot\"). It's the **#1 cause of bacterial gastroenteritis** in the US.\n\n" +
      "Spread **fecal-oral**: **undercooked poultry** above all, plus **unpasteurized milk** and contact with **puppies** and other animals. It's **invasive**, so it causes **fever, crampy abdominal pain and bloody diarrhea** (it can mimic appendicitis).\n\n" +
      "Complications: it's the **most common infection before Guillain-Barré syndrome** (**molecular mimicry** with nerve gangliosides), and it can trigger **reactive arthritis** (HLA-B27). Usually self-limited; treat severe cases with **azithromycin**."
    ,
    chart: {
      type: "Comma/S-shaped gram-negative rod; oxidase-positive; grows at **42°C**",
      transmission: "**Fecal-oral**: undercooked **poultry**, unpasteurized milk, puppies",
      treatment: "Usually supportive; **azithromycin** if severe",
      association: "**#1 bacterial diarrhea** (bloody). **Guillain-Barré** and reactive arthritis afterward."
    }
  }
});
