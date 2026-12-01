
document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // CONFIGURAÇÕES DA ARENA IV
    // =========================================

    const CURA_POCAO = 30;
    const RECOMPENSA = 300;

    const VIDA_HEROI_FINAL = 1000;
    const MULTIPLICADOR_ATAQUE_HEROI = 1.25;
    const MULTIPLICADOR_DEFESA_HEROI = 1.2;

    const CAMINHO_CREDITOS = "../Creditos3.html";

    let batalhaEmAndamento = false;
    let turnoJogador = true;
    let batalhaFinalizada = false;

    // =========================================
    // ELEMENTOS HTML
    // =========================================

    const $ = (id) => document.getElementById(id);

    const nomeUsuario = $("nomeUsuario");
    const moedasElemento = $("moedas");

    const nomeVilao = $("nomeVilao");
    const imagemVilao = $("imagemVilao");
    const vidaVilaoBarra = $("vidaVilaoBarra");
    const vidaVilaoTexto = $("vidaVilaoTexto");
    const ataqueVilao = $("ataqueVilao");
    const defesaVilao = $("defesaVilao");

    const nomeHeroi = $("nomeHeroi");
    const imagemHeroi = $("imagemHeroi");
    const vidaHeroiBarra = $("vidaHeroiBarra");
    const vidaHeroiTexto = $("vidaHeroiTexto");
    const ataqueHeroi = $("ataqueHeroi");
    const defesaHeroi = $("defesaHeroi");

    const ladoVilao = $("ladoVilao");
    const ladoHeroi = $("ladoHeroi");

    const mensagemCombate = $("mensagemCombate");

    const btnAtacar = $("btnAtacar");
    const btnCurar = $("btnCurar");
    const quantidadePocao = $("quantidadePocao");

    const registroBatalha = $("registroBatalha");

    const resultadoBatalha = $("resultadoBatalha");
    const tituloResultado = $("tituloResultado");
    const textoResultado = $("textoResultado");

    const btnProxima = $("btnProxima");
    const btnReiniciar = $("btnReiniciar");
    const btnVoltarViloes = $("btnVoltarViloes");
    const btnVoltar = $("btnVoltar");

    const musicaArena = $("musicaArena");

    const obrigatorios = [
        nomeVilao,
        imagemVilao,
        vidaVilaoBarra,
        vidaVilaoTexto,
        ataqueVilao,
        defesaVilao,
        nomeHeroi,
        imagemHeroi,
        vidaHeroiBarra,
        vidaHeroiTexto,
        ataqueHeroi,
        defesaHeroi,
        ladoVilao,
        ladoHeroi,
        mensagemCombate,
        btnAtacar,
        btnCurar,
        quantidadePocao,
        registroBatalha,
        resultadoBatalha,
        tituloResultado,
        textoResultado,
        btnReiniciar
    ];

    if (obrigatorios.some((elemento) => !elemento)) {
        console.error("Arena Vilão IV: faltam elementos obrigatórios no HTML.");
        return;
    }

    // =========================================
    // NOME DO JOGADOR
    // =========================================

    function obterNomeJogador() {
        const chaves = [
            "nomeJogador",
            "apelidoJogador",
            "nomeUsuario",
            "jogadorNome"
        ];

        for (const chave of chaves) {
            const valor = localStorage.getItem(chave);

            if (valor && valor.trim()) {
                return valor;
            }
        }

        return "Aventureiro";
    }

    if (nomeUsuario) {
        nomeUsuario.textContent = obterNomeJogador();
    }

    // =========================================
    // ESTADO E MOEDAS
    // =========================================

    function obterEstado() {
        try {
            return JSON.parse(
                localStorage.getItem("rpg_estado_v1") || "null"
            );
        } catch (erro) {
            console.warn("Erro ao carregar estado:", erro);
            return null;
        }
    }

    function salvarEstado(estado) {
        try {
            localStorage.setItem(
                "rpg_estado_v1",
                JSON.stringify(estado)
            );
        } catch (erro) {
            console.warn("Erro ao salvar estado:", erro);
        }
    }

    function obterMoedas() {
        const estado = obterEstado();

        if (estado && typeof estado.moedas === "number") {
            return estado.moedas;
        }

        return Number(localStorage.getItem("saldo")) || 0;
    }

    function atualizarMoedas() {
        if (moedasElemento) {
            moedasElemento.textContent =
                obterMoedas().toLocaleString("pt-BR");
        }
    }

    function adicionarMoedas(valor) {
        const estado = obterEstado();

        if (estado) {
            estado.moedas =
                (Number(estado.moedas) || 0) + valor;

            salvarEstado(estado);
        } else {
            localStorage.setItem(
                "saldo",
                String(obterMoedas() + valor)
            );
        }

        atualizarMoedas();
    }

    atualizarMoedas();

    // =========================================
    // CATÁLOGO DE VILÕES
    // MANTENDO AS ASSOCIAÇÕES DA SUA ARENA III
    // =========================================

    const catalogoViloes = {
        ferrado: {
            id: "ferrado",
            nome: "Cavaleiro Espectral",
            imagem: "./vilao1.png",
            vida: 250,
            ataque: 35,
            defesa: 15
        },

        klatos: {
            id: "klatos",
            nome: "Bárbaro do Norte",
            imagem: "./vilao2.png",
            vida: 300,
            ataque: 40,
            defesa: 20
        },

        eocao1: {
            id: "eocao1",
            nome: "Lorde Infernal",
            imagem: "./vilao3.png",
            vida: 350,
            ataque: 45,
            defesa: 25
        },

        ragnar: {
            id: "ragnar",
            nome: "Ragnar, o Carniceiro",
            imagem: "../Imagens/personagens/viloes/vilao1.png",
            vida: 2500,
            ataque: 120,
            defesa: 150
        },

        vilao1: {
            id: "vilao1",
            nome: "Ragnar, o Carniceiro",
            imagem: "../Imagens/personagens/viloes/vilao1.png",
            vida: 2500,
            ataque: 120,
            defesa: 150
        },

        vilao2: {
            id: "vilao2",
            nome: "Kharzûl, o Rei dos Mortos",
            imagem: "../Imagens/personagens/viloes/vilao2.png",
            vida: 2000,
            ataque: 100,
            defesa: 100
        }
    };

    // =========================================
    // NORMALIZAR TEXTO
    // =========================================

    function normalizarTexto(texto) {
        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]/g, "");
    }

    // =========================================
    // LER VALOR SALVO
    // =========================================

    function lerValorSalvo(chave) {
        const valor = localStorage.getItem(chave);

        if (!valor) return "";

        try {
            const objeto = JSON.parse(valor);

            if (objeto && typeof objeto === "object") {
                return (
                    objeto.id ||
                    objeto.personagem ||
                    objeto.nome ||
                    objeto.value ||
                    ""
                );
            }
        } catch (erro) {
            // Valor simples, não é JSON.
        }

        return valor;
    }

    // =========================================
    // RECONHECER O VILÃO SELECIONADO
    // =========================================

    function obterVilaoSelecionado() {
        const chaves = [
            "personagemSelecionadoId",
            "vilaoSelecionado",
            "personagemVilaoSelecionado",
            "vilaoEscolhido",
            "vilaoAtual",
            "personagemSelecionado",
            "personagemSelecionadoNome"
        ];

        let identificador = "";

        for (const chave of chaves) {
            const valor = lerValorSalvo(chave);

            if (valor) {
                identificador = valor;
                break;
            }
        }

        if (!identificador) {
            alert(
                "Nenhum vilão foi selecionado. Escolha um vilão primeiro!"
            );

            window.location.href = "../TelaViloes.html";
            return null;
        }

        const id = normalizarTexto(identificador);

        if (id === "ragnar" || id === "vilao1") {
            return { ...catalogoViloes.ragnar };
        }

        if (
            id === "vilao2" ||
            id.includes("kharzul") ||
            id.includes("reidosmortos")
        ) {
            return { ...catalogoViloes.vilao2 };
        }

        if (catalogoViloes[id]) {
            return { ...catalogoViloes[id] };
        }

        if (id.includes("ragnar")) {
            return { ...catalogoViloes.ragnar };
        }

        if (id.includes("kharzul")) {
            return { ...catalogoViloes.vilao2 };
        }

        for (const chave in catalogoViloes) {
            const vilao = catalogoViloes[chave];

            if (id === normalizarTexto(vilao.nome)) {
                return { ...vilao };
            }
        }

        console.error(
            "Identificador de vilão não reconhecido:",
            identificador
        );

        alert(
            `O vilão "${identificador}" não foi reconhecido. Volte e selecione novamente.`
        );

        window.location.href = "../TelaViloes.html";
        return null;
    }

    // =========================================
    // CATÁLOGO DE HERÓIS
    // =========================================

    const catalogoHerois = [
        {
            id: "arqueiro",
            nome: "Arqueiro",
            imagem: "../Imagens/Personagens/Arqueiro.png",
            vida: 120,
            ataque: 15,
            defesa: 10
        },
        {
            id: "gigante-guerreiro",
            nome: "O Gigante Guerreiro",
            imagem: "../Imagens/Personagens/Gigante_Cavaleiro.png",
            vida: 150,
            ataque: 20,
            defesa: 15
        },
        {
            id: "cavaleiro",
            nome: "Cavaleiro",
            imagem: "../Imagens/Personagens/Cavaleiro_Sombrio.png",
            vida: 130,
            ataque: 17,
            defesa: 15
        },
        {
            id: "alquimista",
            nome: "A Alquimista",
            imagem: "../Imagens/Personagens/Alquimista.png",
            vida: 110,
            ataque: 18,
            defesa: 10
        }
    ];

    // =========================================
    // SORTEAR HERÓI DA ARENA IV
    // =========================================

    function sortearHeroi() {
        const indice = Math.floor(
            Math.random() * catalogoHerois.length
        );

        const heroi = { ...catalogoHerois[indice] };

        heroi.vida = VIDA_HEROI_FINAL;

        heroi.ataque = Math.round(
            heroi.ataque * MULTIPLICADOR_ATAQUE_HEROI
        );

        heroi.defesa = Math.round(
            heroi.defesa * MULTIPLICADOR_DEFESA_HEROI
        );

        return heroi;
    }

    // =========================================
    // PERSONAGENS DA BATALHA
    // =========================================

    const vilao = obterVilaoSelecionado();

    if (!vilao) return;

    const heroi = sortearHeroi();

    vilao.vidaAtual = vilao.vida;
    heroi.vidaAtual = heroi.vida;

    // =========================================
    // CARREGAR IMAGENS
    // =========================================

    function carregarImagem(elemento, caminho, nome) {
        const url = new URL(caminho, document.baseURI).href;

        elemento.onerror = () => {
            console.error(
                `Imagem de ${nome} não encontrada:`,
                url
            );

            elemento.onerror = null;
            elemento.alt = `Imagem de ${nome} não encontrada`;
        };

        elemento.onload = () => {
            console.log(`Imagem carregada: ${nome}`);
        };

        elemento.src = url;
        elemento.alt = nome;
    }

    // =========================================
    // MOSTRAR PERSONAGENS
    // =========================================

    function carregarPersonagens() {
        nomeVilao.textContent = vilao.nome;

        carregarImagem(
            imagemVilao,
            vilao.imagem,
            vilao.nome
        );

        nomeHeroi.textContent = heroi.nome;

        carregarImagem(
            imagemHeroi,
            heroi.imagem,
            heroi.nome
        );

        ataqueVilao.textContent = vilao.ataque;
        defesaVilao.textContent = vilao.defesa;

        ataqueHeroi.textContent = heroi.ataque;
        defesaHeroi.textContent = heroi.defesa;

        atualizarVida();
    }

    // =========================================
    // ATUALIZAR VIDA
    // =========================================

    function atualizarVida() {
        vidaVilaoTexto.textContent =
            `${vilao.vidaAtual} / ${vilao.vida}`;

        vidaHeroiTexto.textContent =
            `${heroi.vidaAtual} / ${heroi.vida}`;

        vidaVilaoBarra.style.width =
            `${Math.max(0, (vilao.vidaAtual / vilao.vida) * 100)}%`;

        vidaHeroiBarra.style.width =
            `${Math.max(0, (heroi.vidaAtual / heroi.vida) * 100)}%`;
    }

    carregarPersonagens();

    // =========================================
    // REGISTRO E MENSAGENS
    // =========================================

    function registrarMensagem(mensagem) {
        const p = document.createElement("p");

        p.textContent = mensagem;

        registroBatalha.appendChild(p);

        registroBatalha.scrollTop =
            registroBatalha.scrollHeight;
    }

    function mostrarMensagem(mensagem) {
        mensagemCombate.textContent = mensagem;
    }

    // =========================================
    // ANIMAÇÕES
    // =========================================

    function animarAtaque(elemento) {
        elemento.classList.remove("atacando");

        void elemento.offsetWidth;

        elemento.classList.add("atacando");

        setTimeout(() => {
            elemento.classList.remove("atacando");
        }, 500);
    }

    function animarDano(elemento) {
        elemento.classList.remove("recebendo-dano");

        void elemento.offsetWidth;

        elemento.classList.add("recebendo-dano");

        setTimeout(() => {
            elemento.classList.remove("recebendo-dano");
        }, 400);
    }

    function mostrarDano(elemento, valor, cura = false) {
        const indicador = document.createElement("div");

        indicador.className = "dano-animado";

        if (cura) {
            indicador.classList.add("dano-cura");
            indicador.textContent = `+${valor}`;
        } else {
            indicador.textContent = `-${valor}`;
        }

        elemento.appendChild(indicador);

        setTimeout(() => indicador.remove(), 1200);
    }

    // =========================================
    // CALCULAR DANO
    // =========================================

    function calcularDano(atacante, defensor) {
        return Math.max(
            1,
            atacante.ataque - defensor.defesa
        );
    }

    // =========================================
    // POÇÕES
    // =========================================

    function obterQuantidadePocoes() {
        const estado = obterEstado();

        if (estado && estado.inventario) {
            const inventario = estado.inventario;
            const pocao = inventario.pocao_cura;

            if (typeof pocao === "number") {
                return Math.max(0, pocao);
            }

            if (pocao && typeof pocao === "object") {
                return Math.max(
                    0,
                    Number(pocao.quantidade) || 0
                );
            }

            for (const chave in inventario) {
                const item = inventario[chave];

                if (
                    item &&
                    typeof item === "object" &&
                    item.nome &&
                    item.nome.toLowerCase().includes("cura")
                ) {
                    return Math.max(
                        0,
                        Number(item.quantidade) || 0
                    );
                }
            }
        }

        try {
            const itens = JSON.parse(
                localStorage.getItem("inventarioItens") || "[]"
            );

            const pocao = itens.find(
                (item) =>
                    item.nome &&
                    item.nome.toLowerCase().includes("cura")
            );

            return pocao
                ? Math.max(0, Number(pocao.quantidade) || 0)
                : 0;
        } catch (erro) {
            console.warn("Erro ao ler poções:", erro);
            return 0;
        }
    }

    function consumirPocao() {
        const estado = obterEstado();

        if (estado && estado.inventario) {
            const inventario = estado.inventario;
            const pocao = inventario.pocao_cura;

            if (typeof pocao === "number" && pocao > 0) {
                inventario.pocao_cura--;

                salvarEstado(estado);
                return true;
            }

            if (
                pocao &&
                typeof pocao === "object" &&
                Number(pocao.quantidade) > 0
            ) {
                pocao.quantidade--;

                salvarEstado(estado);
                return true;
            }

            for (const chave in inventario) {
                const item = inventario[chave];

                if (
                    item &&
                    typeof item === "object" &&
                    item.nome &&
                    item.nome.toLowerCase().includes("cura") &&
                    Number(item.quantidade) > 0
                ) {
                    item.quantidade--;

                    salvarEstado(estado);
                    return true;
                }
            }
        }

        try {
            const itens = JSON.parse(
                localStorage.getItem("inventarioItens") || "[]"
            );

            const pocao = itens.find(
                (item) =>
                    item.nome &&
                    item.nome.toLowerCase().includes("cura") &&
                    Number(item.quantidade) > 0
            );

            if (pocao) {
                pocao.quantidade--;

                localStorage.setItem(
                    "inventarioItens",
                    JSON.stringify(itens)
                );

                return true;
            }
        } catch (erro) {
            console.warn("Erro ao consumir poção:", erro);
        }

        return false;
    }

    function atualizarPocoes() {
        quantidadePocao.textContent =
            obterQuantidadePocoes();

        btnCurar.disabled =
            obterQuantidadePocoes() <= 0 ||
            batalhaFinalizada ||
            batalhaEmAndamento ||
            !turnoJogador;
    }

    // =========================================
    // ATUALIZAR BOTÕES DE COMBATE
    // =========================================

    function atualizarBotoes() {
        const bloqueado =
            batalhaFinalizada ||
            batalhaEmAndamento ||
            !turnoJogador;

        btnAtacar.disabled = bloqueado;

        atualizarPocoes();
    }

    // =========================================
    // ATAQUE DO VILÃO
    // =========================================

    function atacar() {
        if (
            batalhaFinalizada ||
            batalhaEmAndamento ||
            !turnoJogador
        ) {
            return;
        }

        batalhaEmAndamento = true;

        atualizarBotoes();

        animarAtaque(ladoVilao);

        const dano = calcularDano(vilao, heroi);

        heroi.vidaAtual = Math.max(
            0,
            heroi.vidaAtual - dano
        );

        animarDano(ladoHeroi);
        mostrarDano(ladoHeroi, dano);

        atualizarVida();

        mostrarMensagem(
            `${vilao.nome} atacou ${heroi.nome} e causou ${dano} de dano!`
        );

        registrarMensagem(
            `${vilao.nome} causou ${dano} de dano em ${heroi.nome}.`
        );

        if (heroi.vidaAtual <= 0) {
            finalizarBatalha(true);
            return;
        }

        turnoJogador = false;

        atualizarBotoes();

        setTimeout(turnoHeroi, 900);
    }

    // =========================================
    // CONTRA-ATAQUE AUTOMÁTICO DO HERÓI
    // =========================================

    function turnoHeroi() {
        if (batalhaFinalizada) return;

        animarAtaque(ladoHeroi);

        const dano = calcularDano(heroi, vilao);

        vilao.vidaAtual = Math.max(
            0,
            vilao.vidaAtual - dano
        );

        animarDano(ladoVilao);
        mostrarDano(ladoVilao, dano);

        atualizarVida();

        mostrarMensagem(
            `${heroi.nome} contra-atacou e causou ${dano} de dano em ${vilao.nome}!`
        );

        registrarMensagem(
            `${heroi.nome} causou ${dano} de dano em ${vilao.nome}.`
        );

        if (vilao.vidaAtual <= 0) {
            finalizarBatalha(false);
            return;
        }

        turnoJogador = true;
        batalhaEmAndamento = false;

        atualizarBotoes();
    }

    // =========================================
    // CURAR O VILÃO
    // =========================================

    function curar() {
        if (
            batalhaFinalizada ||
            batalhaEmAndamento ||
            !turnoJogador
        ) {
            return;
        }

        if (vilao.vidaAtual >= vilao.vida) {
            mostrarMensagem("Sua vida já está cheia!");
            return;
        }

        if (obterQuantidadePocoes() <= 0) {
            mostrarMensagem("Você não possui poções de cura!");
            return;
        }

        if (!consumirPocao()) {
            mostrarMensagem("Não foi possível utilizar a poção.");

            atualizarPocoes();
            return;
        }

        batalhaEmAndamento = true;

        atualizarBotoes();

        const vidaAntes = vilao.vidaAtual;

        vilao.vidaAtual = Math.min(
            vilao.vida,
            vilao.vidaAtual + CURA_POCAO
        );

        const recuperada =
            vilao.vidaAtual - vidaAntes;

        mostrarDano(ladoVilao, recuperada, true);

        atualizarVida();
        atualizarPocoes();

        mostrarMensagem(
            `${vilao.nome} recuperou ${recuperada} pontos de vida!`
        );

        registrarMensagem(
            `${vilao.nome} utilizou uma poção e recuperou ${recuperada} de vida.`
        );

        turnoJogador = false;

        atualizarBotoes();

        setTimeout(turnoHeroi, 900);
    }

    // =========================================
    // FINALIZAR JOGO
    // =========================================

    function finalizarJogo() {
        if (!batalhaFinalizada) return;

        if (
            localStorage.getItem("arenaVilaoIVConcluida") !== "true"
        ) {
            return;
        }

        window.location.href = CAMINHO_CREDITOS;
    }

    // =========================================
    // FINALIZAR BATALHA
    // =========================================

    function finalizarBatalha(vitoria) {
        batalhaFinalizada = true;
        batalhaEmAndamento = false;

        atualizarBotoes();

        resultadoBatalha.classList.add("ativo");

        if (vitoria) {
            resultadoBatalha.classList.remove("derrota");
            resultadoBatalha.classList.add("vitoria");

            tituloResultado.textContent = "VITÓRIA FINAL!";

            textoResultado.textContent =
                `Você derrotou ${heroi.nome} com ${vilao.nome}! Recebeu ${RECOMPENSA} moedas e concluiu as quatro arenas!`;

            adicionarMoedas(RECOMPENSA);

            registrarMensagem(
                `VITÓRIA FINAL! Você recebeu ${RECOMPENSA} moedas.`
            );

            registrarMensagem(
                "Parabéns! Você concluiu o desafio das quatro arenas!"
            );

            // REGISTRAR CONCLUSÃO DA ARENA IV
            localStorage.setItem(
                "arenaVilaoIVConcluida",
                "true"
            );

            // REGISTRAR CONCLUSÃO DO DESAFIO
            localStorage.setItem(
                "desafioViloesConcluido",
                "true"
            );

            // ESCONDER TENTAR NOVAMENTE
            btnReiniciar.style.display = "none";

            // MOSTRAR FINALIZAR JOGO
            if (btnProxima) {
                btnProxima.textContent = "FINALIZAR JOGO";
                btnProxima.style.display = "block";
                btnProxima.disabled = false;
            }

            // MOSTRAR ESCOLHER OUTRO VILÃO
            if (btnVoltarViloes) {
                btnVoltarViloes.textContent = "ESCOLHER OUTRO VILÃO";
                btnVoltarViloes.style.display = "block";
                btnVoltarViloes.disabled = false;
            }

        } else {
            resultadoBatalha.classList.remove("vitoria");
            resultadoBatalha.classList.add("derrota");

            tituloResultado.textContent = "DERROTA!";

            textoResultado.textContent =
                `${vilao.nome} foi derrotado por ${heroi.nome}. Tente novamente!`;

            registrarMensagem("Você foi derrotado!");

            // ESCONDER FINALIZAR JOGO
            if (btnProxima) {
                btnProxima.style.display = "none";
            }

            // ESCONDER ESCOLHER OUTRO VILÃO
            if (btnVoltarViloes) {
                btnVoltarViloes.style.display = "none";
            }

            // MOSTRAR TENTAR NOVAMENTE
            btnReiniciar.style.display = "block";
        }
    }

    // =========================================
    // REINICIAR E NAVEGAR
    // =========================================

    function reiniciarBatalha() {
        location.reload();
    }

    function voltarViloes() {
        window.location.href = "../TelaViloes.html";
    }

    // =========================================
    // MÚSICA
    // =========================================

    if (musicaArena) {
        musicaArena.volume = 0.3;

        let musicaAtivada = true;

        try {
            const configuracoes = JSON.parse(
                localStorage.getItem("lastKingdomSettings") || "{}"
            );

            if (configuracoes.musica !== undefined) {
                musicaAtivada = configuracoes.musica;
            }

            if (configuracoes.musicaHabilitada !== undefined) {
                musicaAtivada = configuracoes.musicaHabilitada;
            }
        } catch (erro) {
            console.warn("Configurações de música inválidas.");
        }

        if (musicaAtivada) {
            musicaArena.play().catch(() => {
                console.log("A reprodução aguarda interação.");
            });
        }

        document.addEventListener(
            "click",
            () => {
                if (musicaAtivada && musicaArena.paused) {
                    musicaArena.play().catch(() => { });
                }
            },
            { once: true }
        );
    }

    // =========================================
    // EVENTOS
    // =========================================

    btnAtacar.addEventListener("click", atacar);

    btnCurar.addEventListener("click", curar);

    btnReiniciar.addEventListener(
        "click",
        reiniciarBatalha
    );

    if (btnProxima) {
        btnProxima.addEventListener(
            "click",
            finalizarJogo
        );

        btnProxima.style.display = "none";
    }

    if (btnVoltarViloes) {
        btnVoltarViloes.addEventListener(
            "click",
            voltarViloes
        );

        btnVoltarViloes.style.display = "none";
    }

    if (btnVoltar) {
        btnVoltar.addEventListener(
            "click",
            voltarViloes
        );
    }

    // =========================================
    // INÍCIO DA ARENA IV
    // =========================================

    registrarMensagem(
        `Você entrou na quarta e última arena controlando ${vilao.nome}!`
    );

    registrarMensagem(
        `${heroi.nome} foi sorteado como seu adversário final.`
    );

    registrarMensagem(
        `ATENÇÃO: este é o último desafio. O campeão possui ${VIDA_HEROI_FINAL} pontos de vida e atributos fortalecidos!`
    );

    mostrarMensagem(
        `${vilao.nome}, prepare-se! Esta é sua batalha final!`
    );

    atualizarBotoes();
});
