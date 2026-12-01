document.addEventListener("DOMContentLoaded", () => {

    const botaoVoltar = document.getElementById("voltar");
    const botaoEscolher = document.getElementById("escolher");

    // =====================================
    // BOTÃO VOLTAR
    // =====================================

    if (botaoVoltar) {
        botaoVoltar.addEventListener("click", () => {
            window.history.back();
        });
    }

    // =====================================
    // BOTÃO ESCOLHER
    // =====================================

    if (botaoEscolher) {

        botaoEscolher.addEventListener("click", () => {

            // Salva a personagem escolhida
            localStorage.setItem("personagemSelecionado", "A Alquimista");
            localStorage.setItem("personagemSelecionadoId", "alquimista");
            localStorage.setItem("personagemSelecionadoNome", "Alquimista");
            localStorage.setItem("heroiSelecionado", "Alquimista");

            // Efeito de transição
            document.body.style.transition = "opacity 0.8s ease";
            document.body.style.opacity = "0";

            // Redireciona para o carregamento
            setTimeout(() => {
                window.location.href = "Carregamento7.html";
            }, 800);

        });

    } else {
        console.error("Botão ESCOLHER não encontrado!");
    }

});