
/* ==========================================
   SISTEMA DE DIÁLOGOS - CENÁRIO 3
   COM SALVAMENTO DE PROGRESSO
========================================== */

// ELEMENTOS DA INTERFACE
const interfaceDialogo = document.getElementById("interfaceDialogo");
const imagemPersonagem = document.getElementById("imagemPersonagem");
const nomePersonagem = document.querySelector(".nome-personagem");
const textoDialogo = document.querySelector(".texto-dialogo");
const caixaDialogo = document.querySelector(".caixa-dialogo");
const indicadorDialogo = document.querySelector(".indicador-dialogo");

let fala2 = 0;

// IDENTIFICAÇÃO DO PROGRESSO DESTA CENA
const CHAVE_DIALOGO_CENARIO3 = "dialogo3";


/* ==========================================
   ÁREA DAS OPÇÕES
========================================== */

const opcoesDialogo = document.createElement("div");

opcoesDialogo.id = "opcoesDialogo";
opcoesDialogo.className = "opcoes-dialogo";

caixaDialogo.appendChild(opcoesDialogo);


/* ==========================================
   ÁREA DE APRESENTAÇÃO DE IMAGEM
========================================== */

const apresentacaoImagem = document.createElement("div");

apresentacaoImagem.id = "apresentacaoImagem";
apresentacaoImagem.className = "apresentacao-imagem";

apresentacaoImagem.innerHTML = `
    <img id="imagemDestaque" src="" alt="Imagem apresentada">

    <button type="button"
        id="fecharImagemDestaque"
        aria-label="Fechar imagem">
        ×
    </button>
`;

document.body.appendChild(apresentacaoImagem);

const imagemDestaque = document.getElementById("imagemDestaque");
const botaoFecharImagem = document.getElementById("fecharImagemDestaque");


/* ==========================================
   CONTROLE DA CONVERSA
========================================== */

let dialogoAtivo = false;
let escolhaAtiva = false;
let imagemDestaqueAtiva = false;

let acaoAposImagem = null;
let acaoAposNotificacao = null;

let itemVisualizadoAtual = null;

// Indica se uma imagem já foi tratada na fala atual.
let imagemDaFalaJaTratada = false;

// Guarda a ramificação que será iniciada depois de fechar uma imagem.
let ramificacaoPendente = null;

// Guarda uma opção escolhida que ainda precisa ser executada.
let opcaoPendente = null;

// Indica se o diálogo final já foi iniciado.
let dialogoFinalizado = false;


/* ==========================================
   ESCOLHAS DO JOGADOR
========================================== */

const escolhasJogador = {
    confiancaEnfermeira: 0,
    abriuCaderno: false,
    encontrouFotografia: false
};


/* ==========================================
   CONTROLE DAS SEQUÊNCIAS DE DIÁLOGO
========================================== */

let pilhaDialogos = [];

function obterDialogoAtual() {
    return pilhaDialogos[pilhaDialogos.length - 1];
}


/* ==========================================
   SALVAMENTO DO DIÁLOGO
========================================== */

// Salva o estado atual da conversa.
function salvarDialogoCenario3() {

    if (typeof salvarEstadoCena !== "function") {
        console.error("progresso.js não foi carregado.");
        return;
    }

    salvarEstadoCena("cenario3", {

        [CHAVE_DIALOGO_CENARIO3]: {

            pilhaDialogos: pilhaDialogos,

            escolhasJogador: escolhasJogador,

            dialogoAtivo: dialogoAtivo,

            escolhaAtiva: escolhaAtiva,

            dialogoFinalizado: dialogoFinalizado,

            imagemDaFalaJaTratada: imagemDaFalaJaTratada,

            ramificacaoPendente: ramificacaoPendente,

            opcaoPendente: opcaoPendente

        }

    });

}


// Recupera o estado salvo.
function obterDialogoSalvoCenario3() {

    if (typeof lerEstadoCena !== "function") {
        return {};
    }

    const estado = lerEstadoCena("cenario3");

    return estado[CHAVE_DIALOGO_CENARIO3] || {};

}


// Salva e atualiza o estado sempre que o jogador avança.
function atualizarSalvamentoDialogo() {
    salvarDialogoCenario3();
}


/* ==========================================
   INVENTÁRIO E NOTIFICAÇÕES
========================================== */

// A função obterItensSalvosInventario() é fornecida
// pelo inventario.js. Não precisamos duplicá-la aqui.

