/* Side panel — full-height dock (data-side="left|right", default right) with a pill launcher.
   Usage: <script src="side-panel.js" data-title="Assistant" data-accent="#2f3bd4"></script> */
(function () {
  const s = document.currentScript, d = s ? s.dataset : {};
  const cfg = {
    api: d.apiBase || "https://wildrose-widget.wildeautomations.com",
    title: d.title || "Assistant",
    accent: d.accent || "#2f3bd4",
    width: parseInt(d.width || "400", 10),
    greeting: d.greeting || "Hi! Ask me where to find something or how to get something done on this page.",
    placeholder: d.placeholder || "Ask a question…",
    pill: d.pill || "Ask for help",
    push: d.push !== "false",
    side: d.side === "left" ? "left" : "right",
  };
  const css = `
.sp,.sp *{box-sizing:border-box;border-radius:0!important}
.sp{--a:${cfg.accent};--w:${cfg.width}px;--line:#d9d9d9;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#111}
.sp-pill{position:fixed;${cfg.side}:20px;bottom:22px;z-index:2147482990;height:46px;padding:0 20px 0 12px;border:1px solid #111;background:#fff;color:#111;display:flex;align-items:center;gap:10px;font:inherit;font-weight:600;font-size:14.5px;cursor:pointer;box-shadow:4px 4px 0 #111;transition:transform .15s,box-shadow .15s,opacity .2s;animation:spNudge 6s ease-in-out 3s infinite}
.sp-pill:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 #111;animation:none}
.sp-pill:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}
@keyframes spNudge{0%,92%,100%{transform:none}95%{transform:translateY(-4px)}97.5%{transform:none}99%{transform:translateY(-2px)}}
.sp-pill:focus-visible,.sp button:focus-visible{outline:2px solid #111;outline-offset:2px}
.sp-pill svg{display:block}
.sp.open .sp-pill{opacity:0;pointer-events:none;transform:translateX(${cfg.side==="left"?"-20px":"20px"})}
.sp-panel{position:fixed;top:0;${cfg.side}:0;bottom:0;width:var(--w);z-index:2147483000;background:#fff;border-${cfg.side==="left"?"right":"left"}:1px solid var(--line);display:grid;grid-template-rows:auto 1fr auto;transform:translateX(${cfg.side==="left"?"-102%":"102%"});visibility:hidden;transition:transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s .28s}
.sp.open .sp-panel{transform:none;visibility:visible;box-shadow:${cfg.side==="left"?"":"-"}2px 0 0 rgba(0,0,0,.02),${cfg.side==="left"?"":"-"}24px 0 60px rgba(0,0,0,.10);transition:transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s}
.sp-head{background:#fff;color:#111;padding:18px;display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--line)}
.sp-orb{width:36px;height:36px;flex:none;border:1px solid #111;display:grid;place-items:center;color:#111}
.sp-head h3{margin:0;font-size:17px;font-weight:700;letter-spacing:-.01em;line-height:1.1}
.sp-head p{margin:3px 0 0;font-size:12.5px;color:#666;display:flex;align-items:center;gap:6px}
.sp-head p:before{content:"";width:7px;height:7px;background:#16a34a;animation:spPulse 2s ease-in-out infinite}
@keyframes spPulse{0%,100%{box-shadow:0 0 0 0 rgba(22,163,74,.5)}50%{box-shadow:0 0 0 5px rgba(22,163,74,0)}}
.sp-head{box-shadow:0 6px 18px rgba(0,0,0,.04);position:relative;z-index:1}
.sp-x{margin-left:auto;width:34px;height:34px;border:1px solid var(--line);background:#fff;color:#111;font-size:20px;line-height:1;cursor:pointer}
.sp-x{transition:transform .2s,border-color .15s}.sp-x:hover{border-color:#111;transform:rotate(90deg)}
.sp-log{overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px}
.sp-m{max-width:88%;padding:11px 13px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}
.sp-m{animation:spIn .32s cubic-bezier(.2,.8,.2,1) both}
@keyframes spIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.sp-m.bot{background:#fff;border:1px solid var(--line);box-shadow:3px 3px 0 rgba(0,0,0,.06)}
.sp-m.user{align-self:flex-end;background:#111;color:#fff;border:1px solid #111;box-shadow:3px 3px 0 rgba(0,0,0,.18);animation-name:spInR}
@keyframes spInR{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}
.sp-m.typing{display:flex;gap:5px;align-items:center;padding:15px 14px}
.sp-m.typing i{width:7px;height:7px;background:#111;animation:spDot 1s ease-in-out infinite}
.sp-m.typing i:nth-child(2){animation-delay:.15s}.sp-m.typing i:nth-child(3){animation-delay:.3s}
@keyframes spDot{0%,60%,100%{transform:translateY(0);opacity:.25}30%{transform:translateY(-5px);opacity:1}}
.sp-log{scrollbar-width:thin;scrollbar-color:#ccc transparent}
.sp-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}
.sp-chips button{animation:spIn .35s cubic-bezier(.2,.8,.2,1) both;transition:transform .15s,box-shadow .15s,border-color .15s;border:1px solid var(--line);background:#fff;padding:8px 12px;font:inherit;font-size:13px;font-weight:500;color:#111;cursor:pointer}
.sp-chips button:hover{border-color:#111;transform:translate(-1px,-1px);box-shadow:3px 3px 0 #111}
.sp-form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid var(--line)}
.sp-in{flex:1;min-width:0;height:44px;border:1px solid var(--line);padding:0 14px;font:inherit;font-size:14.5px;outline:none;background:#fff;color:#111}
.sp-in{transition:box-shadow .15s,border-color .15s}.sp-in:focus{border-color:#111;box-shadow:3px 3px 0 #111}
.sp-send{width:44px;height:44px;border:1px solid #111;background:#111;color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}
.sp-send{transition:transform .15s,background .15s,color .15s}.sp-send:hover{background:#fff;color:#111}.sp-send:active{transform:scale(.92)}.sp-send:hover svg{transform:translateX(2px)}.sp-send svg{transition:transform .15s}
.sp-send svg{width:18px;height:18px}
body.sp-push{transition:margin-${cfg.side} .28s cubic-bezier(.2,.8,.2,1)}
body.sp-push.sp-open{margin-${cfg.side}:${cfg.width}px}
@media(max-width:760px){.sp-panel{width:100vw}body.sp-push.sp-open{margin-${cfg.side}:0}}
@media(prefers-reduced-motion:reduce){.sp *,.sp-panel,body.sp-push{transition:none!important;animation:none!important}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const root = document.createElement("div"); root.className = "sp";
  root.innerHTML = `
  <button class="sp-pill" type="button" aria-label="Open ${cfg.title}" aria-expanded="false"><span style="display:grid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></span>${cfg.pill}</button>
  <aside class="sp-panel" role="complementary" aria-label="${cfg.title} assistant" aria-hidden="true">
    <div class="sp-head"><div class="sp-orb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></div><div><h3>${cfg.title}</h3><p>Here to help</p></div><button class="sp-x" type="button" aria-label="Close ${cfg.title}">×</button></div>
    <div class="sp-log" aria-live="polite"></div>
    <form class="sp-form"><input class="sp-in" placeholder="${cfg.placeholder}" aria-label="Message ${cfg.title}" autocomplete="off"><button class="sp-send" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
  </aside>`;
  document.body.appendChild(root);
  if (cfg.push) document.body.classList.add("sp-push");

  const $ = q => root.querySelector(q);
  const pill = $(".sp-pill"), panel = $(".sp-panel"), log = $(".sp-log"), input = $(".sp-in");
  function setOpen(o) {
    root.classList.toggle("open", o); document.body.classList.toggle("sp-open", o);
    panel.setAttribute("aria-hidden", String(!o)); pill.setAttribute("aria-expanded", String(o));
    try { sessionStorage.setItem("sp-open", o ? "1" : "0"); } catch (e) {}
    if (o) setTimeout(() => input.focus(), 300); else pill.focus({ preventScroll: true });
  }
  pill.onclick = () => setOpen(true);
  $(".sp-x").onclick = () => setOpen(false);
  addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("open")) setOpen(false); });

  function add(role, text) {
    const m = document.createElement("div"); m.className = "sp-m " + role; m.textContent = text;
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  add("bot", cfg.greeting);
  const chips = document.createElement("div"); chips.className = "sp-chips";
  ["What can you help with?", "Where do I start?"].forEach((t, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.style.animationDelay = (0.25 + i * 0.1) + "s"; b.onclick = () => { chips.remove(); send(t); }; chips.appendChild(b); });
  log.appendChild(chips);

  let chatId = null;
  async function api(path, body) {
    const r = await fetch(cfg.api + path, { method: "POST", headers: { "Content-Type": "application/json", "bypass-tunnel-reminder": "1" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "Request failed");
    return j;
  }
  function reveal(el, text) {
    el.classList.remove("typing"); el.textContent = "";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return Promise.resolve(); }
    const words = text.split(/(\s+)/); let i = 0;
    return new Promise(res => { (function step() { el.textContent += words[i++] || ""; log.scrollTop = log.scrollHeight; i < words.length ? setTimeout(step, 22) : res(); })(); });
  }
  async function send(text) {
    add("user", text);
    const wait = add("bot", ""); wait.classList.add("typing"); wait.innerHTML = "<i></i><i></i><i></i>";
    try {
      if (!chatId) chatId = (await api("/api/chat/start", { page: location.href, businessName: document.title })).chatId;
      const j = await api("/api/chat/message", { chatId, content: text, businessName: document.title });
      await reveal(wait, j.reply || "I can help with that.");
    } catch (e) { wait.classList.remove("typing"); wait.textContent = "Sorry, I couldn't connect just now. Please try again in a moment."; console.error("[side-panel]", e); }
    log.scrollTop = log.scrollHeight;
  }
  $(".sp-form").onsubmit = e => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ""; chips.remove(); send(t); };
  try { if (sessionStorage.getItem("sp-open") === "1") setOpen(true); } catch (e) {}
  window.SidePanel = { open: () => setOpen(true), close: () => setOpen(false) };
})();
