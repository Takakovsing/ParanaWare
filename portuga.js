
(() => {
  "use strict";

  document.querySelector("#PORTUGA_HUB")?.remove();
  document.querySelector("#PORTUGA_MODULE")?.remove();
  document.querySelector("#PORTUGA_STYLE")?.remove();

  const style = document.createElement("style");
  style.id = "PORTUGA_STYLE";

  style.textContent = `
    #PORTUGA_HUB, #PORTUGA_MODULE {
      font-family: Arial, sans-serif;
      color: white;
      box-sizing: border-box;
    }

    #PORTUGA_HUB *, #PORTUGA_MODULE * {
      box-sizing: border-box;
    }

    #PORTUGA_HUB, #PORTUGA_MODULE {
      background: rgba(15,16,22,.78);
      backdrop-filter: blur(28px) saturate(160%);
      -webkit-backdrop-filter: blur(28px) saturate(160%);
      border: 1px solid #ffffff30;
      box-shadow: 0 20px 70px #000b, inset 0 1px #ffffff25;
      overflow: hidden;
      isolation: isolate;
    }

    #PORTUGA_HUB {
      position: fixed;
      z-index: 2147483646;
      width: min(390px, calc(100vw - 24px));
      top: 50%;
      left: 50%;
      transform: translate(-50%,-50%);
      padding: 20px;
      border-radius: 23px;
    }

    #PORTUGA_HUB::before, #PORTUGA_MODULE::before {
      content: "";
      position: absolute;
      inset: -100%;
      z-index: -1;
      pointer-events: none;
      background: conic-gradient(
        transparent, #ffffff20, transparent, #ffffff12, transparent
      );
      animation: liquidTurn 12s linear infinite;
    }

    @keyframes liquidTurn {
      to { transform: rotate(360deg); }
    }

    .liquidBlob {
      position: absolute;
      width: 160px;
      height: 160px;
      border-radius: 50%;
      filter: blur(48px);
      opacity: .25;
      z-index: -1;
      pointer-events: none;
      animation: liquidFloat 8s ease-in-out infinite alternate;
    }

    .liquidBlob.a {
      background: #8b8bff;
      top: -90px;
      left: -80px;
    }

    .liquidBlob.b {
      background: #579cff;
      right: -90px;
      bottom: -100px;
      animation-delay: -4s;
    }

    @keyframes liquidFloat {
      to { transform: translate(35px,25px) scale(1.3); }
    }

    .hubHeading {
      text-align: center;
      margin-bottom: 22px;
    }

    .hubHeading strong {
      display: block;
      font-size: 23px;
      letter-spacing: 3px;
    }

    .hubHeading small {
      display: block;
      color: #aaa;
      font-size: 10px;
      letter-spacing: 2px;
      margin-top: 7px;
    }

    .hubGrid {
      display: grid;
      grid-template-columns: repeat(3,1fr);
      gap: 10px;
    }

    .hubTile {
      aspect-ratio: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 12px;
      border: 1px solid #ffffff30;
      border-radius: 15px;
      background: linear-gradient(145deg,#ffffff20,#ffffff06);
      color: white;
      cursor: pointer;
      transition: .2s;
    }

    .hubTile:active {
      transform: scale(.94);
    }

    .hubIcon {
      width: 42px;
      height: 42px;
      border: 1px solid #ffffff35;
      background: #ffffff12;
      border-radius: 13px;
      display: grid;
      place-items: center;
      font-size: 21px;
    }

    .hubTile span:last-child {
      font-size: 10px;
      font-weight: bold;
    }

    .hubFooter {
      text-align: center;
      color: #777;
      font-size: 9px;
      letter-spacing: 2px;
      margin-top: 19px;
    }

    #PORTUGA_MODULE {
      position: fixed;
      z-index: 2147483646;
      width: min(370px, calc(100vw - 20px));
      max-height: calc(100dvh - 24px);
      overflow-y: auto;
      top: 50%;
      left: 50%;
      transform: translate(-50%,-50%);
      border-radius: 22px;
      padding: 16px;
    }

    .moduleTop {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
      cursor: grab;
      touch-action: none;
    }

    .moduleTop strong {
      font-size: 16px;
      letter-spacing: 1.5px;
    }

    .closeModule {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      background: #ffffff12;
      border: 1px solid #ffffff30;
      color: white;
      font-size: 18px;
      cursor: pointer;
    }

    .moduleLine {
      height: 1px;
      background: linear-gradient(90deg,transparent,#ffffff55,transparent);
      margin-bottom: 15px;
    }

    .guiSection {
      border: 1px solid #ffffff20;
      background: #ffffff08;
      border-radius: 13px;
      padding: 12px;
      margin-bottom: 11px;
    }

    .guiSectionTitle {
      font-size: 9px;
      font-weight: bold;
      color: #aaa;
      letter-spacing: 1.5px;
      margin-bottom: 10px;
    }

    .guiButton {
      min-height: 38px;
      border: 1px solid #ffffff28;
      background: linear-gradient(135deg,#ffffff1c,#ffffff08);
      border-radius: 10px;
      color: white;
      font-size: 10px;
      font-weight: bold;
      padding: 10px;
      cursor: pointer;
      transition: .15s;
    }

    .guiButton:active {
      transform: scale(.96);
      background: #ffffff30;
    }

    .guiButton.primary {
      background: linear-gradient(110deg,#fff,#bfc2d0);
      color: #111;
    }

    .guiButton.full {
      width: 100%;
      margin-top: 7px;
    }

    .guiInput, .guiSelect, .guiArea {
      width: 100%;
      border: 1px solid #ffffff25;
      border-radius: 9px;
      background: #0005;
      color: white;
      padding: 11px;
      font-size: 11px;
      outline: none;
    }

    .guiArea {
      min-height: 85px;
      resize: vertical;
    }

    .guiInput:focus, .guiSelect:focus, .guiArea:focus {
      border-color: #ffffff80;
    }

    .guiSelect option {
      background: #17171d;
      color: white;
    }

    .guiToggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px;
      border: 1px solid #ffffff18;
      background: #ffffff08;
      border-radius: 9px;
      font-size: 10px;
      margin-top: 7px;
    }

    .guiToggle input {
      width: 17px;
      height: 17px;
      accent-color: white;
    }

    .guiGrid {
      display: grid;
      grid-template-columns: repeat(2,1fr);
      gap: 8px;
    }

    .guiSquare {
      min-height: 70px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 7px;
      border: 1px solid #ffffff25;
      border-radius: 11px;
      background: #ffffff0c;
      color: white;
      font-size: 10px;
      cursor: pointer;
    }

    .guiSquare b {
      font-size: 19px;
    }

    .guiSquare:active {
      background: #ffffff28;
      transform: scale(.97);
    }

    .guiPreview {
      min-height: 105px;
      border: 1px solid #ffffff20;
      border-radius: 10px;
      background: #0005;
      padding: 12px;
      color: #aaa;
      font-size: 11px;
    }

    .guiUpload {
      min-height: 100px;
      border: 1px dashed #ffffff45;
      border-radius: 12px;
      background: #ffffff08;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      color: #aaa;
      cursor: pointer;
    }

    .guiUpload b {
      font-size: 27px;
      color: white;
    }

    .guiStatus {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #aaa;
      font-size: 10px;
      padding: 9px;
      border-radius: 9px;
      background: #ffffff08;
    }

    .guiDot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #999;
    }

    .guiResult {
      min-height: 75px;
      border: 1px solid #ffffff20;
      border-radius: 10px;
      background: #0005;
      padding: 11px;
      color: #aaa;
      font-size: 11px;
    }

    @media(max-width:350px) {
      #PORTUGA_HUB { padding: 14px; }
      .hubGrid { gap: 6px; }
      .hubTile span:last-child { font-size: 9px; }
    }
  `;

  document.head.appendChild(style);

  const hub = document.createElement("div");
  hub.id = "PORTUGA_HUB";

  hub.innerHTML = `
    <div class="liquidBlob a"></div>
    <div class="liquidBlob b"></div>

    <div class="hubHeading">
      <strong>PORTUGA HUB</strong>
      <small>SELECIONE UMA INTERFACE</small>
    </div>

    <div class="hubGrid">
      <button class="hubTile" data-open="redacao">
        <span class="hubIcon">✎</span>
        <span>RedaçãoWare</span>
      </button>

      <button class="hubTile" data-open="leia">
        <span class="hubIcon">▤</span>
        <span>LeiaWare</span>
      </button>

      <button class="hubTile" data-open="quizizz">
        <span class="hubIcon">◇</span>
        <span>QuizizzWare</span>
      </button>
    </div>

    <div class="hubFooter">PORTUGA SYSTEMS</div>
  `;

  document.body.appendChild(hub);

  const interfaces = {

    // SCRIPT 1 — REDAÇÃOWARE
    redacao: `
      <div class="guiSection">
        <div class="guiSectionTitle">FERRAMENTAS</div>
        <div class="guiGrid">
          <button class="guiSquare"><b>✎</b>Editor</button>
          <button class="guiSquare"><b>⚙</b>Configurações</button>
        </div>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">TEMA</div>
        <input class="guiInput" placeholder="Digite o tema da redação">

        <div class="guiSectionTitle" style="margin-top:13px">NÍVEL</div>
        <select class="guiSelect">
          <option>Fácil</option>
          <option selected>Médio</option>
          <option>Avançado</option>
        </select>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">EDITOR DE REDAÇÃO</div>
        <textarea class="guiArea" placeholder="Escreva ou visualize sua redação..."></textarea>
        <button class="guiButton primary full">GERAR REDAÇÃO</button>
        <button class="guiButton full">LIMPAR EDITOR</button>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">PRÉ-VISUALIZAÇÃO</div>
        <div class="guiPreview">Sua redação aparecerá nesta área.</div>
      </div>

      <div class="guiStatus"><span class="guiDot"></span> Interface visual</div>
    `,

    // SCRIPT 2 — LEIAWARE
    leia: `
      <div class="guiSection">
        <div class="guiSectionTitle">PAINEL DE CONTROLE</div>

        <div class="guiGrid">
          <button class="guiSquare"><b>◉</b>Leitura</button>
          <button class="guiSquare"><b>⚙</b>Configurações</button>
        </div>

        <div class="guiToggle">
          <span>Resposta automática</span>
          <input type="checkbox">
        </div>

        <div class="guiToggle">
          <span>Avanço de página</span>
          <input type="checkbox">
        </div>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">CONFIGURAÇÕES DE TEMPO</div>
        <input class="guiInput" type="number" value="1800">
        <button class="guiButton full">SALVAR CONFIGURAÇÕES</button>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">CONTROLE</div>
        <div class="guiGrid">
          <button class="guiSquare"><b>▶</b>Iniciar</button>
          <button class="guiSquare"><b>Ⅱ</b>Pausar</button>
        </div>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">ESTATÍSTICAS</div>
        <div class="guiGrid">
          <div class="guiResult">Páginas<br><b>0</b></div>
          <div class="guiResult">Questões<br><b>0</b></div>
        </div>
      </div>

      <div class="guiStatus"><span class="guiDot"></span>Aguardando</div>
    `,

    // SCRIPT 3 — QUIZIZZWARE
    quizizz: `
      <div class="guiSection">
        <div class="guiSectionTitle">PAINEL PRINCIPAL</div>

        <div class="guiToggle">
          <span>Resposta automática</span>
          <input type="checkbox" checked>
        </div>

        <div class="guiGrid" style="margin-top:10px">
          <button class="guiSquare"><b>▧</b>Imagem</button>
          <button class="guiSquare"><b>✎</b>Orientação</button>
        </div>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">IMAGEM DA QUESTÃO</div>
        <label class="guiUpload">
          <b>＋</b>
          Selecionar imagem
          <input type="file" accept="image/*" hidden>
        </label>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">ORIENTAÇÃO EXTRA</div>
        <textarea class="guiArea" placeholder="Digite uma orientação..."></textarea>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">ANÁLISE</div>
        <button class="guiButton primary full">LER E PERGUNTAR À IA</button>
        <div class="guiResult" style="margin-top:10px">
          A questão será exibida aqui.
        </div>
      </div>

      <div class="guiSection">
        <div class="guiSectionTitle">RESULTADO</div>
        <textarea class="guiArea" placeholder="Resultado da análise..."></textarea>
        <button class="guiButton full">COPIAR RESULTADO</button>
      </div>

      <div class="guiStatus"><span class="guiDot"></span> Interface visual</div>
    `
  };

  function abrir(nome) {
    hub.remove();

    const panel = document.createElement("div");
    panel.id = "PORTUGA_MODULE";

    const titulos = {
      redacao: "REDAÇÃOWARE",
      leia: "LEIAWARE",
      quizizz: "QUIZIZZWARE"
    };

    panel.innerHTML = `
      <div class="liquidBlob a"></div>
      <div class="liquidBlob b"></div>

      <div class="moduleTop" id="moduleDrag">
        <strong>${titulos[nome]}</strong>
        <button class="closeModule" id="moduleClose">×</button>
      </div>

      <div class="moduleLine"></div>

      ${interfaces[nome]}
    `;

    document.body.appendChild(panel);

    // Os controles são clicáveis, mas não executam ações.
    panel.querySelectorAll("button").forEach(button => {
      if (button.id === "moduleClose") return;

      button.addEventListener("click", () => {
        button.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(.96)" },
            { transform: "scale(1)" }
          ],
          { duration: 180 }
        );
      });
    });

    panel.querySelector("#moduleClose").onclick = () => {
      panel.remove();
    };

    // Arrastar janela.
    const dragHandle = panel.querySelector("#moduleDrag");
    let drag = null;

    dragHandle.addEventListener("pointerdown", event => {
      if (event.target.closest("button")) return;

      const rect = panel.getBoundingClientRect();

      drag = {
        id: event.pointerId,
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      };

      dragHandle.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    dragHandle.addEventListener("pointermove", event => {
      if (!drag || drag.id !== event.pointerId) return;

      panel.style.left = Math.max(
        0,
        Math.min(innerWidth - panel.offsetWidth, event.clientX - drag.x)
      ) + "px";

      panel.style.top = Math.max(
        0,
        Math.min(innerHeight - panel.offsetHeight, event.clientY - drag.y)
      ) + "px";

      panel.style.transform = "none";
    });

    const stop = event => {
      if (drag && drag.id === event.pointerId) drag = null;
    };

    dragHandle.addEventListener("pointerup", stop);
    dragHandle.addEventListener("pointercancel", stop);
  }

  hub.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      abrir(button.dataset.open);
    });
  });

})();
