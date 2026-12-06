
(() => {
    // Remove uma versão anterior
    document.getElementById("portuga-hub")?.remove();
    document.getElementById("portuga-hub-style")?.remove();

    const css = `
    #portuga-hub {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: min(430px, 94vw);
        max-height: 85vh;
        background: #090909;
        color: #f5f5f5;
        border: 1px solid #292929;
        border-radius: 13px;
        z-index: 999999;
        font-family: Arial, sans-serif;
        box-shadow: 0 15px 60px #000b;
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }

    #portuga-hub * {
        box-sizing: border-box;
    }

    #portuga-hub .ph-header {
        height: 55px;
        min-height: 55px;
        background: #111;
        border-bottom: 1px solid #292929;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 15px;
        cursor: grab;
        touch-action: none;
    }

    #portuga-hub .ph-brand {
        font-size: 15px;
        font-weight: 900;
        letter-spacing: 2px;
    }

    #portuga-hub .ph-brand span {
        color: #aaa;
    }

    #portuga-hub .ph-close {
        background: #222;
        color: white;
        border: 1px solid #333;
        width: 30px;
        height: 30px;
        border-radius: 7px;
        font-size: 17px;
        cursor: pointer;
    }

    #portuga-hub .ph-content {
        padding: 17px;
        overflow-y: auto;
    }

    #portuga-hub .ph-subtitle {
        color: #888;
        font-size: 11px;
        letter-spacing: 2px;
        margin-bottom: 7px;
    }

    #portuga-hub .ph-title {
        font-size: 23px;
        font-weight: 900;
        margin: 0 0 6px;
    }

    #portuga-hub .ph-description {
        color: #888;
        font-size: 12px;
        margin-bottom: 20px;
    }

    #portuga-hub .ph-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
    }

    #portuga-hub .ph-tile {
        aspect-ratio: 1 / 1;
        background: #141414;
        border: 1px solid #303030;
        border-radius: 10px;
        color: white;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        cursor: pointer;
        transition: .2s;
        padding: 8px;
    }

    #portuga-hub .ph-tile:hover {
        background: #222;
        border-color: #777;
        transform: translateY(-2px);
    }

    #portuga-hub .ph-icon {
        font-size: 27px;
        font-weight: bold;
    }

    #portuga-hub .ph-tile-name {
        font-size: 11px;
        font-weight: bold;
        text-align: center;
    }

    #portuga-hub .ph-status {
        margin-top: 18px;
        padding: 10px;
        background: #151515;
        border: 1px solid #292929;
        border-radius: 7px;
        color: #aaa;
        font-size: 10px;
        text-align: center;
        letter-spacing: 1px;
    }

    #portuga-hub .ph-status b {
        color: #ddd;
    }

    #portuga-hub .ph-back {
        background: transparent;
        color: #aaa;
        border: 1px solid #333;
        border-radius: 6px;
        padding: 8px 12px;
        font-size: 11px;
        cursor: pointer;
        margin-bottom: 17px;
    }

    #portuga-hub .ph-back:hover {
        background: #222;
        color: white;
    }

    #portuga-hub .ph-section {
        background: #121212;
        border: 1px solid #292929;
        border-radius: 8px;
        padding: 13px;
        margin-bottom: 12px;
    }

    #portuga-hub .ph-section-title {
        font-size: 12px;
        font-weight: bold;
        margin-bottom: 11px;
    }

    #portuga-hub label {
        display: block;
        font-size: 11px;
        color: #aaa;
        margin-bottom: 7px;
    }

    #portuga-hub input,
    #portuga-hub textarea,
    #portuga-hub select {
        width: 100%;
        background: #080808;
        color: #777;
        border: 1px solid #303030;
        border-radius: 6px;
        padding: 10px;
        font-size: 12px;
        margin-bottom: 12px;
        resize: none;
    }

    #portuga-hub input:disabled,
    #portuga-hub textarea:disabled,
    #portuga-hub select:disabled {
        opacity: .8;
    }

    #portuga-hub .ph-action {
        width: 100%;
        padding: 11px;
        border: 1px solid #444;
        border-radius: 6px;
        background: #252525;
        color: #777;
        font-size: 11px;
        font-weight: bold;
        margin-top: 5px;
        cursor: not-allowed;
    }

    #portuga-hub .ph-option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 11px 0;
        border-bottom: 1px solid #242424;
        font-size: 12px;
        color: #bbb;
    }

    #portuga-hub .ph-option:last-child {
        border-bottom: 0;
    }

    #portuga-hub .ph-switch {
        width: 34px;
        height: 18px;
        background: #333;
        border-radius: 20px;
        position: relative;
        opacity: .6;
    }

    #portuga-hub .ph-switch::after {
        content: "";
        position: absolute;
        width: 12px;
        height: 12px;
        left: 3px;
        top: 3px;
        background: #aaa;
        border-radius: 50%;
    }

    #portuga-hub .ph-notice {
        background: #191919;
        border: 1px solid #333;
        padding: 10px;
        border-radius: 6px;
        color: #999;
        font-size: 10px;
        line-height: 1.5;
        margin-top: 12px;
    }

    #portuga-hub .ph-tag {
        display: inline-block;
        background: #242424;
        border: 1px solid #393939;
        color: #aaa;
        padding: 5px 8px;
        border-radius: 4px;
        font-size: 9px;
        margin-bottom: 13px;
        letter-spacing: 1px;
    }

    #portuga-hub .ph-footer {
        padding: 10px;
        border-top: 1px solid #292929;
        color: #666;
        text-align: center;
        font-size: 9px;
        letter-spacing: 1px;
        background: #0d0d0d;
    }

    #portuga-hub .ph-hidden {
        display: none !important;
    }

    @media(max-width: 380px) {
        #portuga-hub .ph-grid {
            gap: 6px;
        }
        #portuga-hub .ph-tile-name {
            font-size: 9px;
        }
    }
    `;

    const style = document.createElement("style");
    style.id = "portuga-hub-style";
    style.textContent = css;
    document.head.appendChild(style);

    const root = document.createElement("div");
    root.id = "portuga-hub";

    root.innerHTML = `
        <div class="ph-header" id="ph-drag">
            <div class="ph-brand">PORTUGA<span> HUB</span></div>
            <button class="ph-close" id="ph-close">×</button>
        </div>

        <div class="ph-content" id="ph-home">
            <div class="ph-subtitle">CENTRAL DE FERRAMENTAS</div>
            <h1 class="ph-title">PORTUGA HUB</h1>
            <div class="ph-description">
                Escolha um módulo para visualizar sua interface.
            </div>

            <div class="ph-grid">
                <button class="ph-tile" data-page="redacao">
                    <span class="ph-icon">✎</span>
                    <span class="ph-tile-name">RedaçãoWare</span>
                </button>

                <button class="ph-tile" data-page="quizizz">
                    <span class="ph-icon">▦</span>
                    <span class="ph-tile-name">QuizizzWare</span>
                </button>

                <button class="ph-tile" data-page="leia">
                    <span class="ph-icon">◈</span>
                    <span class="ph-tile-name">LeiaWare</span>
                </button>
            </div>

            <div class="ph-status">
                <b>3 MÓDULOS</b> · INTERFACES VISUAIS
            </div>
        </div>

        <!-- REDAÇÃOWARE -->
        <div class="ph-content ph-hidden" id="ph-redacao">
            <button class="ph-back">← VOLTAR AO HUB</button>
            <div class="ph-tag">MÓDULO 01 · REDAÇÃO</div>
            <h2 class="ph-title">RedaçãoWare</h2>
            <div class="ph-description">
                Interface de composição e organização de textos.
            </div>

            <div class="ph-section">
                <div class="ph-section-title">CONFIGURAÇÕES</div>

                <label>Nível de escrita</label>
                <select disabled>
                    <option>Selecione o nível</option>
                    <option>Fundamental</option>
                    <option>Intermediário</option>
                    <option>Avançado</option>
                </select>

                <label>Tema da redação</label>
                <textarea rows="3" disabled
                    placeholder="Digite o tema aqui..."></textarea>

                <label>Quantidade de parágrafos</label>
                <select disabled>
                    <option>5 parágrafos</option>
                    <option>4 parágrafos</option>
                    <option>6 parágrafos</option>
                </select>
            </div>

            <div class="ph-section">
                <div class="ph-section-title">PRÉVIA DO TEXTO</div>
                <textarea rows="7" disabled
                    placeholder="A prévia da redação apareceria aqui..."></textarea>

                <button class="ph-action" disabled>
                    GERAR REDAÇÃO
                </button>

                <button class="ph-action" disabled>
                    COPIAR TEXTO
                </button>
            </div>

            <div class="ph-notice">
                Demonstração visual. Os campos e botões não executam ações.
            </div>
        </div>

        <!-- QUIZIZZWARE -->
        <div class="ph-content ph-hidden" id="ph-quizizz">
            <button class="ph-back">← VOLTAR AO HUB</button>
            <div class="ph-tag">MÓDULO 02 · QUESTIONÁRIOS</div>
            <h2 class="ph-title">QuizizzWare</h2>
            <div class="ph-description">
                Painel visual de configurações do módulo.
            </div>

            <div class="ph-section">
                <div class="ph-section-title">PAINEL DE CONTROLE</div>

                <div class="ph-option">
                    <span>Reconhecimento de questões</span>
                    <span class="ph-switch"></span>
                </div>

                <div class="ph-option">
                    <span>Exibir alternativas</span>
                    <span class="ph-switch"></span>
                </div>

                <div class="ph-option">
                    <span>Avanço automático</span>
                    <span class="ph-switch"></span>
                </div>

                <div class="ph-option">
                    <span>Modo de demonstração</span>
                    <span class="ph-switch"></span>
                </div>
            </div>

            <div class="ph-section">
                <div class="ph-section-title">INFORMAÇÕES</div>

                <label>Status do módulo</label>
                <input disabled value="Aguardando configuração">

                <label>Questões identificadas</label>
                <input disabled value="Nenhuma questão">

                <button class="ph-action" disabled>
                    INICIAR
                </button>
            </div>

            <div class="ph-notice">
                Demonstração visual. Nenhuma questão é respondida ou enviada.
            </div>
        </div>

        <!-- LEIAWARE -->
        <div class="ph-content ph-hidden" id="ph-leia">
            <button class="ph-back">← VOLTAR AO HUB</button>
            <div class="ph-tag">MÓDULO 03 · LEITURA IA</div>
            <h2 class="ph-title">LeiaWare</h2>
            <div class="ph-description">
                Interface visual de leitura e análise de conteúdo.
            </div>

            <div class="ph-section">
                <div class="ph-section-title">ENTRADA DE CONTEÚDO</div>

                <label>Imagem ou conteúdo</label>
                <input type="text" disabled
                    placeholder="Nenhum arquivo selecionado">

                <button class="ph-action" disabled>
                    SELECIONAR IMAGEM
                </button>

                <label style="margin-top:14px;">Orientações adicionais</label>
                <textarea rows="3" disabled
                    placeholder="Escreva uma orientação..."></textarea>
            </div>

            <div class="ph-section">
                <div class="ph-section-title">ANÁLISE</div>

                <label>Resultado da leitura</label>
                <textarea rows="5" disabled
                    placeholder="O resultado apareceria aqui..."></textarea>

                <button class="ph-action" disabled>
                    LER E ANALISAR
                </button>

                <button class="ph-action" disabled>
                    COPIAR RESULTADO
                </button>
            </div>

            <div class="ph-section">
                <div class="ph-section-title">OPÇÕES</div>

                <div class="ph-option">
                    <span>Exibir resultado detalhado</span>
                    <span class="ph-switch"></span>
                </div>

                <div class="ph-option">
                    <span>Resposta automática</span>
                    <span class="ph-switch"></span>
                </div>
            </div>

            <div class="ph-notice">
                Demonstração visual. Nenhuma leitura, análise ou resposta é executada.
            </div>
        </div>

        <div class="ph-footer">
            PORTUGA HUB · VISUAL EDITION
        </div>
    `;

    document.body.appendChild(root);

    // Navegação entre as interfaces
    const home = root.querySelector("#ph-home");
    const pages = [
        root.querySelector("#ph-redacao"),
        root.querySelector("#ph-quizizz"),
        root.querySelector("#ph-leia")
    ];

    function showPage(page) {
        home.classList.add("ph-hidden");
        pages.forEach(item => item.classList.add("ph-hidden"));

        if (page === "home") {
            home.classList.remove("ph-hidden");
            return;
        }

        const selected = root.querySelector("#ph-" + page);
        if (selected) selected.classList.remove("ph-hidden");
    }

    root.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    root.querySelectorAll(".ph-back").forEach(button => {
        button.addEventListener("click", () => {
            showPage("home");
        });
    });

    // Fechar o HUB
    root.querySelector("#ph-close").addEventListener("click", () => {
        root.remove();
        style.remove();
    });

    // Arrastar a janela com mouse ou toque
    const header = root.querySelector("#ph-drag");
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    header.addEventListener("pointerdown", event => {
        if (event.target.closest("button")) return;

        dragging = true;

        const rect = root.getBoundingClientRect();

        root.style.transform = "none";
        root.style.left = rect.left + "px";
        root.style.top = rect.top + "px";

        startX = event.clientX;
        startY = event.clientY;
        initialLeft = rect.left;
        initialTop = rect.top;

        header.setPointerCapture(event.pointerId);
    });

    header.addEventListener("pointermove", event => {
        if (!dragging) return;

        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        const maxLeft = window.innerWidth - root.offsetWidth;
        const maxTop = window.innerHeight - 60;

        root.style.left = Math.max(
            0, Math.min(maxLeft, initialLeft + dx)
        ) + "px";

        root.style.top = Math.max(
            0, Math.min(maxTop, initialTop + dy)
        ) + "px";
    });

    function stopDragging() {
        dragging = false;
    }

    header.addEventListener("pointerup", stopDragging);
    header.addEventListener("pointercancel", stopDragging);

})();
