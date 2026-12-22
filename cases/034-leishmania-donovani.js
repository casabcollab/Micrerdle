// Micrerdle case 034: Leishmania donovani (visceral leishmaniasis, kala-azar).
// To edit this case, change the text below. Hints appear in order.
MICRERDLE_CASES.push({
  answer: "leishmania-donovani-visceral",
  hints: [
    { type: "special",
      text: "This parasite has been on Micrerdle's title screen since day one. It's the little guy with the whip tail who sometimes swims across the agar plate." },
    { type: "history",
      text: "In 1903, two British doctors described it independently within weeks of each other: one from a soldier who died after serving in India, the other in Madras. Both got their names in the genus and species." },
    { type: "etymology",
      text: "In Hindi, its disease's name means \"black fever,\" because patients' skin turns dark gray." },
    { type: "exposure",
      text: "It spreads through the bite of a tiny sandfly that's barely big enough to see and is mostly active at night. Most cases come from India, Bangladesh, East Africa and Brazil." },
    { type: "presentation",
      text: "A man back from northeast India has months of spiking fevers, weight loss and darkened skin. His spleen is huge, reaching his pelvis, and labs show pancytopenia." },
    { type: "lab",
      text: "A splenic aspirate shows macrophages full of tiny round amastigotes, each with a nucleus and a small rod-shaped kinetoplast." },
    { type: "treatment",
      text: "Treat with liposomal amphotericin B. The old drug, sodium stibogluconate, contains antimony." }
  ],
  reveal: {
    // "It's this guy!": the promastigote from the title screen swims back and forth across the agar.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="It's this guy! The Leishmania promastigote from the title screen swims across a red agar plate."></canvas>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const F = {
        I: ["###", ".#.", ".#.", ".#.", "###"], T: ["###", ".#.", ".#.", ".#.", ".#."], S: ["###", "#..", "###", "..#", "###"], H: ["#.#", "#.#", "###", "#.#", "#.#"],
        G: ["###", "#..", "#.#", "#.#", "###"], U: ["#.#", "#.#", "#.#", "#.#", "###"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."], "!": ["#", "#", "#", ".", "#"],
        "'": ["#", "#", ".", ".", "."], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + (F[ch] || F[" "])[0].length * 2 + 2, -2);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch] || F[" "]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") { px(x + rx * 2, y + ry * 2, c); px(x + rx * 2 + 1, y + ry * 2, c); px(x + rx * 2, y + ry * 2 + 1, c); px(x + rx * 2 + 1, y + ry * 2 + 1, c); } })); x += f[0].length * 2 + 2; }); };
      const COL = { agar: "#C4212C", deep: "#A8182A", pro: "#6A0F4A", fill: "#B04A92", light: "#F7D3EC", dark: "#2E0821" };
      const dots = []; for (let i = 0; i < 40; i++) dots.push([(i * 37) % W, 18 + (i * 23) % (H - 20)]);
      // the promastigote, drawn exactly like the one on the title screen
      function swimmer(x, y, d, t) {
        const N = 18;
        for (let i = 0; i < N; i++) {
          const h = Math.round(2.45 * Math.pow(Math.sin(Math.PI * (i + 0.5) / N), 0.7));
          const xx = x + i * d;
          for (let k = -h; k <= h; k++) px(xx, y + k, (k === -h || k === h) ? COL.pro : COL.fill);
          if (h === 0) px(xx, y, COL.pro);
          if (i === 7 || i === 8) { px(xx, y, COL.light); px(xx, y - 1, COL.light); }   // nucleus
          if (i === 14) px(xx, y, COL.dark);                                              // kinetoplast
        }
        for (let j = 1; j <= 13; j++) px(x + (N - 1 + j) * d, y + Math.round(Math.sin(t * 15 - j * 0.8) * 1.6 * Math.min(1, j / 4)), COL.pro);   // the flagellum
      }
      const SPEED = 26, SPAN = W + 70;
      function draw(t) {
        g.fillStyle = COL.agar; g.fillRect(0, 0, W, H);
        dots.forEach(([x, y]) => px(x, y, COL.deep));
        const msg = "IT'S THIS GUY!", x0 = Math.round((W - tw(msg)) / 2);
        write(msg, x0 + 1, 5, COL.dark); write(msg, x0, 4, "#FFFFFF");
        // swims right, then turns and swims back (flagellum first, like a real promastigote)
        const lap = (t * SPEED) % (SPAN * 2), right = lap < SPAN;
        const d = right ? 1 : -1;                       // d = which way the flagellum points
        const x = right ? -35 + lap : W + 35 - (lap - SPAN);
        swimmer(x, 40 + Math.sin(t * 1.3) * 5, d, t);
      }
      if (still) { draw(2); return; }
      const t0 = performance.now();
      (function frame(now) { if (!cv.isConnected) return; draw((now - t0) / 1000); requestAnimationFrame(frame); })(t0);
    },
    summary:
      "**Leishmania donovani** is a **protozoan** spread by the **sandfly** (*Phlebotomus* in the Old World, *Lutzomyia* in the New World). It has two forms: the flagellated **promastigote** in the sandfly, and the **amastigote** (no flagellum) living **inside macrophages**.\n\n" +
      "**Visceral leishmaniasis (kala-azar)**: spiking fevers, weight loss, **massive hepatosplenomegaly**, **pancytopenia** and **darkened skin**. It is fatal if untreated. Diagnose by seeing **macrophages packed with amastigotes** on a spleen or bone marrow aspirate.\n\n" +
      "Treat with **amphotericin B** (liposomal) or **sodium stibogluconate** (antimony). Miltefosine is an oral option. The **cutaneous** species (*L. major*, *L. braziliensis*) cause a painless skin ulcer at the bite site instead."
    ,
    chart: {
      type: "Protozoan (flagellate): promastigote in the fly, amastigote in macrophages",
      transmission: "**Sandfly** bite",
      treatment: "**Amphotericin B** (liposomal), **sodium stibogluconate**",
      association: "**Kala-azar**: fever, **massive splenomegaly**, **pancytopenia**, dark skin; **amastigotes in macrophages**"
    }
  }
});