function adicionarItemComNotificacao(item) {

    if (!item) return;

    const itensAtuais = obterItensSalvosInventario();

    const jaExiste = itensAtuais.some(
        existente => existente.id === item.id
    );

    if (jaExiste) return;

    adicionarItemInventario(item);

    mostrarNotificacaoItem(item);

}


function mostrarNotificacaoItem(item) {

    const tela = document.getElementById(
        "notificacaoItemInventario"
    );

    if (!tela) return;

    document.getElementById(
        "imagemNotificacaoItem"
    ).src = item.imagem;

    document.getElementById(
        "imagemNotificacaoItem"
    ).alt = item.nome;

    document.getElementById(
        "nomeNotificacaoItem"
    ).textContent = item.nome;

    document.getElementById(
        "descricaoNotificacaoItem"
    ).textContent = item.descricao ||
        "Novo objeto encontrado.";

    tela.style.display = "flex";

}


// FECHAR NOTIFICAÇÃO
function fecharNotificacaoItem() {

    const tela = document.getElementById(
        "notificacaoItemInventario"
    );

    if (tela) {
        tela.style.display = "none";
    }

    if (acaoAposNotificacao) {

        const acao = acaoAposNotificacao;

        acaoAposNotificacao = null;

        acao();

    }

}


/* ==========================================
   VISUALIZAÇÃO DE OBJETOS DO INVENTÁRIO
========================================== */

function abrirVisualizacaoItem(item) {

    if (!item) return;

    const tela = document.getElementById(
        "visualizacaoItemInventario"
    );

    if (!tela) return;

    itemVisualizadoAtual = item;

    document.getElementById(
        "imagemObjetoInventario"
    ).src = item.imagem;

    document.getElementById(
        "imagemObjetoInventario"
    ).alt = item.nome;

    document.getElementById(
        "nomeObjetoInventario"
    ).textContent = item.nome;

    document.getElementById(
        "descricaoObjetoInventario"
    ).textContent = item.descricao ||
        "Nenhuma descrição disponível.";

    const botaoAcao = document.querySelector(
        ".botao-fechar-objeto"
    );

    if (botaoAcao) {

        botaoAcao.textContent = "Retirar do inventário";

        botaoAcao.onclick = removerItemVisualizado;

    }

    tela.style.display = "flex";

}


function fecharVisualizacaoItem() {

    const tela = document.getElementById(
        "visualizacaoItemInventario"
    );

    if (tela) {
        tela.style.display = "none";
    }

    itemVisualizadoAtual = null;

}


function removerItemVisualizado() {

    if (!itemVisualizadoAtual) return;

    const idItem = itemVisualizadoAtual.id;

    if (typeof removerItemInventario === "function") {

        removerItemInventario(idItem);

        fecharVisualizacaoItem();

    } else {

        console.error(
            "A função removerItemInventario() não foi encontrada."
        );

    }

}


// CLICAR EM UM ITEM DO INVENTÁRIO
const listaObjetosInventario = document.getElementById(
    "listaItensInventario"
);

if (listaObjetosInventario) {

    listaObjetosInventario.addEventListener("click", function(event) {

        const botao = event.target.closest(".item-inventario");

        if (!botao || !listaObjetosInventario.contains(botao)) {
            return;
        }

        const itens = obterItensSalvosInventario();

        const itemSelecionado = itens.find(
            item => item.nome === botao.title
        );

        if (!itemSelecionado) return;

        abrirVisualizacaoItem(itemSelecionado);

    });

}


/* ==========================================
   TECLA ESC - FECHAR ELEMENTOS TEMPORÁRIOS
========================================== */

document.addEventListener("keydown", function(event) {

    if (event.key !== "Escape") return;

    const visualizacao = document.getElementById(
        "visualizacaoItemInventario"
    );

    const notificacao = document.getElementById(
        "notificacaoItemInventario"
    );

    if (visualizacao && visualizacao.style.display === "flex") {

        event.preventDefault();
        event.stopImmediatePropagation();

        fecharVisualizacaoItem();

    } else if (notificacao && notificacao.style.display === "flex") {

        event.preventDefault();
        event.stopImmediatePropagation();

        fecharNotificacaoItem();

    }

});


/* ==========================================
   REPRODUZIR SOM E INICIAR NOVO DIÁLOGO
========================================== */

