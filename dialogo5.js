
/* ========================================
   ELEMENTOS DA INTERFACE
======================================== */

const interfaceDialogo = document.getElementById("interfaceDialogo");
const imagemPersonagem = document.getElementById("imagemPersonagem");
const nomePersonagem = document.querySelector(".nome-personagem");
const textoDialogo = document.querySelector(".texto-dialogo");
const caixaDialogo = document.querySelector(".caixa-dialogo");
const indicadorDialogo = document.querySelector(".indicador-dialogo");

const botaoContinuarInventario = document.getElementById(
    "botaoContinuarInventario"
);

const setaSairQuarto96 = document.getElementById(
    "setaSairQuarto96"
);

let dialogoAtivo = false;
let escolhaAtiva = false;
let imagemDestaqueAtiva = false;

let aguardandoConsultaInventario = false;
let botaoInventarioUtilizado = false;
let aguardandoPressao = false;

let itemVisualizadoAtual = null;
let acaoAposNotificacao = null;
let acaoAposFecharImagem = null;

/* ========================================
   REGISTRO DAS ESCOLHAS DO JOGADOR
======================================== */

const escolhasJogador = {
    confiancaEnfermeira: 0,
    abriuCaderno: false,
    encontrouFotografia: false
};

/* ========================================
   CONTROLE DAS SEQUÊNCIAS DE DIÁLOGO
======================================== */

let pilhaDialogos = [];

function obterDialogoAtual() {
    return pilhaDialogos[pilhaDialogos.length - 1];
}

/* ========================================
   ÁREA DAS OPÇÕES
======================================== */

const opcoesDialogo = document.createElement("div");

opcoesDialogo.id = "opcoesDialogo";
opcoesDialogo.className = "opcoes-dialogo";

if (caixaDialogo) {
    caixaDialogo.appendChild(opcoesDialogo);
}

/* ========================================
   ÁREA DE APRESENTAÇÃO DE IMAGEM
======================================== */

const apresentacaoImagem = document.createElement("div");

apresentacaoImagem.id = "apresentacaoImagem";
apresentacaoImagem.className = "apresentacao-imagem";

apresentacaoImagem.innerHTML = `
    <img id="imagemDestaque" src="" alt="Imagem apresentada">

    <button
        type="button"
        id="fecharImagemDestaque"
        aria-label="Fechar imagem">
        ×
    </button>
`;

document.body.appendChild(apresentacaoImagem);

const imagemDestaque = document.getElementById("imagemDestaque");
const botaoFecharImagem = document.getElementById("fecharImagemDestaque");

/* ========================================
   ABRIR E FECHAR IMAGEM DE DESTAQUE
======================================== */

function abrirApresentacaoImagem(caminhoImagem, aoFechar = null) {

    if (!caminhoImagem) return;

    imagemDestaque.src = caminhoImagem;

    acaoAposFecharImagem = aoFechar;

    apresentacaoImagem.style.display = "flex";

    imagemDestaqueAtiva = true;

    if (caminhoImagem.includes("cartalidia.png")) {

        imagemDestaque.classList.add("carta-lidia-destaque");

    } else {

        imagemDestaque.classList.remove("carta-lidia-destaque");

    }

}

function fecharApresentacaoImagem() {

    apresentacaoImagem.style.display = "none";

    imagemDestaque.src = "";

    imagemDestaque.classList.remove("carta-lidia-destaque");

    imagemDestaqueAtiva = false;

    const acao = acaoAposFecharImagem;

    acaoAposFecharImagem = null;

    if (acao) {
        acao();
    }

}

if (botaoFecharImagem) {

    botaoFecharImagem.addEventListener(
        "click",
        fecharApresentacaoImagem
    );

}

/* ========================================
   SISTEMA DE CONSULTA AO INVENTÁRIO
======================================== */

// PAUSAR O DIÁLOGO E ABRIR O INVENTÁRIO

function pausarParaConsultarInventario() {

    if (botaoInventarioUtilizado) return;

    aguardandoConsultaInventario = true;

    interfaceDialogo.style.display = "none";
    imagemPersonagem.style.display = "none";

    if (botaoContinuarInventario) {
        botaoContinuarInventario.style.display = "block";
    }

}

// CONTINUAR O DIÁLOGO APÓS CONSULTAR O INVENTÁRIO

function continuarDialogoAposInventario() {

    if (!aguardandoConsultaInventario) return;

    aguardandoConsultaInventario = false;
    botaoInventarioUtilizado = true;

    if (botaoContinuarInventario) {
        botaoContinuarInventario.style.display = "none";
    }

    interfaceDialogo.style.display = "block";

    mostrarFala();

}

