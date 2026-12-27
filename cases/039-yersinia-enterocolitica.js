// Micrerdle case 039: Yersinia enterocolitica (winter case).
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "yersinia-enterocolitica",
  banner: "Winter Edition",
  hints: [
    { type: "biology",
      text: "It loves the cold: it keeps growing at fridge temperature, which is how it can contaminate stored units of blood and cause sepsis after a transfusion." },
    { type: "biology",
      text: "It needs iron from its host, so patients with iron overload, especially those on deferoxamine, are at risk for severe infection." },
    { type: "lab",
      text: "It's a gram-negative rod that doesn't ferment lactose, is urease-positive, and swims at room temperature but not at body temperature." },
    { type: "special",
      text: "Weeks after the infection clears, some patients develop reactive arthritis or painful red nodules on their shins, especially if they're HLA-B27 positive." },
    { type: "exposure",
      text: "Outbreaks peak around the winter holidays, from families preparing chitterlings (pork intestines). It also spreads through undercooked pork, unpasteurized milk and puppy feces." },
    { type: "presentation",
      text: "A 9-year-old has fever, diarrhea and right lower quadrant pain. The surgeons take him to the OR for appendicitis, but his appendix is normal, and his mesenteric lymph nodes are swollen instead." }
  ],
  reveal: {
    // Winter: a pink gram-negative rod in a scarf sleds down a snowy hill, again and again. It loves the cold.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="A pink gram-negative rod wearing a scarf sleds down a snowy hill, under the words It loves the cold."></canvas>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const F = {
        I: ["###", ".#.", ".#.", ".#.", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], L: ["#..", "#..", "#..", "#..", "###"], O: ["###", "#.#", "#.#", "#.#", "###"],
        V: ["#.#", "#.#", "#.#", "#.#", ".#."], E: ["###", "#..", "##.", "#..", "###"], S: ["###", "#..", "###", "..#", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"],
        C: ["###", "#..", "#..", "#..", "###"], D: ["##.", "#.#", "#.#", "#.#", "##."], ".": [".", ".", ".", ".", "#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length * 2 + 1, -1);
      const write2 = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") rect(x + rx * 2, y + ry * 2, 2, 2, c); })); x += f[0].length * 2 + 1; }); };
      const hillY = x => Math.round(20 + x * 0.32);                 // a straight slope from top left down to the right
      const flakes = []; for (let i = 0; i < 45; i++) flakes.push({ x: (i * 29) % W, y: (i * 17) % H, v: 3 + (i % 4) * 2, ph: i });
      const pines = [[14, 7], [30, 6], [98, 9], [116, 8]];
      function pine(x, base, h) {
        for (let i = 0; i < h; i++) { const w = Math.round((i + 1) * 0.9); rect(x - w, base - h + i, w * 2 + 1, 1, i % 3 === 0 ? "#3E7A55" : "#2E5A3A"); if (i % 3 === 0) px(x - w, base - h + i, "#FFFFFF"); }
        rect(x, base, 1, 2, "#5A3A1E");
      }
      function sledder(x, y, t) {
        // the sled: a little wooden board with a curled front, tilted down the slope
        const tilt = x => Math.round(x * 0.32);
        for (let i = -7; i <= 7; i++) { px(x + i, y + 2 + tilt(i), "#8E5A2E"); px(x + i, y + 3 + tilt(i), "#5A3A1E"); }
        px(x + 8, y + 1 + tilt(8), "#8E5A2E"); px(x + 8, y + tilt(8), "#8E5A2E");
        // the rod: pink (gram-negative), with darker ends (bipolar staining), riding on top
        const pink = "#E0679B", dark = "#A8326A";
        for (let i = -5; i <= 5; i++) for (let k = -2; k <= 1; k++) px(x + i, y - 1 + k + tilt(i), Math.abs(i) >= 4 ? dark : (k === -2 ? "#F3A6C8" : pink));
        px(x + 2, y - 2 + tilt(2), "#FFFFFF"); px(x + 3, y - 2 + tilt(3), "#2E0821");     // an eye, looking downhill
        // a striped scarf, its end flapping behind in the wind
        for (let i = -1; i <= 2; i++) px(x + i, y + tilt(i), i % 2 ? "#D7263D" : "#FFFFFF");
        const flap = Math.round(Math.sin(t * 14) * 1.5);
        for (let j = 1; j <= 6; j++) px(x - 1 - j, y - 1 + tilt(-1 - j) - (j > 2 ? flap * (j - 2) / 4 : 0), j % 2 ? "#D7263D" : "#FFFFFF");
      }
      const RUN = 3.2;
      function draw(t) {
        rect(0, 0, W, H, "#BFD7EA"); rect(0, 0, W, 10, "#A9C8E0");
        pines.forEach(([x, h]) => pine(x, hillY(x) - 1, h));
        for (let x = 0; x < W; x++) { const y = hillY(x); rect(x, y, 1, H - y, "#F4F8FB"); px(x, y, "#FFFFFF"); px(x, y + 1, "#DCE8F2"); }
        // the sled ride: down the slope, then back to the top
        const k = (t % RUN) / RUN, x = -10 + k * (W + 24), y = hillY(x) - 4;
        for (let i = 2; i < 20; i += 3) px(x - 8 - i, hillY(x - 8 - i) + 1, "#C9D8E8");      // sled tracks
        sledder(x, y, t);
        flakes.forEach(f => px((f.x + Math.sin(t + f.ph) * 2 + W) % W, (f.y + t * f.v) % H, "#FFFFFF"));
        const msg = "IT LOVES THE COLD.", x0 = Math.round((W - tw(msg)) / 2);
        write2(msg, x0 + 1, 5, "#7A9AB8"); write2(msg, x0, 4, "#2E0821");
      }
      if (still) { draw(1.6); return; }
      const t0 = performance.now();
      (function frame(now) { if (!cv.isConnected) return; draw((now - t0) / 1000); requestAnimationFrame(frame); })(t0);
    },
    summary:
      "**Yersinia enterocolitica** is a **gram-negative rod** (bipolar \"safety pin\" staining), **non-lactose fermenting**, **urease-positive** and **motile at 25 °C but not 37 °C**. It grows in the **cold** (cold enrichment), so it can contaminate **refrigerated blood products** and cause **transfusion sepsis**. It's **siderophilic**: **iron overload** and **deferoxamine** raise the risk of severe infection.\n\n" +
      "Spread is **fecal-oral**: undercooked **pork** (classically **chitterlings** around the winter holidays), **unpasteurized milk** and **puppy/dog feces**; it's common in daycare. It invades the **terminal ileum** and **Peyer patches**, causing bloody diarrhea and **mesenteric adenitis**, which mimics **appendicitis** (\"pseudoappendicitis\").\n\n" +
      "Post-infectious complications: **reactive arthritis** (HLA-B27) and **erythema nodosum**. Usually **self-limited**; treat severe disease or bacteremia with **TMP-SMX**, **fluoroquinolones** or third-generation cephalosporins. Its cousin **Y. pestis** causes plague."
    ,
    chart: {
      type: "Gram− rod, non-lactose fermenter, urease+, grows in the cold",
      transmission: "**Fecal-oral**: pork (**chitterlings**), unpasteurized milk, dog feces; **transfused blood**",
      treatment: "Usually supportive; severe: **TMP-SMX** or **fluoroquinolone**",
      association: "**Pseudoappendicitis** (mesenteric adenitis); **reactive arthritis**, **erythema nodosum**; iron overload/deferoxamine"
    }
  }
});