function reproduzirSomEIniciarDialogo() {

    const arquivoSom = "../assets/audio/passos.mp3";

    controlarInventario(true);

    interfaceDialogo.style.display = "none";

    dialogoAtivo = false;

    atualizarSalvamentoDialogo();

    const efeitosAtivos =
        localStorage.getItem("efeitosAtivos") !== "false";

    if (!efeitosAtivos) {

        iniciarProximoDialogo();

        return;

    }

    const som = new Audio(arquivoSom);

    som.preload = "auto";

    let dialogoIniciado = false;

    function continuarConversa() {

        if (dialogoIniciado) return;

        dialogoIniciado = true;

        iniciarProximoDialogo();

    }

    som.addEventListener("ended", continuarConversa, { once: true });

    som.addEventListener("error", function() {

        console.error(
            "Não foi possível reproduzir o efeito sonoro:",
            arquivoSom,
            som.error
        );

        continuarConversa();

    }, { once: true });

    som.play().catch(function(erro) {

        console.error("Erro ao iniciar o áudio:", erro);

        continuarConversa();

    });

}


/* ==========================================
   LISTA ORIGINAL DE FALAS
========================================== */

const falas = [

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Pode procurar a vontade, mas tenha cuidado"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Certo, vou tomar cuidado..."
    },

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Está conseguindo procurar?",

        opcoes: [

            {
                texto: "...olha só, encontrei! Muito obrigada pela ajuda.",

                imagemDestaque: "../assets/imagens/papel_ampli.png",

                falas: [

                    {
                        nome: "Enfermeira",
                        imagem: "../assets/imagens/Iara.png",
                        texto: "Disponha."
                    }

                ]

            },

            {
                texto: "Sim, obrigada pela gentileza, mas acho que posso procurar sozinha.",

                falas: [

                    {
                        nome: "Amélia",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Já está quase na hora do almoço, posso procurar sozinha se quiser..."
                    },

                    {
                        nome: "Enfermeira",
                        imagem: "../assets/imagens/Iara.png",
                        texto: "Fim da manhã?"
                    }

                ]

            }

        ]

    },

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Posso ver as horas em seu relógio?"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Sim."
    },

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Nossa, olha a hora! Preciso ir para meu intervalo.."
    },

    {
        nome: "Enfermeira",
        imagem: "../assets/imagens/Iara.png",
        texto: "Até logo, se precisar… sempre estou por aqui."
    }

];


/* ==========================================
   MOSTRAR UMA FALA
========================================== */

function mostrarFala() {

    const dialogo = obterDialogoAtual();

    if (!dialogo) return;

    if (dialogo.indice >= dialogo.falas.length) {

        if (pilhaDialogos.length > 1) {

            pilhaDialogos.pop();

            mostrarFala();

        } else {

            finalizarDialogo();

        }

        return;

    }

    const fala = dialogo.falas[dialogo.indice];

    nomePersonagem.textContent = fala.nome || "";

    textoDialogo.textContent = fala.texto || "";

    imagemPersonagem.style.display = "none";

    imagemPersonagem.src = fala.imagem || "";

    imagemPersonagem.alt = fala.nome || "";

    imagemPersonagem.style.display = "block";

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    escolhaAtiva = false;

    indicadorDialogo.style.display = "block";


    // VERIFICAR SE A FALA POSSUI IMAGEM DE DESTAQUE
    if (fala.imagemDestaque && !imagemDaFalaJaTratada) {

        const caminhoImagem = fala.imagemDestaque;

        imagemDaFalaJaTratada = true;

        atualizarSalvamentoDialogo();

        if (caminhoImagem.includes("cartalidia.png")) {

            const cartaLidia = {

                id: "carta_dinalva",

                nome: "Carta de Dinalva",

                imagem: "../assets/imagens/cartalidia.png",

                descricao: "Carta deixada por Dinalva e destinada a Dorothy. O documento pode conter informações sobre a investigação."

            };

            const itensAtuais = obterItensSalvosInventario();

            const cartaJaExiste = itensAtuais.some(
                item => item.id === cartaLidia.id
            );

            if (!cartaJaExiste) {

                imagemDestaqueAtiva = true;

                // SALVAR A ETAPA ANTES DA NOTIFICAÇÃO
                acaoAposNotificacao = function() {

                    abrirApresentacaoImagem(caminhoImagem);

                };

                adicionarItemComNotificacao(cartaLidia);

            } else {

                abrirApresentacaoImagem(caminhoImagem);

            }

        } else {

            abrirApresentacaoImagem(caminhoImagem);

        }

    }


    // RECONSTRUIR AS OPÇÕES DA FALA
    if (fala.opcoes) {

        mostrarOpcoes(fala.opcoes);

    }

    atualizarSalvamentoDialogo();

}


