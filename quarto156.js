
/* ==========================================
   DIÁLOGOS - QUARTO 156
   SANTA GLÓRIA
========================================== */

// IDENTIFICAÇÃO DA CENA
const CENA_DIALOGO_QUARTO156 = "quarto156";

// ELEMENTOS DA INTERFACE
const interfaceDialogo = document.getElementById("interfaceDialogo");
const imagemPersonagem = document.getElementById("imagemPersonagem");
const nomePersonagem = document.querySelector(".nome-personagem");
const textoDialogo = document.querySelector(".texto-dialogo");
const indicadorDialogo = document.querySelector(".indicador-dialogo");
const opcoesDialogoQuarto = document.getElementById("opcoesDialogoQuarto");
const inventario = document.getElementById("inventarioJogador");

// VARIÁVEIS DO DIÁLOGO
let falaAtual = 0;
let falas = [];
let dialogoAtivo = false;
let faseDialogoQuarto = "inativo";
let tipoEscolhaAtual = null;
let escolhaAmelia = 0;


/* ==========================================
   IMAGENS DOS PERSONAGENS
========================================== */

const IMAGEM_AMELIA = "../assets/imagens/personagem.png";
const IMAGEM_AGATA = "../assets/imagens/agata.png";


/* ==========================================
   PENSAMENTOS DE AMÉLIA
========================================== */

const pensamentosAmelia = [

    {
        nome: "Amélia",
        imagem: IMAGEM_AMELIA,
        texto: "...",
        pensamento: true
    },

    {
        nome: "Amélia",
        imagem: IMAGEM_AMELIA,
        texto: "Há duas pessoas saindo... Este deve ser um dos quartos dos pacientes.",
        pensamento: true
    },

    {
        nome: "Amélia",
        imagem: IMAGEM_AMELIA,
        texto: "Há alguém naquela cama? Hmm... Parece ter uma identificação: Ágata Martins.",
        pensamento: true
    },

    {
        nome: "Amélia",
        imagem: IMAGEM_AMELIA,
        texto: "Bem, vamos começar com a encenação de novo.",
        pensamento: true
    }

];


/* ==========================================
   CONTROLAR INVENTÁRIO
========================================== */

function controlarInventario(ocultar) {

    if (inventario) {
        inventario.style.display = ocultar ? "none" : "";
    }

}


/* ==========================================
   VERIFICAR SE POSSUI ARNICA
========================================== */

function jogadorPossuiArnica() {

    if (typeof itensInventario === "undefined") {
        return false;
    }

    return itensInventario.some(item => item.id === "arnica");

}


/* ==========================================
   SALVAR ESTADO DO DIÁLOGO
========================================== */

function salvarEstadoDialogoQuarto() {

    if (typeof salvarEstadoCena !== "function") {

        console.error(
            "A função salvarEstadoCena não foi encontrada. Confira o progresso.js."
        );

        return;

    }

    salvarEstadoCena(CENA_DIALOGO_QUARTO156, {

        dialogoQuarto: {
            fase: faseDialogoQuarto,
            falaAtual: falaAtual,
            falas: falas,
            dialogoAtivo: dialogoAtivo,
            tipoEscolhaAtual: tipoEscolhaAtual,
            escolhaAmelia: escolhaAmelia
        }

    });

}


/* ==========================================
   INICIAR UMA SEQUÊNCIA DE FALAS
========================================== */

function iniciarSequencia(novasFalas, fase) {

    falas = novasFalas;

    falaAtual = 0;

    faseDialogoQuarto = fase;

    dialogoAtivo = true;

    tipoEscolhaAtual = null;

    opcoesDialogoQuarto.style.display = "none";

    indicadorDialogo.style.display = "block";

    interfaceDialogo.style.display = "flex";

    controlarInventario(true);

    mostrarFala(falaAtual);

}


/* ==========================================
   MOSTRAR UMA FALA
========================================== */

function mostrarFala(indice) {

    const fala = falas[indice];

    if (!fala) return;

    nomePersonagem.textContent = fala.nome;

    textoDialogo.textContent = fala.texto;

    imagemPersonagem.src = fala.imagem;

    imagemPersonagem.alt = fala.nome;

    // Pensamentos aparecem em itálico
    textoDialogo.style.fontStyle =
        fala.pensamento ? "italic" : "normal";

    interfaceDialogo.style.display = "flex";

    controlarInventario(true);

    salvarEstadoDialogoQuarto();

}


/* ==========================================
   INICIAR PENSAMENTOS DE AMÉLIA
========================================== */

function iniciarPensamentosAmelia() {

    iniciarSequencia(
        pensamentosAmelia,
        "pensamentos"
    );

}


/* ==========================================
   MOSTRAR OPÇÕES DE DIÁLOGO
========================================== */

