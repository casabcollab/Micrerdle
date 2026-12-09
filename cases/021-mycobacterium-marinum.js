// Micrerdle case 021: Mycobacterium marinum (fish tank granuloma). A med student, a practice question, and a boat.
// To edit this case, change the text below. Hints appear in order.
// answer: the organism's id from organisms.js.
// type: one of lab, exposure, biology, presentation, treatment, history, etymology, special (sets the hint's label, icon and colour).
MICRERDLE_CASES.push({
  answer: "mycobacterium-marinum",
  hints: [
    { type: "presentation",
      text: "A second-year med student reviewing a practice test is upset that he got one wrong. He thinks to himself that the rash in the question looked just like the one he chose." },
    { type: "exposure",
      text: "A year later, he's assigned to rotate in Atlantic City, NJ, where he and a friend decide to rent a boat." },
    { type: "exposure",
      text: "Cleaning the day's catch, he scrapes his hand on a fish fin. A few weeks later, a red, bumpy nodule shows up right where the scrape was." },
    { type: "biology",
      text: "It grows best around 30 to 32°C, cooler than the body's core, which is why it usually stays in the cooler skin of the hands and arms." },
    { type: "lab",
      text: "It's acid-fast. New nodules start marching up his arm along the lymphatics, just like the rose gardener's fungus he picked on that test." },
    { type: "etymology",
      text: "Its species name means \"of the sea,\" and its nickname comes from the home aquariums people usually catch it from." }
  ],
  // The answer card. summary: short paragraphs, blank line between them, **bold** for the testable bits, [text](https://...) for a link.
  // chart: the same five rows on every case. "Category" is filled in from organisms.js, so only these keys go here.
  reveal: {
    // End animation, two scenes. 1) Off the Atlantic City boardwalk: two friends in a rented boat catch a fish, and
    // grabbing it, one gets finned. "OW!" 2) "3 WEEKS LATER": his forearm, with red nodules popping up one by one
    // from the hand up the arm along the lymphatics (sporotrichoid spread). Loops.
    art: function (host, { still }) {
      const W = 128, H = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: two friends in a rented boat off the Atlantic City boardwalk catch a fish, and one gets scraped by its fin. Three weeks later, red nodules appear on his hand and then one by one up his forearm along the lymphatics."></canvas>
        <p class="art-caption">Hand first, then up the lymphatics</p>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const rect = (x, y, w, h, c) => { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
      const line = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); };
      const C = {
        sky: "#9FD3E8", skyHi: "#CDEAF4", city: "#8A9096", cityDark: "#6E747A", win: "#F6E7A8", board: "#9A6A40", boardDark: "#6E4A2C",
        sea: "#2F6FDB", seaDark: "#234F9E", seaHi: "#8FB0E8", hull: "#FFFFFF", hullShade: "#D6D0C0", stripe: "#D7263D",
        skin: "#E8B48F", skinHi: "#F2C8A6", skinDark: "#C9926C", shirt1: "#2C8455", shirt2: "#F6C343", hair: "#3A2A1E", hair2: "#8A5A2C",
        rod: "#3A2A1E", lineC: "#F4F1E8", fish: "#8A9096", fishHi: "#C9D2D0", fin: "#5A6066",
        nod: "#B8323A", nodHi: "#E0606A", lymph: "#D9A27C", bg: "#F3DCEB", bgDot: "#EACBDF",
        bubble: "#FFFFFF", bubbleEdge: "#2E0821", text: "#2E0821"
      };
      const F = {
        O: ["###", "#.#", "#.#", "#.#", "###"], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], "!": ["#", "#", "#", ".", "#"],
        "3": ["###", "..#", ".##", "..#", "###"], E: ["###", "#..", "##.", "#..", "###"], K: ["#.#", "#.#", "##.", "#.#", "#.#"],
        S: ["###", "#..", "###", "..#", "###"], L: ["#..", "#..", "#..", "#..", "###"], A: ["###", "#.#", "###", "#.#", "#.#"],
        T: ["###", ".#.", ".#.", ".#.", ".#."], R: ["##.", "#.#", "##.", "#.#", "#.#"], " ": ["..", "..", "..", "..", ".."]
      };
      const tw = s => [...s].reduce((w, ch) => w + F[ch][0].length + 1, -1);
      const write = (s, x, y, c) => { [...s].forEach(ch => { const f = F[ch]; f.forEach((r, ry) => [...r].forEach((b, rx) => { if (b === "#") px(x + rx, y + ry, c); })); x += f[0].length + 1; }); };
      function bubble(s, tailX, bottomY) {
        const w = tw(s) + 6, h = 10, bx = Math.max(1, Math.min(W - w - 1, tailX - 4)), by = bottomY - h;
        rect(bx, by, w, h, C.bubbleEdge); rect(bx + 1, by + 1, w - 2, h - 2, C.bubble);
        rect(tailX - 1, bottomY - 1, 3, 1, C.bubble); px(tailX, bottomY, C.bubble); px(tailX - 2, bottomY - 1, C.bubbleEdge); px(tailX + 2, bottomY - 1, C.bubbleEdge); px(tailX, bottomY + 1, C.bubbleEdge);
        write(s, bx + 3, by + 3, C.text);
      }

      // ---------- scene 1: the boat ----------
      const SEA = 40;
      function person(x, y, shirt, hair, armUp) {             // a little fisherman, waist up, sitting in the boat
        rect(x - 3, y - 8, 7, 8, shirt); rect(x - 2, y - 14, 5, 6, C.skin); rect(x - 2, y - 15, 5, 2, hair);
        px(x + 1, y - 12, C.text);
        if (armUp) { rect(x + 4, y - 11, 4, 2, shirt); rect(x + 8, y - 12, 2, 2, C.skin); } else rect(x + 4, y - 6, 3, 2, shirt);
      }
      function boatScene(t) {
        rect(0, 0, W, SEA, C.sky); rect(0, 6, W, 2, C.skyHi);
        // the skyline and the boardwalk on the shore
        [[2, 14, 10], [14, 8, 8], [24, 18, 12], [38, 11, 9], [49, 22, 11], [62, 13, 8], [72, 17, 10], [84, 9, 7], [93, 20, 12], [107, 12, 9], [118, 16, 10]].forEach(([x, h, w], i) => {
          rect(x, SEA - 8 - h, w, h, i % 2 ? C.city : C.cityDark);
          for (let wy = SEA - 6 - h; wy < SEA - 10; wy += 4) for (let wx = x + 2; wx < x + w - 1; wx += 3) px(wx, wy, C.win);
        });
        rect(0, SEA - 8, W, 4, C.board); rect(0, SEA - 4, W, 1, C.boardDark);
        for (let x = 2; x < W; x += 6) rect(x, SEA - 4, 1, 4, C.boardDark);
        rect(0, SEA, W, H - SEA, C.sea);
        for (let x = 0; x < W; x += 9) { const o = (x + Math.floor(t / 3)) % 9; px(x + o, SEA + 3 + (x % 4) * 5, C.seaHi); px(x + o + 1, SEA + 3 + (x % 4) * 5, C.seaHi); }
        // the boat bobbing, with the two friends
        const bob = Math.round(Math.sin(t / 6)), bx = 46, by = SEA + 6 + bob;
        person(bx + 10, by, C.shirt1, C.hair, t >= 70 && t < 140);                  // him: grabs the fish
        person(bx + 28, by, C.shirt2, C.hair2, false);                              // his friend: holds the rod
        // the rod and line
        rect(bx + 32, by - 6, 2, 2, C.skin);
        const bend = t >= 30 && t < 60 ? 3 : 0;
        line(bx + 33, by - 6, bx + 48, by - 16 + bend, C.rod);
        if (t < 60) line(bx + 48, by - 16 + bend, bx + 50, SEA + 10, C.lineC);
        // the hull (drawn over the people's legs)
        rect(bx, by, 40, 6, C.hull); rect(bx + 2, by + 6, 36, 2, C.hullShade); rect(bx, by + 2, 40, 1, C.stripe);
        // the fish: hooked under the water, then flopping on deck, then in his hand
        let fx, fy;
        if (t < 60) { fx = bx + 50; fy = SEA + 10 + Math.round(Math.sin(t / 2)); }
        else if (t < 70) { fx = bx + 34 - (t - 60); fy = by - 4 - ((t % 4) < 2 ? 2 : 0); }
        else { fx = bx + 20; fy = by - 13; }
        if (t < 140) {
          rect(fx - 4, fy - 1, 8, 3, C.fish); rect(fx - 3, fy - 1, 6, 1, C.fishHi); px(fx + 3, fy, C.text);
          px(fx - 5, fy - 2, C.fin); px(fx - 5, fy + 2, C.fin); px(fx - 6, fy - 3, C.fin); px(fx - 6, fy + 3, C.fin); px(fx - 1, fy - 2, C.fin); px(fx, fy - 3, C.fin);   // tail and the spiny dorsal fin
        }
        if (t >= 74 && t < 110) bubble("OW!", bx + 9, by - 18);
      }

      // ---------- scene 2: three weeks later ----------
      const NODES = [[18, 36], [38, 34], [58, 32], [78, 30], [98, 28]];   // the scrape on the hand, then up the forearm
      function armScene(t) {
        rect(0, 0, W, H, C.bg); for (let i = 0; i < 24; i++) px((i * 37) % W, (i * 23 + 9) % H, C.bgDot);
        const s = "3 WEEKS LATER"; rect(Math.round((W - tw(s)) / 2) - 3, 3, tw(s) + 6, 9, "#FFFFFF"); write(s, Math.round((W - tw(s)) / 2), 5, C.text);
        // forearm from the hand (left) up toward the elbow (right), angled slightly up
        for (let x = 4; x < W; x++) { const y = Math.round(40 - (x - 4) * 0.1); rect(x, y - 7, 1, 15, C.skin); px(x, y - 7, C.skinHi); px(x, y + 7, C.skinDark); }
        rect(0, 31, 8, 16, C.skin); rect(0, 31, 8, 1, C.skinHi);                     // the hand
        for (let k = 0; k < 4; k++) rect(0, 33 + k * 3, 3, 2, C.skinDark);           // knuckle creases
        const shown = Math.min(NODES.length, 1 + Math.floor(t / 22));
        for (let i = 0; i + 1 < shown; i++) for (let k = 0; k <= 20; k++) if (k % 3 === 0) px(NODES[i][0] + k, NODES[i][1] + 4 - k * 0.1, C.lymph);   // the lymphatic track
        NODES.slice(0, shown).forEach(([x, y], i) => {
          const r = i === 0 ? 3 : 2;
          for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r + 1) px(x + dx, y + 4 + dy, (dx + dy < -1) ? C.nodHi : C.nod);
        });
      }

      // timeline (~12 fps): the boat for 140 frames, the arm for 140
      const LOOP = 280;
      let f = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 80 || still) {
          last = now;
          const t = still ? 250 : f % LOOP;
          if (t < 140) boatScene(t); else armScene(t - 140);
          f++;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    },
    summary:
      "We all know someone who picked Sporothrix on reflex instead of reading the question stem. Don't be that guy.\n\n" +
      "Case 021 is **Mycobacterium marinum**, the **\"fish tank granuloma.\"** And the test question from hint 1? He picked **Sporothrix schenckii**, the rose gardener's fungus, whose nodules march up the arm in exactly the same way.\n\n" +
      "It's a **nontuberculous mycobacterium**: **acid-fast**, and it lives in **fresh and salt water** (aquariums, pools, fish). It gets in through a **scrape on the hand or arm**, then shows up weeks later as a **papule or nodule that can ulcerate**, often followed by more nodules spreading up the **lymphatics** (**sporotrichoid** spread). It prefers **cooler temperatures (30 to 32°C)**, so it stays in the **skin**, and it infects **healthy people**.\n\n" +
      "Diagnose with a **biopsy and culture** (granulomas, acid-fast bacilli; tell the lab, since it needs the cooler temperature to grow). Treat with **clarithromycin**, plus **ethambutol** (or rifampin) for deeper infections, usually for **months**.\n\n" +
      "Quick compare: **Sporothrix** = rose thorns and gardening, **dimorphic fungus**, cigar-shaped yeast, itraconazole. **M. marinum** = fish and water, **acid-fast rod**, clarithromycin."
    ,
    chart: {
      type: "Nontuberculous mycobacterium; acid-fast rod; grows best at 30 to 32°C",
      transmission: "**Water and fish** (aquariums, pools, boats) through a scrape on the hand or arm",
      treatment: "**Clarithromycin**, plus ethambutol (or rifampin) for deeper infection; months",
      association: "**Fish tank granuloma**: nodules spreading up the arm along lymphatics (**sporotrichoid**). Look-alike: Sporothrix."
    }
  }
});
