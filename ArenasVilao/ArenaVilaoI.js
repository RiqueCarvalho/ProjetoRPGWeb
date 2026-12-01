
document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // CONFIGURAÇÕES
  // =========================================

  const CURA_POCAO = 30;
  const RECOMPENSA = 100;

  let batalhaEmAndamento = false;
  let turnoJogador = true;
  let batalhaFinalizada = false;

  // =========================================
  // ELEMENTOS HTML
  // =========================================

  const nomeUsuario = document.getElementById("nomeUsuario");
  const moedasElemento = document.getElementById("moedas");

  const nomeVilao = document.getElementById("nomeVilao");
  const imagemVilao = document.getElementById("imagemVilao");
  const vidaVilaoTexto = document.getElementById("vidaVilaoTexto");
  const vidaVilaoBarra = document.getElementById("vidaVilaoBarra");
  const ataqueVilao = document.getElementById("ataqueVilao");
  const defesaVilao = document.getElementById("defesaVilao");

  const nomeHeroi = document.getElementById("nomeHeroi");
  const imagemHeroi = document.getElementById("imagemHeroi");
  const vidaHeroiTexto = document.getElementById("vidaHeroiTexto");
  const vidaHeroiBarra = document.getElementById("vidaHeroiBarra");
  const ataqueHeroi = document.getElementById("ataqueHeroi");
  const defesaHeroi = document.getElementById("defesaHeroi");

  const ladoVilao = document.getElementById("ladoVilao");
  const ladoHeroi = document.getElementById("ladoHeroi");

  const mensagemCombate = document.getElementById("mensagemCombate");

  const btnAtacar = document.getElementById("btnAtacar");
  const btnCurar = document.getElementById("btnCurar");
  const quantidadePocao = document.getElementById("quantidadePocao");

  const registroBatalha = document.getElementById("registroBatalha");

  const resultadoBatalha = document.getElementById("resultadoBatalha");
  const tituloResultado = document.getElementById("tituloResultado");
  const textoResultado = document.getElementById("textoResultado");

  const btnProxima = document.getElementById("btnProxima");
  const btnReiniciar = document.getElementById("btnReiniciar");
  const btnVoltarViloes = document.getElementById("btnVoltarViloes");
  const btnVoltar = document.getElementById("btnVoltar");

  const musicaArena = document.getElementById("musicaArena");

  // =========================================
  // VERIFICAR ELEMENTOS
  // =========================================

  const elementosObrigatorios = [
    nomeVilao,
    imagemVilao,
    nomeHeroi,
    imagemHeroi,
    vidaVilaoTexto,
    vidaVilaoBarra,
    vidaHeroiTexto,
    vidaHeroiBarra,
    ataqueVilao,
    defesaVilao,
    ataqueHeroi,
    defesaHeroi,
    btnAtacar,
    btnCurar,
    quantidadePocao,
    registroBatalha,
    resultadoBatalha,
    tituloResultado,
    textoResultado,
    btnProxima,
    btnReiniciar,
    ladoVilao,
    ladoHeroi,
    mensagemCombate
  ];

  if (elementosObrigatorios.some(elemento => !elemento)) {
    console.error("ArenaVilaoI: elementos HTML obrigatórios não encontrados.");
    return;
  }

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

      if (valor && valor.trim() !== "") {
        return valor;
      }

    }

    return "Aventureiro";
  }

  if (nomeUsuario) {
    nomeUsuario.textContent = obterNomeJogador();
  }

  // =========================================
  // ESTADO DO JOGO
  // =========================================

  function obterEstado() {

    try {

      const salvo = localStorage.getItem("rpg_estado_v1");

      if (salvo) {
        return JSON.parse(salvo);
      }

    } catch (erro) {

      console.warn("Erro ao carregar estado:", erro);

    }

    return null;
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

  // =========================================
  // MOEDAS
  // =========================================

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
  // =========================================

  const catalogoViloes = {

    // RAGNAR
    ragnar: {
      id: "ragnar",
      nome: "Ragnar, o Carniceiro",
      imagem: "../Imagens/personagens/viloes/vilao3.png",
      vida: 2500,
      ataque: 120,
      defesa: 150
    },

    // IDENTIFICADOR ALTERNATIVO DO RAGNAR
    vilao1: {
      id: "ragnar",
      nome: "Ragnar, o Carniceiro",
      imagem: "../Imagens/personagens/viloes/vilao1.png",
      vida: 2500,
      ataque: 120,
      defesa: 150
    },

    // KHARZÛL
    vilao2: {
      id: "vilao2",
      nome: "Kharzûl, o Rei dos Mortos",
      imagem: "../Imagens/personagens/viloes/vilao2.png",
      vida: 2000,
      ataque: 100,
      defesa: 100
    },

    // VILÕES DO CATÁLOGO ANTERIOR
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
    }

  };

  // =========================================
  // OBTER VILÃO ESCOLHIDO
  // =========================================

  function obterVilaoSelecionado() {

    let idSelecionado =
      localStorage.getItem("personagemSelecionadoId");

    const nomeSelecionado =
      localStorage.getItem("personagemSelecionadoNome");

    // Tentar identificadores alternativos
    if (!idSelecionado) {

      const chavesAlternativas = [
        "vilaoSelecionado",
        "personagemVilaoSelecionado",
        "vilaoEscolhido",
        "vilaoAtual",
        "personagemSelecionado"
      ];

      for (const chave of chavesAlternativas) {

        const valor = localStorage.getItem(chave);

        if (valor) {
          idSelecionado = valor;
          break;
        }

      }

    }

    // Tentar reconhecer pelo nome
    if (!idSelecionado && nomeSelecionado) {
      idSelecionado = nomeSelecionado;
    }

    if (!idSelecionado) {

      alert("Selecione um vilão antes de entrar na arena!");

      window.location.href = "../TelaViloes.html";

      return null;
    }

    const idNormalizado = normalizarTexto(idSelecionado);

    for (const chave in catalogoViloes) {

      const vilao = catalogoViloes[chave];

      if (
        idNormalizado === normalizarTexto(chave) ||
        idNormalizado === normalizarTexto(vilao.id) ||
        idNormalizado === normalizarTexto(vilao.nome)
      ) {

        return { ...vilao };

      }

    }

    // Reconhecer pelo nome salvo, caso o ID seja diferente
    if (nomeSelecionado) {

      const nomeNormalizado = normalizarTexto(nomeSelecionado);

      for (const chave in catalogoViloes) {

        const vilao = catalogoViloes[chave];

        if (
          nomeNormalizado === normalizarTexto(vilao.nome) ||
          nomeNormalizado.includes("ragnar") && vilao.id === "ragnar" ||
          nomeNormalizado.includes("kharzul") && vilao.id === "vilao2"
        ) {

          return { ...vilao };

        }

      }

    }

    console.error("Identificador de vilão não reconhecido:", idSelecionado);

    alert(
      "Não foi possível reconhecer o vilão escolhido. Volte e selecione novamente."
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
      vida: 1200,
      ataque: 80,
      defesa: 30
    },

    {
      id: "gigante-guerreiro",
      nome: "O Gigante Guerreiro",
      imagem: "../Imagens/Personagens/Gigante_Cavaleiro.png",
      vida: 1000,
      ataque: 70,
      defesa: 35
    },

    {
      id: "cavaleiro",
      nome: "Cavaleiro",
      imagem: "../Imagens/Personagens/Cavaleiro_Sombrio.png",
      vida: 900,
      ataque: 110,
      defesa: 85
    },

    {
      id: "alquimista",
      nome: "A Alquimista",
      imagem: "../Imagens/Personagens/Alquimista.png",
      vida: 1100,
      ataque: 90,
      defesa: 90
    }

  ];

  // =========================================
  // SORTEAR HERÓI
  // =========================================

  function sortearHeroi() {

    const indice = Math.floor(
      Math.random() * catalogoHerois.length
    );

    return { ...catalogoHerois[indice] };
  }

  // =========================================
  // PERSONAGENS DA BATALHA
  // =========================================

  let vilao = obterVilaoSelecionado();

  if (!vilao) return;

  let heroi = sortearHeroi();

  vilao.vidaAtual = vilao.vida;
  heroi.vidaAtual = heroi.vida;

  console.log("Vilão carregado na Arena:", vilao);
  console.log("Herói sorteado:", heroi);

  // =========================================
  // CARREGAR IMAGENS
  // =========================================

  function carregarImagem(elemento, caminho, nomePersonagem) {

    if (!elemento || !caminho) {
      console.error("Imagem não informada:", nomePersonagem);
      return;
    }

    const caminhoCompleto =
      new URL(caminho, document.baseURI).href;

    elemento.onerror = () => {

      console.error(
        `Erro ao carregar imagem de ${nomePersonagem}:`,
        caminhoCompleto
      );

      elemento.onerror = null;

      elemento.alt =
        `Imagem de ${nomePersonagem} não encontrada`;
    };

    elemento.onload = () => {

      console.log(
        `Imagem carregada: ${nomePersonagem}`,
        caminhoCompleto
      );

    };

    elemento.src = caminhoCompleto;
    elemento.alt = nomePersonagem;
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
  // REGISTRO DE BATALHA
  // =========================================

  function registrarMensagem(mensagem) {

    const paragrafo = document.createElement("p");

    paragrafo.textContent = mensagem;

    registroBatalha.appendChild(paragrafo);

    registroBatalha.scrollTop =
      registroBatalha.scrollHeight;
  }

  // =========================================
  // MENSAGEM CENTRAL
  // =========================================

  function mostrarMensagem(mensagem) {
    mensagemCombate.textContent = mensagem;
  }

  // =========================================
  // ANIMAÇÕES
  // =========================================

  function animarAtaque(combatente) {

    combatente.classList.remove("atacando");

    void combatente.offsetWidth;

    combatente.classList.add("atacando");

    setTimeout(() => {
      combatente.classList.remove("atacando");
    }, 500);
  }

  function animarDano(combatente) {

    combatente.classList.remove("recebendo-dano");

    void combatente.offsetWidth;

    combatente.classList.add("recebendo-dano");

    setTimeout(() => {
      combatente.classList.remove("recebendo-dano");
    }, 400);
  }

  function mostrarDano(combatente, valor, cura = false) {

    const elemento = document.createElement("div");

    elemento.className = "dano-animado";

    if (cura) {

      elemento.classList.add("dano-cura");

      elemento.textContent = `+${valor}`;

    } else {

      elemento.textContent = `-${valor}`;

    }

    combatente.appendChild(elemento);

    setTimeout(() => elemento.remove(), 1200);
  }

  // =========================================
  // CÁLCULO DE DANO
  // =========================================

  function calcularDano(atacante, defensor) {

    return Math.max(
      1,
      atacante.ataque - defensor.defesa
    );
  }

  // =========================================
  // INVENTÁRIO DE POÇÕES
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
        return Math.max(0, Number(pocao.quantidade) || 0);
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
        item =>
          item.nome &&
          item.nome.toLowerCase().includes("cura")
      );

      if (pocao) {
        return Math.max(0, Number(pocao.quantidade) || 0);
      }

    } catch (erro) {

      console.warn("Erro ao ler poções.", erro);

    }

    return 0;
  }

  // =========================================
  // ATUALIZAR POÇÕES
  // =========================================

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
  // ATUALIZAR BOTÕES
  // =========================================

  function atualizarBotoes() {

    const bloqueado =
      batalhaFinalizada ||
      batalhaEmAndamento ||
      !turnoJogador;

    btnAtacar.disabled = bloqueado;

    atualizarPocoes();
  }

  atualizarPocoes();

  // =========================================
  // CONSUMIR POÇÃO
  // =========================================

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
        item =>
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

      console.warn("Erro ao consumir poção.", erro);

    }

    return false;
  }

  // =========================================
  // ATAQUE DO JOGADOR: VILÃO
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

    setTimeout(turnoHeroi, 800);
  }

  // =========================================
  // CONTRA-ATAQUE DO HERÓI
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

      mostrarMensagem("A vida do vilão já está cheia!");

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

    const vidaRecuperada =
      vilao.vidaAtual - vidaAntes;

    mostrarDano(
      ladoVilao,
      vidaRecuperada,
      true
    );

    atualizarVida();

    atualizarPocoes();

    mostrarMensagem(
      `${vilao.nome} recuperou ${vidaRecuperada} pontos de vida!`
    );

    registrarMensagem(
      `${vilao.nome} utilizou uma poção e recuperou ${vidaRecuperada} de vida.`
    );

    turnoJogador = false;

    atualizarBotoes();

    setTimeout(turnoHeroi, 800);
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

      tituloResultado.textContent = "VITÓRIA!";

      textoResultado.textContent =
        `Você venceu! ${vilao.nome} derrotou ${heroi.nome}. Você recebeu ${RECOMPENSA} moedas!`;

      adicionarMoedas(RECOMPENSA);

      registrarMensagem(
        `VITÓRIA! Você recebeu ${RECOMPENSA} moedas.`
      );

      btnProxima.style.display = "block";

      btnReiniciar.style.display = "none";

      localStorage.setItem(
        "arenaVilaoIConcluida",
        "true"
      );

    } else {

      resultadoBatalha.classList.remove("vitoria");

      resultadoBatalha.classList.add("derrota");

      tituloResultado.textContent = "DERROTA!";

      textoResultado.textContent =
        `${vilao.nome} foi derrotado por ${heroi.nome}. Tente novamente!`;

      registrarMensagem(
        `DERROTA! ${heroi.nome} derrotou você.`
      );

      btnProxima.style.display = "none";

      btnReiniciar.style.display = "block";
    }
  }

  // =========================================
  // REINICIAR
  // =========================================

  function reiniciarBatalha() {
    location.reload();
  }

  // =========================================
  // NAVEGAÇÃO
  // =========================================

  function voltarViloes() {

    window.location.href =
      "../TelaViloes.html";
  }

  function irParaArenaII() {

    window.location.href =
      "ArenaVilaoII.html";
  }

  // =========================================
  // MÚSICA
  // =========================================

  if (musicaArena) {

    musicaArena.volume = 0.3;

    const configuracoes =
      localStorage.getItem("lastKingdomSettings");

    let musicaAtivada = true;

    if (configuracoes) {

      try {

        const dados = JSON.parse(configuracoes);

        if (dados.musica !== undefined) {
          musicaAtivada = dados.musica;
        }

        if (dados.musicaHabilitada !== undefined) {
          musicaAtivada = dados.musicaHabilitada;
        }

      } catch (erro) {

        console.warn("Configurações de música inválidas.");

      }

    }

    if (musicaAtivada) {

      musicaArena.play().catch(() => {
        console.log("A reprodução aguarda interação.");
      });

    }

    document.addEventListener(
      "click",
      () => {

        if (
          musicaAtivada &&
          musicaArena.paused
        ) {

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

  btnProxima.addEventListener(
    "click",
    irParaArenaII
  );

  if (btnVoltarViloes) {

    btnVoltarViloes.addEventListener(
      "click",
      voltarViloes
    );

  }

  if (btnVoltar) {

    btnVoltar.addEventListener(
      "click",
      voltarViloes
    );

  }

  // =========================================
  // INÍCIO DA BATALHA
  // =========================================

  registrarMensagem(
    `Você entrou na arena controlando ${vilao.nome}!`
  );

  registrarMensagem(
    `${heroi.nome} foi sorteado e será seu adversário.`
  );

  mostrarMensagem(
    `Você controla ${vilao.nome}. Derrote ${heroi.nome}!`
  );

  atualizarBotoes();

});
