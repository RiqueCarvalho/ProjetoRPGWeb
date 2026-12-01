
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTOS
    // =====================================

    const botaoEscolher = document.getElementById("botaoEscolher");
    const botaoVoltar = document.getElementById("botaoVoltar");

    const botoesOpcoes = document.querySelectorAll(".opcao");
    const mensagem = document.getElementById("mensagem");

    let temporizadorMensagem;

    // =====================================
    // DADOS DO PERSONAGEM
    // =====================================

    const personagem = {
        id: "vilao2",
        nome: "Kharzûl",
        titulo: "O Rei dos Mortos",
        ataque: 100,
        defesa: 100,
        vida: 2000
    };

    // =====================================
    // EXIBIR MENSAGENS
    // =====================================

    function mostrarMensagem(texto) {

        if (!mensagem) return;

        mensagem.textContent = texto;

        mensagem.classList.add("visivel");

        clearTimeout(temporizadorMensagem);

        temporizadorMensagem = setTimeout(() => {
            mensagem.classList.remove("visivel");
        }, 2500);

    }

    // =====================================
    // ESCOLHER PERSONAGEM
    // =====================================

    if (botaoEscolher) {

        botaoEscolher.addEventListener("click", () => {

            // Salvar personagem selecionado

            localStorage.setItem(
                "personagemSelecionadoId",
                personagem.id
            );

            localStorage.setItem(
                "personagemSelecionadoNome",
                personagem.nome
            );

            localStorage.setItem(
                "personagemSelecionadoTitulo",
                personagem.titulo
            );

            localStorage.setItem(
                "personagemSelecionadoAtaque",
                personagem.ataque
            );

            localStorage.setItem(
                "personagemSelecionadoDefesa",
                personagem.defesa
            );

            localStorage.setItem(
                "personagemSelecionadoVida",
                personagem.vida
            );

            // Disparar evento de seleção

            window.dispatchEvent(
                new CustomEvent("vilao:selection", {
                    detail: {
                        personagem: personagem.id,
                        nome: personagem.nome,
                        selecionado: true
                    }
                })
            );

            // Atualizar botão

            botaoEscolher.textContent = "Carregando...";

            botaoEscolher.classList.add("selecionado");

            botaoEscolher.disabled = true;

            // Redirecionar para a tela de carregamento

            window.location.href =
                "./ArenasVilao/CarregamentoViloes.html";

        });

    }

    // =====================================
    // OPÇÕES DO PERSONAGEM
    // =====================================

    botoesOpcoes.forEach((botao) => {

        botao.addEventListener("click", () => {

            const menu = botao.dataset.menu;

            const nomes = {

                habilidades: "Árvore de habilidades",

                armas: "Troca de arma",

                estilos: "Troca de estilo"

            };

            mostrarMensagem(
                nomes[menu] || "Opção selecionada"
            );

            window.dispatchEvent(
                new CustomEvent("vilao:open-menu", {
                    detail: {
                        personagem: personagem.id,
                        menu: menu
                    }
                })
            );

        });

    });

    // =====================================
    // BOTÃO VOLTAR
    // =====================================

    if (botaoVoltar) {

        botaoVoltar.addEventListener("click", () => {

            window.location.href = "./TelaViloes.html";

        });

    }

});
