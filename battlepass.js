// Micrerdle Battle Pass (a joke). Adds a "Click to buy Battle Pass" button to the title screen
// and a fake store popup. To remove it, delete the <script src="battlepass.js"></script> line in index.html.
// Edit the jokes here:
const BATTLEPASS = {
  button: "Click to buy Battle Pass",
  title: "★ BATTLE PASS ★",
  season: "Season 1: Winter Wonderland",
  perks: [
    "Exclusive \"Attending\" skin",
    "Unlimited UWorld resets",
    "Bottomless hospital cafeteria coffee",
    "Skip one pimping question per rotation"
  ],
  price: "Only $327,000*",
  fine: "*Financed with federal loans at 8% interest. Payments begin 6 months after graduation.",
  buy: "Buy now",
  later: "Maybe after Step",
  declined: "Payment declined. Try again after residency."
};

(function () {
  const css = `
  .bp-btn { font-family: var(--font-pixel-small); font-size: 12px; letter-spacing: .06em; text-transform: uppercase; cursor: pointer; border: 0; border-radius: 0;
    color: #3B2A00; background: #F6C343; padding: 9px 16px 10px; margin-top: -8px;
    box-shadow: 0 0 0 2px #3B2A00, 0 4px 0 2px #3B2A00; }
  .bp-btn:hover { background: #FFD966; }
  .bp-btn:active { transform: translateY(3px); box-shadow: 0 0 0 2px #3B2A00, 0 1px 0 2px #3B2A00; }
  .bp-btn:focus-visible { outline: 3px solid var(--stain); outline-offset: 5px; }
  .bp-btn .bp-coin { display: inline-block; margin-right: 8px; }
  .bp-over { position: fixed; inset: 0; z-index: 45; background: rgba(20, 6, 16, .62); display: grid; place-items: center; padding: 16px; }
  .bp-over[hidden] { display: none; }
  .bp-card { width: min(380px, 100%); background: #2A1460; color: #FFF6D6; text-align: center; padding: 20px 20px 18px; font-family: var(--font-pixel-small);
    box-shadow: 0 0 0 3px #F6C343, 0 0 0 6px #2A1460, 10px 12px 0 6px rgba(0,0,0,.45); }
  .bp-card h2 { margin: 0; font-family: var(--font-pixel); font-weight: 400; font-size: 17px; line-height: 1.5; color: #F6C343; text-shadow: 3px 3px 0 #120830; }
  .bp-season { margin: 6px 0 14px; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: #C9B8FF; }
  .bp-perks { list-style: none; margin: 0 0 14px; padding: 0; display: flex; flex-direction: column; gap: 7px; text-align: left; }
  .bp-perks li { background: #3B2280; padding: 8px 10px; font-size: 12px; letter-spacing: .03em; display: flex; gap: 8px; align-items: center; }
  .bp-perks li::before { content: "✦"; color: #F6C343; }
  .bp-price { font-family: var(--font-pixel); font-size: 15px; color: #FFFFFF; margin: 4px 0 6px; }
  .bp-fine { font-family: var(--font-display); font-size: 9.5px; line-height: 1.35; opacity: .7; margin: 0 0 14px; }
  .bp-row { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
  .bp-row button { font-family: var(--font-pixel-small); font-size: 12px; letter-spacing: .06em; text-transform: uppercase; cursor: pointer; border: 0; border-radius: 0; padding: 10px 14px; }
  .bp-buy { background: #F6C343; color: #3B2A00; box-shadow: 0 4px 0 0 #8A6A10; }
  .bp-later { background: transparent; color: #C9B8FF; box-shadow: inset 0 0 0 2px #6B56B8; }
  .bp-msg { min-height: 1.4em; margin: 12px 0 0; font-size: 12px; color: #FF8A8A; }
  `;
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  // the button, under Archive / Stats on the title screen
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "bp-btn";
  btn.innerHTML = `<span class="bp-coin" aria-hidden="true">🪙</span><span></span>`;
  btn.lastChild.textContent = BATTLEPASS.button;
  const anchor = document.querySelector("#titleScreen .title-btns") || document.getElementById("archiveBtn");
  if (!anchor) return;
  anchor.insertAdjacentElement("afterend", btn);

  // the popup
  const over = document.createElement("div");
  over.className = "bp-over"; over.hidden = true;
  over.innerHTML = `<div class="bp-card" role="dialog" aria-modal="true" aria-labelledby="bpTitle">
      <h2 id="bpTitle"></h2><p class="bp-season"></p><ul class="bp-perks"></ul>
      <p class="bp-price"></p><p class="bp-fine"></p>
      <div class="bp-row"><button class="bp-buy" type="button"></button><button class="bp-later" type="button"></button></div>
      <p class="bp-msg" aria-live="polite"></p></div>`;
  const q = sel => over.querySelector(sel);
  q("#bpTitle").textContent = BATTLEPASS.title;
  q(".bp-season").textContent = BATTLEPASS.season;
  BATTLEPASS.perks.forEach(p => { const li = document.createElement("li"); li.textContent = p; q(".bp-perks").appendChild(li); });
  q(".bp-price").textContent = BATTLEPASS.price;
  q(".bp-fine").textContent = BATTLEPASS.fine;
  q(".bp-buy").textContent = BATTLEPASS.buy;
  q(".bp-later").textContent = BATTLEPASS.later;
  document.body.appendChild(over);

  const open = () => { q(".bp-msg").textContent = ""; over.hidden = false; q(".bp-buy").focus(); };
  const close = () => { over.hidden = true; btn.focus(); };
  btn.addEventListener("click", open);
  q(".bp-buy").addEventListener("click", () => { q(".bp-msg").textContent = BATTLEPASS.declined; });
  q(".bp-later").addEventListener("click", close);
  over.addEventListener("click", e => { if (e.target === over) close(); });                  // click outside the card
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !over.hidden) close(); });
})();