/* ==========================================
   INICIAR DIÁLOGO ORIGINAL
========================================== */

function iniciarDialogo() {

    pilhaDialogos = [];

    pilhaDialogos.push({

        tipo: "principal",

        falas: falas,

        indice: 0

    });

    dialogoAtivo = true;

    escolhaAtiva = false;

    imagemDaFalaJaTratada = false;

    imagemPersonagem.style.display = "none";

    interfaceDialogo.style.display = "block";

    mostrarFala();

}


/* ==========================================
   INICIAR DIÁLOGO PERSONALIZADO
========================================== */

function iniciarDialogoPersonalizado(novasFalas) {

    if (!Array.isArray(novasFalas)) {

        console.error("As falas precisam estar dentro de um array.");

        return;

    }

    if (!dialogoAtivo) {

        pilhaDialogos = [];

        dialogoAtivo = true;

        interfaceDialogo.style.display = "block";

    }

    pilhaDialogos.push({

        tipo: "personalizado",

        falas: novasFalas,

        indice: 0

    });

    escolhaAtiva = false;

    imagemDaFalaJaTratada = false;

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    imagemPersonagem.style.display = "none";

    mostrarFala();

}


/* ==========================================
   MOSTRAR OPÇÕES DE DIÁLOGO
========================================== */

function mostrarOpcoes(opcoes) {

    escolhaAtiva = true;

    indicadorDialogo.style.display = "none";

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "flex";

    opcoes.forEach((opcao, indice) => {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.textContent = opcao.texto;

        botao.addEventListener("click", function(event) {

            event.stopPropagation();

            escolherOpcao(indice, opcoes);

        });

        opcoesDialogo.appendChild(botao);

    });

    atualizarSalvamentoDialogo();

}


/* ==========================================
   ESCOLHER UMA OPÇÃO
========================================== */

function escolherOpcao(indice, opcoes) {

    if (!escolhaAtiva) return;

    const opcaoEscolhida = opcoes[indice];

    if (!opcaoEscolhida) return;

    escolhaAtiva = false;

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    const dialogo = obterDialogoAtual();

    dialogo.indice++;

    if (opcaoEscolhida.alteracoes) {

        Object.entries(opcaoEscolhida.alteracoes).forEach(
            ([chave, valor]) => {

                if (
                    Object.prototype.hasOwnProperty.call(
                        escolhasJogador,
                        chave
                    )
                ) {

                    if (
                        typeof escolhasJogador[chave] === "number" &&
                        typeof valor === "number"
                    ) {

                        escolhasJogador[chave] += valor;

                    } else {

                        escolhasJogador[chave] = valor;

                    }

                }

            }
        );

    }

    // GUARDAR A OPÇÃO CASO A PÁGINA SEJA ATUALIZADA
    opcaoPendente = opcaoEscolhida;

    atualizarSalvamentoDialogo();

    executarOpcao(opcaoEscolhida);

}


/* ==========================================
   EXECUTAR CONSEQUÊNCIAS DA ALTERNATIVA
========================================== */

function executarOpcao(opcaoEscolhida) {

    if (opcaoEscolhida.som) {

        reproduzirSomEExecutarOpcao(
            opcaoEscolhida.som,
            opcaoEscolhida
        );

        return;

    }

    continuarOpcao(opcaoEscolhida);

}


/* ==========================================
   REPRODUZIR SOM DA ESCOLHA
========================================== */

function reproduzirSomEExecutarOpcao(arquivoSom, opcaoEscolhida) {

    if (localStorage.getItem("efeitosAtivos") === "false") {

        continuarOpcao(opcaoEscolhida);

        return;

    }

    interfaceDialogo.style.display = "none";

    const som = new Audio(arquivoSom);

    som.volume = 1;

    let somFinalizado = false;

    function finalizarSom() {

        if (somFinalizado) return;

        somFinalizado = true;

        continuarOpcao(opcaoEscolhida);

    }

    som.addEventListener("ended", finalizarSom);

    som.addEventListener("error", finalizarSom);

    const resultadoReproducao = som.play();

    if (resultadoReproducao !== undefined) {

        resultadoReproducao.catch(finalizarSom);

    }

}


