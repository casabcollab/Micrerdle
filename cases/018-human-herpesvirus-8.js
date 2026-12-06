// Micrerdle case 018: Human herpesvirus 8 (Kaposi sarcoma).
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "human-herpesvirus-8",
  hints: [
    { type: "history",
      text: "It was discovered in 1994 by a husband-and-wife team at Columbia who fished its DNA out of tumor tissue. It's the most recently discovered virus in its family to infect humans." },
    { type: "biology",
      text: "It carries stolen copies of human genes, including its own version of interleukin-6, which help keep the cells it infects alive and growing." },
    { type: "exposure",
      text: "In much of Africa it spreads mainly through saliva. Elsewhere it's mostly spread through sex, and it can also come along with an organ transplant." },
    { type: "lab",
      text: "Biopsies of the tumors it causes show spindle-shaped cells forming slit-like blood spaces, with red blood cells leaking out between them." },
    { type: "presentation",
      text: "It causes purple patches and bumps on the skin and in the mouth. In 1981, clusters of these in young men in New York and California were one of the first signs of the AIDS epidemic." },
    { type: "etymology",
      text: "The tumor it causes is named after the Hungarian dermatologist who described it in 1872. The virus itself is the eighth human herpesvirus." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: a magnifying glass slides along an arm with purple Kaposi lesions. Over skin it just magnifies
    // skin; over a lesion it shows the histology: spindle cells, slit-like vessels and leaked red cells. Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: a magnifying glass slides along an arm with purple Kaposi sarcoma patches. Over each patch, the lens shows the biopsy: spindle-shaped cells, slit-like blood spaces and leaked red blood cells."></canvas>
        <p class="art-caption">Under the lens: spindle cells, slits and leaky red cells</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const C = {
        bg: "#F3DCEB", bgDot: "#EACBDF", skin: "#E8B48F", skinHi: "#F2C8A6", skinDark: "#C9926C", pore: "#D9A27C",
        ks: "#6A2C6E", ksMid: "#8A3E8A", ksHi: "#A85AA4",
        histo: "#F2C2DA", stroma: "#E8A9C8", spindle: "#7A2E83", spindleHi: "#9B4AA4", slit: "#FFF4FB", rbc: "#D7263D",
        rim: "#3A3F45", rimHi: "#8A9096", glass: "#FFFFFF", handle: "#5A3820", handleHi: "#7A4E2C"
      };
      const dots = []; for (let i = 0; i < 30; i++) dots.push([(i * 37) % W, (i * 23 + 5) % H]);
      // the arm: a band across the canvas, with Kaposi lesions (patches and nodules) along it
      const ARM = { y0: 18, y1: 50 };
      const LESIONS = [{ x: 22, y: 30, rx: 6, ry: 4 }, { x: 46, y: 40, rx: 4, ry: 3 }, { x: 70, y: 28, rx: 7, ry: 5 }, { x: 98, y: 38, rx: 5, ry: 4 }, { x: 112, y: 26, rx: 3, ry: 2 }];
      function skinScene() {
        rect(0, 0, W, H, C.bg); dots.forEach(([x, y]) => px(x, y, C.bgDot));
        rect(0, ARM.y0, W, ARM.y1 - ARM.y0, C.skin); rect(0, ARM.y0, W, 2, C.skinHi); rect(0, ARM.y1 - 2, W, 2, C.skinDark);
        for (let x = 3; x < W; x += 7) px(x, ARM.y0 + 6 + (x % 3) * 7, C.pore);
        LESIONS.forEach(l => {
          for (let dy = -l.ry; dy <= l.ry; dy++) for (let dx = -l.rx; dx <= l.rx; dx++) {
            const r = (dx * dx) / (l.rx * l.rx) + (dy * dy) / (l.ry * l.ry) + ((dx * 7 + dy * 3) % 5) * 0.03;
            if (r <= 1) px(l.x + dx, l.y + dy, r > 0.7 ? C.ksMid : C.ks);
          }
          px(l.x - 1, l.y - 1, C.ksHi);
        });
      }
      // what the lens shows over a lesion: the biopsy, drawn big (fixed pattern, so it doesn't flicker)
      const SP = []; for (let i = 0; i < 26; i++) SP.push({ x: (i * 29) % 40 - 20, y: (i * 17) % 40 - 20, a: ((i * 53) % 100) / 100 * 0.9 - 0.45 });
      const SL = [[-12, -8, 10], [2, 4, 12], [-6, 12, 9], [8, -12, 8]];
      function histo(cx, cy, R) {
        for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if (dx * dx + dy * dy <= R * R) px(cx + dx, cy + dy, (dx * 3 + dy * 5) % 7 ? C.histo : C.stroma);
        const inside = (x, y) => (x - cx) ** 2 + (y - cy) ** 2 <= (R - 1) ** 2;
        SL.forEach(([sx, sy, len]) => {                         // slit-like vascular spaces with red cells in and around them
          for (let k = 0; k < len; k++) { const x = cx + sx + k, y = cy + sy + Math.round(k * 0.3); if (inside(x, y)) { px(x, y, C.slit); px(x, y + 1, C.slit); } }
          [[2, 0], [5, 1], [len - 2, 3], [4, 3], [len, -1]].forEach(([dx, dy]) => { const x = cx + sx + dx, y = cy + sy + dy; if (inside(x, y)) { px(x, y, C.rbc); if (inside(x + 1, y)) px(x + 1, y, C.rbc); } });
        });
        SP.forEach(s => {                                       // spindle cells: long, thin, tapered at both ends
          for (let k = -4; k <= 4; k++) {
            const x = cx + s.x + k, y = cy + s.y + Math.round(k * s.a);
            if (!inside(x, y)) continue;
            px(x, y, Math.abs(k) < 2 ? C.spindle : C.spindleHi);
            if (Math.abs(k) < 3 && inside(x, y + 1)) px(x, y + 1, C.spindleHi);
          }
        });
      }
      function lens(cx, cy, R, overLesion) {
        g.save(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
        if (overLesion) histo(cx, cy, R);
        g.restore();
        for (let a = 0; a < 6.283; a += 0.02) { px(cx + Math.cos(a) * R, cy + Math.sin(a) * R, C.rim); px(cx + Math.cos(a) * (R + 1), cy + Math.sin(a) * (R + 1), C.rim); }
        for (let a = 3.6; a < 4.4; a += 0.05) px(cx + Math.cos(a) * (R - 3), cy + Math.sin(a) * (R - 3), C.glass);   // glint
        for (let k = 0; k < 12; k++) { rect(cx + R * 0.7 + k, cy + R * 0.7 + k, 3, 3, k < 2 ? C.rim : C.handle); px(cx + R * 0.7 + k, cy + R * 0.7 + k, C.handleHi); }
      }

      // timeline (~12 fps): the lens glides from lesion to lesion and stops on each one to show the biopsy
      const MOVE = 16, HOLD = 30, STEP = MOVE + HOLD, LOOP = STEP * LESIONS.length;
      const ease = q => q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? MOVE + 10 : f % LOOP;
          skinScene();
          const i = Math.floor(t / STEP), into = t % STEP;
          const from = LESIONS[(i + LESIONS.length - 1) % LESIONS.length], to = LESIONS[i];
          const q = into < MOVE ? ease(into / MOVE) : 1;
          const x = Math.min(W - 17, Math.max(16, from.x + (to.x - from.x) * q)), y = Math.min(ARM.y1 - 6, Math.max(ARM.y0 + 6, from.y + (to.y - from.y) * q));
          lens(Math.round(x), Math.round(y), 15, into >= MOVE - 2);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Case 018 is **HHV-8** (Kaposi sarcoma-associated herpesvirus). Fun fact: Kaposi was born Moritz Kohn and renamed himself after his hometown, Kaposvár.\n\n" +
      "It's a **gammaherpesvirus** (like EBV): **enveloped, linear dsDNA**. It infects **endothelial cells** and causes **Kaposi sarcoma**: **purple patches, plaques and nodules** on the skin, **oral mucosa (hard palate)**, GI tract and lungs. Biopsy shows **spindle cells** forming **slit-like vascular spaces** with extravasated RBCs. It also causes **primary effusion lymphoma** and **multicentric Castleman disease**.\n\n" +
      "Who gets it: **AIDS** (an **AIDS-defining** cancer), **transplant** patients, older men of **Mediterranean or Ashkenazi Jewish** descent (classic type, on the lower legs), and the endemic form in **sub-Saharan Africa**. Spread by **sex and saliva**, and through organ transplants.\n\n" +
      "Treat by **restoring immunity** (ART, lowering transplant immunosuppression), plus chemo (e.g., **liposomal doxorubicin**) if it's extensive. Don't mix it up with **bacillary angiomatosis** (Bartonella): similar purple lesions, but the biopsy shows **neutrophils** and it's treated with antibiotics."
    ,
    chart: {
      type: "Gammaherpesvirus: enveloped, linear dsDNA (also called KSHV)",
      transmission: "**Sex** and **saliva**; also organ transplant",
      treatment: "**Restore immunity** (ART, lower transplant immunosuppression); chemo (liposomal doxorubicin) if extensive",
      association: "**Kaposi sarcoma** in **AIDS**: purple skin and mouth lesions, **spindle cells** with slit-like vessels. Also primary effusion lymphoma. vs bacillary angiomatosis (neutrophils)."
    }
  }
});
