
document.addEventListener("DOMContentLoaded", () => {

    const botaoEscolher = document.getElementById("botaoEscolher");
    const botaoVoltar = document.getElementById("botaoVoltar");

    const botoesOpcoes = document.querySelectorAll(".opcao");
    const mensagem = document.getElementById("mensagem");

    let temporizadorMensagem;

    // =====================================
    // DADOS DO PERSONAGEM
    // =====================================

    const personagem = {
        id: "ragnar",
        nome: "Ragnar"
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

            // SALVAR PERSONAGEM SELECIONADO

            localStorage.setItem(
                "personagemSelecionadoId",
                personagem.id
            );

            localStorage.setItem(
                "personagemSelecionadoNome",
                personagem.nome
            );

            // DISPARAR EVENTO DE SELEÇÃO

            window.dispatchEvent(
                new CustomEvent("ragnar:selection", {
                    detail: {
                        personagem: personagem.id,
                        selecionado: true
                    }
                })
            );

            // ATUALIZAR BOTÃO

            botaoEscolher.textContent = "Carregando...";
            botaoEscolher.classList.add("selecionado");
            botaoEscolher.disabled = true;

            // REDIRECIONAR PARA CARREGAMENTO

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
                new CustomEvent("ragnar:open-menu", {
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

            window.dispatchEvent(
                new CustomEvent("ragnar:back")
            );

            window.location.href = "./TelaViloes.html";

        });

    }

});
