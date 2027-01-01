/* Sharing. One screen for everything: a card, a badge or the guide itself.
   Asks where it's going, then: a text with a link, a Facebook post, or a tall picture for Instagram and TikTok.
   No QR codes on pictures: people see them on their own phone and can't scan them. They get a link to tap or a short address to type.
   Nothing is sent by us. The phone's own share list does the sending, so nothing goes out unless they do it. */
(() => {
  const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const URL0 = "https://guide.obsstepbrothers.com/", SHORT = "GUIDE.OBSSTEPBROTHERS.COM";
  const ico = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8 15.7 6.3M8.3 13.2l7.4 4.5"/></svg>';
  const PHONE = /iPhone|iPad|iPod|Android/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const info = () => { try { return window.obsShareInfo() } catch { return {name: "", signed: false, caps: {}} } };
  const link = o => { const n = info().name; return URL0 + (PREV && o.page || "") + (n ? "?from=" + encodeURIComponent(n) : "") + (o.hash || (!PREV && o.page ? at(o) : "")) };
  // PREV: turn on once the preview pages are up at guide.obsstepbrothers.com/s/. Until then a page share opens the same place through the front page
  const PREV = false, at = o => { const k = o.page.slice(2, -5); return "#" + (o.kind === "badge" ? "badges" : o.kind === "page" ? (k === "gears" ? "tires" : k) : "showpage=" + k) };
  const PAGES = new Set(/*PAGES*/["brands","builder","bulbs","codes","gears","guide","offset","parts","parts-bed","parts-billet","parts-cab","parts-dash","parts-front","parts-inside","parts-under","tires","wiring","wiring-abs","wiring-ac","wiring-backup","wiring-basics","wiring-blow","wiring-brake","wiring-chg","wiring-chime","wiring-clsw","wiring-codes","wiring-codes2","wiring-comp","wiring-computer","wiring-cool","wiring-crank","wiring-cruise","wiring-dash","wiring-defog","wiring-dome","wiring-draw","wiring-drl","wiring-dual","wiring-e80","wiring-fog","wiring-fogs","wiring-fuel","wiring-fuse","wiring-fuses","wiring-fwd","wiring-gascap","wiring-gauge","wiring-gears4","wiring-gls","wiring-grounds","wiring-h-axle","wiring-h-bd","wiring-h-body","wiring-h-buy","wiring-h-conv","wiring-h-cult","wiring-h-dims","wiring-h-eng","wiring-h-first","wiring-h-fits","wiring-h-frame","wiring-h-front","wiring-h-g88","wiring-h-g89","wiring-h-g90","wiring-h-g91","wiring-h-g92","wiring-h-g93","wiring-h-g94","wiring-h-g95","wiring-h-g96","wiring-h-g97","wiring-h-g98","wiring-h-grille","wiring-h-inside","wiring-h-jbj","wiring-h-jcab","wiring-h-jdrop","wiring-h-jint","wiring-h-kits","wiring-h-known","wiring-h-mod","wiring-h-new","wiring-h-paint","wiring-h-story","wiring-h-tq","wiring-h-years","wiring-h4q","wiring-head","wiring-horn","wiring-hot","wiring-lean","wiring-look","wiring-loose","wiring-ls","wiring-lsb","wiring-mcsw","wiring-mirror","wiring-ns96","wiring-pedal","wiring-plas","wiring-plow","wiring-plug-abs2","wiring-plug-abs4","wiring-plug-acc","wiring-plug-alt","wiring-plug-amp","wiring-plug-blw","wiring-plug-brk","wiring-plug-cl91","wiring-plug-cl92","wiring-plug-cmp","wiring-plug-crz","wiring-plug-def","wiring-plug-dim","wiring-plug-dist","wiring-plug-dlc","wiring-plug-dome","wiring-plug-drac","wiring-plug-fog","wiring-plug-frl","wiring-plug-front","wiring-plug-fwd","wiring-plug-hdim","wiring-plug-horn","wiring-plug-hsw","wiring-plug-ign","wiring-plug-lock","wiring-plug-mir","wiring-plug-rad","wiring-plug-rad4","wiring-plug-seat","wiring-plug-sens","wiring-plug-t60","wiring-plug-t80","wiring-plug-tail","wiring-plug-trl","wiring-plug-turn","wiring-plug-win","wiring-plug-wip","wiring-radio","wiring-ragj","wiring-rair","wiring-rdsc","wiring-rly","wiring-roof","wiring-rough","wiring-rwin","wiring-rwip","wiring-seat","wiring-speed","wiring-spkg","wiring-swap-dakota","wiring-swap-relay","wiring-swaps","wiring-time","wiring-tirewear","wiring-trailer","wiring-trans","wiring-truck","wiring-turn","wiring-warm","wiring-win","wiring-wiper","wiring-wire"]/*END*/);
  const FIRST = o => PREV && !!o.page && /^(badge|page)$/.test(o.kind); // these post as a link with its own picture
  let P = null; // what's being shared

  /* ---- the picture ---- */
  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src });
  function fit(g, t, font, max, size) { do { g.font = font.replace("%", size); size -= 4 } while (g.measureText(t).width > max && size > 24) }
  function wrap(g, t, max, size, most) { // biggest size that fits in a few lines
    for (;; size -= 4) { g.font = `900 ${size}px BS, Impact, sans-serif`; const L = []; let c = ""; for (const w of t.split(" ")) { const n = c ? c + " " + w : w; if (g.measureText(n).width > max && c) { L.push(c); c = w } else c = n } L.push(c); if ((L.length <= most && L.every(l => g.measureText(l).width <= max)) || size < 40) return [L, size] } }
  async function draw(o, W, H) {
    const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"), tall = H > 1500;
    try { await Promise.all(["900 60px BS", "800 40px AR", "600 40px AR", "700 30px B6"].map(f => document.fonts.load(f))) } catch {}
    g.fillStyle = "#0b0b0d"; g.fillRect(0, 0, W, H);
    if (o.kind !== "card") { const r = g.createRadialGradient(W / 2, H * .4, 40, W / 2, H * .4, W * .8); r.addColorStop(0, "#4a4131"); r.addColorStop(1, "#0b0b0d"); g.fillStyle = r; g.fillRect(0, 0, W, H) }
    // Instagram and TikTok cover the top and bottom of a tall picture, so everything stays inside the middle
    const top = tall ? 210 : 56, bot = tall ? H - 330 : H - 56;
    try { const l = await load("logo.webp"), h = tall ? 120 : 92; g.drawImage(l, (W - l.width * h / l.height) / 2, top, l.width * h / l.height, h) } catch {}
    const n = info().name; g.textAlign = "center"; let y = bot;
    g.fillStyle = "#fff"; fit(g, SHORT, "900 %px BS, Impact, sans-serif", W - 150, 84); g.fillText(SHORT, W / 2, y - 6);
    g.fillStyle = "#d3cec3"; g.font = "600 34px AR, sans-serif"; g.fillText(o.kind === "card" ? "Make yours. It's free." : o.kind === "page" || o.kind === "app" ? "Free guide for 88-98 OBS trucks" : "Get yours. It's free.", W / 2, y - 100);
    g.fillStyle = "#cf1f25"; g.fillRect(75, y - 166, W - 150, 8);
    let low = y - 190; if (n) { g.fillStyle = "#ffd23f"; g.font = "700 32px B6, monospace"; g.fillText((o.kind === "card" ? "BY @" : "@") + n.toUpperCase(), W / 2, low - 10); low -= 62 }
    if (o.kind !== "card") { g.fillStyle = "#fff"; if (o.sub2) { g.fillStyle = "#d3cec3"; fit(g, o.sub2, "800 %px AR, sans-serif", W - 130, 42); g.fillText(o.sub2, W / 2, low - 26); low -= 66; g.fillStyle = "#fff" }
      const [L, z] = wrap(g, String(o.big || o.name).toUpperCase(), W - 130, tall ? 128 : 104, tall ? 3 : 2); for (let i = L.length - 1; i >= 0; i--) { g.fillText(L[i], W / 2, low - 30); low -= z * .94 } low -= 34; const kick = o.kick || (o.kind === "badge" ? "BADGE EARNED" : ""); if (kick) { g.fillStyle = "#ffd23f"; g.font = "700 32px B6, monospace"; g.fillText(kick, W / 2, low - 4); low -= 46 } }
    const im = await load(o.img), y0 = top + (tall ? 160 : 118), bw = W - 110, bh = low - y0 - 16, k = Math.min(bw / im.width, bh / im.height), w = im.width * k, h = im.height * k;
    g.drawImage(im, (W - w) / 2, y0 + (bh - h) / 2, w, h);
    return new Promise(ok => c.toBlob(ok, "image/jpeg", .92));
  }
  async function make(o) {
    try { o.img = o.pic ? await o.pic() : "share-truck.webp"; try { await load(o.img) } catch { o.img = o.alt }
      const nm = String(o.name || "obs").replace(/[^\w -]/g, "").trim().replace(/ +/g, "-") || "obs";
      o.tall = new File([await draw(o, 1080, 1920)], nm + "-story.jpg", {type: "image/jpeg"}); o.post = new File([await draw(o, 1080, 1350)], nm + "-post.jpg", {type: "image/jpeg"}); o.prev = URL.createObjectURL(o.post) }
    catch { o.fail = 1 }
    if (P === o) { const f = $("spv"); if (f) f.innerHTML = o.fail ? `<p>The picture didn't come out. You can still send the link.</p>` : `<img src="${o.prev}" alt="The picture you're sharing">`; document.querySelectorAll("#spost [data-need]").forEach(b => { b.disabled = !!o.fail }) }
  }

  /* ---- the words ---- */
  const cap = (o, w) => { const c = info().caps, k = {card: "c", badge: "b", app: "a", page: "p", show: "s", trip: "t", award: "w"}[o.kind] + (w === "brag" ? "b" : "i"); return w === "none" ? "" : String(c[k] || "").replace("{truck}", o.name).replace("{badge}", o.name).replace("{page}", o.name).replace("{show}", o.show || "the show").replace("{award}", o.name).replace("{run}", o.name) };
  function open(o) {
    shut(); P = {...o, w: "invite"}; const d = document.createElement("div"); d.id = "spost"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "sph"); d.tabIndex = -1; const me = info();
    d.innerHTML = `<div class="spb"><button class="spx" data-sp="x" aria-label="Close">×</button><h2 id="sph">${o.made ? "Card's done.<br>Show it off?" : o.kind === "app" ? "Share<br>the guide" : o.kind === "page" ? "Send it to<br>a buddy" : o.kind === "award" ? "Show off<br>the win" : "Share it"}</h2><div id="spv"><p>Making your picture…</p></div>
      <p class="spl">Say something</p><div class="spw" role="group" aria-label="Pick your words"><button data-sp="w" data-w="invite" aria-pressed="true">Invite</button><button data-sp="w" data-w="brag" aria-pressed="false">Brag</button><button data-sp="w" data-w="none" aria-pressed="false">No words</button></div><textarea id="spt" rows="4" maxlength="400" aria-label="Your words. Change them if you want">${esc(cap(P, "invite"))}</textarea>
      <p class="spl">Where's it going?</p>
      <button class="spo" data-sp="txt"><i>TXT</i><span><b>Send to a buddy</b><small>Opens your texts with the link ready</small></span></button>
      <button class="spo" data-sp="fb" data-need disabled><i>FB</i><span><b>Facebook</b><small>${FIRST(o) ? "A post they can tap to get here" : "Your picture. The words and link get copied"}</small></span></button>
      <button class="spo" data-sp="ig" data-need disabled><i>IG</i><span><b>Instagram or TikTok</b><small>Tall picture. Your words get copied</small></span></button>
      <button class="spo" data-sp="more"><i>•••</i><span><b>Somewhere else</b><small>Messenger, email, anything on your phone</small></span></button>
      <p id="sps" role="status"></p>${me.name ? `<p class="spn">Your link carries <b>@${esc(me.name)}</b>, so you get credit when somebody new signs up.</p>` : `<p class="spn"><b>Want credit when somebody signs up?</b> ${me.signed ? `<a href="#cards-name" data-sp="x">Pick a screen name</a>` : `<a href="#signin" data-sp="x">Sign in</a> and pick a screen name`} first.</p>`}<button class="spc" data-sp="x">${o.made ? "Not now" : "Close"}</button></div>`;
    document.body.append(d); document.documentElement.classList.add("spopen"); d.focus({preventScroll: true}); make(P);
  }
  function shut() { const d = $("spost"); if (d) d.remove(); document.documentElement.classList.remove("spopen"); if (P && P.prev) { const u = P.prev; setTimeout(() => URL.revokeObjectURL(u), 4000) } if (P) { P = null; dispatchEvent(new Event("obspostx")) } }
  window.obsPost = open;
  const say = t => { const s = $("sps"); if (s) { s.textContent = t; s.scrollIntoView({block: "nearest"}) } };
  const copy = t => { try { return navigator.clipboard.writeText(t).then(() => true, () => false) } catch { return Promise.resolve(false) } };
  const did = () => { try { window.obsShared() } catch {} };
  const save = f => { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000) };
  // copying and sharing both need the same tap, so nothing waits in between
  async function file(f, words, done) {
    const c = words ? copy(words) : Promise.resolve(false);
    if (navigator.canShare && navigator.canShare({files: [f]})) { try { await navigator.share({files: [f]}); say(words && await c ? done : "Done."); did(); return } catch (e) { if (e && e.name === "AbortError") return } }
    save(f); say((await c ? "Picture saved and your words are copied. " : "Picture saved. ") + "Open the app you want and post it."); did();
  }
  async function go(k) {
    const o = P, w = ($("spt") || {}).value || "", u = link(o), both = (w.trim() ? w.trim() + " " : "") + u; if (!o) return;
    if (k === "txt") { location.href = (/iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform) ? "sms:&body=" : "sms:?body=") + encodeURIComponent(both); if (!PHONE) { await copy(both); say("Copied. Paste it in a text or an email.") } did(); return }
    if (k === "ig") return file(o.tall, w.trim(), "Your words are copied. Paste them in your post. For a story, add a link sticker with guide.obsstepbrothers.com.");
    if (k === "fb") {
      if (!FIRST(o)) return file(o.post, both, "Your words and link are copied. Paste them in your post so people can tap it.");
      const c = w.trim() ? copy(w.trim()) : Promise.resolve(false);
      if (PHONE && navigator.share) { try { await navigator.share({url: u}); say(await c ? "Your words are copied. Paste them in your post." : "Done."); did() } catch (e) { if (e && e.name !== "AbortError") say("That didn't open. Try Somewhere else.") } return }
      window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(u), "_blank", "noopener"); say("Your words are copied. Paste them in your post."); did(); return }
    if (k === "more") { if (navigator.share) { try { await navigator.share({text: w.trim() || undefined, url: u}); did() } catch {} return } say(await copy(both) ? "Copied. Paste it anywhere." : u); did() }
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-sp]"); if (!b) return; const k = b.dataset.sp;
    if (k === "x") { shut(); if (b.tagName !== "A") e.preventDefault(); return }
    if (k === "w") { P.w = b.dataset.w; document.querySelectorAll("#spost .spw button").forEach(x => x.setAttribute("aria-pressed", x === b)); $("spt").value = cap(P, P.w); return }
    go(k);
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && P) shut() });
  addEventListener("hashchange", () => { if (P && !/^#share/.test(location.hash)) shut() });

  /* ---- the bar on the home page and in My garage ---- */
  window.obsPostPage = () => { const p = window.obsPage && window.obsPage(); if (!p) return; const tool = !/^(wiring|parts|guide|brands)/.test(p.k), known = PAGES.has(p.k);
    open({kind: "page", name: p.n, kick: /^parts/.test(p.k) ? "FIND A PART" : tool ? "FREE TOOL" : "FREE GUIDE", page: known ? "s/" + p.k + ".html" : "", hash: known ? "" : "#" + p.k, pic: async () => "share-truck.webp"}) };
  const app = () => open({kind: "app", name: "OBS Builders Guide", page: "", pic: async () => (window.obsMyCard && await window.obsMyCard()) || "share-truck.webp", alt: "share-truck.webp"});
  const bar = () => `<div class="sh-bar"><span class="sh-ic">${ico}</span><span class="sh-t"><b>Share the guide with a buddy</b><small>When they sign up, you both get a badge.</small></span><button class="sh-btn" data-sh="go">Share</button></div>`;
  function place() {
    for (const [id, anchor, where] of [["shhome", "hdoors", "after"], ["shgar", "v-garage", "in"]]) {
      const a = $(anchor); let el = $(id);
      if (!a) { if (el) el.remove(); continue }
      if (!el) { el = document.createElement("div"); el.id = id; el.className = "sh"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "Share the guide"); el.innerHTML = bar();
        if (where === "after") { const ins = $("hinst"); (ins && ins.previousElementSibling === a ? ins : a).after(el) }
        else { const gout = a.querySelector("#gout"); gout ? gout.after(el) : a.append(el) } }
    }
  }
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-postpage]")) { e.preventDefault(); window.obsPostPage(); return }
    const b = e.target.closest && e.target.closest('[data-sh="go"],a[href="#share"]'); if (b) { e.preventDefault(); app() } });
  addEventListener("hashchange", () => setTimeout(place, 90));
  let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(place, 130) }).observe(document.documentElement, {childList: true, subtree: true});
  const css = document.createElement("style");
  css.textContent = `.sh{margin:14px 0 22px!important;background:#faf8f3!important;border:1.5px solid #2a2a2c!important;border-radius:4px!important;box-shadow:0 2px 0 rgba(42,42,44,.45)!important;padding:9px 10px!important;color:#1d1d1f;position:relative}.sh::before,.sh::after{content:none!important;display:none!important}
.sh-bar{display:flex;align-items:center;gap:10px}.sh-ic{flex:none;width:36px;height:36px;border-radius:9px;background:#cf1f25;display:grid;place-items:center}.sh-ic svg{width:20px;height:20px;fill:#fff;stroke:#fff;stroke-width:2;stroke-linecap:round}
.sh-t{flex:1;min-width:0}.sh .sh-t b{display:block;font:700 15px/1.2 AR,system-ui,sans-serif!important;color:#1d1d1f!important;text-transform:none!important;letter-spacing:0!important}.sh .sh-t small{display:block;font:400 12.5px/1.3 AR,system-ui,sans-serif!important;color:#55524c!important;margin-top:2px}
.sh-btn{flex:none;padding:10px 14px;border:0;border-radius:8px;background:#cf1f25;color:#fff;font:800 13px/1 AR,sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}
header .shpg svg{fill:none!important;stroke-linejoin:round;stroke-linecap:round}header .fav.shpg{margin-left:10px}@media(max-width:899px){header .fav.shpg{margin:0;right:58px}}html.spopen{overflow:hidden}#spost{position:fixed;inset:0;z-index:2147483645;background:rgba(5,5,7,.8);overflow-y:auto;-webkit-overflow-scrolling:touch;outline:0;color:#1d1d1f}#spost *{box-sizing:border-box}
.spb{position:relative;max-width:460px;margin:calc(22px + env(safe-area-inset-top)) auto 0;min-height:calc(100% - 22px);background:#f3efe6;border-radius:22px 22px 0 0;padding:22px 18px calc(26px + env(safe-area-inset-bottom))}
#spost h2{font:900 38px/.95 BS,Impact,sans-serif;text-transform:uppercase;margin:0 50px 14px 0;color:#1d1d1f;letter-spacing:0}.spx{position:absolute;right:12px;top:12px;width:46px;height:46px;border:0;background:none;font:400 34px/1 AR,sans-serif;color:#1d1d1f;cursor:pointer}
#spv{display:grid;place-items:center;height:290px;background:#0b0b0d;border-radius:14px;color:#cfcac0;font:400 15px AR,sans-serif;text-align:center;padding:10px}#spv img{height:270px;width:auto;border-radius:8px;display:block}
.spl{font:700 12.5px/1 B6,monospace;letter-spacing:.1em;text-transform:uppercase;margin:20px 0 9px;color:#55524c}.spw{display:flex;gap:8px;margin-bottom:8px}.spw button{flex:1;min-height:44px;border:2px solid #1d1d1f;border-radius:10px;background:#fff;font:800 14.5px AR,sans-serif;color:#1d1d1f;cursor:pointer}.spw [aria-pressed=true]{background:#1d1d1f;color:#fff}
#spt{display:block;width:100%;border:2px solid #1d1d1f;border-radius:10px;background:#fff;color:#1d1d1f;font:400 16px/1.4 AR,sans-serif;padding:11px 12px;resize:vertical;margin:0}
.spo{display:flex;align-items:center;gap:13px;width:100%;text-align:left;background:#fff;border:2.5px solid #1d1d1f;border-radius:14px;box-shadow:3px 3px 0 #1d1d1f;padding:11px 13px;margin:0 0 10px;color:#1d1d1f;cursor:pointer}.spo:disabled{opacity:.45}.spo i{flex:none;width:46px;height:46px;border-radius:11px;background:#cf1f25;color:#fff;display:grid;place-items:center;font:900 19px BS,Impact,sans-serif}.spo b{display:block;font:800 16.5px/1.25 AR,sans-serif}.spo small{display:block;font:400 13.5px/1.35 AR,sans-serif;color:#6a665e}
#sps{font:700 15px/1.4 AR,sans-serif;color:#1b6b36;margin:12px 0;min-height:0}#sps:empty{display:none}.spn{font:400 14px/1.45 AR,sans-serif;color:#55524c;margin:14px 0}.spn a{color:#b0151b;font-weight:700}.spc{display:block;width:100%;min-height:50px;border:0;background:none;font:700 16px AR,sans-serif;color:#1d1d1f;text-decoration:underline;cursor:pointer}
#spost :focus-visible{outline:3px solid #cf1f25;outline-offset:2px}`;
  document.head.append(css);
  setTimeout(place, 600);
})();
