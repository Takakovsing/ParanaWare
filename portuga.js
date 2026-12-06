(() => {
  "use strict";

  ["PORTUGA_HUB","PORTUGA_HUB_STYLE","PORTUGA_MODULE","PORTUGA_MODULE_STYLE","PORTUGA_TOGGLE"].forEach(id => {
    document.getElementById(id)?.remove();
  });

  const $ = id => document.getElementById(id);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const ICONE = "https://media.tenor.com/m11vauEEbcUAAAAM/meow-neko-arc.gif";
  const API_URL = "https://openrouter.ai/api/v1/chat/completions";

  const store = {
    get: (k, d="") => { try { return localStorage.getItem("pgh."+k) ?? d; } catch { return d; } },
    set: (k, v)    => { try { localStorage.setItem("pgh."+k, v); } catch {} },
    del: (k)       => { try { localStorage.removeItem("pgh."+k); } catch {} }
  };
  let apiKey = store.get("apikey", "");

  // ===================== CSS =====================
  const style = document.createElement("style");
  style.id = "PORTUGA_HUB_STYLE";
  style.textContent = `
    #PORTUGA_HUB, #PORTUGA_MODULE {
      box-sizing: border-box; font-family: Arial, sans-serif; color: #fff;
    }
    #PORTUGA_HUB *, #PORTUGA_MODULE * { box-sizing: border-box; }

    /* ===== CONTAINER BASE (HUB + MÓDULOS) ===== */
    #PORTUGA_HUB, #PORTUGA_MODULE {
      position: fixed;
      z-index: 2147483646;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      border: 1px solid #ffffff35;
      background: rgba(18, 18, 23, .70);
      backdrop-filter: blur(25px) saturate(160%);
      -webkit-backdrop-filter: blur(25px) saturate(160%);
      box-shadow: 0 20px 70px #000a, inset 0 1px 1px #ffffff30;
      isolation: isolate;
      overflow: hidden;
      transition: opacity .25s, transform .25s, visibility .25s;
    }

    #PORTUGA_HUB {
      width: min(390px, calc(100vw - 24px));
      padding: 22px;
      border-radius: 23px;
    }

    #PORTUGA_MODULE {
      width: min(355px, calc(100vw - 22px));
      max-height: calc(100dvh - 30px);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 17px;
      border-radius: 21px;
      scrollbar-width: thin;
      scrollbar-color: #555 transparent;
    }
    #PORTUGA_MODULE::-webkit-scrollbar { width: 6px; }
    #PORTUGA_MODULE::-webkit-scrollbar-thumb { background: #555; border-radius: 3px; }

    /* ===== CONIC GRADIENT GIRANDO (igual nos dois) ===== */
    #PORTUGA_HUB::before, #PORTUGA_MODULE::before {
      content: "";
      position: absolute;
      inset: -100%;
      z-index: -1;
      pointer-events: none;
      background: conic-gradient(
        from 0deg,
        transparent, #ffffff12, transparent, #ffffff20, transparent
      );
      animation: pghLiquid 12s linear infinite;
    }
    @keyframes pghLiquid { to { transform: rotate(360deg); } }

    /* ===== BRILHO PASSANDO (só nos módulos, igual você tinha) ===== */
    #PORTUGA_MODULE::after {
      content: "";
      position: absolute;
      top: 0; left: -100%;
      width: 60%; height: 100%;
      pointer-events: none;
      background: linear-gradient(100deg, transparent, #ffffff0b, transparent);
      animation: pghShine 6s ease-in-out infinite;
      z-index: 0;
    }
    @keyframes pghShine {
      0%, 30% { left: -100%; }
      70%, 100% { left: 150%; }
    }

    /* ===== BLOBS COLORIDOS (nos dois) ===== */
    .pghBlob {
      position: absolute;
      z-index: -1;
      width: 170px;
      height: 170px;
      border-radius: 50%;
      filter: blur(45px);
      opacity: .23;
      pointer-events: none;
      animation: pghFloat 7s ease-in-out infinite alternate;
    }
    .pghBlob.one {
      background: #a5a5ff;
      top: -90px;
      left: -70px;
    }
    .pghBlob.two {
      background: #6b9cff;
      right: -80px;
      bottom: -100px;
      animation-delay: -3s;
    }
    @keyframes pghFloat {
      from { transform: translate(0, 0) scale(.9); }
      to   { transform: translate(35px, 25px) scale(1.25); }
    }

    /* Blobs específicos dos módulos (cores diferentes por módulo) */
    #PORTUGA_MODULE[data-mod="redacao"] .pghBlob.one { background: #a5ffb0; }
    #PORTUGA_MODULE[data-mod="redacao"] .pghBlob.two { background: #6bff9c; }
    #PORTUGA_MODULE[data-mod="leia"]    .pghBlob.one { background: #ffe5a5; }
    #PORTUGA_MODULE[data-mod="leia"]    .pghBlob.two { background: #ffcb6b; }
    #PORTUGA_MODULE[data-mod="quizizz"] .pghBlob.one { background: #a5d0ff; }
    #PORTUGA_MODULE[data-mod="quizizz"] .pghBlob.two { background: #6bb4ff; }

    /* ===== MINIMIZADO ===== */
    #PORTUGA_HUB.pghMini, #PORTUGA_MODULE.pghMini {
      opacity: 0; visibility: hidden; pointer-events: none;
      transform: translate(-50%, -50%) scale(.82);
    }

    /* ===== HEADER / BRAND ===== */
    .pghHeader { text-align: center; margin-bottom: 23px; }
    .pghBrand { font-size: 23px; font-weight: 900; letter-spacing: 3px; }
    .pghSubtitle { color: #aaaab7; font-size: 11px; margin-top: 7px; letter-spacing: 1.5px; }

    .pghModuleHeader {
      display: flex; align-items: center; justify-content: space-between;
      gap: 10px; margin-bottom: 13px;
      cursor: grab; touch-action: none;
      position: relative; z-index: 1;
    }
    .pghModuleHeader:active { cursor: grabbing; }
    .pghModuleTitle { font-size: 17px; font-weight: 900; letter-spacing: 1.2px; }
    .pghClose {
      width: 29px; height: 29px;
      border: 1px solid #ffffff25; border-radius: 9px;
      background: #ffffff10; color: white;
      font-size: 17px; cursor: pointer;
      transition: background .15s;
    }
    .pghClose:hover { background: #ffffff22; }
    .pghLine {
      height: 1px; margin-bottom: 14px;
      background: linear-gradient(90deg, transparent, #ffffff55, transparent);
      position: relative; z-index: 1;
    }

    /* ===== GRID DO HUB ===== */
    .pghGrid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }
    .pghTile {
      aspect-ratio: 1 / 1; min-width: 0;
      border: 1px solid #ffffff30; border-radius: 15px;
      background: linear-gradient(145deg, #ffffff20, #ffffff06);
      color: #fff;
      display: flex; flex-direction: column;
      justify-content: center; align-items: center;
      gap: 12px;
      cursor: pointer; transition: .2s ease;
      -webkit-tap-highlight-color: transparent;
      box-shadow: inset 0 1px 1px #ffffff20;
    }
    .pghTile:active {
      transform: scale(.94);
      background: #ffffff30;
    }
    .pghIcon {
      width: 39px; height: 39px;
      display: grid; place-items: center;
      border: 1px solid #ffffff35; border-radius: 12px;
      background: #ffffff12; font-size: 20px;
    }
    .pghName {
      font-size: 10px; font-weight: 800;
      text-align: center; letter-spacing: .2px;
    }
    .pghFooter {
      text-align: center; color: #777783;
      font-size: 10px; margin-top: 19px; letter-spacing: 1px;
    }

    /* ===== CONTEÚDO DOS MÓDULOS ===== */
    .pghLabel {
      display: block; color: #aaaab5;
      font-size: 9px; font-weight: bold;
      letter-spacing: 1.2px; margin: 13px 0 7px;
      position: relative; z-index: 1;
    }

    .pghButton {
      width: 100%; min-height: 39px; margin-top: 8px; padding: 10px;
      border: 1px solid #ffffff24; border-radius: 10px;
      background: linear-gradient(135deg, #ffffff1c, #ffffff08);
      color: #eee;
      font-size: 11px; font-weight: bold; letter-spacing: .5px;
      cursor: pointer; transition: .15s;
      position: relative; z-index: 1;
    }
    .pghButton:hover { background: #ffffff24; }
    .pghButton:active { transform: scale(.98); }
    .pghButton.primary {
      background: linear-gradient(110deg, #fff, #c7c7d0);
      color: #111;
    }
    .pghButton:disabled {
      opacity: .55; cursor: wait;
    }

    .pghInput, .pghArea {
      display: block; width: 100%; padding: 10px;
      border: 1px solid #ffffff20; border-radius: 9px;
      background: #0005; color: #eee;
      font: 11px Arial, sans-serif;
      resize: vertical;
      outline: none;
      position: relative; z-index: 1;
    }
    .pghInput:focus, .pghArea:focus { border-color: #ffffff60; }
    .pghArea { min-height: 65px; }

    .pghRow {
      display: flex; align-items: center; gap: 9px;
      padding: 10px; margin-top: 7px;
      border: 1px solid #ffffff1c; border-radius: 9px;
      background: #ffffff09; color: #ddd;
      font-size: 11px; font-weight: bold;
      cursor: pointer; user-select: none;
      position: relative; z-index: 1;
    }
    .pghRow.on {
      border-color: #39ff7850;
      background: #39ff7810;
      color: #c8ffdc;
    }
    .pghCheck { accent-color: white; cursor: pointer; }

    .pghStatus {
      margin-top: 11px; padding: 9px;
      border: 1px solid #ffffff15; border-radius: 9px;
      background: #ffffff08; color: #a5a5af;
      text-align: center; font-size: 10px;
      position: relative; z-index: 1;
    }
    .pghResult {
      min-height: 75px; padding: 10px;
      border: 1px solid #ffffff18; border-radius: 9px;
      background: #0004; color: #aaa;
      font-size: 11px; line-height: 1.5;
      white-space: pre-wrap; overflow-wrap: anywhere;
      position: relative; z-index: 1;
    }
    .pghImage {
      padding: 15px;
      border: 1px dashed #ffffff35; border-radius: 10px;
      background: #ffffff08; text-align: center;
      color: #aaa; font-size: 11px;
      cursor: pointer;
      position: relative; z-index: 1;
      transition: background .15s;
    }
    .pghImage:hover { background: #ffffff12; }
    .pghImgPreview {
      display: flex; gap: 10px; align-items: center;
      padding: 8px; margin-top: 8px;
      border: 1px solid #ffffff18; border-radius: 10px;
      background: #ffffff08;
      position: relative; z-index: 1;
    }
    .pghImgPreview img {
      width: 50px; height: 50px;
      object-fit: cover; border-radius: 8px;
      border: 1px solid #ffffff20;
    }
    .pghImgInfo { flex: 1; min-width: 0; }
    .pghImgName {
      color: #ccc; font-size: 10px;
      word-break: break-all; margin-bottom: 5px;
    }
    .pghImgRemove {
      padding: 5px 8px;
      border: 1px solid #ff454540; border-radius: 7px;
      background: #ff454510; color: #ffb0b0;
      font-size: 9px; font-weight: bold; cursor: pointer;
    }

    /* ===== TOGGLE FLUTUANTE ===== */
    #PORTUGA_TOGGLE {
      position: fixed;
      right: 20px;
      bottom: max(25px, env(safe-area-inset-bottom));
      width: 62px; height: 62px;
      padding: 4px;
      border: 1px solid #000; border-radius: 50%;
      background: #050505;
      z-index: 2147483647;
      cursor: grab;
      display: flex; align-items: center; justify-content: center;
      isolation: isolate;
      touch-action: none;
      box-shadow: 0 5px 20px #000b;
      user-select: none; -webkit-user-select: none;
      transition: transform .18s cubic-bezier(.2,.8,.2,1), filter .18s ease;
    }
    #PORTUGA_TOGGLE:before {
      content: "";
      position: absolute; inset: -4px;
      border-radius: 50%;
      background: conic-gradient(
        from 0deg,
        #101010 0deg, #44444a 45deg, #bdbdc8 90deg, #fff 135deg,
        #65656d 180deg, #171717 225deg, #aaaab4 270deg, #353535 315deg, #101010 360deg
      );
      animation: pghRingSpin 2.2s linear infinite;
      z-index: -1; pointer-events: none;
    }
    #PORTUGA_TOGGLE:after {
      content: "";
      position: absolute; inset: 0;
      border: 1px solid #000; border-radius: 50%;
      pointer-events: none; z-index: 3;
    }
    #PORTUGA_TOGGLE img {
      position: relative; z-index: 1;
      width: 100%; height: 100%;
      display: block; object-fit: cover;
      border-radius: 50%; pointer-events: none;
    }
    @keyframes pghRingSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    #PORTUGA_TOGGLE.pghPressed {
      transform: scale(.88);
      filter: brightness(1.5);
      box-shadow: 0 0 12px #fff, 0 0 28px #ffffff70, 0 8px 25px #000b;
    }
    #PORTUGA_TOGGLE.pghReleased { transform: scale(1.06); }
    #PORTUGA_TOGGLE.pghAura { animation: pghAura 3s ease-in-out infinite; }
    @keyframes pghAura {
      0%,100% { box-shadow: 0 0 7px #ffffff18, 0 8px 25px #000b; }
      50%     { box-shadow: 0 0 18px #ffffff50, 0 0 30px #ffffff16, 0 8px 25px #000b; }
    }

    /* ===== MOBILE / ACESSIBILIDADE ===== */
    @media (max-width: 350px) {
      #PORTUGA_HUB { padding: 15px; }
      .pghGrid { gap: 7px; }
      .pghName { font-size: 9px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  // ===================== TOGGLE FLUTUANTE =====================
  const toggle = document.createElement("button");
  toggle.id = "PORTUGA_TOGGLE";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Minimizar/Maximizar Portuga");
  toggle.innerHTML = `<img src="${ICONE}" alt="">`;
  toggle.classList.add("pghAura");
  document.body.appendChild(toggle);

  let hubMinimized = false;

  function setHubMinimized(v) {
    hubMinimized = v;
    const alvo = $("PORTUGA_HUB") || $("PORTUGA_MODULE");
    if (alvo) alvo.classList.toggle("pghMini", v);
  }

  let iconDrag = null, iconMoved = false;
  toggle.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    const r = toggle.getBoundingClientRect();
    iconDrag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top };
    iconMoved = false;
    toggle.classList.add("pghPressed");
    toggle.classList.remove("pghReleased");
    try { toggle.setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
  });

  toggle.addEventListener("pointermove", e => {
    if (!iconDrag || e.pointerId !== iconDrag.id) return;
    const dx = e.clientX - iconDrag.sx, dy = e.clientY - iconDrag.sy;
    if (Math.abs(dx) > 7 || Math.abs(dy) > 7) iconMoved = true;
    if (!iconMoved) return;
    const x = Math.max(0, Math.min(innerWidth - toggle.offsetWidth, e.clientX - iconDrag.ox));
    const y = Math.max(0, Math.min(innerHeight - toggle.offsetHeight, e.clientY - iconDrag.oy));
    toggle.style.left = x + "px";
    toggle.style.top = y + "px";
    toggle.style.right = "auto";
    toggle.style.bottom = "auto";
  });

  function finishIconPointer(e) {
    if (!iconDrag || e.pointerId !== iconDrag.id) return;
    const dragged = iconMoved;
    iconDrag = null; iconMoved = false;
    toggle.classList.remove("pghPressed");
    toggle.classList.add("pghReleased");
    requestAnimationFrame(() => requestAnimationFrame(() => toggle.classList.remove("pghReleased")));
    if (!dragged) setHubMinimized(!hubMinimized);
  }
  toggle.addEventListener("pointerup", finishIconPointer);
  toggle.addEventListener("pointercancel", () => {
    iconDrag = null; iconMoved = false;
    toggle.classList.remove("pghPressed", "pghReleased");
  });
  toggle.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); });

  // ===================== NOTIFY =====================
  function notify(msg, ms = 2200) {
    let el = document.querySelector(".pghNotify");
    if (!el) {
      el = document.createElement("div");
      el.className = "pghNotify";
      Object.assign(el.style, {
        position: "fixed", top: "22px", left: "50%",
        transform: "translateX(-50%) translateY(-18px)",
        background: "rgba(18,18,21,.97)", color: "#fff",
        padding: "10px 18px", border: "1px solid #ffffff30",
        borderRadius: "11px", fontFamily: "Arial, sans-serif",
        fontWeight: "bold", fontSize: "13px",
        zIndex: "2147483647", opacity: "0",
        transition: "opacity .3s, transform .35s",
        boxShadow: "0 8px 25px #0008", pointerEvents: "none",
        maxWidth: "85vw", textAlign: "center"
      });
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = "1";
    el.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateX(-50%) translateY(-18px)";
    }, ms);
  }

  // ===================== UTILITÁRIOS =====================
  function pedirApiKey() {
    const v = prompt("Cole sua chave da OpenRouter (sk-or-v1-...):", apiKey);
    if (v && v.trim()) {
      apiKey = v.trim();
      store.set("apikey", apiKey);
      notify("API Key salva.");
    }
  }

  function lerPagina() {
    const clone = document.body.cloneNode(true);
    ["#PORTUGA_HUB","#PORTUGA_MODULE","#PORTUGA_TOGGLE",".pghNotify","script","style","noscript","svg","iframe"]
      .forEach(sel => clone.querySelectorAll(sel).forEach(el => el.remove()));
    return (clone.innerText || "").replace(/\n{3,}/g, "\n\n").trim().slice(0, 30000);
  }

  function acharCampo() {
    const sels = [
      'textarea[name*="redac" i]','textarea[placeholder*="redac" i]',
      'textarea[placeholder*="digite" i]','textarea[placeholder*="escreva" i]',
      'textarea[aria-label*="redac" i]'
    ];
    for (const s of sels) { try { const el = document.querySelector(s); if (el && el.offsetParent) return el; } catch {} }
    return [...document.querySelectorAll("textarea")].find(el => el.offsetParent) || null;
  }

  function aplicarTexto(campo, texto) {
    const setter = Object.getOwnPropertyDescriptor(
      campo.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, "value"
    )?.set;
    if (setter) setter.call(campo, texto); else campo.value = texto;
    campo.dispatchEvent(new Event("input", { bubbles: true }));
    campo.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const MAX = 1280;
          let w = img.naturalWidth, h = img.naturalHeight;
          const s = Math.min(1, MAX / Math.max(w, h));
          w = Math.round(w * s); h = Math.round(h * s);
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          c.getContext("2d").drawImage(img, 0, 0, w, h);
          const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
          resolve({ dataUrl: c.toDataURL(mime, 0.82), mime });
        };
        img.onerror = () => reject(new Error("Imagem inválida"));
        img.src = r.result;
      };
      r.onerror = () => reject(new Error("Falha ao ler arquivo"));
      r.readAsDataURL(file);
    });
  }

  // ===================== MÓDULO 1 — REDAÇÃOWARE =====================
  function abrirRedacao(panel) {
    const niveis = ["baixo","medio","alto"];
    const nomes  = { baixo:"BAIXO", medio:"MÉDIO", alto:"ALTO" };
    let nivel = store.get("nivel", "medio");

    panel.insertAdjacentHTML("beforeend", `
      <span class="pghLabel">CONFIGURAÇÕES</span>
      <button class="pghButton" id="rwApi">🔑 API · CONFIGURAÇÃO</button>
      <button class="pghButton" id="rwNivel">NÍVEL: ${nomes[nivel]}</button>
      <button class="pghButton primary" id="rwGerar">GERAR REDAÇÃO</button>
      <span class="pghLabel">RESULTADO</span>
      <div class="pghResult" id="rwOut">Aguardando geração...</div>
      <button class="pghButton" id="rwCopiar">COPIAR RESULTADO</button>
    `);

    $("rwApi").onclick = pedirApiKey;
    $("rwNivel").onclick = () => {
      nivel = niveis[(niveis.indexOf(nivel) + 1) % 3];
      store.set("nivel", nivel);
      $("rwNivel").textContent = "NÍVEL: " + nomes[nivel];
      notify("Nível: " + nomes[nivel]);
    };

    $("rwGerar").onclick = async () => {
      if (!apiKey) { pedirApiKey(); return; }
      const btn = $("rwGerar"), out = $("rwOut");
      btn.disabled = true; btn.textContent = "GERANDO...";
      out.textContent = "Lendo página e gerando...";
      try {
        const pageText = lerPagina();
        const resp = await fetch(API_URL, {
          method: "POST",
          headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "openrouter/free",
            messages: [
              { role: "system", content:
                "Escreva a redação diretamente. Sem título, sem explicações, sem 'aqui está'. " +
                "Separe parágrafos com uma linha em branco. Nível de escrita: " + nivel + "." },
              { role: "user", content: "Tema/contexto da página:\n\n" + pageText }
            ]
          })
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data?.error?.message || "HTTP " + resp.status);
        let txt = data?.choices?.[0]?.message?.content || "";
        txt = txt.replace(/^```[\w-]*\s*/, "").replace(/\s*```$/, "").trim();
        out.textContent = txt;
        const campo = acharCampo();
        if (campo) { aplicarTexto(campo, txt); notify("Redação inserida!"); }
        else notify("Redação gerada (copie manualmente).");
      } catch (e) {
        out.textContent = "Erro:\n\n" + e.message;
        notify("Erro: " + e.message, 3000);
      } finally {
        btn.disabled = false; btn.textContent = "GERAR REDAÇÃO";
      }
    };

    $("rwCopiar").onclick = async () => {
      const t = $("rwOut").textContent;
      if (!t) return notify("Nada para copiar.");
      try { await navigator.clipboard.writeText(t); notify("Copiado!"); }
      catch { notify("Falha ao copiar."); }
    };
  }

  // ===================== MÓDULO 2 — LEIAWARE =====================
  function abrirLeia(panel) {
    panel.insertAdjacentHTML("beforeend", `
      <span class="pghLabel">CONFIGURAÇÕES</span>
      <button class="pghButton" id="lwApi">🔑 API · CONFIGURAÇÃO</button>
      <label class="pghRow" id="lwRowA"><input class="pghCheck" type="checkbox" id="lwAnswer"><span>AUTO ANSWER</span></label>
      <label class="pghRow" id="lwRowP"><input class="pghCheck" type="checkbox" id="lwPage"><span>AUTO NEXT PAGE</span></label>
      <label class="pghRow" id="lwRowT"><input class="pghCheck" type="checkbox" id="lwBypass"><span>TIMER BYPASS</span></label>
      <span class="pghLabel">TEMPO POR PÁGINA (S)</span>
      <input class="pghInput" id="lwTempo" type="number" value="1800" min="1">
      <button class="pghButton primary" id="lwGo">INICIAR</button>
      <div class="pghStatus" id="lwStatus">Configure e clique INICIAR</div>
      <div class="pghStatus" id="lwBuf">0 páginas</div>
    `);

    let rodando=false, processando=false;
    let tAnswer=null, tPage=null, tBypass=null;
    let autoAnswer=false, autoPage=false, bypass=false;
    const respondidas = new Set();
    const buffer = [];
    let ultimaPagina = "";
    let tempoOriginal=0, inicioBypass=0;

    const setStatus = t => $("lwStatus").textContent = t;
    const refreshBuf = () => $("lwBuf").textContent = buffer.length + " páginas";

    $("lwApi").onclick = pedirApiKey;

    function bindToggle(rowId, cbId, cb) {
      const row = $(rowId), inp = $(cbId);
      row.addEventListener("click", e => {
        if (e.target !== inp) inp.checked = !inp.checked;
        row.classList.toggle("on", inp.checked);
        cb(inp.checked);
      });
    }
    bindToggle("lwRowA","lwAnswer", v => {
      autoAnswer = v;
      if (v && rodando && !tAnswer) tAnswer = setInterval(loopAnswer, 2000);
      if (!v && tAnswer) { clearInterval(tAnswer); tAnswer=null; }
      setStatus("Auto Answer: " + (v?"ON":"OFF"));
    });
    bindToggle("lwRowP","lwPage", v => {
      autoPage = v;
      if (v && rodando && !tPage) tPage = setInterval(loopPage, 2000);
      if (!v && tPage) { clearInterval(tPage); tPage=null; }
      setStatus("Auto Next: " + (v?"ON":"OFF"));
    });
    bindToggle("lwRowT","lwBypass", v => {
      bypass = v;
      if (v && rodando && !tBypass) iniciarBypass();
      if (!v && tBypass) { clearInterval(tBypass); tBypass=null; }
      setStatus("Timer Bypass: " + (v?"ON":"OFF"));
    });
    $("lwTempo").onchange = e => { /* tempoPag */ };

    $("lwGo").onclick = () => {
      if (rodando) {
        clearInterval(tAnswer); clearInterval(tPage); clearInterval(tBypass);
        tAnswer=tPage=tBypass=null; rodando=false;
        $("lwGo").textContent = "RETOMAR";
        setStatus("Pausado");
      } else {
        if (!apiKey) { pedirApiKey(); return; }
        rodando = true;
        if (autoAnswer && !tAnswer) tAnswer = setInterval(loopAnswer, 2000);
        if (autoPage && !tPage) tPage = setInterval(loopPage, 2000);
        if (bypass && !tBypass) iniciarBypass();
        $("lwGo").textContent = "PAUSAR";
        setStatus("Rodando");
      }
    };

    // -------- Helpers LeiaWare --------
    const naTela = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width>0 && r.height>0; };
    const temPergunta = () => !!document.querySelector('.question-quiz-text.ng-binding');
    function iconeRespondido(btn) {
      const icon = btn.querySelector('md-icon'); if (!icon) return false;
      if (icon.getAttribute('md-svg-icon') === 'quiz_answer') return true;
      const svg = icon.querySelector('svg'); return !!(svg && svg.id === 'quiz_answer');
    }
    function temBtnPendente() {
      return [...document.querySelectorAll('button[aria-label="Pergunta"]')].filter(naTela).some(b => !iconeRespondido(b));
    }
    function pegarBtnPendente() {
      return [...document.querySelectorAll('button[aria-label="Pergunta"]')].filter(naTela).find(b => !iconeRespondido(b));
    }
    function lerPaginaLeia() {
      if (temPergunta()) return null;
      const c = document.body.cloneNode(true);
      c.querySelectorAll('button,input,select,md-icon,svg,md-dialog,md-backdrop,#PORTUGA_HUB,#PORTUGA_MODULE,#PORTUGA_TOGGLE,.pghNotify,[class*="controls"],[class*="toolbar"],[class*="overlay"],[class*="header"],[class*="footer"],[class*="sidebar"],[class*="tts"]').forEach(e => e.remove());
      return (c.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)
        .filter(l => !/^\d+%?$/.test(l)).filter(l => !/^\d+x$/.test(l))
        .filter(l => !/páginas? para terminar/i.test(l)).filter(l => l.length > 2).join('\n').trim();
    }
    function capturar() {
      const t = lerPaginaLeia();
      if (!t || t.length < 40 || t === ultimaPagina) return;
      ultimaPagina = t;
      buffer.push(t.slice(0, 2000));
      while (buffer.length > 5) buffer.shift();
      refreshBuf();
    }
    async function chamarIA(pergunta, opcoes) {
      const ctx = buffer.length ? 'Contexto:\n"""\n' + buffer.join('\n---\n') + '\n"""\n\n' : '';
      const prompt = `${ctx}Pergunta: ${pergunta}\n\nOpções:\n${opcoes.map((o,i)=>String.fromCharCode(65+i)+') '+o).join('\n')}\n\nResponda APENAS com a letra (A-E).`;
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Authorization':'Bearer '+apiKey, 'Content-Type':'application/json' },
        body: JSON.stringify({
          model: 'openrouter/auto', temperature: 0,
          messages: [
            { role:'system', content:'Responda só a letra correta (A-E).' },
            { role:'user', content: prompt }
          ]
        })
      });
      if (!res.ok) throw new Error(res.status);
      const d = await res.json();
      const t = d?.choices?.[0]?.message?.content || '';
      return t.match(/[A-E]/i)?.[0]?.toUpperCase() || null;
    }
    function marcar(letra) {
      const i = {A:0,B:1,C:2,D:3,E:4}[letra]; if (i===undefined) return false;
      const r = [...document.querySelectorAll('md-radio-button.choice-radio-button')].filter(naTela);
      const o = [...document.querySelectorAll('.choice-student.choice-new-styles__answer')].filter(naTela);
      if (r[i]) r[i].click(); if (o[i]) o[i].click();
      return !!(r[i]||o[i]);
    }
    function fechar() {
      const b = document.querySelector('md-toolbar button.md-icon-button[ng-click="close()"]');
      if (b && b.offsetParent && !b.disabled) b.click();
    }
    async function loopAnswer() {
      if (!rodando || !autoAnswer || processando || !temPergunta()) return;
      const pEl = document.querySelector('.question-quiz-text.ng-binding');
      const pergunta = (pEl.innerText||'').trim();
      const chave = pergunta.slice(0,120);
      if (respondidas.has(chave)) { fechar(); return; }
      processando = true;
      try {
        const opcoes = [...document.querySelectorAll('.choice-student.choice-new-styles__answer')].filter(naTela).map(e=>e.innerText.trim()).filter(Boolean);
        if (!pergunta || !opcoes.length) return;
        setStatus('Pensando...');
        const letra = await chamarIA(pergunta, opcoes);
        if (!letra) { setStatus('IA falhou'); return; }
        setStatus('OK: ' + letra);
        if (marcar(letra)) {
          await wait(1000);
          const fin = document.querySelector('md-dialog-actions.quiz-dialog-buttons button[ng-click="finish()"]');
          if (fin && fin.offsetParent && !fin.disabled) fin.click();
          await wait(1500);
          const env = document.querySelector('md-dialog-actions.quiz-dialog-buttons button[ng-click="sendAnswer()"]');
          if (env && env.offsetParent && !env.disabled) env.click();
          await wait(800);
          fechar();
          respondidas.add(chave);
        }
      } catch (e) { setStatus('Erro: '+e.message); }
      finally { processando = false; }
    }
    function loopPage() {
      if (!rodando || !autoPage || processando) return;
      if (temPergunta()) return;
      if (temBtnPendente()) { pegarBtnPendente()?.click(); setStatus('Abrindo pergunta...'); return; }
      capturar();
      try {
        if (typeof ReadiumSDK !== 'undefined' && ReadiumSDK.reader) {
          const info = ReadiumSDK.reader.getPaginationInfo();
          if (!info || typeof info.canGoRight !== 'function' || info.canGoRight()) {
            ReadiumSDK.reader.openPageRight(); setStatus('Página');
          }
        }
      } catch {}
    }
    function acharTimers() {
      const els = [];
      ['[id*="timer"]','[class*="timer"]','[id*="time"]','[class*="time"]','[id*="counter"]','[class*="counter"]','[id*="clock"]','[class*="clock"]'].forEach(s => {
        try { document.querySelectorAll(s).forEach(el => { if (/\d{1,2}:\d{2}/.test(el.textContent||'')) els.push(el); }); } catch {}
      });
      document.querySelectorAll('*').forEach(el => {
        if (/^\d{1,3}:\d{2}$/.test((el.textContent||'').trim()) && !els.includes(el)) els.push(el);
      });
      return els;
    }
    const paraSeg = s => { const p=s.split(':'); return p.length===2?+p[0]*60+ +p[1]:p.length===3?+p[0]*3600+ +p[1]*60+ +p[2]:0; };
    const fmt = s => Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    function iniciarBypass() {
      const els = acharTimers();
      if (!els.length) { setStatus('Sem timer visível'); return; }
      tempoOriginal = paraSeg(els[0].textContent.trim());
      inicioBypass = Date.now();
      tBypass = setInterval(() => {
        if (!bypass || !rodando) return;
        const real = Math.floor((Date.now()-inicioBypass)/1000);
        const novo = Math.max(0, tempoOriginal - real);
        acharTimers().forEach(el => { el.textContent = fmt(novo); });
        if (novo <= 0) { clearInterval(tBypass); tBypass=null; }
      }, 1000);
    }

    refreshBuf();
  }

  // ===================== MÓDULO 3 — QUIZIZZWARE =====================
  function abrirQuizizz(panel) {
    panel.insertAdjacentHTML("beforeend", `
      <label class="pghRow on" id="qwRowAuto"><input class="pghCheck" type="checkbox" id="qwAuto" checked><span>RESPONDER AUTOMATICAMENTE</span></label>
      <span class="pghLabel">FOTO DA QUESTÃO (OPCIONAL)</span>
      <div class="pghImage" id="qwImgBtn">
        <div style="font-size:25px;margin-bottom:7px">▧</div>
        ANEXAR FOTO
      </div>
      <input id="qwImgInput" type="file" accept="image/*" style="display:none">
      <div id="qwImgPreview" class="pghImgPreview" style="display:none">
        <img id="qwImgThumb">
        <div class="pghImgInfo">
          <div class="pghImgName" id="qwImgName"></div>
          <button class="pghImgRemove" id="qwImgRemove">REMOVER FOTO</button>
        </div>
      </div>
      <span class="pghLabel">ORIENTAÇÃO EXTRA (OPCIONAL)</span>
      <textarea class="pghArea" id="qwExtra" placeholder="Ex.: explique os conceitos envolvidos..."></textarea>
      <button class="pghButton primary" id="qwGo">LER E PERGUNTAR À IA</button>
      <span class="pghLabel">RESULTADO</span>
      <div class="pghResult" id="qwOut">Clique em LER E PERGUNTAR À IA.</div>
      <button class="pghButton" id="qwCopy">COPIAR RESULTADO</button>
    `);

    let autoApply = true;
    let busy = false;
    let imageData = null;
    let lastType = "", lastAnswer = "";
    let lastFields = [], lastChoices = [], lastBlanks = [], lastDraggables = [], lastMatch = null;
    const modeNames = { vf:"V/F", alternativa:"Alternativa", multi:"Multisseleção", dragdrop:"Arrastar", match:"Associação" };

    $("qwAuto").onchange = () => {
      autoApply = $("qwAuto").checked;
      $("qwRowAuto").classList.toggle("on", autoApply);
    };

    $("qwImgBtn").onclick = () => $("qwImgInput").click();
    $("qwImgInput").onchange = async e => {
      const f = e.target.files?.[0]; if (!f) return;
      try {
        imageData = await fileToDataURL(f);
        $("qwImgThumb").src = imageData.dataUrl;
        $("qwImgName").textContent = f.name + " (" + Math.round(imageData.dataUrl.length/1024) + " KB)";
        $("qwImgPreview").style.display = "flex";
        notify("Foto anexada.");
      } catch (err) { notify("Erro na imagem.", 2600); }
      e.target.value = "";
    };
    $("qwImgRemove").onclick = () => {
      imageData = null;
      $("qwImgPreview").style.display = "none";
      notify("Foto removida.");
    };

    $("qwGo").onclick = async () => {
      if (busy) return;
      if (!apiKey) { pedirApiKey(); return; }
      busy = true;
      $("qwGo").disabled = true;
      $("qwGo").textContent = "PROCESSANDO...";
      $("qwOut").textContent = "Lendo página e analisando...";
      try {
        const pageText = lerPagina();
        const dropdowns = getDropdowns();
        const blanks = getDroppableBlanks();
        const matchData = getMatchData();
        let type="", fields=[], choices=[], draggables=[], match=null;

        if (dropdowns.length) { type="vf"; fields = await scanDropdowns(); }
        else if (matchData && matchData.prompts.length && matchData.tiles.length) { type="match"; match=matchData; }
        else if (blanks.length) { type="dragdrop"; draggables=getDraggableItems(); }
        else {
          choices = getChoices();
          if (choices.length) {
            const txt = (document.body.innerText||"").toLowerCase();
            type = /selecione todas|marque todas|assinale todas/i.test(txt) ? "multi" : "alternativa";
          } else type = "alternativa";
        }

        lastType=type; lastFields=fields; lastChoices=choices;
        lastBlanks=blanks; lastDraggables=draggables; lastMatch=match;

        const report = {
          tipoQuestao: type,
          temFoto: !!imageData,
          textoDaPagina: pageText,
          menus: fields.map(f => ({ campo:f.campo, opcoesDetectadas:f.opcoesDetectadas, valorAtual:f.valorAtual })),
          alternativas: choices.map(c => c.text),
          blanks: blanks.map((_,i) => ({ campo:i+1 })),
          itensArrastaveis: draggables.map(d => d.text),
          associacao: match ? {
            prompts: match.prompts.map((p,i) => ({ campo:i+1, texto:p.text })),
            regioes: match.tiles.map((t,i) => ({ indice:i+1, texto:t.text }))
          } : null
        };

        const userText = buildPromptQuiz(report, $("qwExtra").value.trim());
        const userContent = imageData
          ? [{ type:"text", text:userText }, { type:"image_url", image_url:{ url:imageData.dataUrl } }]
          : userText;

        const resp = await fetch(API_URL, {
          method:"POST",
          headers:{ "Authorization":"Bearer "+apiKey, "Content-Type":"application/json" },
          body: JSON.stringify({
            model: imageData ? "openrouter/auto" : "openrouter/free",
            messages: [
              { role:"system", content:"Assistente de estudos. Responda em português do Brasil seguindo o formato pedido." },
              { role:"user", content: userContent }
            ],
            temperature: 0.2
          })
        });
        const data = await resp.json();
        if (!resp.ok) {
          if (resp.status===401||resp.status===403) { apiKey=""; store.del("apikey"); }
          throw new Error(data?.error?.message || "HTTP "+resp.status);
        }
        let answer = data?.choices?.[0]?.message?.content || "";
        if (Array.isArray(answer)) answer = answer.map(p=>p.text||"").join("\n");
        if (!answer.trim()) throw new Error("IA não retornou resposta.");
        lastAnswer = answer.trim();
        $("qwOut").textContent = lastAnswer;
        if (autoApply) await autoApplyQuiz(lastAnswer);
        notify("Análise concluída!");
      } catch (e) {
        $("qwOut").textContent = "Erro:\n\n"+e.message;
        notify("Erro: "+e.message, 3000);
      } finally {
        busy=false; $("qwGo").disabled=false; $("qwGo").textContent="LER E PERGUNTAR À IA";
      }
    };

    $("qwCopy").onclick = async () => {
      if (!lastAnswer) return notify("Nada para copiar.");
      try { await navigator.clipboard.writeText(lastAnswer); notify("Copiado!"); }
      catch { notify("Falha ao copiar."); }
    };
  }

  // ===================== HELPERS QUIZIZZWARE =====================
  function isVisible(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect(); const css = getComputedStyle(el);
    return r.width>0 && r.height>0 && css.display!=="none" && css.visibility!=="hidden" && Number(css.opacity)!==0;
  }
  const clean = v => (v||"").replace(/\s+/g," ").trim();

  function getDropdowns() {
    const sels = ['button.options-dropdown','[data-cy^="dropdown-"]','[role="combobox"]','[aria-haspopup="listbox"]'];
    const out=[];
    for (const s of sels) { try { document.querySelectorAll(s).forEach(el => { if (el.closest("#PORTUGA_HUB,#PORTUGA_MODULE")) return; if (isVisible(el)&&!out.includes(el)) out.push(el); }); } catch {} }
    out.sort((a,b)=>{const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();if(Math.abs(ra.top-rb.top)>8)return ra.top-rb.top;return ra.left-rb.left;});
    return out;
  }
  function findOptionsFor(btn) {
    if (!btn) return [];
    const d = btn.getAttribute("aria-describedby");
    if (d) { const p = document.getElementById(d); if (p) { const o=[...p.querySelectorAll("button.dropdown-option, [role='option']")].filter(isVisible); if (o.length) return o.map(el=>({text:clean(el.innerText),element:el})); } }
    return [...document.querySelectorAll("button.dropdown-option, [role='option']")].filter(isVisible).map(el=>({text:clean(el.innerText),element:el}));
  }
  function waitForOptions(btn, t=1200) {
    return new Promise(r => { const t0=Date.now(); const tick=()=>{ const o=findOptionsFor(btn); if (o.length) return r(o); if (Date.now()-t0>=t) return r([]); setTimeout(tick,100); }; tick(); });
  }
  async function clickEl(el) {
    if (!el) return false;
    try {
      el.scrollIntoView({block:"center",behavior:"instant"}); await wait(60);
      el.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}));
      el.dispatchEvent(new MouseEvent("mousedown",{bubbles:true}));
      el.dispatchEvent(new MouseEvent("mouseup",{bubbles:true}));
      el.dispatchEvent(new PointerEvent("pointerup",{bubbles:true}));
      el.click(); return true;
    } catch { return false; }
  }
  async function scanDropdowns() {
    document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})); await wait(300);
    const btns = getDropdowns(); const fields=[];
    for (let i=0;i<btns.length;i++) {
      const btn = getDropdowns()[i]; if (!btn||!isVisible(btn)) continue;
      const cur = clean(btn.innerText);
      const ok = await clickEl(btn);
      if (!ok) { fields.push({campo:i+1,valorAtual:cur,opcoesDetectadas:[]}); continue; }
      const opts = await waitForOptions(btn);
      fields.push({campo:i+1,valorAtual:cur,opcoesDetectadas:opts.map(o=>o.text)});
      document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})); await wait(300);
    }
    return fields;
  }
  function getChoices() {
    const sels = ['[data-cy*="answer-option"]','[data-cy*="option-container"]','[data-cy*="option"]','[class*="AnswerOption"]','[class*="answer-option"]','[role="radio"]','[role="checkbox"]'];
    for (const s of sels) {
      try {
        const items=[];
        document.querySelectorAll(s).forEach(el => {
          if (el.closest("#PORTUGA_HUB,#PORTUGA_MODULE")) return;
          if (!isVisible(el)) return;
          if (el.matches("button.options-dropdown, [data-cy^='dropdown-'], .match-order-option-inner")) return;
          const t = clean(el.innerText); if (!t||t.length>500) return;
          if (/^(enviar|submit|undo|menu|bars)/i.test(t)) return;
          if (/^\d+$/.test(t)) return;
          if (!items.some(i=>i.element===el)) items.push({element:el,text:t});
        });
        if (items.length>=2) return items;
      } catch {}
    }
    return [];
  }
  function getMatchData() {
    const all = [...document.querySelectorAll(".match-order-option-inner")];
    const prompts=[], tiles=[]; const seenP=new Set(), seenT=new Set();
    for (const el of all) {
      if (el.closest("#PORTUGA_HUB,#PORTUGA_MODULE")||!isVisible(el)) continue;
      const t = clean(el.innerText); if (!t) continue;
      if (el.classList.contains("is-drop-tile")) { if (!seenT.has(t)) { seenT.add(t); tiles.push({element:el,text:t}); } }
      else { if (!seenP.has(t)) { seenP.add(t); prompts.push({element:el,text:t}); } }
    }
    if (!prompts.length&&!tiles.length) return null;
    const sort = arr => arr.sort((a,b)=>{const ra=a.element.getBoundingClientRect(),rb=b.element.getBoundingClientRect();if(Math.abs(ra.top-rb.top)>8)return ra.top-rb.top;return ra.left-rb.left;});
    sort(prompts); sort(tiles);
    return {prompts,tiles};
  }
  function getDroppableBlanks() {
    const sels = ['[data-cy^="droppable-blank"]','[class*="droppable-blank"]','[class*="drag-and-drop-blank"]'];
    const out=[];
    for (const s of sels) { try { document.querySelectorAll(s).forEach(el => { if (el.closest("#PORTUGA_HUB,#PORTUGA_MODULE")) return; if (isVisible(el)&&!out.includes(el)) out.push(el); }); } catch {} }
    out.sort((a,b)=>{const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();if(Math.abs(ra.top-rb.top)>8)return ra.top-rb.top;return ra.left-rb.left;});
    return out;
  }
  function getDraggableItems() {
    const sels = ['[data-cy*="drag-item"]','[draggable="true"]','[class*="drag-item"]','[class*="draggable"]'];
    const out=[];
    for (const s of sels) {
      try {
        document.querySelectorAll(s).forEach(el => {
          if (el.closest("#PORTUGA_HUB,#PORTUGA_MODULE")) return;
          if (!isVisible(el)) return;
          if (el.matches('[data-cy^="droppable-blank"]')) return;
          const t = clean(el.innerText); if (!t||t.length>200) return;
          if (!out.some(i=>i.element===el)) out.push({element:el,text:t});
        });
        if (out.length>=2) break;
      } catch {}
    }
    return out;
  }
  const stripLetter = v => { const m = clean(v).match(/^([a-eA-E])\s*[\.\)\-:]\s*(.*)$/); return m?(m[2]||"").trim():clean(v); };
  const normalize = v => stripLetter(v).toLowerCase().replace(/[“”"']/g,"").replace(/\s+/g," ").trim();
  function extractLetter(v) { const s=clean(v); if (/^[a-eA-E]$/.test(s)) return {letter:s.toLowerCase(),rest:""}; const m=s.match(/^([a-eA-E])\s*[\.\)\-:]\s*(.*)$/); if (m) return {letter:m[1].toLowerCase(),rest:(m[2]||"").trim()}; return null; }
  function matchOption(sug, opts) {
    if (!sug||!opts?.length) return "";
    const raw = clean(sug); if (!raw||/^indeterminado$/i.test(raw)) return "";
    const li = extractLetter(raw);
    if (li) { for (const o of opts) { const ol=extractLetter(o); if (ol&&ol.letter===li.letter) return o; } }
    const s = normalize(raw); if (!s) return "";
    for (const o of opts) if (normalize(o)===s) return o;
    for (const o of opts) { const oo=normalize(o); if (oo.length>=3&&s.length>=3&&(s.includes(oo)||oo.includes(s))) return o; }
    return "";
  }
  function parseNumbered(text) {
    if (!text) return [];
    const map={}; const re=/^\s*(\d{1,3})\s*[\.\)\-:]\s*(.+?)\s*$/gm; let m;
    while ((m=re.exec(text))!==null) { const n=parseInt(m[1],10); if (!map[n]) map[n]=m[2].trim(); }
    return Object.keys(map).map(Number).sort((a,b)=>a-b).map(n=>({n,text:map[n]}));
  }
  function buildPromptQuiz(data, extra) {
    const type = data.tipoQuestao||"";
    const fields = data.menus||[];
    const choices = data.alternativas||[];
    const blanks = data.blanks||[];
    const draggables = data.itensArrastaveis||[];
    const match = data.associacao;
    const instr = {
      vf:"\nAnalise cada afirmação. Responda na ordem: número, sugestão (V/F/Indeterminado) e justificativa curta.",
      alternativa:"\nIdentifique a alternativa CORRETA. Responda com LETRA e TEXTO exato. Ex.: \"B) Falso\".",
      multi:"\nDiga quais alternativas devem ser assinaladas, com LETRA e TEXTO.",
      dragdrop:"\nResponda CADA blank na ordem, formato \"1. <item exato>\".",
      match:"\nAssocie cada prompt com uma região. Formato \"1. <região exata>\"."
    };
    let extraInstr = "";
    if (type==="vf"&&fields.length) extraInstr = `\nATENÇÃO: ${fields.length} dropdown(s). Responda CADA campo na ordem.\nFORMATO:\n1. <texto exato>\n2. <texto exato>\n...\nCopie LITERALMENTE de "opcoesDetectadas".`;
    else if ((type==="alternativa"||type==="multi")&&choices.length) extraInstr = `\nATENÇÃO: ${choices.length} alternativa(s). Responda com LETRA e TEXTO EXATO.${type==="multi"?"\nSe várias, liste numeradas.":"\nUma linha: \"B) Texto\"."}`;
    else if (type==="dragdrop"&&blanks.length) extraInstr = `\nATENÇÃO: ${blanks.length} blank(s). Itens disponíveis: ${JSON.stringify(draggables)}.\nFORMATO:\n1. <item exato>\n2. <item exato>\n...`;
    else if (type==="match"&&match?.prompts?.length) extraInstr = `\nATENÇÃO: associação. Prompts:\n${match.prompts.map((p,i)=>`${i+1}. ${p.texto}`).join("\n")}\nRegiões:\n${match.regioes.map((r,i)=>`${i+1}. ${r.texto}`).join("\n")}\nFORMATO:\n1. <região exata>\n2. <região exata>\n...`;
    return `Assistente de estudos. Responda em português do Brasil.\nModo: ${modeNames[type]||"Alternativa"}\n${instr[type]||""}\n${extraInstr}\nOrientação extra: ${extra||"Nenhuma."}\n\nDADOS DA PÁGINA (JSON):\n${JSON.stringify(data,null,2)}`;
  }
  async function autoApplyQuiz(aiText) {
    const parsed = parseNumbered(aiText);
    const byNum = {}; parsed.forEach(p=>byNum[p.n]=p.text);
    if (lastType==="vf"&&lastFields.length) {
      for (const f of lastFields) {
        const sug = byNum[f.campo]; if (!sug) continue;
        const matched = matchOption(sug, f.opcoesDetectadas); if (!matched) continue;
        const btn = getDropdowns()[f.campo-1]; if (!btn) continue;
        await clickEl(btn); await wait(200);
        const opts = await waitForOptions(btn);
        const chosen = opts.find(o=>normalize(o.text)===normalize(matched));
        if (chosen) await clickEl(chosen.element);
        await wait(250);
      }
    } else if (lastType==="dragdrop"&&lastBlanks.length) {
      const opts = lastDraggables.map(d=>d.text);
      for (let i=0;i<lastBlanks.length;i++) {
        const sug = byNum[i+1]; if (!sug) continue;
        const matched = matchOption(sug, opts); if (!matched) continue;
        const src = lastDraggables.find(d=>normalize(d.text)===normalize(matched));
        if (src) await pointerDrag(src.element, lastBlanks[i]);
        await wait(300);
      }
    } else if (lastType==="match"&&lastMatch) {
      const tiles = lastMatch.tiles.map(t=>t.text);
      for (let i=0;i<lastMatch.prompts.length;i++) {
        const sug = byNum[i+1]; if (!sug) continue;
        const matched = matchOption(sug, tiles); if (!matched) continue;
        const tile = lastMatch.tiles.find(t=>normalize(t.text)===normalize(matched));
        if (tile) {
          await clickEl(lastMatch.prompts[i].element); await wait(200);
          await clickEl(tile.element); await wait(300);
        }
      }
    } else if ((lastType==="alternativa"||lastType==="multi")&&lastChoices.length) {
      const answers = parsed.length?parsed.map(p=>p.text):[aiText];
      for (const ans of answers) {
        const li = extractLetter(ans); let idx=-1;
        if (li) for (let i=0;i<lastChoices.length;i++) { const cl=extractLetter(lastChoices[i].text); if (cl&&cl.letter===li.letter) { idx=i; break; } }
        if (idx===-1) { const s=normalize(ans); for (let i=0;i<lastChoices.length;i++) if (normalize(lastChoices[i].text)===s) { idx=i; break; } }
        if (idx>=0) { await clickEl(lastChoices[idx].element); await wait(300); }
      }
    }
  }
  async function pointerDrag(src, tgt) {
    if (!src||!tgt) return;
    const s = src.getBoundingClientRect(), t = tgt.getBoundingClientRect();
    const sx = s.left+s.width/2, sy = s.top+s.height/2;
    const ex = t.left+t.width/2, ey = t.top+t.height/2;
    const fire = (type,x,y,el) => {
      el.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerId:1,clientX:x,clientY:y,button:0,buttons:type==="pointerup"?0:1}));
      el.dispatchEvent(new MouseEvent(type.replace("pointer","mouse"),{bubbles:true,cancelable:true,clientX:x,clientY:y,button:0}));
    };
    src.scrollIntoView({block:"center",behavior:"instant"}); await wait(60);
    fire("pointerdown",sx,sy,src); await wait(60);
    for (let i=1;i<=15;i++) {
      const p = i/15; const x = sx+(ex-sx)*p, y = sy+(ey-sy)*p;
      const el = document.elementFromPoint(x,y)||tgt;
      fire("pointermove",x,y,el); await wait(16);
    }
    fire("pointerup",ex,ey,tgt);
    await wait(200);
  }

  // ===================== HUB =====================
  function criarHub() {
    const h = document.createElement("div");
    h.id = "PORTUGA_HUB";
    h.innerHTML = `
      <div class="pghBlob one"></div>
      <div class="pghBlob two"></div>
      <div class="pghHeader">
        <div class="pghBrand">PORTUGA HUB</div>
        <div class="pghSubtitle">SELECIONE UMA INTERFACE</div>
      </div>
      <div class="pghGrid">
        <button class="pghTile" data-module="redacao">
          <span class="pghIcon">✎</span>
          <span class="pghName">RedaçãoWare</span>
        </button>
        <button class="pghTile" data-module="leia">
          <span class="pghIcon">▤</span>
          <span class="pghName">LeiaWare</span>
        </button>
        <button class="pghTile" data-module="quizizz">
          <span class="pghIcon">◇</span>
          <span class="pghName">QuizizzWare</span>
        </button>
      </div>
      <div class="pghFooter">PORTUGA SYSTEMS</div>
    `;
    document.body.appendChild(h);
    h.querySelectorAll("[data-module]").forEach(btn => {
      btn.addEventListener("click", () => openModule(btn.dataset.module));
    });
  }

  // ===================== ABRIR MÓDULO =====================
  function openModule(name) {
    const titles = { redacao:"REDAÇÃOWARE", leia:"LEIAWARE", quizizz:"QUIZIZZWARE" };
    $("PORTUGA_HUB")?.remove();

    const panel = document.createElement("div");
    panel.id = "PORTUGA_MODULE";
    panel.dataset.mod = name;
    panel.innerHTML = `
      <div class="pghBlob one"></div>
      <div class="pghBlob two"></div>
      <div class="pghModuleHeader" id="pghModuleDrag">
        <div class="pghModuleTitle">${titles[name]}</div>
        <button class="pghClose" id="pghClose" title="Voltar ao HUB">×</button>
      </div>
      <div class="pghLine"></div>
    `;
    document.body.appendChild(panel);

    // botão X → volta ao HUB
    $("pghClose").onclick = () => {
      panel.remove();
      hubMinimized = false;
      criarHub();
    };

    // drag pelo header
    const handle = $("pghModuleDrag");
    let drag = null;
    handle.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      const rect = panel.getBoundingClientRect();
      drag = { id: e.pointerId, x: e.clientX - rect.left, y: e.clientY - rect.top };
      try { handle.setPointerCapture(e.pointerId); } catch {}
      e.preventDefault();
    });
    handle.addEventListener("pointermove", e => {
      if (!drag || drag.id !== e.pointerId) return;
      const x = Math.max(0, Math.min(innerWidth - panel.offsetWidth, e.clientX - drag.x));
      const y = Math.max(0, Math.min(innerHeight - panel.offsetHeight, e.clientY - drag.y));
      panel.style.left = x + "px";
      panel.style.top = y + "px";
      panel.style.transform = "none";
    });
    const stopDrag = e => { if (drag && drag.id === e.pointerId) drag = null; };
    handle.addEventListener("pointerup", stopDrag);
    handle.addEventListener("pointercancel", stopDrag);

    if (name === "redacao") abrirRedacao(panel);
    else if (name === "leia") abrirLeia(panel);
    else if (name === "quizizz") abrirQuizizz(panel);
  }

  // ===================== INICIALIZAR =====================
  criarHub();

})();