/* ==========================================
   CONTINUAR DEPOIS DA ESCOLHA
========================================== */

function continuarOpcao(opcaoEscolhida) {

    if (opcaoEscolhida.imagemDestaque) {

        ramificacaoPendente = opcaoEscolhida.falas || [];

        atualizarSalvamentoDialogo();

        abrirApresentacaoImagem(

            opcaoEscolhida.imagemDestaque,

            function() {

                iniciarRamificacao(ramificacaoPendente || []);

                ramificacaoPendente = null;

                opcaoPendente = null;

                atualizarSalvamentoDialogo();

            }

        );

        return;

    }

    opcaoPendente = null;

    iniciarRamificacao(opcaoEscolhida.falas || []);

}


/* ==========================================
   INICIAR RAMIFICAÇÃO
========================================== */

function iniciarRamificacao(novasFalas) {

    opcaoPendente = null;

    if (novasFalas.length > 0) {

        iniciarDialogoPersonalizado(novasFalas);

    } else {

        interfaceDialogo.style.display = "block";

        mostrarFala();

    }

}


/* ==========================================
   APRESENTAR IMAGEM AMPLIADA
========================================== */

function abrirApresentacaoImagem(caminho, aoFechar = null) {

    imagemDestaque.src = caminho;

    imagemDestaque.alt = "Imagem de destaque da história";

    imagemDestaque.classList.toggle(
        "carta-lidia-destaque",
        caminho.includes("cartalidia.png")
    );

    apresentacaoImagem.style.display = "flex";

    imagemDestaqueAtiva = true;

    acaoAposImagem = aoFechar;

}


/* ==========================================
   FECHAR IMAGEM AMPLIADA
========================================== */

function fecharApresentacaoImagem() {

    if (!imagemDestaqueAtiva) return;

    apresentacaoImagem.style.display = "none";

    imagemDestaqueAtiva = false;

    // EXECUTAR A AÇÃO APÓS FECHAR A IMAGEM
    if (acaoAposImagem) {

        const acao = acaoAposImagem;

        acaoAposImagem = null;

        acao();

    } else {

        atualizarSalvamentoDialogo();

    }

}


// BOTÃO PARA FECHAR IMAGEM
botaoFecharImagem.addEventListener("click", function(event) {

    event.stopPropagation();

    fecharApresentacaoImagem();

});


/* ==========================================
   AVANÇAR PARA A PRÓXIMA FALA
========================================== */

function proximaFala() {

    if (!dialogoAtivo) return;

    if (escolhaAtiva || imagemDestaqueAtiva) return;

    const dialogo = obterDialogoAtual();

    if (!dialogo) return;

    dialogo.indice++;

    imagemDaFalaJaTratada = false;

    atualizarSalvamentoDialogo();

    mostrarFala();

}


/* ==========================================
   FINALIZAR DIÁLOGO
========================================== */

function finalizarDialogo() {

    dialogoAtivo = false;

    escolhaAtiva = false;

    imagemDestaqueAtiva = false;

    dialogoFinalizado = true;

    interfaceDialogo.style.display = "none";

    imagemPersonagem.style.display = "none";

    opcoesDialogo.innerHTML = "";

    opcoesDialogo.style.display = "none";

    apresentacaoImagem.style.display = "none";

    imagemDestaque.src = "";

    imagemDestaque.classList.remove("carta-lidia-destaque");

    acaoAposImagem = null;

    acaoAposNotificacao = null;

    ramificacaoPendente = null;

    opcaoPendente = null;

    pilhaDialogos = [];

    atualizarSalvamentoDialogo();

    // VERIFICAR CONFIGURAÇÕES DE ÁUDIO
    const efeitosAtivos =
        localStorage.getItem("efeitosAtivos") !== "false";

    if (!efeitosAtivos) return;


    // REPRODUZIR ÁUDIO E AGUARDAR SEU TÉRMINO
    function reproduzirAudio(caminho, aoTerminar) {

        const som = new Audio(caminho);

        som.preload = "auto";

        som.volume = 1;

        let audioFinalizado = false;

        function finalizarAudio() {

            if (audioFinalizado) return;

            audioFinalizado = true;

            som.removeEventListener("ended", finalizarAudio);

            som.removeEventListener("error", finalizarAudio);

            aoTerminar();

        }

        som.addEventListener("ended", finalizarAudio);

        som.addEventListener("error", function() {

            console.error(
                "Erro ao reproduzir áudio:",
                caminho,
                som.error
            );

            finalizarAudio();

        }, { once: true });

        som.play().catch(function(erro) {

            console.error("Erro ao iniciar áudio:", erro);

            finalizarAudio();

        });

    }


    // PRIMEIRO: PASSOS
    reproduzirAudio(

        "../assets/audio/passos.mp3",

        function() {

            // SEGUNDO: PORTA
            reproduzirAudio(
                "../assets/audio/porta.mp3",
                function() {
                    // Fim da sequência de áudio.
                }
            );

        }

    );

}


