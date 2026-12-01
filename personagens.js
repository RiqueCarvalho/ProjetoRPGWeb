
/* =========================================
   THE LAST KINGDOM
   CATÁLOGO CENTRAL DE PERSONAGENS
========================================= */

window.CatalogoJogo = {

    herois: {

        // PERSONAGENS MASCULINOS

        "arqueiro": {
            id: "arqueiro",
            nome: "Arqueiro",
            tipo: "masculino",
            imagem: "../Imagens/Personagens/Arqueiro.png",
            vida: 120,
            ataque: 15,
            defesa: 10
        },

        "cavaleiro": {
            id: "cavaleiro",
            nome: "Cavaleiro",
            tipo: "masculino",
            imagem: "../Imagens/Personagens/Cavaleiro_Sombrio.png",
            vida: 130,
            ataque: 17,
            defesa: 15
        },

        "gigante-guerreiro": {
            id: "gigante-guerreiro",
            nome: "O Gigante Guerreiro",
            tipo: "masculino",
            imagem: "../Imagens/Personagens/Gigante_Sem_Base.png",
            vida: 150,
            ataque: 20,
            defesa: 15
        },

        // PERSONAGENS FEMININOS

        "alquimista": {
            id: "alquimista",
            nome: "A Alquimista",
            tipo: "feminino",
            imagem: "../Imagens/Personagens/Alquimista.png",
            vida: 120,
            ataque: 15,
            defesa: 12
        },

        "bruxa": {
            id: "bruxa",
            nome: "Morgana",
            tipo: "feminino",
            imagem: "../Imagens/Personagens/Bruxa.png",
            vida: 110,
            ataque: 20,
            defesa: 8
        },

        "atiradora": {
            id: "atiradora",
            nome: "Atiradora",
            tipo: "feminino",
            imagem: "../Imagens/Personagens/Atiradora.png",
            vida: 100,
            ataque: 22,
            defesa: 7
        }

    },

    // VILÕES

    viloes: [

        {
            id: "vilao1",
            nome: "Bárbaro das Trevas",
            imagem: "../Imagens/Personagens/Viloes/vilao1.png",
            vida: 120,
            ataque: 12,
            defesa: 5
        },

        {
            id: "vilao2",
            nome: "Guerreiro Sombrio",
            imagem: "../Imagens/Personagens/Viloes/vilao2.png",
            vida: 135,
            ataque: 14,
            defesa: 8
        },

        {
            id: "vilao3",
            nome: "Senhor das Sombras",
            imagem: "../Imagens/Personagens/Viloes/vilao3.png",
            vida: 110,
            ataque: 10,
            defesa: 4
        }

    ],

    // NORMALIZA NOMES E IDENTIFICADORES

    normalizarTexto(texto) {

        return String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/^(a|o)\s+/, "")
            .trim()
            .replace(/\s+/g, "-");

    },

    // LOCALIZA O HERÓI ESCOLHIDO

    obterHeroi() {

        const escolhaId =
            localStorage.getItem("personagemSelecionadoId");

        const escolhaNome =
            localStorage.getItem("personagemSelecionadoNome") ||
            localStorage.getItem("personagemSelecionado") ||
            localStorage.getItem("heroiSelecionado");

        // Primeiro procura pelo identificador.

        if (escolhaId) {

            const idNormalizado = this.normalizarTexto(escolhaId);

            if (this.herois[idNormalizado]) {
                return this.herois[idNormalizado];
            }

        }

        // Caso não encontre, procura pelo nome.

        if (escolhaNome) {

            const nomeNormalizado =
                this.normalizarTexto(escolhaNome);

            const encontrado = Object.values(this.herois).find(personagem => {

                return this.normalizarTexto(personagem.nome) === nomeNormalizado ||
                    this.normalizarTexto(personagem.id) === nomeNormalizado;

            });

            if (encontrado) {
                return encontrado;
            }

        }

        console.error("Herói não encontrado!");
        console.log("ID salvo:", escolhaId);
        console.log("Nome salvo:", escolhaNome);

        return null;

    },

    // SORTEIA UM VILÃO ALEATÓRIO

    sortearVilao() {

        const indice = Math.floor(
            Math.random() * this.viloes.length
        );

        return this.viloes[indice];

    }

};
