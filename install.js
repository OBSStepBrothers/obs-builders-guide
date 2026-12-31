/* Put the guide on the home screen or desktop.
   Android and computer Chrome/Edge: a real Install button (the browser's own prompt).
   iPhone/iPad: Apple allows no button, so picture steps. In-app browsers (Facebook, Instagram, TikTok): open in the real browser first.
   A home-page card plus a page at #install that can be texted to testers. Nothing is sent anywhere. */
(() => {
  const ua = navigator.userAgent, $ = id => document.getElementById(id);
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const inApp = /FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|Snapchat|Line\/|Twitter/i.test(ua);
  const iosChrome = ios && /CriOS|EdgiOS|FxiOS/.test(ua);
  const mac = !ios && /Macintosh/.test(ua), safariMac = mac && /Safari/.test(ua) && !/Chrome|Chromium|Edg\//.test(ua);
  const firefox = /Firefox/.test(ua) && !ios;
  const phone = ios || android;
  let prompt = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt = e; paint() });
  addEventListener("appinstalled", () => { prompt = null; try { localStorage.setItem("obsinst", "1") } catch {} paint() });

  const I = {
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v9h14v-9h-1"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
    dots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
    hdots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    mon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M12 7v6M9.5 10.5 12 13l2.5-2.5"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>'
  };
  const step = (n, ic, t, s) => `<li><span class="ins-n">${n}</span><span class="ins-ic">${ic}</span><span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span></li>`;

  function steps() {
    if (standalone()) return `<p class="ins-done">${I.ok}<span>You're already using it from your home screen. Nice.</span></p>`;
    if (inApp) return `<p class="ins-lead">You opened this inside another app. Open it in your real browser first, then add it.</p><ol class="ins-st">
      ${step(1, I.hdots, `Tap the ${ios ? "•••" : "⋮"} menu`, "Top or bottom corner of this screen")}
      ${step(2, I.share, ios ? "Tap Open in Safari" : "Tap Open in Chrome", "Or Open in browser")}
      ${step(3, I.plus, "Then come back to this page", "The steps for your phone will show")}</ol>
      <button class="ins-btn ghost" data-ins="copy">Copy the link instead</button>`;
    if (ios) return `<ol class="ins-st">
      ${step(1, I.share, "Tap the Share button", iosChrome ? "Top right, next to the address" : "Bottom middle of Safari (top right on iPad)")}
      ${step(2, I.plus, "Tap Add to Home Screen", "Scroll down the list if you don't see it")}
      ${step(3, I.ok, "Tap Add", "The OBS icon shows up on your home screen")}</ol>`;
    if (prompt) return `<p class="ins-lead">${phone ? "One tap and it's on your home screen." : "One click and it opens like a program, in its own window."}</p><button class="ins-btn" data-ins="go">${phone ? "Add to home screen" : "Install on this computer"}</button>`;
    if (android) return `<ol class="ins-st">
      ${step(1, I.dots, "Tap the ⋮ menu", "Top right of Chrome")}
      ${step(2, I.plus, "Tap Add to Home screen", "Or Install app")}
      ${step(3, I.ok, "Tap Install or Add", "The OBS icon shows up on your home screen")}</ol>`;
    if (safariMac) return `<ol class="ins-st">
      ${step(1, I.share, "Click File in the menu bar", "Or the Share button")}
      ${step(2, I.plus, "Click Add to Dock", "Needs macOS Sonoma or newer")}
      ${step(3, I.ok, "Click Add", "It opens from your Dock like a program")}</ol>`;
    if (firefox) return `<p class="ins-lead">Firefox can't add apps. Open this page in Chrome or Edge and an Install button shows here. Or bookmark it: press Ctrl+D (⌘+D on Mac).</p>`;
    return `<ol class="ins-st">
      ${step(1, I.mon, "Look in the address bar", "On the right side, there's an install icon")}
      ${step(2, I.plus, "Click it, then Install", "No icon? Chrome ⋮ menu, Cast, save and share, Install page as app")}
      ${step(3, I.ok, "It opens in its own window", "And shows up with your programs")}</ol>`;
  }
  const head = () => phone ? "Put it on your home screen" : "Put it on your computer";
  const why = phone ? "Opens full screen with one tap, like anything else on your phone. Free. Nothing to download from a store." : "Opens in its own window with one click, like a program. Free. Nothing to download from a store.";

  /* home-page card */
  function card() {
    const d = document.createElement("section"); d.id = "hinst"; d.className = "ins-card"; d.setAttribute("aria-label", head());
    const one = prompt && !inApp; // the browser can install it in one tap: no steps needed
    d.innerHTML = `<div class="ins-bar"><img src="icon-192.png" alt="" width="34" height="34"><b>${head()}</b>${one ? `<button class="ins-sm red" data-ins="go">Install</button>` : `<button class="ins-sm" data-ins="open" aria-expanded="false">How</button>`}<button class="ins-sm x" data-ins="later" aria-label="Not now, hide this">Not now</button></div><div class="ins-body" hidden>${steps()}</div>`;
    return d;
  }
  const hideUntil = () => +localStorage.getItem("obsinsx") || 0;
  function place() {
    const doors = $("hdoors"), cur = $("hinst");
    const want = doors && !standalone() && Date.now() > hideUntil() && localStorage.getItem("obsinst") !== "1";
    if (!want) { if (cur) cur.remove(); return }
    if (!cur) doors.after(card()); else if (cur.previousElementSibling !== doors) doors.after(cur); // under the four tiles, out of the way
  }
  /* the #install page, to text to testers */
  function page() {
    let o = $("insov");
    if (location.hash !== "#install") { if (o) { o.remove(); document.documentElement.classList.remove("ins-open") } return }
    if (!o) { o = document.createElement("div"); o.id = "insov"; o.className = "ins-ov"; document.body.append(o); document.documentElement.classList.add("ins-open") }
    o.innerHTML = `<div class="ins-in"><div class="ins-pt"><button class="ins-back" data-ins="close" aria-label="Back">&larr;</button><span><small>OBS Step Brothers · Ultimate Builders Guide</small><b>${head()}</b></span></div>
      <div class="ins-card big"><div class="ins-top"><img src="icon-192.png" alt="" width="64" height="64"><span><b>OBS Builders</b><small>${why}</small></span></div><div class="ins-body">${steps()}</div></div>
      <p class="ins-small">Sign in once on each phone or computer you use, and your garage and cards follow you.</p>
      <a class="ins-btn ghost" href="#" data-ins="close">Go to the guide</a></div>`;
  }
  function paint() { const c = $("hinst"); if (c) { const open = !c.querySelector(".ins-body").hidden; c.replaceWith(card()); if (open) toggle(true) } if ($("insov")) page() }
  function toggle(v) { const c = $("hinst"); if (!c) return; const bd = c.querySelector(".ins-body"), b = c.querySelector("[data-ins=open]"); bd.hidden = !v; if (b) { b.setAttribute("aria-expanded", v); b.textContent = v ? "Hide" : "How" } }

  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-ins]"); if (!b) return; const a = b.dataset.ins;
    if (a === "go" && prompt) { e.preventDefault(); const p = prompt; prompt = null; p.prompt(); try { const r = await p.userChoice; if (r.outcome === "accepted") localStorage.setItem("obsinst", "1") } catch {} paint(); place(); return }
    if (a === "open") { toggle(b.getAttribute("aria-expanded") !== "true"); return }
    if (a === "later") { localStorage.setItem("obsinsx", String(Date.now() + 14 * 864e5)); place(); return }
    if (a === "close") { e.preventDefault(); location.hash = "home"; return }
    if (a === "copy") { const u = location.origin + "/#install"; try { await navigator.clipboard.writeText(u); b.textContent = "Copied. Paste it in your browser" } catch { b.textContent = u } }
  });
  addEventListener("hashchange", () => { page(); setTimeout(place, 60) });
  new MutationObserver(() => { if ($("hdoors") && !$("hinst")) place() }).observe(document.documentElement, {childList: true, subtree: true});
  const css = document.createElement("style");
  css.textContent = `.ins-card{margin:14px 0 22px;background:#faf8f3;border:1.5px solid #2a2a2c;border-radius:4px;box-shadow:0 2px 0 rgba(42,42,44,.45);padding:8px 10px;color:#1d1d1f}.ins-card.big{padding:14px 14px 10px}
.ins-bar{display:flex;align-items:center;gap:8px}.ins-bar img{flex:none;border-radius:8px;border:1px solid #2a2a2c}.ins-card .ins-bar b{flex:1;font:700 15px/1.2 AR,system-ui,sans-serif!important;color:#1d1d1f!important;text-transform:none!important;letter-spacing:0!important}
.ins-sm{flex:none;padding:8px 11px;border:2px solid #1d1d1f;border-radius:8px;background:#fff;font:800 12px/1 AR,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#1d1d1f;cursor:pointer}.ins-sm.red{background:#cf1f25;border-color:#cf1f25;color:#fff}.ins-sm.x{border:0;background:none;padding:8px 2px;font-weight:600;text-transform:none;letter-spacing:0;text-decoration:underline;color:#55524c}
.ins-body[hidden]{display:none}
.ins-top{display:flex;gap:12px;align-items:center}.ins-top img{flex:none;border-radius:12px;border:1px solid #2a2a2c}.ins-card .ins-top b{display:block;font:900 22px/1 BS,Impact,sans-serif!important;text-transform:uppercase;color:#1d1d1f!important;letter-spacing:0!important}.ins-card .ins-top small{display:block;font:400 14px/1.35 AR,system-ui,sans-serif!important;margin-top:4px;color:#3b3a37!important;text-transform:none!important;letter-spacing:0!important}
.ins-st{list-style:none;margin:14px 0 4px;padding:0;display:grid;gap:8px}.ins-st li{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #b5afa4;border-radius:8px;padding:9px 10px}
.ins-n{flex:none;width:24px;height:24px;border-radius:50%;background:#cf1f25;color:#fff;font:800 13px/24px AR,sans-serif;text-align:center}
.ins-ic{flex:none;width:34px;height:34px;border-radius:8px;background:#ebe7df;display:grid;place-items:center}.ins-ic svg{width:22px;height:22px;fill:none;stroke:#1d1d1f;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ins-ic svg circle{fill:#1d1d1f;stroke:none}
.ins-card .ins-st b{display:block;font:700 15px/1.25 AR,system-ui,sans-serif!important;color:#1d1d1f!important;text-transform:none!important;letter-spacing:0!important}.ins-card .ins-st small{display:block;font:400 13px/1.3 AR,system-ui,sans-serif!important;color:#55524c!important;margin-top:1px}
.ins-lead{font-size:15px;margin:12px 0 8px}.ins-btn{display:block;width:100%;box-sizing:border-box;margin:10px 0 4px;padding:14px;border:0;border-radius:10px;background:linear-gradient(#e0262c,#b8181e);box-shadow:0 3px 0 #7d0f13;color:#fff;font:800 16px/1 AR,sans-serif;letter-spacing:.04em;text-transform:uppercase;text-align:center;text-decoration:none;cursor:pointer}
.ins-btn.ghost{background:#fff;color:#1d1d1f;border:2px solid #1d1d1f;box-shadow:0 3px 0 #1d1d1f}
.ins-foot{display:flex;justify-content:flex-end}.ins-x{background:none;border:0;padding:8px 4px;font:600 13px AR,sans-serif;color:#55524c;text-decoration:underline;cursor:pointer}
.ins-done{display:flex;gap:8px;align-items:center;margin:12px 0 6px;font-size:15px}.ins-done svg{width:22px;height:22px;flex:none;fill:none;stroke:#1b7a3a;stroke-width:3}
.ins-open body{overflow:hidden}.ins-ov{position:fixed;inset:0;z-index:2147482000;overflow:auto;background:#ebe7df;background-image:linear-gradient(rgba(40,60,90,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(40,60,90,.07) 1px,transparent 1px);background-size:22px 22px}
.ins-in{max-width:520px;margin:0 auto;padding:max(16px,env(safe-area-inset-top)) 18px calc(40px + env(safe-area-inset-bottom))}.ins-pt{display:flex;gap:12px;align-items:flex-start;margin:4px 0 6px}
.ins-back{flex:none;width:40px;height:40px;border:2px solid #1d1d1f;border-radius:10px;background:#fff;font:800 22px/1 AR,sans-serif;cursor:pointer}.ins-pt small{display:block;font:400 11px B6,monospace;letter-spacing:.06em;text-transform:uppercase;color:#55524c}.ins-pt b{display:block;font:900 34px/.95 BS,Impact,sans-serif;text-transform:uppercase;margin-top:4px}
.ins-small{font-size:14px;color:#3b3a37;margin:4px 2px 12px}`;
  document.head.append(css);
  page(); setTimeout(place, 400);
})();
