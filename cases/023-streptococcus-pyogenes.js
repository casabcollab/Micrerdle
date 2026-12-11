// Micrerdle case 023: Streptococcus pyogenes (Group A strep). Vague to specific, Doctordle style.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "streptococcus-pyogenes",
  hints: [
    { type: "treatment",
      text: "It's one of the rare infections where the first-line treatment is still plain old penicillin. It has never become resistant to it." },
    { type: "history",
      text: "Jim Henson, the puppeteer who created the Muppets, died in 1990 at age 53 after a few days of what he thought was just a bad cold. By the time he went to the hospital, the infection and its toxins had overwhelmed his body." },
    { type: "presentation",
      text: "In one of its most severe forms, the infection spreads so fast that doctors trace the edge of the redness with a pen and can watch it creep past the line within hours." },
    { type: "biology",
      text: "Its capsule is made of the same molecule as human connective tissue, so the immune system ignores it. One of its surface proteins looks so much like heart proteins that the antibodies against it can attack the heart weeks later." },
    { type: "lab",
      text: "It's a beta-hemolytic, gram-positive coccus in chains: bacitracin-sensitive and PYR-positive. One of its enzymes was once used as a drug to dissolve clots during heart attacks." },
    { type: "presentation",
      text: "A few weeks after a sore throat, a kid develops joint pain, a new heart murmur, nodules under the skin, a ring-shaped rash and jerky, involuntary movements." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation: a long-eared hound sits by a table, staring up at a steaming cherry pie. Tail wags, a drool
    // drop forms and falls, he sniffs, he inches closer... and sits back down. Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: a long-eared hound dog sits beside a table, staring up at a steaming cherry pie, wagging his tail and drooling."></canvas>
        <p class="art-caption">Don't do it, buddy</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const C = {
        wall: "#F6E3C8", wallStripe: "#EED3B0", floor: "#B07A4A", floorDark: "#8E5E36", floorHi: "#C48E5C",
        table: "#7A4E2C", tableHi: "#9A6A40", tableDark: "#5A3820", cloth: "#FFFFFF", check: "#D7263D",
        crust: "#E3A852", crustHi: "#F6CC7A", crustDark: "#B87A32", filling: "#B8182A", fillingHi: "#E04A4A", tin: "#A8A8B0", steam: "#FFFFFF",
        dog: "#C98F4E", dogHi: "#E3AE6E", dogDark: "#8E5E2C", ear: "#6E4422", white: "#FFFFFF", nose: "#140A10", eye: "#140A10",
        tongue: "#E06A80", drool: "#BFE6F2", collar: "#2F6FDB", tag: "#F6C343"
      };
      const GY = 56;                                            // floor level
      function room(t) {
        rect(0, 0, W, GY, C.wall); for (let x = 0; x < W; x += 8) rect(x, 0, 3, GY, C.wallStripe);
        rect(0, GY, W, H - GY, C.floor); rect(0, GY, W, 1, C.floorHi); for (let x = 5; x < W; x += 16) rect(x, GY + 1, 1, H - GY, C.floorDark);
        // the table with a checked cloth
        rect(70, 30, 54, 3, C.tableHi); rect(70, 33, 54, 2, C.table);
        rect(74, 35, 3, GY - 35, C.tableDark); rect(117, 35, 3, GY - 35, C.tableDark);
        rect(68, 27, 58, 4, C.cloth); for (let x = 68; x < 126; x += 4) rect(x, 27 + ((x / 4) % 2 ? 0 : 2), 2, 2, C.check);
        rect(68, 31, 58, 3, C.cloth); for (let x = 70; x < 126; x += 4) rect(x, 31 + ((x / 4) % 2 ? 1 : 0), 2, 2, C.check);
        // the pie: tin, crust, lattice, cherry filling, steam
        const P = { x: 80, y: 20 };
        rect(P.x - 1, P.y + 6, 24, 2, C.tin);
        rect(P.x, P.y + 1, 22, 6, C.crustDark); rect(P.x + 1, P.y, 20, 2, C.filling);
        for (let x = P.x + 1; x < P.x + 21; x++) { px(x, P.y, (x % 5 === 0) ? C.fillingHi : C.filling); }
        for (let k = 0; k < 5; k++) { rect(P.x + 2 + k * 4, P.y - 1, 2, 2, C.crustHi); }                  // lattice strips
        rect(P.x, P.y - 1, 22, 1, C.crust); rect(P.x, P.y + 1, 22, 1, C.crustHi);
        for (let s = 0; s < 3; s++) {                                                                  // steam curls
          const sx = P.x + 5 + s * 6, ph = (t + s * 7) % 24;
          for (let k = 0; k < 6; k++) px(sx + Math.round(Math.sin((k + ph) / 2) * 1.2), P.y - 3 - k - Math.floor(ph / 4), C.steam);
        }
      }
      // the hound: long body, short legs, long droopy ears, sitting and looking up at the pie
      function hound(t) {
        const lean = t >= 150 && t < 190 ? Math.min(4, Math.floor((t - 150) / 3)) - (t >= 178 ? Math.floor((t - 178) / 3) : 0) : 0;   // inches toward the pie, then sits back
        const x = 34 + Math.max(0, lean);
        // tail (wagging)
        const wag = Math.floor(t / 3) % 2;
        rect(x - 18, GY - 12 - wag * 2, 2, 6, C.dog); rect(x - 20, GY - 15 - wag * 3, 2, 4, C.dogHi); px(x - 21, GY - 16 - wag * 3, C.white);
        // body (sitting, leaning up)
        rect(x - 16, GY - 12, 18, 10, C.dog); rect(x - 16, GY - 12, 18, 2, C.dogHi); rect(x - 10, GY - 6, 10, 4, C.white);
        rect(x - 4, GY - 20, 9, 10, C.dog); rect(x - 2, GY - 16, 5, 6, C.white);                     // chest, rising toward the head
        rect(x - 15, GY - 3, 5, 3, C.dogDark); rect(x - 3, GY - 3, 3, 3, C.dog); rect(x + 1, GY - 3, 3, 3, C.dog);   // legs and paws
        rect(x - 3, GY - 1, 3, 1, C.white); rect(x + 1, GY - 1, 3, 1, C.white);
        rect(x - 3, GY - 19, 9, 2, C.collar); px(x + 2, GY - 17, C.tag);
        // head, tilted up toward the pie
        const hx = x + 2, hy = GY - 28;
        rect(hx - 4, hy, 10, 8, C.dog); rect(hx - 4, hy, 10, 1, C.dogHi);
        rect(hx + 5, hy + 2, 6, 5, C.dog); rect(hx + 5, hy + 5, 6, 2, C.white);                      // long muzzle
        const sniff = t >= 120 && t < 150 && t % 6 < 3;
        rect(hx + 10, hy + 2 - (sniff ? 1 : 0), 2, 2, C.nose);
        px(hx + 3, hy + 2, C.eye); px(hx + 4, hy + 1, C.eye);                                        // eye, looking up
        rect(hx - 6, hy + 1, 4, 12, C.ear); rect(hx - 5, hy + 12, 3, 2, C.ear);                      // the big droopy ear
        if (t % 40 < 30) rect(hx + 8, hy + 7, 2, 3, C.tongue);                                       // tongue out
        // drool: a drop forms on the muzzle and falls
        const d = t % 60;
        if (d > 20 && d < 36) px(hx + 9, hy + 8 + Math.floor((d - 20) / 8), C.drool);
        else if (d >= 36 && d < 48) px(hx + 9, hy + 10 + (d - 36) * 1.4, C.drool);
      }

      // timeline (~12 fps)
      const LOOP = 220;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? 40 : f % LOOP;
          room(t); hound(t);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "The most memorable Sketchy fact for me is the basset hound in the pyogenes pie shop. I'll never forget that it's bacitracin-sensitive. But that dog shouldn't eat the pie, he'll get sick!\n\n" +
      "**Streptococcus pyogenes** (Group A strep) is a **gram-positive coccus in chains**: **catalase-negative**, **beta-hemolytic**, **bacitracin-sensitive** and **PYR-positive** (Group B is bacitracin-resistant and CAMP-positive).\n\n" +
      "Virulence: **M protein** (blocks phagocytosis; **molecular mimicry** causes rheumatic fever), a **hyaluronic acid capsule**, **streptolysin O** (→ **ASO titer**), **streptokinase**, **DNase B** (→ anti-DNase B titer), and **pyrogenic exotoxins** (superantigens → **scarlet fever** and **strep toxic shock**).\n\n" +
      "Direct infections: **pharyngitis**, **impetigo** (honey-crusted), **erysipelas**, cellulitis, **necrotizing fasciitis**, and **scarlet fever** (sandpaper rash, strawberry tongue, circumoral pallor).\n\n" +
      "Immune complications: **acute rheumatic fever**, only after **pharyngitis** (**JONES**: **J**oints, ♥ carditis, **N**odules, **E**rythema marginatum, **S**ydenham chorea; later **mitral stenosis**; **Aschoff bodies**), and **post-strep glomerulonephritis**, after **throat or skin** infection (cola urine, edema, hypertension, **low C3**). Treating with penicillin prevents rheumatic fever but **not** PSGN.\n\n" +
      "Treat with **penicillin or amoxicillin**. For necrotizing fasciitis or toxic shock, add **clindamycin** (shuts off toxin production) and **surgery**."
    ,
    chart: {
      type: "Gram-positive cocci in chains; beta-hemolytic; **bacitracin-sensitive**, PYR-positive",
      transmission: "**Respiratory droplets**; skin contact (impetigo)",
      treatment: "**Penicillin/amoxicillin**; add **clindamycin** + surgery for necrotizing fasciitis or toxic shock",
      association: "**Strep throat**, scarlet fever, necrotizing fasciitis. **Rheumatic fever** (JONES, after throat only) and **PSGN** (after throat or skin)."
    }
  }
});
