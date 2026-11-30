// Micrerdle case 012: Moraxella catarrhalis (the forgotten third member of the ear infection crew)
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
// A hint can also show a picture: image (the file, kept in cases/), alt (describes it for screen readers), credit (shown under it).
MICRERDLE_CASES.push({
  answer: "moraxella-catarrhalis",
  minigame: true,   // shows the "Bonus minigame inside" ad at the top of the case
  hints: [
    { type: "etymology",
      text: "Its species name comes from an old word for a runny, drippy nose." },
    { type: "history",
      text: "In the mid-1970s, almost none of its strains made beta-lactamase. Within about 20 years, over 90% did, one of the fastest antibiotic resistance takeovers ever recorded." },
    { type: "presentation",
      text: "In adults, it's a regular cause of COPD flare-ups." },
    { type: "presentation",
      text: "It's the third most common bacterial cause of ear infections in kids, behind two more famous bugs." },
    { type: "lab",
      text: "On an agar plate, you can nudge a colony with a loop and it slides across the surface in one piece, like a hockey puck." },
    { type: "lab",
      text: "It's a gram-negative diplococcus that looks just like Neisseria, but it doesn't ferment any sugars. Its partners in ear infections are Strep pneumoniae and H. influenzae." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End minigame: the faceoff (the puck is a Moraxella colony, sliding in one piece like hint 5).
    // The ref drops the puck; tap after it hits the ice and before the other center reacts to win the draw.
    // Tap while it's still falling and it's a faceoff violation. Five faceoffs a game.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" tabindex="0" role="button" style="cursor:pointer;touch-action:manipulation"
          aria-label="Faceoff minigame. The referee drops the puck. Tap right after it hits the ice to win the draw. Tapping before it lands is a violation."></canvas>
        <p class="art-caption" aria-live="polite"></p>
        <p class="art-caption"></p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const [statusEl, scoreEl] = host.querySelectorAll(".art-caption");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
      const line = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); };
      const C = {
        ice: "#EEF6FB", iceScuff: "#DCEAF3", red: "#D7263D", blueLine: "#2F5DA8", boards: "#F7F7F7", boardEdge: "#9AA8B8",
        // you: royal blue sweater with red and white stripes
        youJersey: "#0038A8", youStripe: "#CE1126", youWhite: "#FFFFFF", youPants: "#0038A8",
        // them: gold and black
        themJersey: "#E6B422", themStripe: "#1A1A1A", themWhite: "#FFF4D0", themPants: "#1A1A1A",
        helmet: "#1A1A2A", skin: "#F0C8A8", skate: "#2A2A2A", blade: "#C8D0D8", stick: "#8A5A3A", tape: "#1A1A1A",
        ref: "#1A1A1A", refWhite: "#FFFFFF", refPants: "#1A1A1A",
        puck: "#E9D8B0", puckEdge: "#8A7A5A", puckHi: "#FFF6DE", spark: "#FFD45A"
      };
      const DOT = { x: 64, y: 46 }, ROUNDS = 5;
      let state = "idle", round = 0, won = 0, dropAt = 0, landAt = 0, oppAt = 0, resultAt = 0, result = "", puck = null, swing = { you: 0, them: 0 };
      const say = (a, b) => { if (statusEl.textContent !== a) statusEl.textContent = a; if (scoreEl.textContent !== b) scoreEl.textContent = b; };
      const tally = () => round ? `Faceoffs won: ${won} of ${round}` : "The puck is a Moraxella colony";
      say("Tap to drop the puck. Tap again the moment it hits the ice!", tally());

      function nextFaceoff(now) {
        state = "wait"; dropAt = now + 900 + Math.random() * 1600; puck = null; result = ""; swing = { you: 0, them: 0 };
        say("Wait for it...", tally());
      }
      function finish(now, res) {
        result = res; resultAt = now; state = "result"; round++;
        if (res === "win") { won++; puck = { x: DOT.x, y: DOT.y, vx: -0.09 }; swing.you = now; }
        else { puck = { x: DOT.x, y: DOT.y, vx: 0.09 }; swing.them = now; }
        const msg = { win: "You won the draw!", lose: "Lost the draw. Too slow!", early: "Faceoff violation! You went before it hit the ice." }[res];
        say(msg, tally());
      }
      function tap() {
        const now = performance.now();
        if (state === "idle" || state === "done") { round = 0; won = 0; nextFaceoff(now); return; }
        if (state === "wait" || state === "falling") { finish(now, "early"); return; }
        if (state === "live") { if (now < oppAt) finish(now, "win"); else finish(now, "lose"); }
      }
      cv.addEventListener("pointerdown", e => { e.preventDefault(); tap(); });
      cv.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tap(); } });

      function rink() {
        rect(0, 0, W, H, C.ice);
        rect(0, 0, W, 6, C.boards); rect(0, 6, W, 1, C.boardEdge); rect(0, H - 3, W, 3, C.boards); rect(0, H - 4, W, 1, C.boardEdge);
        [[20, 20], [100, 30], [36, 56], [90, 54], [12, 40]].forEach(([x, y]) => rect(x, y, 5, 1, C.iceScuff));
        rect(22, 7, 2, H - 11, C.blueLine); rect(104, 7, 2, H - 11, C.blueLine);
        for (let y = 7; y < H - 4; y++) if (y % 4 !== 3) rect(63, y, 2, 1, C.red);          // center red line
        for (let a = 0; a < 6.283; a += 0.04) px(DOT.x + Math.cos(a) * 15, DOT.y - 6 + Math.sin(a) * 12, C.red);   // faceoff circle
        rect(DOT.x - 1, DOT.y - 1, 3, 3, C.red);
      }
      function skater(xc, dir, P, swingT, now) {
        // dir 1 = facing right (you, on the left), -1 = facing left (them)
        const feet = 52, back = xc - dir * 5;
        rect(back - 2, feet - 8, 4, 8, P.pants); rect(xc - 2, feet - 8, 4, 8, P.pants);          // legs bent
        rect(back - 3, feet, 6, 1, C.skate); rect(xc - 3, feet, 6, 1, C.skate); rect(back - 3, feet + 1, 6, 1, C.blade); rect(xc - 3, feet + 1, 6, 1, C.blade);
        rect(xc - 7 + (dir > 0 ? 0 : 2), feet - 17, 12, 9, P.jersey);                            // hunched sweater
        rect(xc - 7 + (dir > 0 ? 0 : 2), feet - 12, 12, 1, P.stripe); rect(xc - 7 + (dir > 0 ? 0 : 2), feet - 11, 12, 1, P.white); rect(xc - 7 + (dir > 0 ? 0 : 2), feet - 10, 12, 1, P.stripe);
        const hx = xc + dir * 4;
        rect(hx - 2, feet - 22, 6, 5, C.helmet); rect(hx + (dir > 0 ? 2 : -2), feet - 19, 2, 2, C.skin);   // helmet, face
        // the stick: hands low, blade by the dot; on a win or loss it sweeps the puck back
        let k = 0; if (swingT) { const e = (now - swingT) / 220; k = e < 1 ? e : 1; }
        const bx = DOT.x - dir * (4 + k * 10), by = DOT.y + 1;
        const hand = [xc + dir * 3, feet - 12];
        line(hand[0], hand[1], bx, by - 1, C.stick); rect(bx - (dir > 0 ? 3 : 0), by - 1, 4, 2, C.tape);
        rect(hand[0] - 1, hand[1] - 1, 3, 3, C.helmet);                                         // glove
      }
      function ref(holding, armDown) {
        const x = DOT.x, y = 10;
        rect(x - 2, y, 5, 4, C.skin); rect(x - 2, y - 1, 5, 2, C.ref);
        for (let i = 0; i < 8; i++) rect(x - 4, y + 4 + i, 9, 1, i % 2 ? C.ref : C.refWhite);
        rect(x - 3, y + 12, 3, 6, C.refPants); rect(x + 1, y + 12, 3, 6, C.refPants);
        if (armDown) { rect(x + 5, y + 5, 2, 7, C.ref); }
        else { rect(x + 5, y + 2, 2, 4, C.ref); rect(x + 5, y + 6, 2, 2, C.refWhite); }
        if (holding) puckAt(x + 6, y + 1);
      }
      function puckAt(x, y) {
        x = Math.round(x); y = Math.round(y);
        rect(x - 2, y - 1, 5, 3, C.puckEdge); rect(x - 2, y - 1, 5, 2, C.puck); px(x - 1, y - 1, C.puckHi);
      }

      let last = performance.now();
      function frame(now) {
        if (!cv.isConnected) return;
        const dt = Math.min(50, now - last); last = now;
        if (state === "wait" && now >= dropAt) state = "falling";
        if (state === "falling" && now >= dropAt + 220) {
          state = "live"; landAt = now; oppAt = now + 270 + Math.random() * 130;               // the other center's reaction time
          say("NOW!", tally());
        }
        if (state === "live" && now >= oppAt) finish(now, "lose");
        if (state === "result" && now - resultAt > 1700) {
          if (round >= ROUNDS) {
            state = "done";
            say(won === ROUNDS ? "Perfect! You won every faceoff." : won >= 3 ? `You won the faceoff battle, ${won} of ${ROUNDS}!` : `You lost the faceoff battle, ${won} of ${ROUNDS}.`, "Tap to play again");
          } else nextFaceoff(now);
        }
        if (puck && state === "result") puck.x += puck.vx * dt;

        rink();
        const holding = state === "idle" || state === "wait" || state === "done";
        ref(holding, state !== "idle" && state !== "wait" && state !== "done");
        skater(42, 1, { jersey: C.youJersey, stripe: C.youStripe, white: C.youWhite, pants: C.youPants }, swing.you, now);
        skater(86, -1, { jersey: C.themJersey, stripe: C.themStripe, white: C.themWhite, pants: C.themPants }, swing.them, now);
        if (state === "falling") { const p = (now - dropAt) / 220; puckAt(DOT.x + 6 - 6 * p, 11 + (DOT.y - 11) * p * p); }
        if (state === "live") { puckAt(DOT.x, DOT.y); if (Math.floor(now / 80) % 2) { px(DOT.x - 4, DOT.y - 3, C.spark); px(DOT.x + 4, DOT.y - 3, C.spark); } }
        if (puck && state === "result") puckAt(puck.x, puck.y);
        if (still && state === "idle") puckAt(DOT.x, DOT.y);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "Case 012 is **Moraxella catarrhalis**, the forgotten third member of the ear infection crew.\n\n" +
      "It's a **gram-negative diplococcus** that looks just like Neisseria, but it's **oxidase-positive** and **doesn't ferment sugars** (Neisseria ferments glucose, and meningococcus maltose too). It lives in the nasopharynx, especially in kids, and spreads by **respiratory droplets**. On agar, its colonies slide around intact: the **hockey puck sign**.\n\n" +
      "Classic diseases: **otitis media** and **sinusitis** in kids (third after **S. pneumoniae** and **H. influenzae**), plus **bronchitis and COPD exacerbations** in adults.\n\n" +
      "Nearly all strains make **beta-lactamase**, so skip plain amoxicillin. Use **amoxicillin-clavulanate**, a **2nd- or 3rd-generation cephalosporin**, a **macrolide**, or **TMP-SMX**."
    ,
    chart: {
      type: "Gram-negative diplococcus; oxidase-positive, doesn't ferment sugars",
      transmission: "**Respiratory droplets**; colonizes the nasopharynx (especially kids)",
      treatment: "**Amoxicillin-clavulanate**, 2nd/3rd-gen cephalosporins, macrolides, TMP-SMX (**beta-lactamase** makes plain amoxicillin useless)",
      association: "**Otitis media**, sinusitis, **COPD exacerbations**. **Hockey puck sign** on agar."
    }
  }
});
