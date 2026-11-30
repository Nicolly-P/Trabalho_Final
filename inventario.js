
/* =====================================
   SISTEMA DE INVENTÁRIO
   SANTA GLÓRIA
===================================== */

// CHAVE DO INVENTÁRIO NO SISTEMA DE PROGRESSO
const CHAVE_INVENTARIO = "inventario";

// IDENTIFICAÇÃO DA CARTA INICIAL
const ID_CARTA_INICIAL = "carta_inicial";


/* =====================================
   RECUPERAR OS ITENS SALVOS
===================================== */

function carregarItensInventario() {

    try {

        const dados = lerProgresso(CHAVE_INVENTARIO, []);

        return Array.isArray(dados) ? dados : [];

    } catch (erro) {

        console.error("Não foi possível carregar o inventário:", erro);

        return [];

    }

}


// Lista dos itens do jogador
let itensInventario = carregarItensInventario();


/* =====================================
   CONSULTAR ITENS SALVOS
===================================== */

function obterItensSalvosInventario() {

    return carregarItensInventario();

}


/* =====================================
   ELEMENTOS DO HTML
===================================== */

const inventarioJogador = document.getElementById("inventarioJogador");

const listaItensInventario = document.getElementById("listaItensInventario");

const descricaoItemInventario = document.getElementById("descricaoItemInventario");

const contadorInventario = document.getElementById("contadorInventario");


/* =====================================
   SALVAR ITENS
===================================== */

function salvarItensInventario() {

    salvarProgresso(
        CHAVE_INVENTARIO,
        itensInventario
    );

}


/* =====================================
   ADICIONAR UM ITEM
===================================== */

function adicionarItemInventario(item) {

    if (!item || !item.id || !item.nome || !item.imagem) {

        console.error("Dados incompletos para adicionar o item.");

        return;

    }

    const itemJaExiste = itensInventario.some(
        existente => existente.id === item.id
    );

    if (itemJaExiste) {
        return;
    }

    itensInventario.push(item);

    salvarItensInventario();

    renderizarInventario();

}


/* =====================================
   GARANTIR QUE A CARTA ESTEJA
   NO INVENTÁRIO DESDE O INÍCIO
===================================== */

function adicionarCartaInicial() {

    const carta = {

        id: ID_CARTA_INICIAL,

        nome: "Carta misteriosa",

        imagem: "../assets/imagens/fechada.png",

        descricao: "Uma carta recebida por Amélia. Talvez seja importante descobrir o que está escrito nela."

    };

    adicionarItemInventario(carta);

}


/* =====================================
   REMOVER UM ITEM
===================================== */

function removerItemInventario(id) {

    itensInventario = itensInventario.filter(
        item => item.id !== id
    );

    salvarItensInventario();

    renderizarInventario();

}


/* =====================================
   MOSTRAR OS ITENS NA TELA
===================================== */

function renderizarInventario() {

    if (!listaItensInventario) {
        return;
    }

    listaItensInventario.innerHTML = "";

    itensInventario.forEach(item => {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.classList.add("item-inventario");

        botao.title = item.nome;

        botao.setAttribute(
            "aria-label",
            "Examinar " + item.nome
        );

        const imagem = document.createElement("img");

        imagem.src = item.imagem;

        imagem.alt = item.nome;

        botao.appendChild(imagem);


        // INTERAÇÃO AO CLICAR NO ITEM
        botao.addEventListener("click", () => {

            // SE FOR A CARTA, ABRIR A INTERAÇÃO 3D
            if (item.id === ID_CARTA_INICIAL) {

                if (typeof abrirCartaInventario === "function") {

                    abrirCartaInventario();

                }

                return;

            }


            // PARA OS OUTROS ITENS, MOSTRAR A DESCRIÇÃO
            if (descricaoItemInventario) {

                descricaoItemInventario.textContent =
                    item.nome + ": " +
                    (item.descricao || "Nenhuma descrição disponível.");

            }

        });

        listaItensInventario.appendChild(botao);

    });


    // MANTER ESPAÇOS VAZIOS
    const quantidadeEspacos = Math.max(
        6 - itensInventario.length,
        0
    );

    for (let i = 0; i < quantidadeEspacos; i++) {

        const espaco = document.createElement("div");

        espaco.classList.add("espaco-vazio-inventario");

        listaItensInventario.appendChild(espaco);

    }


    // ATUALIZAR CONTADOR
    if (contadorInventario) {

        contadorInventario.textContent =
            itensInventario.length +
            (itensInventario.length === 1 ? " item" : " itens");

    }

}


/* =====================================
   OCULTAR O INVENTÁRIO QUANDO
   OUTRA INTERFACE ESTIVER ABERTA
===================================== */

const interfacesQueOcultamInventario = [

    "#interfaceDialogo",

    ".overlay",

    ".papel-overlay",

    "#interfaceCarta",

    ".zoom-quadro",

    ".cadeado-armario",

    ".item-adquirido",

    ".apresentacao-uniforme"

];



function existeInterfaceAberta() {

    return interfacesQueOcultamInventario.some(seletor => {

        const elementos = document.querySelectorAll(seletor);

        return Array.from(elementos).some(elemento => {

            const estilo = window.getComputedStyle(elemento);

            return (
                estilo.display !== "none" &&
                estilo.visibility !== "hidden" &&
                Number(estilo.opacity) > 0 &&
                elemento.getClientRects().length > 0
            );

        });

    });

}



/* =====================================
   ATUALIZAR VISIBILIDADE
===================================== */

function atualizarVisibilidadeInventario() {

    if (!inventarioJogador) {
        return;
    }

    inventarioJogador.hidden = existeInterfaceAberta();

}


/* =====================================
   OBSERVAR ABERTURA E FECHAMENTO
===================================== */

const observadorInventario = new MutationObserver(() => {

    atualizarVisibilidadeInventario();

});

observadorInventario.observe(document.body, {

    attributes: true,

    attributeFilter: ["style", "class"],

    childList: true,

    subtree: true

});


/* =====================================
   INICIALIZAÇÃO
===================================== */

// ADICIONAR A CARTA AUTOMATICAMENTE
adicionarCartaInicial();

// ATUALIZAR INVENTÁRIO
renderizarInventario();

atualizarVisibilidadeInventario();
