
(() => {
  "use strict";

  // PORTUGA HUB — VISUAL
  // 1. RedaçãoWare = Script 1
  // 2. LeiaWare = Script 2
  // 3. QuizizzWare = Script 3

  document.getElementById("PORTUGA_HUB")?.remove();
  document.getElementById("PORTUGA_MODULE")?.remove();
  document.getElementById("PORTUGA_HUB_STYLE")?.remove();
  document.getElementById("PORTUGA_MODULE_STYLE")?.remove();

  const css = document.createElement("style");
  css.id = "PORTUGA_HUB_STYLE";

  css.textContent = `
    #PORTUGA_HUB, #PORTUGA_MODULE {
      box-sizing: border-box;
      font-family: Arial, sans-serif;
      color: white;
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
      background: rgba(18,18,23,.76);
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
        #ffffff18,
        transparent,
        #ffffff20,
        transparent
      );
      animation: pghRotate 12s linear infinite;
    }

    @keyframes pghRotate {
      to { transform: rotate(360deg); }
    }

    .pghBlob {
      position: absolute;
      z-index: -1;
      width: 170px;
      height: 170px;
      border-radius: 50%;
      filter: blur(45px);
      opacity: .24;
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
      to { transform: translate(35px,25px) scale(1.25); }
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
      grid-template-columns: repeat(3,minmax(0,1fr));
      gap: 10px;
    }

    .pghTile {
      aspect-ratio: 1;
      min-width: 0;
      border: 1px solid #ffffff30;
      border-radius: 15px;
      background: linear-gradient(145deg,#ffffff20,#ffffff06);
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: .2s;
      -webkit-tap-highlight-color: transparent;
    }

    .pghTile:active {
      transform: scale(.94);
      background: #ffffff35;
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
      transform: translate(-50%,-50%);
      width: min(355px,calc(100vw - 22px));
      max-height: calc(100dvh - 30px);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 17px;
      border: 1px solid #ffffff35;
      border-radius: 21px;
      background: rgba(15,15,20,.82);
      backdrop-filter: blur(25px) saturate(160%);
      -webkit-backdrop-filter: blur(25px) saturate(160%);
      box-shadow: 0 20px 70px #000b,inset 0 1px 1px #ffffff30;
      isolation: isolate;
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
      background: linear-gradient(90deg,transparent,#ffffff55,transparent);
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
      background: linear-gradient(135deg,#ffffff1c,#ffffff08);
      color: #eee;
      font-size: 11px;
      font-weight: bold;
      letter-spacing: .5px;
      cursor: pointer;
      transition: .15s;
    }

    .pghButton.primary {
      background: linear-gradient(110deg,#fff,#c7c7d0);
      color: #111;
    }

    .pghButton:active {
      transform: scale(.97);
      filter: brightness(1.3);
    }

    .pghInput, .pghArea {
      display: block;
      width: 100%;
      padding: 10px;
      border: 1px solid #ffffff20;
      border-radius: 9px;
      background: #0005;
      color: #eee;
      font: 11px Arial,sans-serif;
      outline: none;
    }

    .pghInput:focus, .pghArea:focus {
      border-color: #ffffff80;
    }

    .pghArea {
      min-height: 65px;
      resize: vertical;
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
      width: 15px;
      height: 15px;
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
      cursor: pointer;
    }

    .pghImage:active {
      background: #ffffff18;
    }
  `;

  document.head.appendChild(css);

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

  const templates = {

    // SCRIPT 1 — REDAÇÃOWARE
    redacao: `
      <span class="pghLabel">CONFIGURAÇÕES</span>

      <button class="pghButton">API · CONFIGURAÇÃO</button>

      <span class="pghLabel">TEMA DA REDAÇÃO</span>
      <input class="pghInput" placeholder="Digite o tema...">

      <span class="pghLabel">NÍVEL</span>
      <select class="pghInput">
        <option>Fácil</option>
        <option selected>Médio</option>
        <option>Difícil</option>
      </select>

      <span class="pghLabel">CONTEÚDO</span>
      <textarea class="pghArea" placeholder="Sua redação aparecerá aqui..."></textarea>

      <button class="pghButton primary">GERAR REDAÇÃO</button>

      <div class="pghStatus">Interface visual</div>
    `,

    // SCRIPT 2 — LEIAWARE
    leia: `
      <span class="pghLabel">CONFIGURAÇÕES</span>

      <button class="pghButton">API · CONFIGURAÇÃO</button>

      <div class="pghRow">
        <input class="pghCheck" type="checkbox">
        <span>RESPONDER AUTOMATICAMENTE</span>
      </div>

      <div class="pghRow">
        <input class="pghCheck" type="checkbox">
        <span>AVANÇAR PÁGINA</span>
      </div>

      <span class="pghLabel">TEMPO POR PÁGINA</span>
      <input class="pghInput" type="number" value="1800">

      <button class="pghButton primary">INICIAR</button>

      <div class="pghStatus">Aguardando configuração</div>
      <div class="pghStatus">0 páginas</div>
    `,

    // SCRIPT 3 — QUIZIZZWARE
    quizizz: `
      <div class="pghRow">
        <input class="pghCheck" type="checkbox" checked>
        <span>RESPONDER AUTOMATICAMENTE</span>
      </div>

      <span class="pghLabel">IMAGEM DA QUESTÃO</span>

      <div class="pghImage">
        <div style="font-size:25px;margin-bottom:7px">▧</div>
        ANEXAR FOTO
      </div>

      <span class="pghLabel">ORIENTAÇÃO EXTRA</span>
      <textarea class="pghArea"
        placeholder="Digite uma orientação..."></textarea>

      <button class="pghButton primary">
        LER E PERGUNTAR À IA
      </button>

      <span class="pghLabel">RESPOSTA DETECTADA</span>
      <div class="pghResult">
        O resultado aparecerá aqui.
      </div>

      <span class="pghLabel">RESULTADO DA IA</span>
      <textarea class="pghArea"
        placeholder="Resultado..."></textarea>

      <button class="pghButton">COPIAR RESULTADO</button>
    `
  };

  function abrirModulo(nome) {
    const titulos = {
      redacao: "REDAÇÃOWARE",
      leia: "LEIAWARE",
      quizizz: "QUIZIZZWARE"
    };

    hub.remove();
    css.remove();

    const moduleCss = document.createElement("style");
    moduleCss.id = "PORTUGA_MODULE_STYLE";
    moduleCss.textContent = `
      #PORTUGA_MODULE::after {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 60%;
        height: 100%;
        pointer-events: none;
        background: linear-gradient(100deg,transparent,#ffffff0b,transparent);
        animation: pghShine 6s ease-in-out infinite;
      }

      @keyframes pghShine {
        0%,30% { left: -100%; }
        70%,100% { left: 150%; }
      }
    `;

    document.head.appendChild(moduleCss);

    const panel = document.createElement("div");
    panel.id = "PORTUGA_MODULE";

    panel.innerHTML = `
      <div class="pghBlob one"></div>
      <div class="pghBlob two"></div>

      <div class="pghModuleHeader" id="pghDrag">
        <div class="pghModuleTitle">${titulos[nome]}</div>
        <button class="pghClose" id="pghClose">×</button>
      </div>

      <div class="pghLine"></div>

      ${templates[nome]}
    `;

    document.body.appendChild(panel);

    // Botão fechar: remove apenas a interface aberta.
    panel.querySelector("#pghClose").addEventListener("click", () => {
      panel.remove();
      moduleCss.remove();
    });

    // Os botões internos são clicáveis, mas não executam ações.
    panel.querySelectorAll(".pghButton, .pghImage").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.animate(
          [
            { opacity: 1, transform: "scale(1)" },
            { opacity: .65, transform: "scale(.97)" },
            { opacity: 1, transform: "scale(1)" }
          ],
          { duration: 180 }
        );
      });
    });

    // Arrastar janela pelo cabeçalho.
    const handle = panel.querySelector("#pghDrag");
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

    const parar = e => {
      if (drag && drag.id === e.pointerId) drag = null;
    };

    handle.addEventListener("pointerup", parar);
    handle.addEventListener("pointercancel", parar);
  }

  // Seleção dos módulos.
  hub.querySelectorAll("[data-module]").forEach(btn => {
    btn.addEventListener("click", () => {
      abrirModulo(btn.dataset.module);
    });
  });

})();
