
(() => {
  "use strict";

  // PORTUGA HUB — interface visual
  // Ordem correta:
  // 1. RedaçãoWare = Script 1
  // 2. LeiaWare    = Script 2
  // 3. QuizizzWare = Script 3

  document.getElementById("PORTUGA_HUB")?.remove();
  document.getElementById("PORTUGA_HUB_STYLE")?.remove();
  document.getElementById("PORTUGA_MODULE")?.remove();
  document.getElementById("PORTUGA_MODULE_STYLE")?.remove();

  const style = document.createElement("style");
  style.id = "PORTUGA_HUB_STYLE";

  style.textContent = `
    #PORTUGA_HUB, #PORTUGA_MODULE {
      box-sizing: border-box;
      font-family: Arial, sans-serif;
      color: #fff;
    }

    #PORTUGA_HUB *, #PORTUGA_MODULE * {
      box-sizing: border-box;
    }

    #PORTUGA_HUB {
      position: fixed;
      z-index: 2147483646;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: min(390px, calc(100vw - 24px));
      padding: 22px;
      overflow: hidden;
      border: 1px solid #ffffff35;
      border-radius: 23px;
      background: rgba(18, 18, 23, .70);
      backdrop-filter: blur(25px) saturate(160%);
      -webkit-backdrop-filter: blur(25px) saturate(160%);
      box-shadow: 0 20px 70px #000a, inset 0 1px 1px #ffffff30;
      isolation: isolate;
    }

    #PORTUGA_HUB::before,
    #PORTUGA_MODULE::before {
      content: "";
      position: absolute;
      inset: -100%;
      z-index: -1;
      pointer-events: none;
      background: conic-gradient(
        from 0deg,
        transparent,
        #ffffff12,
        transparent,
        #ffffff20,
        transparent
      );
      animation: pghLiquid 12s linear infinite;
    }

    @keyframes pghLiquid {
      to { transform: rotate(360deg); }
    }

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
      to { transform: translate(35px, 25px) scale(1.25); }
    }

    .pghHeader {
      text-align: center;
      margin-bottom: 23px;
    }

    .pghBrand {
      font-size: 23px;
      font-weight: 900;
      letter-spacing: 3px;
    }

    .pghSubtitle {
      color: #aaaab7;
      font-size: 11px;
      margin-top: 7px;
      letter-spacing: 1.5px;
    }

    .pghGrid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .pghTile {
      aspect-ratio: 1 / 1;
      min-width: 0;
      border: 1px solid #ffffff30;
      border-radius: 15px;
      background: linear-gradient(145deg, #ffffff20, #ffffff06);
      color: #fff;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: .2s ease;
      -webkit-tap-highlight-color: transparent;
      box-shadow: inset 0 1px 1px #ffffff20;
    }

    .pghTile:active {
      transform: scale(.94);
      background: #ffffff30;
    }

    .pghIcon {
      width: 39px;
      height: 39px;
      display: grid;
      place-items: center;
      border: 1px solid #ffffff35;
      border-radius: 12px;
      background: #ffffff12;
      font-size: 20px;
    }

    .pghName {
      font-size: 10px;
      font-weight: 800;
      text-align: center;
      letter-spacing: .2px;
    }

    .pghFooter {
      text-align: center;
      color: #777783;
      font-size: 10px;
      margin-top: 19px;
      letter-spacing: 1px;
    }

    #PORTUGA_MODULE {
      position: fixed;
      z-index: 2147483646;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: min(355px, calc(100vw - 22px));
      max-height: calc(100dvh - 30px);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 17px;
      border: 1px solid #ffffff35;
      border-radius: 21px;
      background: rgba(15, 15, 20, .78);
      backdrop-filter: blur(25px) saturate(160%);
      -webkit-backdrop-filter: blur(25px) saturate(160%);
      box-shadow: 0 20px 70px #000b, inset 0 1px 1px #ffffff30;
      isolation: isolate;
      scrollbar-width: thin;
      scrollbar-color: #555 transparent;
    }

    .pghModuleHeader {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 13px;
      cursor: grab;
      touch-action: none;
    }

    .pghModuleTitle {
      font-size: 17px;
      font-weight: 900;
      letter-spacing: 1.2px;
    }

    .pghClose {
      width: 29px;
      height: 29px;
      border: 1px solid #ffffff25;
      border-radius: 9px;
      background: #ffffff10;
      color: white;
      font-size: 17px;
      cursor: pointer;
    }

    .pghLine {
      height: 1px;
      margin-bottom: 14px;
      background: linear-gradient(90deg, transparent, #ffffff55, transparent);
    }

    .pghLabel {
      display: block;
      color: #aaaab5;
      font-size: 9px;
      font-weight: bold;
      letter-spacing: 1.2px;
      margin: 13px 0 7px;
    }

    .pghButton {
      width: 100%;
      min-height: 39px;
      margin-top: 8px;
      padding: 10px;
      border: 1px solid #ffffff24;
      border-radius: 10px;
      background: linear-gradient(135deg, #ffffff1c, #ffffff08);
      color: #eee;
      font-size: 11px;
      font-weight: bold;
      letter-spacing: .5px;
    }

    .pghButton.primary {
      background: linear-gradient(110deg, #fff, #c7c7d0);
      color: #111;
    }

    .pghButton:disabled,
    .pghInput:disabled,
    .pghArea:disabled,
    .pghCheck:disabled {
      opacity: .75;
      cursor: default;
    }

    .pghInput, .pghArea {
      display: block;
      width: 100%;
      padding: 10px;
      border: 1px solid #ffffff20;
      border-radius: 9px;
      background: #0005;
      color: #eee;
      font: 11px Arial, sans-serif;
      resize: vertical;
    }

    .pghArea {
      min-height: 65px;
    }

    .pghRow {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 10px;
      margin-top: 7px;
      border: 1px solid #ffffff1c;
      border-radius: 9px;
      background: #ffffff09;
      color: #ddd;
      font-size: 11px;
      font-weight: bold;
    }

    .pghCheck {
      accent-color: white;
    }

    .pghStatus {
      margin-top: 11px;
      padding: 9px;
      border: 1px solid #ffffff15;
      border-radius: 9px;
      background: #ffffff08;
      color: #a5a5af;
      text-align: center;
      font-size: 10px;
    }

    .pghResult {
      min-height: 75px;
      padding: 10px;
      border: 1px solid #ffffff18;
      border-radius: 9px;
      background: #0004;
      color: #aaa;
      font-size: 11px;
      line-height: 1.5;
    }

    .pghImage {
      padding: 15px;
      border: 1px dashed #ffffff35;
      border-radius: 10px;
      background: #ffffff08;
      text-align: center;
      color: #aaa;
      font-size: 11px;
    }

    @media (max-width: 350px) {
      #PORTUGA_HUB { padding: 15px; }
      .pghGrid { gap: 7px; }
      .pghName { font-size: 9px; }
    }
  `;

  document.head.appendChild(style);

  const hub = document.createElement("div");
  hub.id = "PORTUGA_HUB";

  hub.innerHTML = `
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

  document.body.appendChild(hub);

  const moduleTemplates = {

    // SCRIPT 1 — REDAÇÃOWARE
    redacao: `
      <span class="pghLabel">CONFIGURAÇÕES</span>

      <button class="pghButton" disabled>API · CONFIGURAÇÃO</button>

      <button class="pghButton" disabled>NÍVEL: MÉDIO</button>

      <button class="pghButton primary" disabled>
        GERAR REDAÇÃO
      </button>

      <span class="pghLabel">STATUS</span>
      <div class="pghStatus">Aguardando configuração</div>
    `,

    // SCRIPT 2 — LEIAWARE
    leia: `
      <span class="pghLabel">CONFIGURAÇÕES</span>

      <button class="pghButton" disabled>API · CONFIGURAÇÃO</button>

      <div class="pghRow">
        <input class="pghCheck" type="checkbox" disabled>
        <span>AUTO ANSWER</span>
      </div>

      <div class="pghRow">
        <input class="pghCheck" type="checkbox" disabled>
        <span>AUTO NEXT PAGE</span>
      </div>

      <div class="pghRow">
        <input class="pghCheck" type="checkbox" disabled>
        <span>TIMER BYPASS</span>
      </div>

      <span class="pghLabel">TEMPO POR PÁGINA (S)</span>
      <input class="pghInput" type="number" value="1800" disabled>

      <button class="pghButton primary" disabled>INICIAR</button>

      <div class="pghStatus">Configure e clique INICIAR</div>
      <div class="pghStatus">0 páginas</div>
    `,

    // SCRIPT 3 — QUIZIZZWARE
    quizizz: `
      <div class="pghRow">
        <input class="pghCheck" type="checkbox" checked disabled>
        <span>RESPONDER AUTOMATICAMENTE</span>
      </div>

      <span class="pghLabel">FOTO DA QUESTÃO (OPCIONAL)</span>

      <div class="pghImage">
        <div style="font-size:25px;margin-bottom:7px">▧</div>
        ANEXAR FOTO
      </div>

      <span class="pghLabel">ORIENTAÇÃO EXTRA (OPCIONAL)</span>
      <textarea class="pghArea" disabled
        placeholder="Ex.: explique os conceitos envolvidos na pergunta..."></textarea>

      <button class="pghButton primary" disabled>
        LER E PERGUNTAR À IA
      </button>

      <span class="pghLabel">APLICAR RESPOSTA</span>
      <div class="pghResult">
        Clique em LER E PERGUNTAR À IA para detectar.
      </div>

      <span class="pghLabel">RESULTADO DA IA</span>
      <textarea class="pghArea" disabled
        placeholder="A leitura e a análise aparecerão aqui..."></textarea>

      <button class="pghButton" disabled>COPIAR RESULTADO</button>
    `
  };

  function openModule(name) {
    const titles = {
      redacao: "REDAÇÃOWARE",
      leia: "LEIAWARE",
      quizizz: "QUIZIZZWARE"
    };

    // Remove o menu permanentemente.
    hub.remove();
    style.remove();

    const moduleStyle = document.createElement("style");
    moduleStyle.id = "PORTUGA_MODULE_STYLE";
    moduleStyle.textContent = `
      #PORTUGA_MODULE::after {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 60%;
        height: 100%;
        pointer-events: none;
        background: linear-gradient(100deg, transparent, #ffffff0b, transparent);
        animation: pghShine 6s ease-in-out infinite;
      }

      @keyframes pghShine {
        0%, 30% { left: -100%; }
        70%, 100% { left: 150%; }
      }
    `;

    document.head.appendChild(moduleStyle);

    const panel = document.createElement("div");
    panel.id = "PORTUGA_MODULE";

    panel.innerHTML = `
      <div class="pghBlob one"></div>
      <div class="pghBlob two"></div>

      <div class="pghModuleHeader" id="pghModuleDrag">
        <div class="pghModuleTitle">${titles[name]}</div>
        <button class="pghClose" id="pghClose" title="Fechar">×</button>
      </div>

      <div class="pghLine"></div>

      ${moduleTemplates[name]}
    `;

    document.body.appendChild(panel);

    // Fechar remove somente a interface aberta.
    document.getElementById("pghClose").onclick = () => {
      panel.remove();
      moduleStyle.remove();
    };

    // Arrastar a interface.
    const handle = document.getElementById("pghModuleDrag");
    let drag = null;

    handle.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;

      const rect = panel.getBoundingClientRect();

      drag = {
        id: e.pointerId,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };

      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    handle.addEventListener("pointermove", e => {
      if (!drag || drag.id !== e.pointerId) return;

      const x = Math.max(
        0,
        Math.min(innerWidth - panel.offsetWidth, e.clientX - drag.x)
      );

      const y = Math.max(
        0,
        Math.min(innerHeight - panel.offsetHeight, e.clientY - drag.y)
      );

      panel.style.left = x + "px";
      panel.style.top = y + "px";
      panel.style.transform = "none";
    });

    const stopDrag = e => {
      if (drag && drag.id === e.pointerId) drag = null;
    };

    handle.addEventListener("pointerup", stopDrag);
    handle.addEventListener("pointercancel", stopDrag);
  }

  // Um clique abre diretamente a interface selecionada.
  hub.querySelectorAll("[data-module]").forEach(button => {
    button.addEventListener("click", () => {
      openModule(button.dataset.module);
    });
  });

})();
