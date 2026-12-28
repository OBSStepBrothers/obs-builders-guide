/* Share the app: one tap opens the phone's own share sheet (Messages, contacts, email, Facebook...).
   Where that isn't there (most computers), simple Text it / Email it / Copy link buttons. Nothing is sent by us. */
(() => {
  const $ = id => document.getElementById(id);
  const URL0 = "https://app.obsstepbrothers.com/";
  const MSG = "Check out the OBS Step Brothers Ultimate Builders Guide. Free app for 88-98 Chevy and GMC trucks: fixes, parts, builds and the OBS map. Open the link, then add it to your home screen:";
  const ico = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8 15.7 6.3M8.3 13.2l7.4 4.5"/></svg>';
  const can = () => typeof navigator.share === "function";
  function bar(id) {
    return `<div class="sh-bar"><span class="sh-ic">${ico}</span><span class="sh-t"><b>Share the app with a buddy</b><small>Text or email it from your contacts. It's free.</small></span><button class="sh-btn" data-sh="go">Share</button></div><div class="sh-more" hidden>
      <a class="sh-o" href="sms:?&body=${encodeURIComponent(MSG + " " + URL0)}">Text it</a><a class="sh-o" href="mailto:?subject=${encodeURIComponent("The OBS Builders Guide app")}&body=${encodeURIComponent(MSG + "\n\n" + URL0)}">Email it</a><button class="sh-o" data-sh="copy">Copy link</button></div>`;
  }
  function place() {
    for (const [id, anchor, where] of [["shhome", "hdoors", "after"], ["shgar", "v-garage", "in"]]) {
      const a = $(anchor); let el = $(id);
      if (!a) { if (el) el.remove(); continue }
      if (!el) { el = document.createElement("div"); el.id = id; el.className = "sh"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "Share the app"); el.innerHTML = bar(id);
        if (where === "after") { const ins = $("hinst"); (ins && ins.previousElementSibling === a ? ins : a).after(el) }
        else { const gout = a.querySelector("#gout"); gout ? gout.after(el) : a.append(el) } }
    }
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-sh]"); if (!b) return; const box = b.closest(".sh");
    if (b.dataset.sh === "go") {
      if (can()) { try { await navigator.share({title: "OBS Builders Guide", text: MSG, url: URL0}); return } catch (er) { if (er && er.name === "AbortError") return } }
      const m = box.querySelector(".sh-more"); m.hidden = !m.hidden; b.textContent = m.hidden ? "Share" : "Close"; return }
    if (b.dataset.sh === "copy") { try { await navigator.clipboard.writeText(URL0); b.textContent = "Copied!" } catch { b.textContent = URL0 } setTimeout(() => b.textContent = "Copy link", 2500) }
  });
  addEventListener("hashchange", () => setTimeout(place, 90));
  let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(place, 130) }).observe(document.documentElement, {childList: true, subtree: true});
  const css = document.createElement("style");
  css.textContent = `.sh{margin:14px 0 22px!important;background:#faf8f3!important;border:1.5px solid #2a2a2c!important;border-radius:4px!important;box-shadow:0 2px 0 rgba(42,42,44,.45)!important;padding:9px 10px!important;color:#1d1d1f;position:relative}.sh::before,.sh::after{content:none!important;display:none!important}
.sh-bar{display:flex;align-items:center;gap:10px}.sh-ic{flex:none;width:36px;height:36px;border-radius:9px;background:#cf1f25;display:grid;place-items:center}.sh-ic svg{width:20px;height:20px;fill:#fff;stroke:#fff;stroke-width:2;stroke-linecap:round}
.sh-t{flex:1;min-width:0}.sh .sh-t b{display:block;font:700 15px/1.2 AR,system-ui,sans-serif!important;color:#1d1d1f!important;text-transform:none!important;letter-spacing:0!important}.sh .sh-t small{display:block;font:400 12.5px/1.3 AR,system-ui,sans-serif!important;color:#55524c!important;margin-top:2px}
.sh-btn{flex:none;padding:10px 14px;border:0;border-radius:8px;background:#cf1f25;color:#fff;font:800 13px/1 AR,sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}
.sh-more{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:10px}.sh-more[hidden]{display:none}.sh-o{display:block;padding:11px 6px;border:2px solid #1d1d1f;border-radius:8px;background:#fff;color:#1d1d1f!important;font:800 12.5px/1 AR,sans-serif;text-transform:uppercase;text-align:center;text-decoration:none;cursor:pointer}`;
  document.head.append(css);
  setTimeout(place, 600);
})();
