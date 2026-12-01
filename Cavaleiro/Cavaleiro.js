
document.addEventListener("DOMContentLoaded", () => {

    const btnEscolher = document.getElementById("btnEscolher");

    if (!btnEscolher) {
        console.error("Botão de escolha do Cavaleiro não encontrado.");
        return;
    }

    btnEscolher.addEventListener("click", () => {

        // Salva a escolha atual do jogador
        localStorage.setItem("personagemSelecionado", "Cavaleiro");
        localStorage.setItem("personagemSelecionadoId", "cavaleiro");
        localStorage.setItem("personagemSelecionadoNome", "Cavaleiro");
        localStorage.setItem("heroiSelecionado", "Cavaleiro");

        // Efeito visual de saída
        document.body.style.transition = "opacity 0.8s ease";
        document.body.style.opacity = "0";

        // Vai para o carregamento
        setTimeout(() => {
            window.location.href = "Carregamento3.html";
        }, 800);

    });

});