// EVENTO DO BOTÃO

if (botaoContinuarInventario) {

    botaoContinuarInventario.addEventListener("click", function(event) {

        event.preventDefault();
        event.stopPropagation();

        continuarDialogoAposInventario();

    });

}

/* ========================================
   SISTEMA DE NOTIFICAÇÃO DE ITEM
======================================== */

// MOSTRAR NOTIFICAÇÃO

function mostrarNotificacaoItem(item) {

    const tela = document.getElementById(
        "notificacaoItemInventario"
    );

    if (!tela) return;

    const imagem = document.getElementById(
        "imagemNotificacaoItem"
    );

    const nome = document.getElementById(
        "nomeNotificacaoItem"
    );

    const descricao = document.getElementById(
        "descricaoNotificacaoItem"
    );

    if (imagem) {
        imagem.src = item.imagem;
        imagem.alt = item.nome;
    }

    if (nome) {
        nome.textContent = item.nome;
    }

    if (descricao) {
        descricao.textContent =
            item.descricao || "Novo objeto encontrado.";
    }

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

// EVENTO PARA FECHAR A NOTIFICAÇÃO

const botaoFecharNotificacao = document.getElementById(
    "botaoFecharNotificacao"
);

if (botaoFecharNotificacao) {

    botaoFecharNotificacao.addEventListener(
        "click",
        fecharNotificacaoItem
    );

}

/* ========================================
   COLETA DO APARELHO DE PRESSÃO
======================================== */

const aparelhoPressao = {

    id: "aparelho_pressao",
    nome: "Esfigmomanômetro",
    imagem: "../assets/imagens/pressao.png",
    descricao: "Aparelho utilizado para medir a pressão arterial dos pacientes."

};

// FALAS APÓS COLETAR O APARELHO

const falasAposPressao = [

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Lidia, vou buscar o esfigmomanômetro para a Olga. Ela tá muito nervosa, quero medir a pressão dela, para ver se precisa de medicação."
    },

    {
        nome: "Lidia",
        imagem: "../assets/imagens/lidia.png",
        texto: "Claro, pessoas como eu e ele somos os problematizadores para os criadores desse tormento e todo o resto."
    }

];

const botaoPressao = document.getElementById("botaoPressao");

// VERIFICAR SE O APARELHO JÁ FOI COLETADO

function verificarPressaoColetada() {

    const itens = obterItensSalvosInventario();

    const aparelhoColetado = itens.some(
        item => item.id === aparelhoPressao.id
    );

    if (aparelhoColetado && botaoPressao) {
        botaoPressao.style.display = "none";
    }

}

// COLETAR APARELHO DE PRESSÃO

function coletarPressao() {

    if (!botaoPressao) return;

    const itens = obterItensSalvosInventario();

    const jaExiste = itens.some(
        item => item.id === aparelhoPressao.id
    );

    if (jaExiste) {

        botaoPressao.style.display = "none";

        return;

    }

    // ADICIONAR AO INVENTÁRIO COMPARTILHADO

    adicionarItemInventario(aparelhoPressao);

    // ATUALIZAR A VISUALIZAÇÃO

    if (typeof renderizarInventario === "function") {
        renderizarInventario();
    }

    // ESCONDER O OBJETO DO CENÁRIO

    botaoPressao.style.display = "none";

    // SE O DIÁLOGO ESTIVER AGUARDANDO A COLETA,
    // CONTINUAR A CONVERSA APÓS A NOTIFICAÇÃO.

    if (aguardandoPressao) {

        acaoAposNotificacao = function() {

            aguardandoPressao = false;

            iniciarRamificacao(falasAposPressao);

        };

    }

    // MOSTRAR NOTIFICAÇÃO

    mostrarNotificacaoItem(aparelhoPressao);

}

// VERIFICAR O ITEM AO CARREGAR A PÁGINA

verificarPressaoColetada();

/* ========================================
   ADICIONAR ITEM COM NOTIFICAÇÃO
======================================== */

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

/* ========================================
   VISUALIZAÇÃO DOS OBJETOS DO INVENTÁRIO
======================================== */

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

    tela.style.display = "flex";

}

// FECHAR VISUALIZAÇÃO

function fecharVisualizacaoItem() {

    const tela = document.getElementById(
        "visualizacaoItemInventario"
    );

    if (tela) {
        tela.style.display = "none";
    }

    itemVisualizadoAtual = null;

}