function mostrarEscolhas(tipo) {

    faseDialogoQuarto = "escolhendo";

    tipoEscolhaAtual = tipo;

    dialogoAtivo = true;

    nomePersonagem.textContent = "Amélia";

    imagemPersonagem.src = IMAGEM_AMELIA;

    imagemPersonagem.alt = "Amélia";

    textoDialogo.textContent = "O que Amélia deve dizer?";

    textoDialogo.style.fontStyle = "normal";

    indicadorDialogo.style.display = "none";

    opcoesDialogoQuarto.innerHTML = "";

    let opcoes = [];


    // PRIMEIRA CONVERSA
    if (tipo === "inicio") {

        opcoes = [
            "Olá, senhorita Ágata! Hoje sou eu quem vou dar seus remédios e avaliar os sintomas ao longo da noite, como você está?",

            "Você é a senhorita Ágata? Preciso avaliar como está e lhe entregar suas medicações."
        ];

    }


    // DOR OU MEDICAÇÕES
    else if (tipo === "sintomas") {

        opcoes = [
            "Sentiu alguma dor durante o dia?",

            "Tomou suas medicações da manhã?"
        ];

    }


    // ENFERMEIRA DINALVA
    else if (tipo === "dinalva") {

        opcoes = [
            "Você tem sido atendida pela enfermeira Dinalva?",

            "Por algum acaso já se envolveu de alguma forma com a enfermeira Dinalva?"
        ];

    }


    // TODOS?
    else if (tipo === "todos") {

        opcoes = [
            "Todos?",

            "Como assim todos menos você?"
        ];

    }


    // NOME DA PACIENTE
    else if (tipo === "nome") {

        opcoes = [
            "Qual o nome dessa sua companheira que foi realocada?",

            "E essa garota... Como se chama?"
        ];

    }


    // NÚMERO DO QUARTO
    else if (tipo === "quarto") {

        opcoes = [
            "Você sabe me dizer em que quarto ela está?",

            "Qual o número do quarto?"
        ];

    }


    // PEDIDO DA ARNICA
    else if (tipo === "arnica") {

        if (jogadorPossuiArnica()) {

            opcoes.push("Entregar a Arnica.");

        }

        opcoes.push("Eu dou um jeito.");

    }


    // CRIAR BOTÕES
    opcoes.forEach((texto, indice) => {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.textContent = texto;

        botao.addEventListener("click", function () {

            selecionarEscolha(tipo, indice);

        });

        opcoesDialogoQuarto.appendChild(botao);

    });


    opcoesDialogoQuarto.style.display = "flex";

    interfaceDialogo.style.display = "flex";

    controlarInventario(true);

    salvarEstadoDialogoQuarto();

}


/* ==========================================
   ESCOLHER UMA OPÇÃO
========================================== */

