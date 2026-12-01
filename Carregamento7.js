
const progresso = document.getElementById("progresso");
const mago = document.getElementById("mago");
const areaBarra = document.getElementById("areaBarra");
const barra = document.querySelector(".barra");
const texto = document.getElementById("texto");

const duracao = 8000; // 8 segundos de carregamento

let inicio = null;
let concluido = false;

function animarCarregamento(tempo) {

    if (!progresso || !mago || !areaBarra || !barra || !texto) {
        console.error("Confira os elementos do Carregamento7.html.");
        return;
    }

    if (inicio === null) {
        inicio = tempo;
    }

    const porcentagem = Math.min((tempo - inicio) / duracao, 1);

    // Atualiza o preenchimento da barra
    progresso.style.width = `${porcentagem * 100}%`;

    // Calcula a posição do mago
    const larguraBarra = barra.clientWidth;
    const larguraMago = mago.offsetWidth;
    const centro = larguraBarra * porcentagem;

    const posicao = Math.max(
        0,
        Math.min(centro - larguraMago / 2, larguraBarra - larguraMago)
    );

    mago.style.left = `${posicao}px`;

    // Finaliza o carregamento
    if (porcentagem < 1) {

        requestAnimationFrame(animarCarregamento);

    } else if (!concluido) {

        concluido = true;

        // Imagem do mago sorrindo
        mago.src = "./Imagens/Elementos_gráficos/mago-sorrindo.png";
        mago.alt = "Professor mago sorrindo";

        texto.textContent = "A jornada começa agora...";

        // Encaminha para a Arena I
        setTimeout(() => {
            window.location.href = "./Arenas/ArenaI.html";
        }, 1000);
    }
}

requestAnimationFrame(animarCarregamento);