// REMOVER ITEM DO INVENTÁRIO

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

// EVENTOS DA VISUALIZAÇÃO

const fundoVisualizacao = document.querySelector(
    ".fundo-visualizacao-item"
);

const botaoFecharVisualizacao = document.getElementById(
    "botaoFecharVisualizacao"
);

const botaoRemoverObjeto = document.getElementById(
    "botaoRemoverObjeto"
);

if (fundoVisualizacao) {

    fundoVisualizacao.addEventListener(
        "click",
        fecharVisualizacaoItem
    );

}

if (botaoFecharVisualizacao) {

    botaoFecharVisualizacao.addEventListener(
        "click",
        fecharVisualizacaoItem
    );

}

if (botaoRemoverObjeto) {

    botaoRemoverObjeto.addEventListener(
        "click",
        removerItemVisualizado
    );

}

// IDENTIFICAR ITEM CLICADO NO INVENTÁRIO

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

/* ========================================
   FECHAR INTERFACES COM ESC
======================================== */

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

/* ========================================
   LISTA ORIGINAL DE FALAS
======================================== */

const falas = [

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "<i>A Lidia acabou sair daqui, mas a Cassandra parece estar mais calma... isso se ela não estiver fingindo. Aquela mulher próxima das camas deve ser a outra paciente.</i>"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Você deve ser a Olga, não é?"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "(Assente com a cabeça, olhando para a janela.)"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "O que vai dizer para ela?",

        opcoes: [

            {
                texto: "Você parece abatida, aconteceu algo?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Não, apenas o de sempre desse lugar. (Sem tirar os olhos da janela)"
                    }

                ]

            },

            {
                texto: "Você está machucada, o que houve?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Aquela louca ali do lado. (Com uma expressão de desgosto, mas voltando a olhar para a janela)"
                    }

                ]

            }

        ]

    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "O que tanto olha pela janela?"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Nada demais, só a chefe lambisgoia de vocês. A Dorothy Assunção."
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "<i>Então ela é a Dorothy! Ela tá indo para sala de experimentos... estou ficando sem tempo!</i>"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Vou matar o Samuel..."
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Entre na fila, tenho esse desejo desde que entrei aqui."
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "O que você pergunta para Olga?",

        opcoes: [

            {
                texto: "Espera, você conhece o Samuel?!",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Talvez, eu tinha vida fora desse lugar."
                    }

                ]

            },

            {
                texto: "Será que a gente está falando do mesmo Samuel?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Talvez, você que deveria saber."
                    }

                ]

            }

        ]

    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "O que você faz?",

        opcoes: [

            {
                texto: "Verificar as pistas coletadas no inventário.",

                consultarInventario: true

            },

            {
                texto: "Perguntar diretamente.",

                falas: [

                    {
                        nome: "Amélia",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Da onde você conhece esse Samuel?"
                    },

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Eu trabalhava com ele."
                    }

                ]

            }

        ]

    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Você era a colega de trabalho que ele citou para mim! Sabe o que conhecer ele significa, não é?"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Então quer dizer que ele continua trazendo mais gente para os problemas que nós pioramos."
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "O que você fala?",

        opcoes: [

            {
                texto: "Como assim que vocês pioraram?",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Claro, pessoas como eu e ele somos os problematizadores para os criadores desse tormento e todo o resto."
                    }

                ]

            },

            {
                texto: "Acho que ele só queria te ajudar.",

                falas: [

                    {
                        nome: "Olga",
                        imagem: "../assets/imagens/olga.png",
                        texto: "Ele só está com peso na consciência, ele sabe que meu único crime não foi só escrever mais do que devia."
                    }

                ]

            }

        ]

    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Mas isso não importa agora, o que quer saber?"
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "Tem alguma ideia de como posso prosseguir a partir daqui?"
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Após semanas nesse lugar, descobri que a enfermeira Lidia é a única que sabe o que acontece aqui. Ela está me ajudando com tudo isso."
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Ela escondeu o protótipo de um antídoto para os experimentos, dentro de uma caixa num fundo falso do armário de medicamentos no vestiário."
    },

    {
        nome: "Olga",
        imagem: "../assets/imagens/olga.png",
        texto: "Eu não sei a senha, ela nunca citou, mas sei que está escondida no quarto nº156, é o local que ela foi designada, portanto o turno dela já acabou."
    },

    {
        nome: "Amélia",
        imagem: "../assets/imagens/personagem.png",
        texto: "O que você faz?",

        opcoes: [

            {
                texto: "Pegar o esfigmomanômetro e mentir para Lidia, que estava próxima.",

                aguardarPressao: true,
                falas: []

            },

            {
                texto: "Mentir que vai pegar uma medicação para a Olga",

                falas: [

                    {
                        nome: "Amélia",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Lidia, vou buscar a medicação da Olga. Não me passaram nenhuma informação sobre o tratamento, nem mesmo seu papel de medicação."
                    },

                    {
                        nome: "Lidia",
                        imagem: "../assets/imagens/lidia.png",
                        texto: "Faça a medição da pressão dela primeiro, se tiver estável não precisa."
                    },

                    {
                        nome: "Amélia",
                        imagem: "../assets/imagens/personagem.png",
                        texto: "Ah certo, vou... ir procurar o esfigmomanômetro."
                    }

                ]

            }

        ]

    }

];