function selecionarEscolha(tipo, opcao) {

    escolhaAmelia = opcao;

    opcoesDialogoQuarto.style.display = "none";

    indicadorDialogo.style.display = "block";


    /* --------------------------------------
       PRIMEIRA CONVERSA
    -------------------------------------- */

    if (tipo === "inicio") {

        if (opcao === 0) {

            iniciarSequencia([

                {
                    nome: "Ágata",
                    imagem: IMAGEM_AGATA,
                    texto: "Como sempre."
                }

            ], "resposta_inicio");

        } else {

            iniciarSequencia([

                {
                    nome: "Ágata",
                    imagem: IMAGEM_AGATA,
                    texto: "Não tem certeza de quem eu sou? Haha. Tanto faz."
                }

            ], "resposta_inicio");

        }

        return;

    }


    /* --------------------------------------
       DOR OU MEDICAÇÕES
    -------------------------------------- */

    if (tipo === "sintomas") {

        if (opcao === 0) {

            iniciarSequencia([

                {
                    nome: "Ágata",
                    imagem: IMAGEM_AGATA,
                    texto: "Não que lhe interesse, doutora."
                }

            ], "resposta_sintomas");

        } else {

            iniciarSequencia([

                {
                    nome: "Ágata",
                    imagem: IMAGEM_AGATA,
                    texto: "Se eu não tivesse tomado, você jamais saberia."
                }

            ], "resposta_sintomas");

        }

        return;

    }


    /* --------------------------------------
       ENFERMEIRA DINALVA
    -------------------------------------- */

    if (tipo === "dinalva") {

        iniciarSequencia([

            {
                nome: "Ágata",
                imagem: IMAGEM_AGATA,
                texto: "Não. Apesar que todos daqui já..."
            }

        ], "resposta_dinalva");

        return;

    }


    /* --------------------------------------
       TODOS?
    -------------------------------------- */

    if (tipo === "todos") {

        iniciarSequencia([

            {
                nome: "Ágata",
                imagem: IMAGEM_AGATA,
                texto: "Não quero ser atendida por aquela bruxa, ela é muito próxima da Doutora Dorothy. Tenho medo dela."
            },

            {
                nome: "Ágata",
                imagem: IMAGEM_AGATA,
                texto: "Havia uma moça aqui, ela parecia perfeitamente saudável. Só foi preciso uma visita de Dorothy no quarto, que ela foi realocada para uma solitária."
            },

            {
                nome: "Ágata",
                imagem: IMAGEM_AGATA,
                texto: "Disseram que ela tinha sintomas contagiosos, mas eu sei que ela é apenas uma energúmena que gosta de desenhar. Não era para ela estar neste lugar."
            }

        ], "relato_dinalva");

        return;

    }


    /* --------------------------------------
       NOME DA PACIENTE
    -------------------------------------- */

    if (tipo === "nome") {

        iniciarSequencia([

            {
                nome: "Ágata",
                imagem: IMAGEM_AGATA,
                texto: "Eu não me lembro, na verdade nunca me importei em saber, mas um dos quadros dela ainda está aqui."
            }

        ], "resposta_nome");

        return;

    }


    /* --------------------------------------
       NÚMERO DO QUARTO
    -------------------------------------- */

    if (tipo === "quarto") {

        iniciarSequencia([

            {
                nome: "Ágata",
                imagem: IMAGEM_AGATA,
                texto: "Bom… eu até sei, mas tem uma condição para lhe contar."
            },

            {
                nome: "Ágata",
                imagem: IMAGEM_AGATA,
                texto: "Quero uma planta medicinal para cuidar, Arnica, sei que tem no hospital."
            }

        ], "pedido_arnica");

        return;

    }


    /* --------------------------------------
       ENTREGA DA ARNICA
    -------------------------------------- */

    if (tipo === "arnica") {

        if (opcao === 0 && jogadorPossuiArnica()) {

            // REMOVER A ARNICA DO INVENTÁRIO
            removerItemInventario("arnica");

            // REGISTRAR A ENTREGA SEM APAGAR O DIÁLOGO
            salvarEstadoCena(CENA_DIALOGO_QUARTO156, {
                arnicaEntregue: true
            });

            // CONTINUAR O DIÁLOGO
            iniciarSequencia([

                {
                    nome: "Ágata",
                    imagem: IMAGEM_AGATA,
                    texto: "Hunf, eu escutei que ela acabou indo para a solitária nº 146."
                }

            ], "resposta_arnica");

            return;

        }

        pausarDialogoAguardandoArnica();

        return;

    }

}


/* ==========================================
   RETORNAR PARA CONVERSAR COM ÁGATA
========================================== */

function iniciarRetornoArnica() {

    iniciarSequencia([

        {
            nome: "Ágata",
            imagem: IMAGEM_AGATA,
            texto: "E então, doutora? Conseguiu encontrar minha Arnica?"
        }

    ], "retorno_arnica");

}


/* ==========================================
   CONTINUAR PARA A PRÓXIMA ETAPA
========================================== */

function proximaFala() {

    if (!dialogoAtivo) return;

    // Não avançar enquanto as opções estiverem abertas
    if (faseDialogoQuarto === "escolhendo") return;

    falaAtual++;


    // AINDA EXISTEM FALAS NA SEQUÊNCIA ATUAL
    if (falaAtual < falas.length) {

        mostrarFala(falaAtual);

        return;

    }


    // A SEQUÊNCIA ATUAL TERMINOU
    switch (faseDialogoQuarto) {

        case "pensamentos":

            mostrarEscolhas("inicio");

            break;


        case "resposta_inicio":

            mostrarEscolhas("sintomas");

            break;


        case "resposta_sintomas":

            mostrarEscolhas("dinalva");

            break;


        case "resposta_dinalva":

            mostrarEscolhas("todos");

            break;


        case "relato_dinalva":

            mostrarEscolhas("nome");

            break;


        case "resposta_nome":

            mostrarEscolhas("quarto");

            break;


        case "pedido_arnica":

            mostrarEscolhas("arnica");

            break;


        case "retorno_arnica":

            mostrarEscolhas("arnica");

            break;


        case "resposta_arnica":

            finalizarDialogo();

            break;

    }

}


/* ==========================================
   PAUSAR DIÁLOGO - AGUARDANDO ARNICA
========================================== */

function pausarDialogoAguardandoArnica() {

    dialogoAtivo = false;

    falaAtual = 0;

    faseDialogoQuarto = "aguardando_arnica";

    tipoEscolhaAtual = null;

    interfaceDialogo.style.display = "none";

    opcoesDialogoQuarto.style.display = "none";

    textoDialogo.style.fontStyle = "normal";

    controlarInventario(false);

    // PERMITIR QUE O JOGADOR SAIA DO QUARTO
    mostrarSetaSairQuarto();

    salvarEstadoDialogoQuarto();

}


