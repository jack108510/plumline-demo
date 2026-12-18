/* Side panel — full-height left dock with a pill launcher.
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
  };
  const css = `
.rsp,.rsp *{box-sizing:border-box}
.rsp{--a:${cfg.accent};--w:${cfg.width}px;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#151515}
.rsp-pill{position:fixed;left:20px;bottom:22px;z-index:2147482990;height:50px;padding:0 22px 0 8px;border:0;border-radius:999px;background:#141414;color:#fff;display:flex;align-items:center;gap:11px;font:inherit;font-weight:700;font-size:15px;cursor:pointer;box-shadow:0 14px 40px rgba(20,20,20,.3);transition:transform .18s,box-shadow .18s,opacity .2s}
.rsp-pill:hover{transform:translateY(-2px);box-shadow:0 18px 48px rgba(20,20,20,.38)}
.rsp-pill:focus-visible,.rsp button:focus-visible{outline:3px solid color-mix(in srgb,var(--a) 60%,#fff);outline-offset:2px}
.rsp-pill i{display:grid!important;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--a);display:block}
.rsp.open .rsp-pill{opacity:0;pointer-events:none;transform:translateX(-20px)}
.rsp-panel{position:fixed;top:0;left:0;bottom:0;width:var(--w);z-index:2147483000;background:#fffaf4;border-right:1px solid rgba(20,20,20,.12);box-shadow:12px 0 50px rgba(20,20,20,.14);display:grid;grid-template-rows:auto 1fr auto;transform:translateX(-102%);visibility:hidden;box-shadow:none;transition:transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s .28s}
.rsp.open .rsp-panel{transform:none;visibility:visible;box-shadow:12px 0 50px rgba(20,20,20,.14);transition:transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s}
.rsp-head{background:#141414;color:#fff;padding:18px 18px 16px;display:flex;align-items:center;gap:12px;position:relative}
.rsp-head:after{content:"";position:absolute;left:18px;right:18px;bottom:0;height:1px;background:linear-gradient(90deg,var(--a),transparent)}
.rsp-orb{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;flex:none;background:var(--a);}
.rsp-head h3{margin:0;font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.rsp-head p{margin:3px 0 0;font-size:12.5px;color:#cfcfcf}
.rsp-x{margin-left:auto;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font-size:20px;line-height:1;cursor:pointer}
.rsp-x:hover{background:rgba(255,255,255,.14)}
.rsp-log{overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px}
.rsp-m{max-width:88%;padding:11px 13px;border-radius:18px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}
.rsp-m.bot{background:#fff;border:1px solid rgba(20,20,20,.1);border-top-left-radius:6px;box-shadow:0 6px 18px rgba(20,20,20,.04)}
.rsp-m.user{align-self:flex-end;background:var(--a);color:#fff;font-weight:600;border-bottom-right-radius:6px}
.rsp-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}
.rsp-chips button{border:1px solid rgba(20,20,20,.14);background:#fff;border-radius:999px;padding:8px 13px;font:inherit;font-size:13px;font-weight:600;color:#333;cursor:pointer}
.rsp-chips button:hover{border-color:var(--a);color:var(--a)}
.rsp-form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid rgba(20,20,20,.08)}
.rsp-in{flex:1;min-width:0;height:46px;border-radius:999px;border:1px solid rgba(20,20,20,.15);padding:0 16px;font:inherit;font-size:14.5px;outline:none;background:#fff}
.rsp-in:focus{border-color:var(--a);box-shadow:0 0 0 4px color-mix(in srgb,var(--a) 14%,transparent)}
.rsp-send{width:46px;height:46px;border:0;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}
.rsp-send svg{width:18px;height:18px}
body.sp-push{transition:margin-left .28s cubic-bezier(.2,.8,.2,1)}
body.sp-push.sp-open{margin-left:${cfg.width}px}
@media(max-width:760px){.rsp-panel{width:100vw}body.sp-push.sp-open{margin-left:0}}
@media(prefers-reduced-motion:reduce){.rsp-panel,body.sp-push{transition:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const root = document.createElement("div"); root.className = "rsp";
  root.innerHTML = `
  <button class="rsp-pill" type="button" aria-label="Open ${cfg.title}" aria-expanded="false"><i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></i>${cfg.pill}</button>
  <aside class="rsp-panel" role="complementary" aria-label="${cfg.title} assistant" aria-hidden="true">
    <div class="rsp-head"><div class="rsp-orb"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></div><div><h3>${cfg.title}</h3><p>Here to help</p></div><button class="rsp-x" type="button" aria-label="Close ${cfg.title}">×</button></div>
    <div class="rsp-log" aria-live="polite"></div>
    <form class="rsp-form"><input class="rsp-in" placeholder="${cfg.placeholder}" aria-label="Message ${cfg.title}" autocomplete="off"><button class="rsp-send" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
  </aside>`;
  document.body.appendChild(root);
  if (cfg.push) document.body.classList.add("sp-push");

  const $ = q => root.querySelector(q);
  const pill = $(".rsp-pill"), panel = $(".rsp-panel"), log = $(".rsp-log"), input = $(".rsp-in");
  function setOpen(o) {
    root.classList.toggle("open", o); document.body.classList.toggle("sp-open", o);
    panel.setAttribute("aria-hidden", String(!o)); pill.setAttribute("aria-expanded", String(o));
    try { sessionStorage.setItem("sp-open", o ? "1" : "0"); } catch (e) {}
    if (o) setTimeout(() => input.focus(), 300); else pill.focus({ preventScroll: true });
  }
  pill.onclick = () => setOpen(true);
  $(".rsp-x").onclick = () => setOpen(false);
  addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("open")) setOpen(false); });

  function add(role, text) {
    const m = document.createElement("div"); m.className = "rsp-m " + role; m.textContent = text;
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  add("bot", cfg.greeting);
  const chips = document.createElement("div"); chips.className = "rsp-chips";
  ["What can you help with?", "Where do I start?"].forEach(t => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = () => { chips.remove(); send(t); }; chips.appendChild(b); });
  log.appendChild(chips);

  let chatId = null;
  async function api(path, body) {
    const r = await fetch(cfg.api + path, { method: "POST", headers: { "Content-Type": "application/json", "bypass-tunnel-reminder": "1" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "Request failed");
    return j;
  }
  async function send(text) {
    add("user", text);
    const wait = add("bot", "Thinking…");
    try {
      if (!chatId) chatId = (await api("/api/chat/start", { page: location.href, businessName: document.title })).chatId;
      const j = await api("/api/chat/message", { chatId, content: text, businessName: document.title });
      wait.textContent = j.reply || "I can help with that.";
    } catch (e) { wait.textContent = "Sorry, I couldn't connect just now. Please try again in a moment."; console.error("[side-panel]", e); }
    log.scrollTop = log.scrollHeight;
  }
  $(".rsp-form").onsubmit = e => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ""; chips.remove(); send(t); };
  try { if (sessionStorage.getItem("sp-open") === "1") setOpen(true); } catch (e) {}
  window.SidePanel = { open: () => setOpen(true), close: () => setOpen(false) };
})();
