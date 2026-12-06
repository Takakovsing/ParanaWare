
(() => {
    "use strict";

    document.getElementById("PORTUGA_HUB_GLASS")?.remove();

    const style = document.createElement("style");
    style.id = "PORTUGA_HUB_GLASS_STYLE";

    style.textContent = `
    #PORTUGA_HUB_GLASS, #PORTUGA_HUB_GLASS * {
        box-sizing: border-box;
    }

    #PORTUGA_HUB_GLASS {
        --white: rgba(255,255,255,.92);
        --muted: rgba(255,255,255,.52);
        --glass: rgba(255,255,255,.075);
        --line: rgba(255,255,255,.17);

        position: fixed;
        z-index: 2147483640;
        width: min(370px, calc(100vw - 24px));
        max-height: min(650px, calc(100dvh - 30px));
        top: 50%;
        left: 50%;
        transform: translate(-50%,-50%);
        overflow: hidden;
        color: var(--white);
        font-family: "Trebuchet MS", Arial, sans-serif;

        background:
            radial-gradient(ellipse at 10% 0%, rgba(255,255,255,.17), transparent 45%),
            radial-gradient(ellipse at 90% 100%, rgba(140,170,255,.13), transparent 50%),
            rgba(12,14,20,.70);

        border: 1px solid rgba(255,255,255,.24);
        border-radius: 23px;

        backdrop-filter: blur(28px) saturate(170%);
        -webkit-backdrop-filter: blur(28px) saturate(170%);

        box-shadow:
            0 25px 80px rgba(0,0,0,.65),
            inset 0 1px 1px rgba(255,255,255,.23),
            inset 0 -1px 1px rgba(255,255,255,.06);
    }

    #PORTUGA_HUB_GLASS::before {
        content: "";
        position: absolute;
        inset: -100%;
        pointer-events: none;
        z-index: 0;

        background: conic-gradient(
            from 0deg,
            transparent,
            rgba(255,255,255,.10),
            transparent,
            rgba(150,180,255,.10),
            transparent
        );

        animation: phLiquidRotate 15s linear infinite;
    }

    #PORTUGA_HUB_GLASS .ph-liquid {
        position: absolute;
        width: 190px;
        height: 190px;
        border-radius: 50%;
        filter: blur(42px);
        opacity: .27;
        pointer-events: none;
        z-index: 0;
        animation: phLiquidMove 9s ease-in-out infinite alternate;
    }

    #PORTUGA_HUB_GLASS .ph-liquid.one {
        background: #829dff;
        top: -100px;
        left: -80px;
    }

    #PORTUGA_HUB_GLASS .ph-liquid.two {
        background: #a4e6ff;
        bottom: -110px;
        right: -70px;
        animation-delay: -4s;
    }

    @keyframes phLiquidRotate {
        to { transform: rotate(360deg); }
    }

    @keyframes phLiquidMove {
        from { transform: translate(0,0) scale(1); }
        to { transform: translate(65px,45px) scale(1.3); }
    }

    #PORTUGA_HUB_GLASS .ph-header,
    #PORTUGA_HUB_GLASS .ph-content,
    #PORTUGA_HUB_GLASS .ph-footer {
        position: relative;
        z-index: 2;
    }

    #PORTUGA_HUB_GLASS .ph-header {
        height: 58px;
        min-height: 58px;
        padding: 0 17px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(255,255,255,.13);
        background: rgba(255,255,255,.035);
        cursor: grab;
        touch-action: none;
    }

    #PORTUGA_HUB_GLASS .ph-logo {
        font-size: 14px;
        font-weight: 900;
        letter-spacing: 3px;
        text-shadow: 0 0 15px rgba(255,255,255,.35);
    }

    #PORTUGA_HUB_GLASS .ph-logo span {
        color: rgba(255,255,255,.45);
    }

    #PORTUGA_HUB_GLASS button {
        font-family: inherit;
        color: white;
    }

    #PORTUGA_HUB_GLASS .ph-close {
        width: 31px;
        height: 31px;
        border: 1px solid var(--line);
        background: rgba(255,255,255,.08);
        border-radius: 9px;
        font-size: 18px;
        cursor: pointer;
    }

    #PORTUGA_HUB_GLASS .ph-content {
        padding: 19px;
        max-height: calc(100dvh - 110px);
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: rgba(255,255,255,.25) transparent;
    }

    #PORTUGA_HUB_GLASS .ph-view {
        animation: phEnter .35s ease both;
    }

    @keyframes phEnter {
        from {
            opacity: 0;
            transform: translateY(12px) scale(.98);
            filter: blur(5px);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
        }
    }

    #PORTUGA_HUB_GLASS .ph-kicker {
        color: var(--muted);
        font-size: 10px;
        letter-spacing: 2.5px;
        margin-bottom: 9px;
    }

    #PORTUGA_HUB_GLASS .ph-title {
        font-size: 25px;
        font-weight: 900;
        margin: 0 0 7px;
        letter-spacing: -.5px;
    }

    #PORTUGA_HUB_GLASS .ph-desc {
        color: var(--muted);
        font-size: 11px;
        line-height: 1.6;
        margin-bottom: 21px;
    }

    #PORTUGA_HUB_GLASS .ph-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 11px;
    }

    #PORTUGA_HUB_GLASS .ph-tile {
        aspect-ratio: 1;
        min-width: 0;
        border-radius: 15px;
        border: 1px solid rgba(255,255,255,.2);
        background:
            linear-gradient(145deg, rgba(255,255,255,.15), rgba(255,255,255,.025));
        box-shadow:
            inset 0 1px rgba(255,255,255,.18),
            0 8px 22px rgba(0,0,0,.16);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        cursor: pointer;
        transition: .25s;
        padding: 8px;
    }

    #PORTUGA_HUB_GLASS .ph-tile:active {
        transform: scale(.94);
        background: rgba(255,255,255,.20);
    }

    #PORTUGA_HUB_GLASS .ph-tile:hover {
        border-color: rgba(255,255,255,.55);
        box-shadow: 0 0 25px rgba(255,255,255,.12);
    }

    #PORTUGA_HUB_GLASS .ph-tile-icon {
        font-size: 27px;
        text-shadow: 0 0 18px rgba(255,255,255,.55);
    }

    #PORTUGA_HUB_GLASS .ph-tile-name {
        font-size: 10px;
        font-weight: bold;
        text-align: center;
    }

    #PORTUGA_HUB_GLASS .ph-card {
        padding: 14px;
        margin-bottom: 12px;
        border: 1px solid rgba(255,255,255,.15);
        border-radius: 13px;
        background: rgba(255,255,255,.055);
        box-shadow: inset 0 1px rgba(255,255,255,.07);
    }

    #PORTUGA_HUB_GLASS .ph-card-title {
        font-size: 11px;
        font-weight: bold;
        letter-spacing: 1px;
        margin-bottom: 13px;
    }

    #PORTUGA_HUB_GLASS .ph-label {
        display: block;
        font-size: 10px;
        color: rgba(255,255,255,.65);
        margin: 12px 0 7px;
        letter-spacing: .5px;
    }

    #PORTUGA_HUB_GLASS input,
    #PORTUGA_HUB_GLASS textarea,
    #PORTUGA_HUB_GLASS select {
        width: 100%;
        border: 1px solid rgba(255,255,255,.16);
        border-radius: 9px;
        background: rgba(0,0,0,.24);
        color: rgba(255,255,255,.65);
        padding: 11px;
        font-family: inherit;
        font-size: 11px;
        outline: none;
        resize: none;
    }

    #PORTUGA_HUB_GLASS input:disabled,
    #PORTUGA_HUB_GLASS textarea:disabled,
    #PORTUGA_HUB_GLASS select:disabled {
        opacity: .8;
    }

    #PORTUGA_HUB_GLASS .ph-action {
        width: 100%;
        padding: 12px;
        margin-top: 9px;
        border: 1px solid rgba(255,255,255,.24);
        border-radius: 9px;
        background: linear-gradient(120deg,rgba(255,255,255,.17),rgba(255,255,255,.06));
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 1px;
        opacity: .55;
        cursor: not-allowed;
    }

    #PORTUGA_HUB_GLASS .ph-option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 11px 0;
        border-bottom: 1px solid rgba(255,255,255,.09);
        font-size: 11px;
        color: rgba(255,255,255,.75);
    }

    #PORTUGA_HUB_GLASS .ph-option:last-child {
        border-bottom: 0;
    }

    #PORTUGA_HUB_GLASS .ph-switch {
        width: 34px;
        height: 18px;
        border-radius: 20px;
        background: rgba(255,255,255,.15);
        border: 1px solid rgba(255,255,255,.15);
        position: relative;
        opacity: .65;
    }

    #PORTUGA_HUB_GLASS .ph-switch::after {
        content: "";
        position: absolute;
        left: 3px;
        top: 3px;
        width: 10px;
        height: 10px;
        background: rgba(255,255,255,.8);
        border-radius: 50%;
    }

    #PORTUGA_HUB_GLASS .ph-back {
        background: rgba(255,255,255,.07);
        border: 1px solid rgba(255,255,255,.18);
        border-radius: 8px;
        padding: 8px 11px;
        font-size: 10px;
        margin-bottom: 17px;
        cursor: pointer;
    }

    #PORTUGA_HUB_GLASS .ph-status {
        margin-top: 14px;
        border: 1px solid rgba(255,255,255,.13);
        background: rgba(0,0,0,.18);
        border-radius: 8px;
        padding: 10px;
        color: rgba(255,255,255,.55);
        font-size: 10px;
        text-align: center;
    }

    #PORTUGA_HUB_GLASS .ph-footer {
        border-top: 1px solid rgba(255,255,255,.12);
        padding: 11px;
        text-align: center;
        font-size: 9px;
        letter-spacing: 2px;
        color: rgba(255,255,255,.36);
        background: rgba(255,255,255,.025);
    }

    #PORTUGA_HUB_GLASS .ph-hidden {
        display: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
        #PORTUGA_HUB_GLASS *,
        #PORTUGA_HUB_GLASS::before {
            animation: none !important;
            transition: none !important;
        }
    }
    `;

    document.head.appendChild(style);

    const root = document.createElement("div");
    root.id = "PORTUGA_HUB_GLASS";

    root.innerHTML = `
        <div class="ph-liquid one"></div>
        <div class="ph-liquid two"></div>

        <div class="ph-header" id="phHeader">
            <div class="ph-logo">PORTUGA <span>HUB</span></div>
            <button class="ph-close" id="phClose">×</button>
        </div>

        <div class="ph-content">

            <!-- MENU PRINCIPAL -->
            <section class="ph-view" data-view="home">
                <div class="ph-kicker">CENTRAL DE MÓDULOS</div>
                <h1 class="ph-title">PORTUGA HUB</h1>
                <div class="ph-desc">
                    Selecione uma ferramenta para abrir sua interface.
                </div>

                <div class="ph-grid">
                    <button class="ph-tile" data-open="redacao">
                        <span class="ph-tile-icon">✎</span>
                        <span class="ph-tile-name">RedaçãoWare</span>
                    </button>

                    <button class="ph-tile" data-open="quizizz">
                        <span class="ph-tile-icon">▦</span>
                        <span class="ph-tile-name">QuizizzWare</span>
                    </button>

                    <button class="ph-tile" data-open="leia">
                        <span class="ph-tile-icon">◈</span>
                        <span class="ph-tile-name">LeiaWare</span>
                    </button>
                </div>

                <div class="ph-status">
                    PORTUGA HUB · GLASS INTERFACE
                </div>
            </section>

            <!-- REDAÇÃOWARE -->
            <section class="ph-view ph-hidden" data-view="redacao">
                <button class="ph-back">← VOLTAR</button>

                <div class="ph-kicker">MÓDULO DE REDAÇÃO</div>
                <h2 class="ph-title">RedaçãoWare</h2>
                <div class="ph-desc">
                    Painel de composição e configuração de redações.
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">CONFIGURAÇÃO</div>

                    <button class="ph-action" disabled>
                        NÍVEL: MÉDIO
                    </button>

                    <span class="ph-label">TEMA DA REDAÇÃO</span>
                    <textarea rows="3" disabled
                        placeholder="Tema identificado na página..."></textarea>

                    <span class="ph-label">ESTRUTURA</span>
                    <select disabled>
                        <option>Introdução · Desenvolvimento · Conclusão</option>
                    </select>

                    <button class="ph-action" disabled>
                        GERAR REDAÇÃO
                    </button>
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">RESULTADO</div>
                    <textarea rows="7" disabled
                        placeholder="A redação aparecerá aqui..."></textarea>
                    <button class="ph-action" disabled>
                        COPIAR REDAÇÃO
                    </button>
                </div>
            </section>

            <!-- QUIZIZZWARE -->
            <section class="ph-view ph-hidden" data-view="quizizz">
                <button class="ph-back">← VOLTAR</button>

                <div class="ph-kicker">MÓDULO DE QUESTIONÁRIOS</div>
                <h2 class="ph-title">QuizizzWare</h2>
                <div class="ph-desc">
                    Painel de opções e acompanhamento do módulo.
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">CONFIGURAÇÕES</div>

                    <div class="ph-option">
                        <span>Auto Answer</span>
                        <span class="ph-switch"></span>
                    </div>

                    <div class="ph-option">
                        <span>Auto Next Page</span>
                        <span class="ph-switch"></span>
                    </div>

                    <div class="ph-option">
                        <span>Reconhecimento de questões</span>
                        <span class="ph-switch"></span>
                    </div>
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">TEMPO POR PÁGINA</div>
                    <input type="number" value="1800" disabled>

                    <button class="ph-action" disabled>
                        INICIAR
                    </button>

                    <div class="ph-status">
                        Configure e clique em INICIAR
                    </div>
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">BUFFER</div>
                    <div class="ph-status">0 páginas</div>
                </div>
            </section>

            <!-- LEIAWARE -->
            <section class="ph-view ph-hidden" data-view="leia">
                <button class="ph-back">← VOLTAR</button>

                <div class="ph-kicker">MÓDULO DE LEITURA</div>
                <h2 class="ph-title">LeiaWare</h2>
                <div class="ph-desc">
                    Painel de leitura e análise de conteúdo.
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">CONFIGURAÇÕES</div>

                    <div class="ph-option">
                        <span>Auto Answer</span>
                        <span class="ph-switch"></span>
                    </div>

                    <div class="ph-option">
                        <span>Auto Next Page</span>
                        <span class="ph-switch"></span>
                    </div>

                    <div class="ph-option">
                        <span>Timer Bypass</span>
                        <span class="ph-switch"></span>
                    </div>

                    <span class="ph-label">TEMPO POR PÁGINA (S)</span>
                    <input type="number" value="1800" disabled>
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">LEITURA E ANÁLISE</div>

                    <span class="ph-label">FOTO DA QUESTÃO (OPCIONAL)</span>
                    <button class="ph-action" disabled>
                        ANEXAR FOTO
                    </button>

                    <span class="ph-label">ORIENTAÇÃO EXTRA (OPCIONAL)</span>
                    <textarea rows="3" disabled
                        placeholder="Ex.: explique os conceitos envolvidos..."></textarea>

                    <button class="ph-action" disabled>
                        LER E PERGUNTAR À IA
                    </button>
                </div>

                <div class="ph-card">
                    <div class="ph-card-title">APLICAR RESPOSTA</div>
                    <div class="ph-status">
                        Nenhum campo detectado
                    </div>

                    <span class="ph-label">RESULTADO DA IA</span>
                    <textarea rows="5" disabled
                        placeholder="A leitura e a análise aparecerão aqui..."></textarea>

                    <button class="ph-action" disabled>
                        COPIAR RESULTADO
                    </button>
                </div>
            </section>

        </div>

        <div class="ph-footer">
            PORTUGA HUB · LIQUID GLASS
        </div>
    `;

    document.body.appendChild(root);

    // Troca de telas dentro do mesmo GUI
    function openView(name) {
        root.querySelectorAll("[data-view]").forEach(view => {
            view.classList.add("ph-hidden");
        });

        const target = root.querySelector(
            '[data-view="' + name + '"]'
        );

        if (target) {
            target.classList.remove("ph-hidden");

            // Reinicia a animação de entrada
            target.style.animation = "none";
            void target.offsetWidth;
            target.style.animation = "";
        }
    }

    root.querySelectorAll("[data-open]").forEach(button => {
        button.addEventListener("click", () => {
            openView(button.dataset.open);
        });
    });

    root.querySelectorAll(".ph-back").forEach(button => {
        button.addEventListener("click", () => {
            openView("home");
        });
    });

    // Fechar
    root.querySelector("#phClose").addEventListener("click", () => {
        root.remove();
        style.remove();
    });

    // Arrastar pelo cabeçalho
    const header = root.querySelector("#phHeader");

    let drag = null;

    header.addEventListener("pointerdown", event => {
        if (event.target.closest("button")) return;

        const rect = root.getBoundingClientRect();

        root.style.transform = "none";
        root.style.left = rect.left + "px";
        root.style.top = rect.top + "px";

        drag = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            left: rect.left,
            top: rect.top
        };

        try {
            header.setPointerCapture(event.pointerId);
        } catch {}
    });

    header.addEventListener("pointermove", event => {
        if (!drag || event.pointerId !== drag.id) return;

        const left = drag.left + event.clientX - drag.x;
        const top = drag.top + event.clientY - drag.y;

        root.style.left = Math.max(
            0,
            Math.min(innerWidth - root.offsetWidth, left)
        ) + "px";

        root.style.top = Math.max(
            0,
            Math.min(innerHeight - 60, top)
        ) + "px";
    });

    function stopDrag(event) {
        if (drag && event.pointerId === drag.id) {
            drag = null;
        }
    }

    header.addEventListener("pointerup", stopDrag);
    header.addEventListener("pointercancel", stopDrag);

})();