/* ==========================================
   FINALIZAR DIÁLOGO
========================================== */

function finalizarDialogo() {

    dialogoAtivo = false;

    falaAtual = 0;

    faseDialogoQuarto = "concluido";

    tipoEscolhaAtual = null;

    interfaceDialogo.style.display = "none";

    opcoesDialogoQuarto.style.display = "none";

    textoDialogo.style.fontStyle = "normal";

    controlarInventario(false);

    // MOSTRAR SETA PARA SAIR DO QUARTO
    mostrarSetaSairQuarto();

    salvarEstadoDialogoQuarto();

}


/* ==========================================
   CLIQUE PARA AVANÇAR
========================================== */

document.addEventListener("click", function (event) {

    if (!dialogoAtivo) return;

    // NÃO AVANÇAR AO CLICAR NAS OPÇÕES
    if (opcoesDialogoQuarto.contains(event.target)) return;

    // NÃO AVANÇAR AO CLICAR EM OUTROS BOTÕES
    if (event.target.closest("button")) return;

    if (event.target.closest("input")) return;

    proximaFala();

});


/* ==========================================
   AVANÇAR COM ENTER OU ESPAÇO
========================================== */

document.addEventListener("keydown", function (event) {

    if (!dialogoAtivo) return;

    if (event.key === "Enter" || event.code === "Space") {

        if (faseDialogoQuarto === "escolhendo") return;

        event.preventDefault();

        proximaFala();

    }

});


/* ==========================================
   RESTAURAR DIÁLOGO
========================================== */

function restaurarDialogoQuarto() {

    if (typeof lerEstadoCena !== "function") {

        console.error(
            "A função lerEstadoCena não foi encontrada. Confira o progresso.js."
        );

        iniciarPensamentosAmelia();

        return;

    }

    const estadoCena = lerEstadoCena(CENA_DIALOGO_QUARTO156);


    // PRIMEIRA VISITA À CENA
    if (!estadoCena || !estadoCena.dialogoQuarto) {

        iniciarPensamentosAmelia();

        return;

    }

    const estado = estadoCena.dialogoQuarto;

    falaAtual = estado.falaAtual || 0;

    falas = estado.falas || [];

    dialogoAtivo = estado.dialogoAtivo;

    faseDialogoQuarto = estado.fase || "inativo";

    tipoEscolhaAtual = estado.tipoEscolhaAtual || null;

    escolhaAmelia = estado.escolhaAmelia || 0;


    // JOGADOR VOLTOU AO QUARTO ENQUANTO ÁGATA ESPERA PELA ARNICA
    if (faseDialogoQuarto === "aguardando_arnica") {

        iniciarRetornoArnica();

        return;

    }


    // DIÁLOGO JÁ FINALIZADO
    if (faseDialogoQuarto === "concluido") {

        dialogoAtivo = false;

        interfaceDialogo.style.display = "none";

        opcoesDialogoQuarto.style.display = "none";

        controlarInventario(false);

        mostrarSetaSairQuarto();

        return;

    }


    // RESTAURAR DIÁLOGO EM ANDAMENTO
    dialogoAtivo = true;

    controlarInventario(true);

    interfaceDialogo.style.display = "flex";


    // RESTAURAR OPÇÕES
    if (faseDialogoQuarto === "escolhendo") {

        mostrarEscolhas(tipoEscolhaAtual);

        return;

    }


    // RESTAURAR FALA ATUAL
    if (faseDialogoQuarto !== "inativo" && falas.length > 0) {

        opcoesDialogoQuarto.style.display = "none";

        indicadorDialogo.style.display = "block";

        mostrarFala(falaAtual);

        return;

    }


    iniciarPensamentosAmelia();

}


/* ==========================================
   INICIAR AO CARREGAR A PÁGINA
========================================== */

window.addEventListener("DOMContentLoaded", function () {

    interfaceDialogo.style.display = "none";

    opcoesDialogoQuarto.style.display = "none";

    restaurarDialogoQuarto();

});


/* ==========================================
   SETA PARA SAIR DO QUARTO
========================================== */

const setaSairQuarto = document.getElementById("setaSairQuarto");


// MOSTRAR A SETA QUANDO O DIÁLOGO TERMINAR
function mostrarSetaSairQuarto() {

    if (!setaSairQuarto) return;

    setaSairQuarto.style.display = "flex";

}


// AO CLICAR, VOLTA PARA O CORREDOR
if (setaSairQuarto) {

    setaSairQuarto.addEventListener("click", function () {

        window.location.href = "corredor1.html";

    });

}