/* ==========================================
   AVANÇAR COM CLIQUE
========================================== */

document.addEventListener("click", function(event) {

    if (!dialogoAtivo) return;

    if (
        event.target.closest("button") ||
        event.target.closest("input") ||
        event.target.closest(".overlay") ||
        event.target.closest(".papel-overlay") ||
        event.target.closest("#opcoesDialogo") ||
        event.target.closest("#apresentacaoImagem")
    ) {

        return;

    }

    proximaFala();

});


/* ==========================================
   AVANÇAR COM TECLADO
========================================== */

document.addEventListener("keydown", function(event) {

    if (!dialogoAtivo) return;

    const notificacao = document.getElementById(
        "notificacaoItemInventario"
    );

    if (notificacao && notificacao.style.display === "flex") {
        return;
    }

    const quadroOverlay = document.getElementById("quadroOverlay");

    const papelOverlay = document.getElementById("papelOverlay");

    if (
        (quadroOverlay && quadroOverlay.style.display === "flex") ||
        (papelOverlay && papelOverlay.style.display === "flex")
    ) {

        return;

    }

    if (imagemDestaqueAtiva && event.key === "Escape") {

        event.preventDefault();

        fecharApresentacaoImagem();

        return;

    }

    if (escolhaAtiva || imagemDestaqueAtiva) return;

    if (event.repeat) return;

    if (
        event.key === "Enter" ||
        event.code === "Space"
    ) {

        event.preventDefault();

        proximaFala();

    }

});


/* ==========================================
   DIÁLOGO APÓS ENCONTRAR TODAS AS PISTAS
========================================== */

function iniciarDialogoPistas() {

    const falasPistas = [

        {
            nome: "Lidia",
            imagem: "../assets/imagens/Iara.png",
            texto: "Ei? Você! Entrega isso aqui pra Dorothy."
        },

        {
            imagemDestaque: "../assets/imagens/cartalidia.png",
            nome: "Lidia",
            imagem: "../assets/imagens/Iara.png",
            texto: "A Iara foi embora e eu tô sem tempo, aquela louca do quarto 096 fugiu de novo!"
        },

        {
            nome: "Amélia",
            imagem: "../assets/imagens/personagem.png",
            texto: "Preciso organizar todas essas pistas e descobrir o que fazer agora."
        }

    ];


    // EVITAR INICIAR O MESMO DIÁLOGO NOVAMENTE
    const estadoSalvo = obterDialogoSalvoCenario3();

    if (
        estadoSalvo.dialogoFinalizado ||
        (
            estadoSalvo.pilhaDialogos &&
            estadoSalvo.pilhaDialogos.length > 0
        )
    ) {

        return;

    }


    // OCULTAR O DIÁLOGO ATUAL
    interfaceDialogo.style.display = "none";

    dialogoAtivo = false;

    atualizarSalvamentoDialogo();


    // VERIFICAR CONFIGURAÇÕES DE ÁUDIO
    const efeitosAtivos =
        localStorage.getItem("efeitosAtivos") !== "false";


    // INICIAR DIÁLOGO COM LIDIA
    function iniciarDialogoLidia() {

        iniciarDialogoPersonalizado(falasPistas);

    }


    if (!efeitosAtivos) {

        iniciarDialogoLidia();

        return;

    }


    // REPRODUZIR ÁUDIO E AGUARDAR SEU TÉRMINO
    function reproduzirAudio(caminho, aoTerminar) {

        const som = new Audio(caminho);

        som.preload = "auto";

        som.volume = 1;

        let audioFinalizado = false;

        function finalizarAudio() {

            if (audioFinalizado) return;

            audioFinalizado = true;

            som.removeEventListener("ended", finalizarAudio);

            som.removeEventListener("error", finalizarAudio);

            aoTerminar();

        }

        som.addEventListener("ended", finalizarAudio);

        som.addEventListener("error", function() {

            console.error(
                "Erro ao reproduzir áudio:",
                caminho,
                som.error
            );

            finalizarAudio();

        }, { once: true });

        som.play().catch(function(erro) {

            console.error(
                "Erro ao iniciar áudio:",
                caminho,
                erro
            );

            finalizarAudio();

        });

    }


    reproduzirAudio(

        "../assets/audio/porta.mp3",

        function() {

            reproduzirAudio(

                "../assets/audio/passos.mp3",

                function() {

                    iniciarDialogoLidia();

                }

            );

        }

    );

}


