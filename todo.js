/* "Do these 2 things": loud, lit-up steps every builder should take, on Home and in My garage.
   1. Save your cards to your account (so a new phone or computer still has them)
   2. Put yourself on the OBS map
   Each step can be skipped (opt out). Done steps get a green check; when both are done or skipped, the card goes away. */
(() => {
  const $ = id => document.getElementById(id), L = k => { try { return localStorage.getItem(k) } catch { return null } };
  const signed = () => !!L("obsacct");
  const cardsDone = () => L("obscardsave") === "1";
  const mapDone = () => { try { return !!JSON.parse(L("obsmapme") || "null")?.on } catch { return false } };
  const skip = k => (L("obstodox") || "").split(",").includes(k);
  const setSkip = k => { const s = new Set((L("obstodox") || "").split(",").filter(Boolean)); s.add(k); try { localStorage.setItem("obstodox", [...s].join(",")) } catch {} };
  const arrow = '<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M52 4C40 6 22 14 14 38" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M6 28l8 12 10-10" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function steps() {
    const s = [];
    s.push({k: "cards", done: signed() && cardsDone(), t: "Save your cards to your account",
      w: "Switch phones or use a computer and your cards are still there. Skip it and they live on this phone only.",
      go: signed() ? "#cards-save" : "#signin", b: signed() ? "Save my cards" : "Sign in and save them"});
    s.push({k: "map", done: mapDone(), t: "Put yourself on the OBS map",
      w: "Your city and your truck, never your address. It's how builders near you find you.",
      go: signed() ? "#map-join" : "#signin", b: signed() ? "Add me to the map" : "Sign in and add me"});
    return s;
  }
  const open = () => steps().filter(x => !x.done && !skip(x.k));
  function html(where) {
    const st = steps(), left = open(); if (!left.length) return "";
    const n = st.filter(x => x.done || skip(x.k)).length;
    return `<div class="td-note" aria-hidden="true"><span>Do these first!</span>${arrow}</div>
      <div class="td-card"><div class="td-h"><b>2 things every builder should do</b><small>${n} of 2 done</small></div>
      ${st.map((x, i) => x.done ? `<div class="td-row done"><span class="td-n ok">${check}</span><span><b>${x.t}</b><small>Done</small></span></div>`
        : skip(x.k) ? `<div class="td-row done"><span class="td-n sk">${i + 1}</span><span><b>${x.t}</b><small>Skipped. <a href="#" data-td="unskip" data-k="${x.k}">Do it after all</a></small></span></div>`
        : `<div class="td-row live"><span class="td-n">${i + 1}</span><span class="td-tx"><b>${x.t}</b><small>${x.w}</small><a class="td-go" href="${x.go}">${x.b}</a><button class="td-skip" data-td="skip" data-k="${x.k}">No thanks, skip this</button></span></div>`).join("")}
      </div>`;
  }
  function place() {
    for (const [id, anchor, how] of [["tdhome", "hhero", "after"], ["tdgar", "v-garage", "prepend"]]) {
      const a = $(anchor); let el = $(id);
      const h = a ? html(id) : "";
      if (!a || !h) { if (el) el.remove(); continue }
      if (!el) { el = document.createElement("section"); el.id = id; el.className = "td"; el.setAttribute("aria-label", "2 things every builder should do");
        if (how === "after") a.after(el); else { const first = a.querySelector(".back,.bk,button.back") ; (first && first.parentElement === a ? first : a.firstElementChild)?.after?.(el) || a.prepend(el) } }
      if (el.dataset.h !== h) { el.innerHTML = h; el.dataset.h = h }
    }
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-td]"); if (!b) return; e.preventDefault();
    if (b.dataset.td === "skip") setSkip(b.dataset.k);
    if (b.dataset.td === "unskip") { const s = (L("obstodox") || "").split(",").filter(x => x && x !== b.dataset.k); try { localStorage.setItem("obstodox", s.join(",")) } catch {} }
    place();
  });
  addEventListener("hashchange", () => setTimeout(place, 80)); addEventListener("storage", place); addEventListener("focus", place);
  let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(place, 120) }).observe(document.documentElement, {childList: true, subtree: true});
  const css = document.createElement("style");
  css.textContent = `.td{margin:18px 0 22px}.td-note{display:flex;align-items:flex-end;justify-content:flex-start;gap:4px;font:30px/.9 HW,cursive;color:#cf1f25;transform:rotate(-3deg);margin:0 0 16px 8px;position:relative;z-index:1}.td-note svg{width:44px;height:38px;color:#cf1f25;transform:scaleX(-1) rotate(10deg);margin-bottom:-4px}
.td-card{background:#1d1d1f;color:#fff;border:3px solid #ffd23f;border-radius:10px;padding:12px;box-shadow:0 0 0 4px rgba(255,210,63,.25),0 0 22px rgba(255,190,40,.55);position:relative}.td-card::after{content:'';position:absolute;inset:-3px;border-radius:10px;pointer-events:none;box-shadow:0 0 0 6px rgba(255,210,63,.35),0 0 34px rgba(255,190,40,.85);opacity:0;animation:tdglow 2.2s ease-in-out 3}
@keyframes tdglow{50%{opacity:1}}@media (prefers-reduced-motion:reduce){.td-card::after{animation:none}}
.td-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 8px;margin-bottom:8px}.td .td-h b{flex:1 1 200px;min-width:0;overflow-wrap:anywhere;font:900 21px/1.05 BS,Impact,sans-serif!important;text-transform:uppercase;color:#ffd23f!important;letter-spacing:.01em!important}.td-h small{font:700 12px/1 AR,sans-serif;color:#cfcac0;white-space:nowrap}
.td-row{display:flex;gap:10px;align-items:flex-start;background:#2a2a2d;border-radius:8px;padding:11px 10px;margin-top:8px}.td-row.live{border:2px solid #cf1f25}.td-row.done{opacity:.75}
.td-n{flex:none;width:30px;height:30px;border-radius:50%;background:#cf1f25;color:#fff;font:900 16px/30px AR,sans-serif;text-align:center}.td-n.ok{background:#1b8a43;display:grid;place-items:center}.td-n.ok svg{width:18px;height:18px}.td-n.sk{background:#55524c}
.td .td-row b{display:block;font:800 16px/1.2 AR,system-ui,sans-serif!important;color:#fff!important;text-transform:none!important;letter-spacing:0!important}.td .td-row small{display:block;font:400 13.5px/1.35 AR,system-ui,sans-serif!important;color:#d9d4ca!important;margin-top:3px}.td-row small a{color:#ffd23f}
.td-go{display:block;margin:10px 0 2px;padding:13px 12px;border-radius:9px;background:linear-gradient(#ffd84d,#f2b705);box-shadow:0 3px 0 #9a6f00;color:#1d1d1f!important;font:900 15px/1 AR,sans-serif;letter-spacing:.04em;text-transform:uppercase;text-align:center;text-decoration:none}
.td-skip{background:none;border:0;padding:8px 0 0;font:600 12.5px AR,sans-serif;color:#a9a49b;text-decoration:underline;cursor:pointer}`;
  document.head.append(css);
  setTimeout(place, 500);
})();
