// Micrerdle: an ad for Generdle on the title screen. Clicking it opens generdle.com in a new tab.
// To remove it, delete the <script src="generdle-ad.js"></script> line in index.html.
// Edit the ad here:
const GENERDLE_AD = {
  tag: "New game",
  head: "GENERDLE",
  sub: "A daily genetics case",
  link: "https://generdle.com",
  cta: "Play at generdle.com"
};

(function () {
  // Generdle's colours, taken from its title screen
  const G = { bg: "#EEF2F5", cyan: "#6FDDE0", cyanPale: "#C9F1F2", teal: "#33737A", tealDark: "#24575D", ink: "#142A2E", slate: "#4A5A60",
              base: ["#8B5E2A", "#3D5FA8", "#A8466E"] };   // DNA rung colours: brown, blue, pink
  const css = `
  .gen-ad { display: block; text-decoration: none; text-align: center; font-family: var(--font-pixel-small); line-height: 1.4;
    background: ${G.bg}; color: ${G.slate}; padding: 12px 14px 14px; width: min(230px, 72vw); transform: rotate(3deg);
    box-shadow: 0 0 0 3px ${G.teal}, 0 0 0 6px ${G.bg}, 0 0 0 9px ${G.teal}, 9px 11px 0 7px ${G.ink}; transition: transform .12s ease; }
  .gen-ad:hover { transform: rotate(3deg) scale(1.04); }
  .gen-ad:focus-visible { outline: 3px solid var(--stain); outline-offset: 14px; }
  .gen-ad .ga-tag { display: block; font-size: 11px; letter-spacing: .22em; text-transform: uppercase; color: ${G.teal}; }
  .gen-ad .ga-dna { display: block; margin: 8px auto 2px; image-rendering: pixelated; }
  .gen-ad .ga-head { display: block; font-family: var(--font-pixel); font-size: 17px; line-height: 1.5; margin-top: 4px; color: ${G.cyan};
    text-shadow: 2px 2px 0 ${G.teal}, 3px 3px 0 ${G.tealDark}; letter-spacing: .02em; }
  .gen-ad .ga-sub { display: block; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: ${G.slate}; margin-top: 4px; }
  .gen-ad .ga-cta { display: inline-block; margin-top: 11px; padding: 7px 12px 6px; font-family: var(--font-pixel); font-size: 10px; color: #F4FBFB;
    background: ${G.teal}; box-shadow: 0 4px 0 0 ${G.ink}; }
  .gen-ad:hover .ga-cta { background: ${G.tealDark}; }
  @media (min-width: 1180px) { .gen-ad { position: absolute; top: 40%; left: calc(100% + 44px); } }
  `;
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  // a little pixel double helix like Generdle's, coloured rungs between a cyan and a teal strand
  function helix() {
    const W = 48, H = 13, mid = 6, amp = 5.4, period = 16;
    let r = "";
    for (let x = 0; x < W; x++) {
      const a = Math.round(mid + Math.sin(x / period * 2 * Math.PI) * amp), b = Math.round(mid - Math.sin(x / period * 2 * Math.PI) * amp);
      if (x % 2 === 0 && Math.abs(a - b) > 2) {                        // a base pair: two colours meeting in the middle
        const lo = Math.min(a, b), hi = Math.max(a, b), k = Math.floor(x / 2);
        for (let y = lo + 1; y < hi; y++) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${G.base[(y < mid + .5 ? k : k + 1) % 3]}"/>`;
      }
      const front = Math.sin(x / period * 2 * Math.PI) >= 0;          // the strand in front is drawn last, in the stronger colour
      r += `<rect x="${x}" y="${front ? b : a}" width="1" height="1" fill="${G.cyan}"/><rect x="${x}" y="${front ? a : b}" width="1" height="1" fill="${G.teal}"/>`;
    }
    return `<svg class="ga-dna" viewBox="0 0 ${W} ${H}" width="${W * 3}" height="${H * 3}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
  }

  const title = document.getElementById("titleScreen"); if (!title) return;
  const ad = document.createElement("a");
  ad.className = "gen-ad"; ad.href = GENERDLE_AD.link; ad.target = "_blank"; ad.rel = "noopener";
  ad.innerHTML = `<span class="ga-tag"></span>${helix()}<span class="ga-head"></span><span class="ga-sub"></span><span class="ga-cta"></span>`;
  ad.querySelector(".ga-tag").textContent = GENERDLE_AD.tag;
  ad.querySelector(".ga-head").textContent = GENERDLE_AD.head;
  ad.querySelector(".ga-sub").textContent = GENERDLE_AD.sub;
  ad.querySelector(".ga-cta").textContent = GENERDLE_AD.cta;
  ad.setAttribute("aria-label", `${GENERDLE_AD.head}: ${GENERDLE_AD.sub}. Opens ${GENERDLE_AD.link} in a new tab.`);
  // on a phone it goes after the Battle Pass button (or Archive/Stats); on a wide screen it floats to the right of the title
  const after = title.querySelector(".bp-btn") || title.querySelector(".title-btns");
  if (after) after.insertAdjacentElement("afterend", ad); else title.appendChild(ad);
})();