/* ==========================================
   RESTAURAR DIÁLOGO SALVO
========================================== */

function restaurarDialogoCenario3() {

    const estado = obterDialogoSalvoCenario3();

    // SE O DIÁLOGO JÁ FOI FINALIZADO, NÃO RECOMEÇAR
    if (estado.dialogoFinalizado) {

        dialogoAtivo = false;

        interfaceDialogo.style.display = "none";

        apresentacaoImagem.style.display = "none";

        return;

    }


    // SE NÃO EXISTE PROGRESSO, COMEÇAR NORMALMENTE
    if (
        !estado.pilhaDialogos ||
        estado.pilhaDialogos.length === 0
    ) {

        iniciarDialogo();

        return;

    }


    // RESTAURAR A PILHA DE DIÁLOGOS
    pilhaDialogos = estado.pilhaDialogos;

    // RESTAURAR ESCOLHAS
    if (estado.escolhasJogador) {

        Object.assign(
            escolhasJogador,
            estado.escolhasJogador
        );

    }


    dialogoAtivo = estado.dialogoAtivo !== false;

    dialogoFinalizado = false;

    imagemDaFalaJaTratada =
        estado.imagemDaFalaJaTratada || false;

    ramificacaoPendente = estado.ramificacaoPendente || null;

    opcaoPendente = estado.opcaoPendente || null;


    // ELEMENTOS TEMPORÁRIOS DEVEM COMEÇAR FECHADOS
    apresentacaoImagem.style.display = "none";

    imagemDestaqueAtiva = false;

    acaoAposImagem = null;

    acaoAposNotificacao = null;

    const notificacao = document.getElementById(
        "notificacaoItemInventario"
    );

    if (notificacao) {
        notificacao.style.display = "none";
    }

    const visualizacao = document.getElementById(
        "visualizacaoItemInventario"
    );

    if (visualizacao) {
        visualizacao.style.display = "none";
    }


    // SE NÃO HÁ DIÁLOGO ATIVO, MANTER A INTERFACE FECHADA
    if (!dialogoAtivo) {

        interfaceDialogo.style.display = "none";

        return;

    }


    interfaceDialogo.style.display = "block";

    imagemPersonagem.style.display = "none";


    const dialogoAtual = obterDialogoAtual();

    if (!dialogoAtual) {

        iniciarDialogo();

        return;

    }


    // SE HAVIA UMA OPÇÃO ESCOLHIDA, CONTINUAR A CONSEQUÊNCIA
    if (opcaoPendente) {

        continuarOpcao(opcaoPendente);

        return;

    }


    // SE HAVIA UMA IMAGEM DE RAMIFICAÇÃO ABERTA,
    // NÃO ABRIR A IMAGEM NOVAMENTE.
    // CONTINUAR COM A RAMIFICAÇÃO PENDENTE.
    if (ramificacaoPendente) {

        const falasPendentes = ramificacaoPendente;

        ramificacaoPendente = null;

        iniciarRamificacao(falasPendentes);

        return;

    }


    // RESTAURAR A FALA ATUAL E SUAS OPÇÕES
    escolhaAtiva = false;

    mostrarFala();

}


/* ==========================================
   AGUARDAR O FADE-IN E RESTAURAR A CENA
========================================== */

window.addEventListener("load", function() {

    const possuiFade = document.documentElement
        .classList.contains("fade-in-historia");

    const duracaoFade = possuiFade ? 1500 : 0;

    setTimeout(function() {

        restaurarDialogoCenario3();

    }, duracaoFade);

});