/* ========================================
   MOSTRAR UMA FALA
======================================== */

function mostrarFala() {

    const dialogo = obterDialogoAtual();

    if (!dialogo || dialogo.indice >= dialogo.falas.length) {

        if (pilhaDialogos.length > 1) {

            pilhaDialogos.pop();

            mostrarFala();

        } else {

            finalizarDialogo();

        }

        return;

    }

    const fala = dialogo.falas[dialogo.indice];

    nomePersonagem.textContent = fala.nome;

    textoDialogo.innerHTML = fala.texto;

    imagemPersonagem.style.display = "none";

    imagemPersonagem.src = fala.imagem;

    imagemPersonagem.alt = fala.nome;

    imagemPersonagem.style.display = "block";

    opcoesDialogo.innerHTML = "";
    opcoesDialogo.style.display = "none";

    escolhaAtiva = false;

    indicadorDialogo.style.display = "block";

    // VERIFICAR SE A FALA POSSUI IMAGEM DE DESTAQUE

    if (fala.imagemDestaque) {

        if (fala.imagemDestaque.includes("cartalidia.png")) {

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

                acaoAposNotificacao = function() {

                    abrirApresentacaoImagem(fala.imagemDestaque);

                };

                adicionarItemComNotificacao(cartaLidia);

            } else {

                abrirApresentacaoImagem(fala.imagemDestaque);

            }

        } else {

            abrirApresentacaoImagem(fala.imagemDestaque);

        }

    }

    if (fala.opcoes) {

        mostrarOpcoes(fala.opcoes);

    }

}

/* ========================================
   INICIAR DIÁLOGO
======================================== */

function iniciarDialogo() {

    if (setaSairQuarto96) {
        setaSairQuarto96.style.display = "none";
    }

    pilhaDialogos = [];

    pilhaDialogos.push({

        falas: falas,
        indice: 0

    });

    dialogoAtivo = true;
    escolhaAtiva = false;

    imagemPersonagem.style.display = "none";

    interfaceDialogo.style.display = "block";

    mostrarFala();

}

/* ========================================
   INICIAR DIÁLOGO PERSONALIZADO
======================================== */

function iniciarDialogoPersonalizado(novasFalas) {

    if (!Array.isArray(novasFalas)) {

        console.error("As falas precisam estar dentro de um array.");

        return;

    }

    if (!dialogoAtivo) {

        pilhaDialogos = [];

        dialogoAtivo = true;

    }

    pilhaDialogos.push({

        falas: novasFalas,
        indice: 0

    });

    escolhaAtiva = false;

    opcoesDialogo.innerHTML = "";
    opcoesDialogo.style.display = "none";

    imagemPersonagem.style.display = "none";

    interfaceDialogo.style.display = "block";

    mostrarFala();

}

/* ========================================
   MOSTRAR OPÇÕES DE DIÁLOGO
======================================== */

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

}

/* ========================================
   ESCOLHER UMA OPÇÃO
======================================== */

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

    executarOpcao(opcaoEscolhida);

}

/* ========================================
   EXECUTAR CONSEQUÊNCIAS DA OPÇÃO
======================================== */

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

// EXECUTAR OPÇÃO APÓS O SOM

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

    som.addEventListener("ended", finalizarSom, { once: true });
    som.addEventListener("error", finalizarSom, { once: true });

    som.play().catch(finalizarSom);

}

/* ========================================
   CONTINUAR DEPOIS DA ESCOLHA
======================================== */

