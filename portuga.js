(async () => {
  "use strict";

  // evita dupla execução
  if (window.__HUB_LOADED) { window.__HUB_DESTROY?.(); }
  window.__HUB_LOADED = true;

  const ICONE = "https://media.tenor.com/m11vauEEbcUAAAAM/meow-neko-arc.gif";
  const API_URL = "https://openrouter.ai/api/v1/chat/completions";
  const $ = id => document.getElementById(id);
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // ================= STORAGE =================
  const store = {
    get: (k, d = "") => { try { return localStorage.getItem("hub." + k) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem("hub." + k, v); } catch {} },
    del: (k) => { try { localStorage.removeItem("hub." + k); } catch {} }
  };

  let apiKey = store.get("apikey", "");

  // ================= LIMPEZA =================
  const cleanups = [];
  function destroyAll() {
    cleanups.forEach(fn => { try { fn(); } catch {} });
    cleanups.length = 0;
    ["hubStyle","hubFloat","hubToggle","hubNotify","modRoot"].forEach(id => $(id)?.remove());
  }
  window.__HUB_DESTROY = destroyAll;

  // ================= CSS ÚNICO =================
  const style = document.createElement("style");
  style.id = "hubStyle";
  style.textContent = `
#hubFloat,#hubToggle,#hubNotify,.modRoot,.modToggle,.modNotify{box-sizing:border-box}

/* ---------- HUB ---------- */
#hubFloat{
  position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(.96);
  width:min(360px,calc(100vw - 28px));padding:20px;color:#eee;
  background:radial-gradient(ellipse at 50% 0%,#ffffff14,transparent 65%),rgba(12,12,16,.97);
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid #ffffff2a;border-radius:22px;z-index:2147483640;
  font-family:"Trebuchet MS",Arial,sans-serif;
  box-shadow:0 20px 60px #000c,0 0 30px #ffffff08;
  isolation:isolate;overflow:hidden;
  transition:opacity .25s,transform .25s,visibility .25s;
}
#hubFloat:before{
  content:"";position:absolute;inset:-100%;
  background:conic-gradient(transparent,#ffffff10,transparent,#ffffff08,transparent);
  animation:hubGlow 9s linear infinite;pointer-events:none;z-index:-1;
}
@keyframes hubGlow{to{transform:rotate(360deg)}}
#hubFloat.hubMini{opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,-50%) scale(.82)}
#hubHead{display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;letter-spacing:2px;margin-bottom:4px;cursor:grab;touch-action:none}
#hubHead:active{cursor:grabbing}
#hubSub{text-align:center;color:#8a8a93;font-size:10px;letter-spacing:1.4px;margin-bottom:16px}
#hubLine{height:1px;margin:0 0 14px;background:linear-gradient(90deg,transparent,#ffffff50,transparent)}

.hubBtn{
  display:flex;align-items:center;gap:12px;width:100%;padding:16px;
  margin-top:10px;border:1px solid #ffffff18;border-radius:14px;
  background:linear-gradient(135deg,#ffffff0e,#ffffff04);color:#eee;
  font-family:inherit;font-weight:900;font-size:13px;letter-spacing:1px;
  cursor:pointer;transition:transform .15s,background .2s,border-color .2s;
  text-align:left;
}
.hubBtn:hover{background:#ffffff18;border-color:#ffffff3a}
.hubBtn:active{transform:scale(.97)}
.hubBtn .dot{width:10px;height:10px;border-radius:50%;flex-shrink:0;box-shadow:0 0 10px currentColor}
.hubBtn .arrow{margin-left:auto;opacity:.5;font-size:16px}
.hubBtn.hubKeyBtn{background:#ffffff06;border-color:#ffffff10;font-size:11px;padding:12px 16px;letter-spacing:.5px}
.hubBtn.hubKeyBtn:hover{background:#ffffff12}

/* ---------- TOGGLE FLUTUANTE ---------- */
#hubToggle,.modToggle{
  position:fixed;right:20px;bottom:max(25px,env(safe-area-inset-bottom));
  width:62px;height:62px;padding:4px;border:1px solid #000;border-radius:50%;
  background:#050505;z-index:2147483641;cursor:grab;
  display:flex;align-items:center;justify-content:center;
  isolation:isolate;touch-action:none;box-shadow:0 5px 20px #000b;
  user-select:none;-webkit-user-select:none;
}
#hubToggle:before,.modToggle:before{
  content:"";position:absolute;inset:-4px;border-radius:50%;
  background:conic-gradient(#101010,#44444a,#bdbdc8,#fff,#65656d,#171717,#aaaab4,#101010);
  animation:hubRing 2.2s linear infinite;z-index:-1;pointer-events:none;
}
#hubToggle:after,.modToggle:after{content:"";position:absolute;inset:0;border:1px solid #000;border-radius:50%;pointer-events:none}
#hubToggle img,.modToggle img{width:100%;height:100%;object-fit:cover;border-radius:50%;pointer-events:none}
@keyframes hubRing{to{transform:rotate(360deg)}}
#hubToggle.hubAura,.modToggle.modAura{animation:hubAura 3s ease-in-out infinite}
@keyframes hubAura{0%,100%{box-shadow:0 0 7px #ffffff18,0 8px 25px #000b}50%{box-shadow:0 0 18px #ffffff50,0 0 30px #ffffff16,0 8px 25px #000b}}
.modToggle.modWorking:before{inset:-8px;background:conic-gradient(#003b19,#006b2b,#00a83b,#39ff78,#008f35,#004d20,#20e85b,#003b19);animation-duration:.8s;box-shadow:0 0 12px #00ff5560}

/* ---------- NOTIFY ---------- */
#hubNotify,.modNotify{
  position:fixed;top:22px;left:50%;transform:translateX(-50%) translateY(-18px);
  background:rgba(18,18,21,.97);color:#fff;padding:10px 18px;
  border:1px solid #ffffff30;border-radius:11px;
  font-family:"Trebuchet MS",Arial,sans-serif;font-weight:bold;
  font-size:13px;z-index:2147483642;opacity:0;
  transition:opacity .3s,transform .35s;box-shadow:0 8px 25px #0008;
  pointer-events:none;max-width:85vw;text-align:center;overflow-wrap:anywhere;
}
.modNotify.modShow{opacity:1;transform:translateX(-50%) translateY(0)}

/* ---------- PAINEL DOS MÓDULOS ---------- */
.modRoot{
  position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
  width:min(380px,calc(100vw - 24px));max-height:calc(100dvh - 60px);
  overflow-y:auto;padding:18px;color:#eee;
  background:radial-gradient(ellipse at 50% 0%,#ffffff14,transparent 65%),rgba(12,12,16,.97);
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  border:1px solid #ffffff2a;border-radius:20px;z-index:2147483640;
  font-family:"Trebuchet MS",Arial,sans-serif;
  box-shadow:0 20px 60px #000c;scrollbar-width:thin;scrollbar-color:#444 transparent;
  transition:opacity .2s,transform .2s;
}
.modRoot.modMini{opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,-50%) scale(.85)}
.modRoot::-webkit-scrollbar{width:6px}
.modRoot::-webkit-scrollbar-thumb{background:#444;border-radius:3px}

.modHead{
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #ffffff15;
}
.modHead h2{margin:0;font-size:15px;font-weight:900;letter-spacing:1.2px}
.modBack{
  width:32px;height:32px;padding:0;border-radius:9px;
  background:#ffffff10;border:1px solid #ffffff20;color:#fff;
  font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;
}
.modBack:hover{background:#ffffff22}

.modLabel{display:block;color:#a8a8b3;font-size:10px;font-weight:bold;letter-spacing:1.2px;margin:14px 0 6px}
.modBtn{
  display:block;width:100%;min-height:44px;padding:12px;
  border:1px solid #ffffff20;border-radius:12px;margin-top:9px;
  background:linear-gradient(135deg,#ffffff18,#ffffff08);color:#eee;
  font:bold 13px/1 "Trebuchet MS",Arial,sans-serif;cursor:pointer;letter-spacing:.5px;
  transition:background .2s,transform .15s;
}
.modBtn:hover{background:#ffffff24}
.modBtn:active{transform:scale(.98)}
.modBtn.modPrimary{background:linear-gradient(110deg,#fff,#c7c7d0);color:#101014}
.modBtn:disabled{opacity:.55;cursor:wait}
.modInput,.modTextarea{
  display:block;width:100%;background:rgba(0,0,0,.38);color:#eee;
  border:1px solid #ffffff20;border-radius:10px;padding:10px;
  font:13px/1.4 inherit;outline:none;box-sizing:border-box;
}
.modInput:focus,.modTextarea:focus{border-color:#ffffff60}
.modRow{
  display:flex;align-items:center;gap:9px;padding:10px 12px;margin-top:8px;
  background:#ffffff08;border:1px solid #ffffff18;border-radius:11px;
  font-size:12px;font-weight:bold;cursor:pointer;user-select:none;
}
.modRow.modOn{border-color:#39ff7850;background:#39ff7810;color:#c8ffdc}
.modRow input{width:16px;height:16px;accent-color:#39ff78;cursor:pointer}

/* SAFE AREA MOBILE */
@media(max-width:360px){
  #hubFloat,.modRoot{padding:14px}
  #hubHead{font-size:16px}
  .hubBtn{padding:12px 14px;font-size:12px}
}
@media(prefers-reduced-motion:reduce){
  *,*:before,*:after{animation:none!important;transition:none!important}
}
  `;
  document.head.appendChild(style);

  // ================= HUB UI =================
  const gui = document.createElement("div");
  gui.id = "hubFloat";
  gui.innerHTML = `
    <div id="hubHead">HUB DE FERRAMENTAS</div>
    <div id="hubSub">ESCOLHA UM MÓDULO</div>
    <div id="hubLine"></div>
    <button class="hubBtn" data-mod="redacao">
      <span class="dot" style="color:#39ff78;background:#39ff78"></span>
      <span>REDAÇÃO WARE</span><span class="arrow">›</span>
    </button>
    <button class="hubBtn" data-mod="leiaware">
      <span class="dot" style="color:#ffd166;background:#ffd166"></span>
      <span>LEIA WARE</span><span class="arrow">›</span>
    </button>
    <button class="hubBtn" data-mod="quizizz">
      <span class="dot" style="color:#7cc4ff;background:#7cc4ff"></span>
      <span>QUIZIZZ WARE</span><span class="arrow">›</span>
    </button>
    <button class="hubBtn hubKeyBtn" id="hubCfgKey">
      🔑 CONFIGURAR API KEY
    </button>
  `;
  document.body.appendChild(gui);

  const toggle = document.createElement("button");
  toggle.id = "hubToggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Abrir HUB");
  toggle.innerHTML = `<img src="${ICONE}" alt="">`;
  toggle.classList.add("hubAura");
  document.body.appendChild(toggle);

  const notifyBox = document.createElement("div");
  notifyBox.id = "hubNotify";
  document.body.appendChild(notifyBox);

  let notifyTimer;
  function notify(msg, ms = 2200) {
    notifyBox.textContent = msg;
    notifyBox.style.opacity = "1";
    notifyBox.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(notifyTimer);
    notifyTimer = setTimeout(() => {
      notifyBox.style.opacity = "0";
      notifyBox.style.transform = "translateX(-50%) translateY(-18px)";
    }, ms);
  }

  function setMinimized(v) { gui.classList.toggle("hubMini", v); }
  let minimized = false;

  function pedirApiKey() {
    const v = prompt("Cole sua chave da OpenRouter (sk-or-v1-...):", apiKey);
    if (v && v.trim()) {
      apiKey = v.trim();
      store.set("apikey", apiKey);
      notify("API Key salva.");
    }
  }
  $("hubCfgKey").onclick = pedirApiKey;

  // ================= DRAG DO ÍCONE =================
  let iconDrag = null, iconMoved = false;
  toggle.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    const r = toggle.getBoundingClientRect();
    iconDrag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top };
    iconMoved = false;
    try { toggle.setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
  });
  toggle.addEventListener("pointermove", e => {
    if (!iconDrag || e.pointerId !== iconDrag.id) return;
    const dx = e.clientX - iconDrag.sx, dy = e.clientY - iconDrag.sy;
    if (Math.abs(dx) > 7 || Math.abs(dy) > 7) iconMoved = true;
    if (!iconMoved) return;
    toggle.style.left = Math.max(0, Math.min(innerWidth - toggle.offsetWidth, e.clientX - iconDrag.ox)) + "px";
    toggle.style.top  = Math.max(0, Math.min(innerHeight - toggle.offsetHeight, e.clientY - iconDrag.oy)) + "px";
    toggle.style.right = "auto"; toggle.style.bottom = "auto";
  });
  function finishIcon(e) {
    if (!iconDrag || e.pointerId !== iconDrag.id) return;
    const moved = iconMoved;
    iconDrag = null; iconMoved = false;
    if (!moved) { minimized = !minimized; setMinimized(minimized); }
  }
  toggle.addEventListener("pointerup", finishIcon);
  toggle.addEventListener("pointercancel", () => { iconDrag = null; iconMoved = false; });
  toggle.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); });

  // ================= DRAG DO PAINEL =================
  let panelDrag = null;
  $("hubHead").addEventListener("pointerdown", e => {
    const r = gui.getBoundingClientRect();
    panelDrag = { id: e.pointerId, ox: e.clientX - r.left, oy: e.clientY - r.top };
    try { $("hubHead").setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
  });
  $("hubHead").addEventListener("pointermove", e => {
    if (!panelDrag || e.pointerId !== panelDrag.id) return;
    const x = Math.max(0, Math.min(innerWidth - gui.offsetWidth, e.clientX - panelDrag.ox));
    const y = Math.max(0, Math.min(innerHeight - gui.offsetHeight, e.clientY - panelDrag.oy));
    gui.style.left = x + "px"; gui.style.top = y + "px";
    gui.style.transform = "none";
  });
  const finishPanel = e => { if (panelDrag && e.pointerId === panelDrag.id) panelDrag = null; };
  $("hubHead").addEventListener("pointerup", finishPanel);
  $("hubHead").addEventListener("pointercancel", finishPanel);

  // ================= ATALHOS =================
  let hidden = false;
  function toggleHidden() {
    hidden = !hidden;
    gui.style.display = hidden ? "none" : "";
    toggle.style.display = hidden ? "none" : "";
    notifyBox.style.display = hidden ? "none" : "";
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { minimized = !minimized; setMinimized(minimized); }
    if (e.key === "Alt" && !e.repeat) { e.preventDefault(); toggleHidden(); }
  });
  document.addEventListener("mousedown", e => { if (e.button === 1) { e.preventDefault(); toggleHidden(); } });

  // ================= BASE DOS MÓDULOS =================
  // Cada módulo é uma função que monta sua própria UI usando as classes .mod*
  // e devolve uma função de limpeza. Assim, hub e módulos coexistem sem conflito.

  function makeModule({ id, titulo, cor, html }) {
    const root = document.createElement("div");
    root.className = "modRoot"; root.id = id;
    root.innerHTML = `
      <div class="modHead">
        <h2 style="color:${cor};text-shadow:0 0 12px ${cor}50">${titulo}</h2>
        <button class="modBack" title="Voltar">←</button>
      </div>
      <div class="modBody">${html}</div>
    `;
    document.body.appendChild(root);
    root.querySelector(".modBack").onclick = () => {
      root.remove();
      setMinimized(false);
    };
    return {
      root,
      $: sel => root.querySelector(sel),
      $$: sel => [...root.querySelectorAll(sel)],
      notify: (m, ms=2200) => {
        notify(m, ms);
      }
    };
  }

  // ================= MÓDULO 1: REDAÇÃO WARE =================
  function abrirRedacao() {
    const niveis = ["baixo", "medio", "alto"];
    const nomes = { baixo: "BAIXO", medio: "MÉDIO", alto: "ALTO" };
    let nivel = store.get("nivel", "medio");

    const m = makeModule({
      id: "modRedacao",
      titulo: "REDAÇÃO WARE",
      cor: "#39ff78",
      html: `
        <span class="modLabel">NÍVEL DE ESCRITA</span>
        <button class="modBtn" id="modNivel">NÍVEL: ${nomes[nivel]}</button>
        <button class="modBtn modPrimary" id="modGerar">GERAR REDAÇÃO</button>
        <span class="modLabel">RESULTADO</span>
        <textarea class="modTextarea" id="modOut" readonly style="height:180px"></textarea>
      `
    });

    m.$("#modNivel").onclick = () => {
      nivel = niveis[(niveis.indexOf(nivel) + 1) % 3];
      store.set("nivel", nivel);
      m.$("#modNivel").textContent = "NÍVEL: " + nomes[nivel];
    };

    m.$("#modGerar").onclick = async () => {
      if (!apiKey) { pedirApiKey(); return; }
      const btn = m.$("#modGerar");
      btn.disabled = true; btn.textContent = "GERANDO...";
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
                "Nível de escrita: " + nivel + ". Separe parágrafos com uma linha em branco." },
              { role: "user", content: "Tema/contexto da página:\n\n" + pageText }
            ]
          })
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data?.error?.message || "HTTP " + resp.status);
        let txt = data?.choices?.[0]?.message?.content || "";
        txt = txt.replace(/^```[\w-]*\s*/, "").replace(/\s*```$/, "").trim();
        m.$("#modOut").value = txt;
        const campo = acharCampo();
        if (campo) { aplicarTexto(campo, txt); notify("Redação inserida!"); }
        else notify("Redação gerada (copie manualmente).");
      } catch (e) {
        notify("Erro: " + e.message, 3000);
      } finally {
        btn.disabled = false; btn.textContent = "GERAR REDAÇÃO";
      }
    };
  }

  // ================= MÓDULO 2: LEIA WARE =================
  function abrirLeiaWare() {
    let rodando = false;
    let processando = false;
    let timerAnswer = null, timerPage = null, bypassInterval = null;
    let autoAnswer = false, autoNextPage = false, timerBypass = false;
    let tempoPag = 1800;
    let respondidas = new Set();
    const buffer = [];
    let ultimaPagina = "";

    const m = makeModule({
      id: "modLeiaWare",
      titulo: "LEIA WARE",
      cor: "#ffd166",
      html: `
        <label class="modRow" id="rowA"><input type="checkbox" id="cbAnswer"><span>AUTO ANSWER</span></label>
        <label class="modRow" id="rowP"><input type="checkbox" id="cbPage"><span>AUTO NEXT PAGE</span></label>
        <label class="modRow" id="rowT"><input type="checkbox" id="cbBypass"><span>TIMER BYPASS</span></label>
        <span class="modLabel">TEMPO POR PÁGINA (S)</span>
        <input class="modInput" id="tempo" type="number" value="1800" min="1">
        <button class="modBtn modPrimary" id="btnGo">INICIAR</button>
        <div class="modLabel" id="status">Configure e clique INICIAR</div>
      `
    });

    const setStatus = t => m.$("#status").textContent = t;

    function bindToggle(rowId, cbId, cb) {
      const row = m.$("#" + rowId), inp = m.$("#" + cbId);
      row.addEventListener("click", e => {
        if (e.target !== inp) inp.checked = !inp.checked;
        row.classList.toggle("modOn", inp.checked);
        cb(inp.checked);
      });
    }
    bindToggle("rowA", "cbAnswer", v => {
      autoAnswer = v;
      if (v && rodando && !timerAnswer) timerAnswer = setInterval(loopAnswer, 2000);
      if (!v && timerAnswer) { clearInterval(timerAnswer); timerAnswer = null; }
      setStatus("Auto Answer: " + (v ? "ON" : "OFF"));
    });
    bindToggle("rowP", "cbPage", v => {
      autoNextPage = v;
      if (v && rodando && !timerPage) timerPage = setInterval(loopPage, 2000);
      if (!v && timerPage) { clearInterval(timerPage); timerPage = null; }
      setStatus("Auto Next Page: " + (v ? "ON" : "OFF"));
    });
    bindToggle("rowT", "cbBypass", v => {
      timerBypass = v;
      if (v && rodando && !bypassInterval) iniciarBypass();
      if (!v && bypassInterval) { clearInterval(bypassInterval); bypassInterval = null; }
      setStatus("Timer Bypass: " + (v ? "ON" : "OFF"));
    });
    m.$("#tempo").onchange = e => tempoPag = parseInt(e.target.value) || 1800;

    const btnGo = m.$("#btnGo");
    function atualizarBtn() {
      if (rodando) { btnGo.textContent = "PAUSAR"; }
      else if (timerAnswer || timerPage || bypassInterval) { btnGo.textContent = "RETOMAR"; }
      else { btnGo.textContent = "INICIAR"; }
    }
    function pausar() {
      if (timerAnswer) { clearInterval(timerAnswer); timerAnswer = null; }
      if (timerPage) { clearInterval(timerPage); timerPage = null; }
      if (bypassInterval) { clearInterval(bypassInterval); bypassInterval = null; }
      rodando = false; atualizarBtn();
    }
    function iniciar() {
      if (!apiKey) { pedirApiKey(); return; }
      rodando = true;
      if (autoAnswer && !timerAnswer) timerAnswer = setInterval(loopAnswer, 2000);
      if (autoNextPage && !timerPage) timerPage = setInterval(loopPage, 2000);
      if (timerBypass && !bypassInterval) iniciarBypass();
      atualizarBtn();
    }
    btnGo.onclick = () => {
      if (rodando) { pausar(); setStatus("Pausado"); }
      else { iniciar(); setStatus("Rodando"); }
    };

    // -------- helpers internos do LeiaWare (adaptados do Script 2) --------
    const naTela = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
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
      c.querySelectorAll('button,input,select,md-icon,svg,md-dialog,md-backdrop,#hubFloat,#hubToggle,#hubNotify,' +
        '.modRoot,.modToggle,.modNotify,[class*="controls"],[class*="toolbar"],[class*="overlay"],' +
        '[class*="header"],[class*="footer"],[class*="sidebar"],[class*="tts"]').forEach(e => e.remove());
      return (c.innerText || '').split('\n').map(s => s.trim()).filter(Boolean)
        .filter(l => !/^\d+%?$/.test(l)).filter(l => !/^\d+x$/.test(l))
        .filter(l => !/páginas? para terminar/i.test(l)).filter(l => l.length > 2)
        .join('\n').trim();
    }
    function capturar() {
      const t = lerPaginaLeia();
      if (!t || t.length < 40 || t === ultimaPagina) return;
      ultimaPagina = t;
      buffer.push(t.slice(0, 2000));
      while (buffer.length > 5) buffer.shift();
    }
    async function chamarIA(pergunta, opcoes) {
      const ctx = buffer.length ? 'Contexto:\n"""\n' + buffer.join('\n---\n') + '\n"""\n\n' : '';
      const prompt = `${ctx}Pergunta: ${pergunta}\n\nOpções:\n${opcoes.map((o, i) => String.fromCharCode(65+i)+') '+o).join('\n')}\n\nResponda APENAS com a letra (A-E).`;
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'openrouter/auto', temperature: 0,
          messages: [
            { role: 'system', content: 'Responda só a letra correta (A-E).' },
            { role: 'user', content: prompt }
          ]
        })
      });
      if (!res.ok) throw new Error(res.status);
      const d = await res.json();
      const t = d?.choices?.[0]?.message?.content || '';
      return t.match(/[A-E]/i)?.[0]?.toUpperCase() || null;
    }
    function marcar(letra) {
      const i = { A:0, B:1, C:2, D:3, E:4 }[letra];
      if (i === undefined) return false;
      const r = [...document.querySelectorAll('md-radio-button.choice-radio-button')].filter(naTela);
      const o = [...document.querySelectorAll('.choice-student.choice-new-styles__answer')].filter(naTela);
      if (r[i]) r[i].click();
      if (o[i]) o[i].click();
      return !!(r[i] || o[i]);
    }
    function fechar() {
      const b = document.querySelector('md-toolbar button.md-icon-button[ng-click="close()"]');
      if (b && b.offsetParent && !b.disabled) b.click();
    }
    async function loopAnswer() {
      if (!rodando || !autoAnswer || processando || !temPergunta()) return;
      const pEl = document.querySelector('.question-quiz-text.ng-binding');
      const pergunta = (pEl.innerText || '').trim();
      const chave = pergunta.slice(0, 120);
      if (respondidas.has(chave)) { fechar(); return; }
      processando = true;
      try {
        const opcoes = [...document.querySelectorAll('.choice-student.choice-new-styles__answer')]
          .filter(naTela).map(e => e.innerText.trim()).filter(Boolean);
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
      } catch (e) { setStatus('Erro: ' + e.message); }
      finally { processando = false; }
    }
    function loopPage() {
      if (!rodando || !autoNextPage || processando) return;
      if (temPergunta()) return;
      if (temBtnPendente()) { pegarBtnPendente()?.click(); setStatus('Abrindo pergunta...'); return; }
      capturar();
      try {
        if (typeof ReadiumSDK !== 'undefined' && ReadiumSDK.reader) {
          const info = ReadiumSDK.reader.getPaginationInfo();
          if (!info || typeof info.canGoRight !== 'function' || info.canGoRight()) {
            ReadiumSDK.reader.openPageRight();
            setStatus('Página');
          }
        }
      } catch {}
    }
    function acharTimers() {
      const els = [];
      ['[id*="timer"]','[class*="timer"]','[id*="time"]','[class*="time"]','[id*="counter"]','[class*="counter"]','[id*="clock"]','[class*="clock"]']
        .forEach(s => { try { document.querySelectorAll(s).forEach(el => { if (/\d{1,2}:\d{2}/.test(el.textContent||'')) els.push(el); }); } catch {} });
      document.querySelectorAll('*').forEach(el => {
        if (/^\d{1,3}:\d{2}$/.test((el.textContent||'').trim()) && !els.includes(el)) els.push(el);
      });
      return els;
    }
    const paraSeg = s => { const p = s.split(':'); return p.length===2 ? +p[0]*60+ +p[1] : p.length===3 ? +p[0]*3600+ +p[1]*60+ +p[2] : 0; };
    const fmt = s => Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    let tempoOriginal = 0, inicioBypass = 0;
    function iniciarBypass() {
      const els = acharTimers();
      if (!els.length) { setStatus('Sem timer visível'); return; }
      tempoOriginal = paraSeg(els[0].textContent.trim());
      inicioBypass = Date.now();
      bypassInterval = setInterval(() => {
        if (!timerBypass || !rodando) return;
        const real = Math.floor((Date.now() - inicioBypass) / 1000);
        const novo = Math.max(0, tempoOriginal - real);
        acharTimers().forEach(el => { el.textContent = fmt(novo); });
        if (novo <= 0) { clearInterval(bypassInterval); bypassInterval = null; }
      }, 1000);
    }

    setStatus('Configure e clique INICIAR');
  }

  // ================= MÓDULO 3: QUIZIZZ WARE =================
  function abrirQuizizz() {
    let busy = false;
    let autoApply = true;
    let imageData = null;
    let lastType = "", lastAnswer = "";
    let lastFields = [], lastChoices = [], lastBlanks = [], lastDraggables = [], lastMatch = null;
    const modeNames = { vf:"V/F", alternativa:"Alternativa", multi:"Multisseleção", dragdrop:"Arrastar", match:"Associação" };

    const m = makeModule({
      id: "modQuizizz",
      titulo: "QUIZIZZ WARE",
      cor: "#7cc4ff",
      html: `
        <label class="modRow modOn" id="rowAuto"><input type="checkbox" id="cbAuto" checked><span>RESPONDER AUTOMATICAMENTE</span></label>
        <span class="modLabel">FOTO DA QUESTÃO (OPCIONAL)</span>
        <button class="modBtn" id="btnImg">ANEXAR FOTO</button>
        <input id="inpImg" type="file" accept="image/*" style="display:none">
        <div id="imgPrev" style="display:none;margin-top:8px;padding:8px;background:#ffffff0a;border:1px solid #ffffff18;border-radius:11px;display:flex;gap:10px;align-items:center">
          <img id="imgThumb" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid #ffffff20">
          <div style="flex:1;min-width:0">
            <div id="imgName" style="font-size:11px;color:#ccc;word-break:break-all"></div>
            <button class="modBtn" id="btnImgRemove" style="margin-top:6px;padding:6px 8px;font-size:10px;min-height:auto">REMOVER</button>
          </div>
        </div>
        <span class="modLabel">ORIENTAÇÃO EXTRA (OPCIONAL)</span>
        <textarea class="modTextarea" id="extra" placeholder="Ex.: explique os conceitos..." style="height:70px"></textarea>
        <button class="modBtn modPrimary" id="btnGo">LER E PERGUNTAR À IA</button>
        <span class="modLabel">RESULTADO</span>
        <textarea class="modTextarea" id="out" readonly style="height:160px"></textarea>
      `
    });

    const $m = m.$;

    // auto toggle
    $m("#cbAuto").addEventListener("change", () => {
      autoApply = $m("#cbAuto").checked;
      $m("#rowAuto").classList.toggle("modOn", autoApply);
    });

    // imagem
    $m("#btnImg").onclick = () => $m("#inpImg").click();
    $m("#inpImg").onchange = async e => {
      const f = e.target.files?.[0]; if (!f) return;
      try {
        imageData = await fileToDataURL(f);
        $m("#imgThumb").src = imageData.dataUrl;
        $m("#imgName").textContent = f.name + " (" + Math.round(imageData.dataUrl.length/1024) + " KB)";
        $m("#imgPrev").style.display = "flex";
        notify("Foto anexada.");
      } catch (err) { notify("Erro na imagem.", 2600); }
      e.target.value = "";
    };
    $m("#btnImgRemove").onclick = () => {
      imageData = null;
      $m("#imgPrev").style.display = "none";
      notify("Foto removida.");
    };

    // main
    $m("#btnGo").onclick = async () => {
      if (busy) return;
      if (!apiKey) { pedirApiKey(); return; }
      busy = true;
      $m("#btnGo").disabled = true;
      $m("#btnGo").textContent = "PROCESSANDO...";
      try {
        const pageText = lerPaginaQuiz();
        // detecção simplificada — usa os mesmos helpers do Script 3
        const dropdowns = getDropdowns();
        const blanks = getDroppableBlanks();
        const matchData = getMatchData();
        let type = "", fields = [], choices = [], draggables = [], match = null;

        if (dropdowns.length > 0) {
          type = "vf";
          fields = await scanDropdowns();
        } else if (matchData && matchData.prompts.length && matchData.tiles.length) {
          type = "match"; match = matchData;
        } else if (blanks.length > 0) {
          type = "dragdrop"; draggables = getDraggableItems();
        } else {
          choices = getChoices();
          if (choices.length) {
            const txt = (document.body.innerText || "").toLowerCase();
            type = /selecione todas|marque todas|assinale todas/i.test(txt) ? "multi" : "alternativa";
          } else type = "alternativa";
        }

        lastType = type;
        lastFields = fields; lastChoices = choices;
        lastBlanks = blanks; lastDraggables = draggables; lastMatch = match;

        const report = {
          tipoQuestao: type,
          temFoto: !!imageData,
          textoDaPagina: pageText,
          menus: fields.map(f => ({ campo: f.campo, opcoesDetectadas: f.opcoesDetectadas, valorAtual: f.valorAtual })),
          alternativas: choices.map(c => c.text),
          blanks: blanks.map((_,i) => ({ campo: i+1 })),
          itensArrastaveis: draggables.map(d => d.text),
          associacao: match ? {
            prompts: match.prompts.map((p,i) => ({ campo: i+1, texto: p.text })),
            regioes: match.tiles.map((t,i) => ({ indice: i+1, texto: t.text }))
          } : null
        };

        const userText = buildPromptQuiz(report, $m("#extra").value.trim());
        const userContent = imageData
          ? [{ type: "text", text: userText }, { type: "image_url", image_url: { url: imageData.dataUrl } }]
          : userText;

        const resp = await fetch(API_URL, {
          method: "POST",
          headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
          body: JSON.stringify({
            model: imageData ? "openrouter/auto" : "openrouter/free",
            messages: [
              { role: "system", content: "Você é um assistente de estudos. Responda em português do Brasil, seguindo o formato pedido." },
              { role: "user", content: userContent }
            ],
            temperature: 0.2
          })
        });
        const data = await resp.json();
        if (!resp.ok) {
          if (resp.status === 401 || resp.status === 403) { apiKey = ""; store.del("apikey"); }
          throw new Error(data?.error?.message || "HTTP " + resp.status);
        }
        let answer = data?.choices?.[0]?.message?.content || "";
        if (Array.isArray(answer)) answer = answer.map(p => p.text || "").join("\n");
        if (!answer.trim()) throw new Error("IA não retornou resposta.");
        lastAnswer = answer.trim();
        $m("#out").value = lastAnswer;

        if (autoApply) await autoApplyQuiz(lastAnswer);
        notify("Análise concluída!");
      } catch (e) {
        $m("#out").value = "Erro:\n\n" + e.message;
        notify("Erro: " + e.message, 3000);
      } finally {
        busy = false;
        $m("#btnGo").disabled = false;
        $m("#btnGo").textContent = "LER E PERGUNTAR À IA";
      }
    };
  }

  // ================= FUNÇÕES COMPARTILHADAS =================
  function lerPagina() {
    const clone = document.body.cloneNode(true);
    ["#hubFloat","#hubToggle","#hubNotify",".modRoot",".modToggle",".modNotify","script","style","noscript","svg","iframe"]
      .forEach(sel => clone.querySelectorAll(sel).forEach(el => el.remove()));
    return (clone.innerText || "").replace(/\n{3,}/g, "\n\n").trim().slice(0, 30000);
  }
  const lerPaginaQuiz = lerPagina;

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

  // ---------- helpers do QuizizzWare (copiados do Script 3) ----------
  function isVisible(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect(); const css = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && css.display !== "none" && css.visibility !== "hidden" && Number(css.opacity) !== 0;
  }
  const clean = v => (v || "").replace(/\s+/g, " ").trim();

  function getDropdowns() {
    const sels = ['button.options-dropdown','[data-cy^="dropdown-"]','[role="combobox"]','[aria-haspopup="listbox"]'];
    const out = [];
    for (const s of sels) { try { document.querySelectorAll(s).forEach(el => { if (el.closest(".modRoot,#hubFloat")) return; if (isVisible(el) && !out.includes(el)) out.push(el); }); } catch {} }
    out.sort((a,b) => { const ra=a.getBoundingClientRect(), rb=b.getBoundingClientRect(); if (Math.abs(ra.top-rb.top)>8) return ra.top-rb.top; return ra.left-rb.left; });
    return out;
  }
  function findOptionsFor(btn) {
    if (!btn) return [];
    const d = btn.getAttribute("aria-describedby");
    if (d) { const p = document.getElementById(d); if (p) { const o = [...p.querySelectorAll("button.dropdown-option, [role='option']")].filter(isVisible); if (o.length) return o.map(el => ({ text: clean(el.innerText), element: el })); } }
    return [...document.querySelectorAll("button.dropdown-option, [role='option']")].filter(isVisible).map(el => ({ text: clean(el.innerText), element: el }));
  }
  function waitForOptions(btn, t=1200) {
    return new Promise(r => { const t0=Date.now(); const tick=()=>{ const o=findOptionsFor(btn); if (o.length) return r(o); if (Date.now()-t0>=t) return r([]); setTimeout(tick,100); }; tick(); });
  }
  async function clickEl(el) {
    if (!el) return false;
    try {
      el.scrollIntoView({ block: "center", behavior: "instant" }); await wait(60);
      el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
      el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      el.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
      el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
      el.click(); return true;
    } catch { return false; }
  }
  async function scanDropdowns() {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(300);
    const btns = getDropdowns(); const fields = [];
    for (let i = 0; i < btns.length; i++) {
      const btn = getDropdowns()[i]; if (!btn || !isVisible(btn)) continue;
      const cur = clean(btn.innerText);
      const ok = await clickEl(btn);
      if (!ok) { fields.push({ campo: i+1, valorAtual: cur, opcoesDetectadas: [] }); continue; }
      const opts = await waitForOptions(btn);
      fields.push({ campo: i+1, valorAtual: cur, opcoesDetectadas: opts.map(o => o.text) });
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await wait(300);
    }
    return fields;
  }
  function getChoices() {
    const sels = ['[data-cy*="answer-option"]','[data-cy*="option-container"]','[data-cy*="option"]','[class*="AnswerOption"]','[class*="answer-option"]','[role="radio"]','[role="checkbox"]'];
    for (const s of sels) {
      try {
        const items = [];
        document.querySelectorAll(s).forEach(el => {
          if (el.closest(".modRoot,#hubFloat")) return;
          if (!isVisible(el)) return;
          if (el.matches("button.options-dropdown, [data-cy^='dropdown-'], .match-order-option-inner")) return;
          const t = clean(el.innerText); if (!t || t.length > 500) return;
          if (/^(enviar|submit|undo|menu|bars)/i.test(t)) return;
          if (/^\d+$/.test(t)) return;
          if (!items.some(i => i.element === el)) items.push({ element: el, text: t });
        });
        if (items.length >= 2) return items;
      } catch {}
    }
    return [];
  }
  function getMatchData() {
    const all = [...document.querySelectorAll(".match-order-option-inner")];
    const prompts = [], tiles = [];
    const seenP = new Set(), seenT = new Set();
    for (const el of all) {
      if (el.closest(".modRoot,#hubFloat") || !isVisible(el)) continue;
      const t = clean(el.innerText); if (!t) continue;
      if (el.classList.contains("is-drop-tile")) { if (!seenT.has(t)) { seenT.add(t); tiles.push({ element: el, text: t }); } }
      else { if (!seenP.has(t)) { seenP.add(t); prompts.push({ element: el, text: t }); } }
    }
    if (!prompts.length && !tiles.length) return null;
    const sort = arr => arr.sort((a,b) => { const ra=a.element.getBoundingClientRect(), rb=b.element.getBoundingClientRect(); if (Math.abs(ra.top-rb.top)>8) return ra.top-rb.top; return ra.left-rb.left; });
    sort(prompts); sort(tiles);
    return { prompts, tiles };
  }
  function getDroppableBlanks() {
    const sels = ['[data-cy^="droppable-blank"]','[class*="droppable-blank"]','[class*="drag-and-drop-blank"]'];
    const out = [];
    for (const s of sels) { try { document.querySelectorAll(s).forEach(el => { if (el.closest(".modRoot,#hubFloat")) return; if (isVisible(el) && !out.includes(el)) out.push(el); }); } catch {} }
    out.sort((a,b) => { const ra=a.getBoundingClientRect(), rb=b.getBoundingClientRect(); if (Math.abs(ra.top-rb.top)>8) return ra.top-rb.top; return ra.left-rb.left; });
    return out;
  }
  function getDraggableItems() {
    const sels = ['[data-cy*="drag-item"]','[draggable="true"]','[class*="drag-item"]','[class*="draggable"]'];
    const out = [];
    for (const s of sels) {
      try {
        document.querySelectorAll(s).forEach(el => {
          if (el.closest(".modRoot,#hubFloat")) return;
          if (!isVisible(el)) return;
          if (el.matches('[data-cy^="droppable-blank"]')) return;
          const t = clean(el.innerText); if (!t || t.length > 200) return;
          if (!out.some(i => i.element === el)) out.push({ element: el, text: t });
        });
        if (out.length >= 2) break;
      } catch {}
    }
    return out;
  }
  const stripLetter = v => { const m = clean(v).match(/^([a-eA-E])\s*[\.\)\-:]\s*(.*)$/); return m ? (m[2] || "").trim() : clean(v); };
  const normalize = v => stripLetter(v).toLowerCase().replace(/[“”"']/g, "").replace(/\s+/g, " ").trim();
  function extractLetter(v) { const s = clean(v); if (/^[a-eA-E]$/.test(s)) return { letter: s.toLowerCase(), rest: "" }; const m = s.match(/^([a-eA-E])\s*[\.\)\-:]\s*(.*)$/); if (m) return { letter: m[1].toLowerCase(), rest: (m[2] || "").trim() }; return null; }
  function matchOption(sug, opts) {
    if (!sug || !opts?.length) return "";
    const raw = clean(sug); if (!raw || /^indeterminado$/i.test(raw)) return "";
    const li = extractLetter(raw);
    if (li) { for (const o of opts) { const ol = extractLetter(o); if (ol && ol.letter === li.letter) return o; } }
    const s = normalize(raw); if (!s) return "";
    for (const o of opts) if (normalize(o) === s) return o;
    for (const o of opts) { const oo = normalize(o); if (oo.length >= 3 && s.length >= 3 && (s.includes(oo) || oo.includes(s))) return o; }
    return "";
  }
  function parseNumbered(text) {
    if (!text) return [];
    const map = {}; const re = /^\s*(\d{1,3})\s*[\.\)\-:]\s*(.+?)\s*$/gm; let m;
    while ((m = re.exec(text)) !== null) { const n = parseInt(m[1],10); if (!map[n]) map[n] = m[2].trim(); }
    return Object.keys(map).map(Number).sort((a,b) => a-b).map(n => ({ n, text: map[n] }));
  }

  function buildPromptQuiz(data, extra) {
    const type = data.tipoQuestao || "";
    const fields = data.menus || [];
    const choices = data.alternativas || [];
    const blanks = data.blanks || [];
    const draggables = data.itensArrastaveis || [];
    const match = data.associacao;

    const instr = {
      vf: "\nAnalise cada afirmação. Responda na ordem: número, sugestão (V/F/Indeterminado) e justificativa curta.",
      alternativa: "\nIdentifique a alternativa CORRETA. Responda com LETRA e TEXTO exato. Ex.: \"B) Falso\".",
      multi: "\nDiga quais alternativas devem ser assinaladas, com LETRA e TEXTO.",
      dragdrop: "\nResponda CADA blank na ordem, formato \"1. <item exato>\".",
      match: "\nAssocie cada prompt com uma região. Formato \"1. <região exata>\"."
    };

    let extraInstr = "";
    if (type === "vf" && fields.length) {
      extraInstr = `\nATENÇÃO: ${fields.length} dropdown(s). Responda CADA campo na ordem.\nFORMATO:\n1. <texto exato>\n2. <texto exato>\n...\nCopie LITERALMENTE de "opcoesDetectadas".`;
    } else if ((type === "alternativa" || type === "multi") && choices.length) {
      extraInstr = `\nATENÇÃO: ${choices.length} alternativa(s). Responda com LETRA e TEXTO EXATO.${type==="multi" ? "\nSe várias, liste numeradas." : "\nUma linha: \"B) Texto\"."}`;
    } else if (type === "dragdrop" && blanks.length) {
      extraInstr = `\nATENÇÃO: ${blanks.length} blank(s). Itens disponíveis: ${JSON.stringify(draggables)}.\nFORMATO:\n1. <item exato>\n2. <item exato>\n...`;
    } else if (type === "match" && match?.prompts?.length) {
      extraInstr = `\nATENÇÃO: associação. Prompts:\n${match.prompts.map((p,i)=>`${i+1}. ${p.texto}`).join("\n")}\nRegiões:\n${match.regioes.map((r,i)=>`${i+1}. ${r.texto}`).join("\n")}\nFORMATO:\n1. <região exata>\n2. <região exata>\n...`;
    }

    return `Assistente de estudos. Responda em português do Brasil.\nModo: ${modeNames[type] || "Alternativa"}\n${instr[type] || ""}\n${extraInstr}\nOrientação extra: ${extra || "Nenhuma."}\n\nDADOS DA PÁGINA (JSON):\n${JSON.stringify(data, null, 2)}`;
  }

  async function autoApplyQuiz(aiText) {
    if (!autoApply) return;
    const parsed = parseNumbered(aiText);
    const byNum = {}; parsed.forEach(p => byNum[p.n] = p.text);

    if (lastType === "vf" && lastFields.length) {
      for (const f of lastFields) {
        const sug = byNum[f.campo]; if (!sug) continue;
        const matched = matchOption(sug, f.opcoesDetectadas); if (!matched) continue;
        const btn = getDropdowns()[f.campo - 1]; if (!btn) continue;
        await clickEl(btn); await wait(200);
        const opts = await waitForOptions(btn);
        const chosen = opts.find(o => normalize(o.text) === normalize(matched));
        if (chosen) await clickEl(chosen.element);
        await wait(250);
      }
    } else if (lastType === "dragdrop" && lastBlanks.length) {
      const opts = lastDraggables.map(d => d.text);
      for (let i = 0; i < lastBlanks.length; i++) {
        const sug = byNum[i+1]; if (!sug) continue;
        const matched = matchOption(sug, opts); if (!matched) continue;
        const src = lastDraggables.find(d => normalize(d.text) === normalize(matched));
        if (src) await pointerDrag(src.element, lastBlanks[i]);
        await wait(300);
      }
    } else if (lastType === "match" && lastMatch) {
      const tiles = lastMatch.tiles.map(t => t.text);
      for (let i = 0; i < lastMatch.prompts.length; i++) {
        const sug = byNum[i+1]; if (!sug) continue;
        const matched = matchOption(sug, tiles); if (!matched) continue;
        const tile = lastMatch.tiles.find(t => normalize(t.text) === normalize(matched));
        if (tile) {
          await clickEl(lastMatch.prompts[i].element); await wait(200);
          await clickEl(tile.element); await wait(300);
        }
      }
    } else if ((lastType === "alternativa" || lastType === "multi") && lastChoices.length) {
      const answers = parsed.length ? parsed.map(p => p.text) : [aiText];
      for (const ans of answers) {
        const li = extractLetter(ans);
        let idx = -1;
        if (li) for (let i = 0; i < lastChoices.length; i++) { const cl = extractLetter(lastChoices[i].text); if (cl && cl.letter === li.letter) { idx = i; break; } }
        if (idx === -1) { const s = normalize(ans); for (let i = 0; i < lastChoices.length; i++) if (normalize(lastChoices[i].text) === s) { idx = i; break; } }
        if (idx >= 0) { await clickEl(lastChoices[idx].element); await wait(300); }
      }
    }
  }

  async function pointerDrag(src, tgt) {
    if (!src || !tgt) return;
    const s = src.getBoundingClientRect(), t = tgt.getBoundingClientRect();
    const sx = s.left + s.width/2, sy = s.top + s.height/2;
    const ex = t.left + t.width/2, ey = t.top + t.height/2;
    const fire = (type, x, y, el) => {
      el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 1, clientX: x, clientY: y, button: 0, buttons: type==="pointerup"?0:1 }));
      el.dispatchEvent(new MouseEvent(type.replace("pointer","mouse"), { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 }));
    };
    src.scrollIntoView({ block: "center", behavior: "instant" }); await wait(60);
    fire("pointerdown", sx, sy, src); await wait(60);
    for (let i = 1; i <= 15; i++) {
      const p = i/15; const x = sx + (ex-sx)*p, y = sy + (ey-sy)*p;
      const el = document.elementFromPoint(x,y) || tgt;
      fire("pointermove", x, y, el); await wait(16);
    }
    fire("pointerup", ex, ey, tgt);
    await wait(200);
  }

  // ================= ROUTER DOS BOTÕES DO HUB =================
  const abertos = {};
  gui.querySelectorAll(".hubBtn[data-mod]").forEach(btn => {
    btn.addEventListener("click", () => {
      const mod = btn.dataset.mod;
      // fecha outros módulos
      Object.keys(abertos).forEach(k => {
        if (k !== mod) { abertos[k]?.remove(); delete abertos[k]; }
      });
      if (abertos[mod]) { abertos[mod].remove(); delete abertos[mod]; return; }
      setMinimized(true);
      if (mod === "redacao") abrirRedacao();
      else if (mod === "leiaware") abrirLeiaWare();
      else if (mod === "quizizz") abrirQuizizz();
      // guarda referência
      const root = document.getElementById("mod" + mod.charAt(0).toUpperCase() + mod.slice(1));
      if (root) {
        abertos[mod] = root;
        const obs = new MutationObserver(() => {
          if (!document.body.contains(root)) { delete abertos[mod]; obs.disconnect(); }
        });
        obs.observe(document.body, { childList: true, subtree: false });
      }
    });
  });

  // botão fechar do módulo já existe (voltar) — mas precisa reabrir o hub
  // patch: quando qualquer .modBack é clicado, mostra hub
  document.addEventListener("click", e => {
    if (e.target.closest(".modBack")) {
      setMinimized(false);
    }
  });

  // ================= START =================
  notify("HUB carregado! Escolha um módulo.");
  console.log("[HUB] Pronto. Módulos: redacao / leiaware / quizizz");
})();