function continuarOpcao(opcaoEscolhida) {

    // CONSULTAR INVENTÁRIO

    if (opcaoEscolhida.consultarInventario) {

        pausarParaConsultarInventario();

        return;

    }

    // AGUARDAR COLETA DO APARELHO

    if (opcaoEscolhida.aguardarPressao) {

        const itens = obterItensSalvosInventario();

        const aparelhoColetado = itens.some(
            item => item.id === aparelhoPressao.id
        );

        if (!aparelhoColetado) {

            aguardandoPressao = true;

            interfaceDialogo.style.display = "none";

            return;

        }

        iniciarRamificacao(falasAposPressao);

        return;

    }

    // APRESENTAR IMAGEM

    if (opcaoEscolhida.imagemDestaque) {

        abrirApresentacaoImagem(
            opcaoEscolhida.imagemDestaque,
            function() {

                iniciarRamificacao(opcaoEscolhida.falas || []);

            }
        );

        return;

    }

    iniciarRamificacao(opcaoEscolhida.falas || []);

}

/* ========================================
   INICIAR RAMIFICAÇÃO
======================================== */

function iniciarRamificacao(novasFalas) {

    if (novasFalas.length > 0) {

        iniciarDialogoPersonalizado(novasFalas);

    } else {

        interfaceDialogo.style.display = "block";

        mostrarFala();

    }

}

/* ========================================
   AVANÇAR PARA A PRÓXIMA FALA
======================================== */

function proximaFala() {

    if (
        !dialogoAtivo ||
        aguardandoPressao ||
        aguardandoConsultaInventario
    ) return;

    if (escolhaAtiva || imagemDestaqueAtiva) return;

    const dialogo = obterDialogoAtual();

    dialogo.indice++;

    mostrarFala();

}

/* ========================================
   FINALIZAR DIÁLOGO
======================================== */

function finalizarDialogo() {

    dialogoAtivo = false;

    escolhaAtiva = false;
    imagemDestaqueAtiva = false;

    aguardandoPressao = false;
    aguardandoConsultaInventario = false;

    if (botaoContinuarInventario) {
        botaoContinuarInventario.style.display = "none";
    }

    interfaceDialogo.style.display = "none";
    imagemPersonagem.style.display = "none";

    opcoesDialogo.innerHTML = "";
    opcoesDialogo.style.display = "none";

    apresentacaoImagem.style.display = "none";

    imagemDestaque.src = "";

    imagemDestaque.classList.remove("carta-lidia-destaque");

    pilhaDialogos = [];

    // MOSTRAR A SETA PARA SAIR DO QUARTO

    mostrarSetaSairQuarto96();

}

/* ========================================
   AVANÇAR COM CLIQUE
======================================== */

document.addEventListener("click", function(event) {

    if (
        !dialogoAtivo ||
        aguardandoPressao ||
        aguardandoConsultaInventario
    ) return;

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

/* ========================================
   AVANÇAR COM ENTER, ESPAÇO OU ESC
======================================== */

document.addEventListener("keydown", function(event) {

    if (!dialogoAtivo) return;

    if (aguardandoConsultaInventario) return;

    if (aguardandoPressao) return;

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

/* ========================================
   REPRODUZIR PORTA E PASSOS ANTES DO DIÁLOGO
======================================== */

function reproduzirSonsAntesDialogo() {

    const efeitosAtivos =
        localStorage.getItem("efeitosAtivos") !== "false";

    if (!efeitosAtivos) {

        iniciarDialogo();

        return;

    }

    interfaceDialogo.style.display = "none";

    dialogoAtivo = false;

    // REPRODUZIR ÁUDIO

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

    // PRIMEIRO: PORTA

    reproduzirAudio(
        "../assets/audio/porta.mp3",
        function() {

            // SEGUNDO: PASSOS

            reproduzirAudio(
                "../assets/audio/passos.mp3",
                function() {

                    // TERCEIRO: DIÁLOGO

                    iniciarDialogo();

                }
            );

        }
    );

}

/* ========================================
   AGUARDAR O FADE-IN
======================================== */

window.addEventListener("load", function() {

    const possuiFade = document.documentElement
        .classList.contains("fade-in-historia");

    const duracaoFade = possuiFade ? 1500 : 0;

    setTimeout(function() {

        reproduzirSonsAntesDialogo();

    }, duracaoFade);

});

/* ========================================
   SAIR DO QUARTO 96
======================================== */

function mostrarSetaSairQuarto96() {

    if (!setaSairQuarto96) return;

    setaSairQuarto96.style.display = "flex";

}

function sairQuarto96() {

    window.location.href = "corredor1_zoom.html";

}

if (setaSairQuarto96) {

    setaSairQuarto96.style.display = "none";

    setaSairQuarto96.addEventListener(
        "click",
        sairQuarto96
    );

}