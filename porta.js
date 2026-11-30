
/* =====================================
   SISTEMA DE PROGRESSO - PORTA
===================================== */

const estadoPortaSalvo = lerEstadoCena("porta") || {};


/* =====================================
   SISTEMA DO ARMÁRIO
===================================== */

let numerosCadeado = Array.isArray(estadoPortaSalvo.numerosCadeado)
    && estadoPortaSalvo.numerosCadeado.length === 4
    ? estadoPortaSalvo.numerosCadeado.map(numero => {
        const valor = Number(numero);
        return Number.isInteger(valor) && valor >= 0 && valor <= 9 ? valor : 0;
    })
    : [0, 0, 0, 0];

let armarioDestrancado = estadoPortaSalvo.armarioDestrancado || false;
let itemRecolhido = estadoPortaSalvo.itemRecolhido || false;

const senhaArmario = "1247";


/* =====================================
   SISTEMA DO BAÚ
===================================== */

const imagensConstelacoes = [
    "../assets/imagens/constelacao2.png",
    "../assets/imagens/constelacao1.png",
    "../assets/imagens/constelacao3.png"
];

const combinacaoCorretaBau = [1, 0, 2];

let combinacaoBau = Array.isArray(estadoPortaSalvo.combinacaoBau)
    ? [...estadoPortaSalvo.combinacaoBau]
    : [null, null, null];

if (
    combinacaoBau.length !== 3 ||
    combinacaoBau.some(valor =>
        valor !== null &&
        (!Number.isInteger(valor) || valor < 0 || valor > 2)
    ) ||
    new Set(combinacaoBau.filter(valor => valor !== null)).size !==
        combinacaoBau.filter(valor => valor !== null).length
) {
    combinacaoBau = [null, null, null];
}

let bauDesbloqueado = estadoPortaSalvo.bauDesbloqueado === true;

let pocaoRecolhida = estadoPortaSalvo.pocaoRecolhida || false;
let chaveSolitariaRecolhida = estadoPortaSalvo.chaveSolitariaRecolhida || false;
let papelBauRecolhido = estadoPortaSalvo.papelBauRecolhido || false;


/* =====================================
   CONTROLE DE ITEM
===================================== */

let tipoItemAdquirido = "pocao";


/* =====================================
   SALVAR PROGRESSO
===================================== */

function salvarEstadoPorta() {
    salvarEstadoCena("porta", {
        numerosCadeado,
        armarioDestrancado,
        itemRecolhido,
        combinacaoBau,
        bauDesbloqueado,
        pocaoRecolhida,
        chaveSolitariaRecolhida,
        papelBauRecolhido
    });
}


/* =====================================
   ZOOM DO QUADRO
===================================== */

function abrirZoomQuadro() {
    document.getElementById("zoomQuadro").style.display = "block";
}

function fecharZoomQuadro() {
    document.getElementById("zoomQuadro").style.display = "none";
}


/* =====================================
   ZOOM DA PRANCHETA
===================================== */

function abrirZoomPrancheta() {
    document.getElementById("zoomPrancheta").style.display = "block";
}

function fecharZoomPrancheta() {
    document.getElementById("zoomPrancheta").style.display = "none";
}


/* =====================================
   CADEADO DO ARMÁRIO
===================================== */

function abrirCadeado() {

    const painel = document.getElementById("cadeadoArmario");
    const recompensa = document.getElementById("recompensaArmario");
    const mensagem = document.getElementById("mensagemCadeado");
    const roletas = document.querySelector("#cadeadoArmario .roletas");
    const confirmar = document.querySelector("#cadeadoArmario .confirmar-senha");

    if (!painel || !recompensa || !mensagem || !roletas || !confirmar) return;

    painel.style.display = "block";

    if (itemRecolhido) {
        roletas.style.display = "none";
        confirmar.style.display = "none";
        recompensa.style.display = "none";
        mensagem.style.color = "#72d572";
        mensagem.textContent = "Este armário já está vazio.";
        return;
    }

    if (armarioDestrancado) {
        roletas.style.display = "none";
        confirmar.style.display = "none";
        recompensa.style.display = "block";
        mensagem.style.color = "#72d572";
        mensagem.textContent = "Cadeado destrancado!";
        return;
    }

    atualizarNumeros();

    roletas.style.display = "flex";
    confirmar.style.display = "inline-block";
    recompensa.style.display = "none";
    mensagem.textContent = "";
}

function fecharCadeado() {
    document.getElementById("cadeadoArmario").style.display = "none";
}

function girarNumero(indice, direcao) {

    if (
        !Number.isInteger(indice) ||
        indice < 0 ||
        indice > 3 ||
        (direcao !== -1 && direcao !== 1) ||
        armarioDestrancado
    ) return;

    numerosCadeado[indice] += direcao;

    if (numerosCadeado[indice] > 9) numerosCadeado[indice] = 0;
    if (numerosCadeado[indice] < 0) numerosCadeado[indice] = 9;

    atualizarNumeros();
    salvarEstadoPorta();
}

function atualizarNumeros() {
    for (let i = 0; i < 4; i++) {
        const elemento = document.getElementById("numero" + i);
        if (elemento) elemento.textContent = numerosCadeado[i];
    }
}

function verificarSenha() {

    if (armarioDestrancado) return;

    const mensagem = document.getElementById("mensagemCadeado");
    const roletas = document.querySelector("#cadeadoArmario .roletas");
    const confirmar = document.querySelector("#cadeadoArmario .confirmar-senha");
    const recompensa = document.getElementById("recompensaArmario");

    const senhaDigitada = numerosCadeado.join("");

    if (senhaDigitada === senhaArmario) {

        armarioDestrancado = true;
        salvarEstadoPorta();

        mensagem.style.color = "#72d572";
        mensagem.textContent = "Cadeado destrancado!";

        roletas.style.display = "none";
        confirmar.style.display = "none";
        recompensa.style.display = "block";

    } else {

        mensagem.style.color = "#e57373";
        mensagem.textContent = "Senha incorreta. Tente novamente.";

    }
}


/* =====================================
   RECOLHER UNIFORME
===================================== */

function recolherItem() {

    if (!armarioDestrancado || itemRecolhido) return;

    adicionarItemInventario({
        id: "uniforme_escolar",
        nome: "Uniforme escolar",
        imagem: "../assets/imagens/uniforme.png",
        descricao: "Um uniforme escolar encontrado dentro do armário."
    });

    itemRecolhido = true;
    salvarEstadoPorta();

    fecharCadeado();

    tipoItemAdquirido = "uniforme";
    atualizarJanelaItemAdquirido();

    document.getElementById("itemAdquirido").style.display = "flex";
}


/* =====================================
   ABRIR BAÚ
===================================== */

function abrirBau() {

    const painel = document.getElementById("cadeadoBau");

    if (!painel) {
        console.error("Painel do enigma não encontrado.");
        return;
    }

    if (bauDesbloqueado) {
        abrirJanelaBauAberto();
        return;
    }

    atualizarPainelConstelacoes();

    const mensagem = document.getElementById("mensagemBau");

    if (mensagem) mensagem.textContent = "";

    painel.style.display = "flex";
}


/* =====================================
   FECHAR ENIGMA
===================================== */

function fecharBau() {
    document.getElementById("cadeadoBau").style.display = "none";
}


/* =====================================
   INICIAR ARRASTE
===================================== */

function iniciarArraste(event) {

    const imagem = event.target;

    const dados = {
        id: Number(imagem.dataset.constelacao),
        origem: imagem.dataset.slotOrigem !== undefined
            ? imagem.dataset.slotOrigem
            : "banco"
    };

    event.dataTransfer.setData("text/plain", JSON.stringify(dados));
    event.dataTransfer.effectAllowed = "move";
}

function permitirSoltar(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
}


/* =====================================
   SOLTAR CONSTELAÇÃO
===================================== */

function soltarConstelacao(event, posicaoDestino) {

    event.preventDefault();

    if (posicaoDestino < 0 || posicaoDestino > 2) return;

    const dadosArraste = event.dataTransfer.getData("text/plain");
    if (!dadosArraste) return;

    let dados;

    try {
        dados = JSON.parse(dadosArraste);
    } catch (erro) {
        console.error("Erro ao interpretar constelação:", erro);
        return;
    }

    const idConstelacao = Number(dados.id);
    const origem = dados.origem;

    if (!Number.isInteger(idConstelacao) || idConstelacao < 0 || idConstelacao > 2) return;

    if (origem === "banco") {

        if (combinacaoBau.includes(idConstelacao)) return;

        combinacaoBau[posicaoDestino] = idConstelacao;

    } else {

        const posicaoOrigem = Number(origem);

        if (
            !Number.isInteger(posicaoOrigem) ||
            posicaoOrigem < 0 ||
            posicaoOrigem > 2 ||
            posicaoOrigem === posicaoDestino
        ) return;

        const imagemDestino = combinacaoBau[posicaoDestino];

        combinacaoBau[posicaoDestino] = combinacaoBau[posicaoOrigem];
        combinacaoBau[posicaoOrigem] = imagemDestino;

    }

    atualizarPainelConstelacoes();
    salvarEstadoPorta();
}


/* =====================================
   DEVOLVER AO BANCO
===================================== */

function devolverConstelacao(event) {

    event.preventDefault();

    const dadosArraste = event.dataTransfer.getData("text/plain");
    if (!dadosArraste) return;

    let dados;

    try {
        dados = JSON.parse(dadosArraste);
    } catch (erro) {
        return;
    }

    if (dados.origem === "banco") return;

    const posicaoOrigem = Number(dados.origem);

    if (posicaoOrigem < 0 || posicaoOrigem > 2) return;

    combinacaoBau[posicaoOrigem] = null;

    atualizarPainelConstelacoes();
    salvarEstadoPorta();
}


/* =====================================
   ATUALIZAR CONSTELAÇÕES
===================================== */

function atualizarPainelConstelacoes() {

    const slots = document.querySelectorAll(".slot-constelacao");

    slots.forEach((slot, indice) => {

        const area = slot.querySelector(".area-imagem-slot");

        if (!area) return;

        const idConstelacao = combinacaoBau[indice];

        area.innerHTML = "";

        if (idConstelacao === null || idConstelacao === undefined) {

            const texto = document.createElement("span");
            texto.className = "texto-slot";
            texto.textContent = "Arraste aqui";

            area.appendChild(texto);
            return;
        }

        const imagem = document.createElement("img");

        imagem.src = imagensConstelacoes[idConstelacao];
        imagem.className = "imagem-no-slot";
        imagem.alt = "Constelação " + (idConstelacao + 1);
        imagem.draggable = true;
        imagem.dataset.constelacao = idConstelacao;
        imagem.dataset.slotOrigem = indice;

        imagem.addEventListener("dragstart", iniciarArraste);

        area.appendChild(imagem);
    });

    const banco = document.getElementById("constelacoesDisponiveis");

    if (!banco) return;

    banco.innerHTML = "";

    imagensConstelacoes.forEach((caminho, indice) => {

        if (!combinacaoBau.includes(indice)) {

            const imagem = document.createElement("img");

            imagem.src = caminho;
            imagem.className = "imagem-arrastavel";
            imagem.alt = "Constelação " + (indice + 1);
            imagem.draggable = true;
            imagem.dataset.constelacao = indice;

            imagem.addEventListener("dragstart", iniciarArraste);

            banco.appendChild(imagem);
        }
    });
}


/* =====================================
   VERIFICAR ENIGMA
===================================== */

function verificarCombinacaoBau() {

    const mensagem = document.getElementById("mensagemBau");

    if (combinacaoBau.some(imagem => imagem === null)) {

        mensagem.style.color = "#e6bd70";
        mensagem.textContent = "Preencha os três espaços primeiro.";
        return;
    }

    const correta = combinacaoBau.every(
        (valor, indice) => valor === combinacaoCorretaBau[indice]
    );

    if (correta) {

        bauDesbloqueado = true;

        salvarEstadoPorta();

        fecharBau();
        atualizarImagemBau();
        abrirJanelaBauAberto();

    } else {

        mensagem.style.color = "#e57373";
        mensagem.textContent = "A sequência está incorreta. Tente novamente.";

    }
}


/* =====================================
   IMAGEM DO BAÚ
===================================== */

function atualizarImagemBau() {

    const imagem = document.getElementById("imagemBau");

    if (!imagem) return;

    imagem.src = bauDesbloqueado
        ? "../assets/imagens/bauaberto.png"
        : "../assets/imagens/bau.png";

    imagem.alt = bauDesbloqueado ? "Baú aberto" : "Baú fechado";
}


/* =====================================
   JANELA DO BAÚ ABERTO
===================================== */

function abrirJanelaBauAberto() {

    const janela = document.getElementById("janelaBauAberto");

    if (!janela) return;

    atualizarEstadoItensBau();

    janela.style.display = "flex";
}

function fecharJanelaBau() {
    document.getElementById("janelaBauAberto").style.display = "none";
}


/* =====================================
   RECOLHER ITENS
===================================== */

function recolherPocao() {
    recolherItemBau("pocao");
}

function recolherChaveSolitaria() {
    recolherItemBau("chave");
}

function recolherPapelBau() {
    recolherItemBau("papel");
}

function recolherItemBau(tipo) {

    if (!bauDesbloqueado) return;

    const itens = {

        pocao: {
            recolhido: pocaoRecolhida,
            id: "pocao_bau",
            nome: "Poção",
            imagem: "../assets/imagens/pocao.png",
            descricao: "Um líquido amarelo radioativo, encontrado dentro do baú."
        },

        chave: {
            recolhido: chaveSolitariaRecolhida,
            id: "chave_solitaria",
            nome: "Chave solitária",
            imagem: "../assets/imagens/chavesolitaria.png",
            descricao: "A chave das solitárias, uma peça fundamental para soltar Clarisse."
        },

        papel: {
            recolhido: papelBauRecolhido,
            id: "papel_bau",
            nome: "Papel do baú",
            imagem: "../assets/imagens/papelbau.png",
            descricao: "Um bilhete deixado da Lidia para a Olga."
        }

    };

    const item = itens[tipo];

    if (!item || item.recolhido) return;

    adicionarItemInventario({
        id: item.id,
        nome: item.nome,
        imagem: item.imagem,
        descricao: item.descricao
    });

    if (tipo === "pocao") pocaoRecolhida = true;
    if (tipo === "chave") chaveSolitariaRecolhida = true;
    if (tipo === "papel") papelBauRecolhido = true;

    tipoItemAdquirido = tipo;

    salvarEstadoPorta();
    atualizarEstadoItensBau();
    fecharJanelaBau();

    atualizarJanelaItemAdquirido();

    document.getElementById("itemAdquirido").style.display = "flex";
}


/* =====================================
   ATUALIZAR ITENS
===================================== */

function atualizarEstadoItensBau() {

    const pocao = document.getElementById("pocaoBau");
    const chave = document.getElementById("chaveSolitariaBau");
    const papel = document.getElementById("papelBau");
    const mensagem = document.getElementById("mensagemPocaoBau");

    if (pocao) pocao.style.display = pocaoRecolhida ? "none" : "block";
    if (chave) chave.style.display = chaveSolitariaRecolhida ? "none" : "block";
    if (papel) papel.style.display = papelBauRecolhido ? "none" : "block";

    if (mensagem) {

        const restantes = [
            pocaoRecolhida,
            chaveSolitariaRecolhida,
            papelBauRecolhido
        ].filter(valor => !valor).length;

        mensagem.textContent = restantes === 0
            ? "Todos os itens foram recolhidos."
            : "Clique nos objetos para recolhê-los.";
    }

    verificarItensBauRecolhidos();
}


/* =====================================
   ITEM ADQUIRIDO
===================================== */

function atualizarJanelaItemAdquirido() {

    const imagem = document.getElementById("imagemItemAdquirido");
    const nome = document.getElementById("nomeItem");
    const descricao = document.getElementById("descricaoItemAdquirido");

    const itens = {

        uniforme: {
            imagem: "../assets/imagens/uniforme.png",
            nome: "Uniforme escolar",
            descricao: "Você encontrou um novo uniforme dentro do armário!"
        },

        pocao: {
            imagem: "../assets/imagens/pocao.png",
            nome: "Poção",
            descricao: "Você encontrou uma poção misteriosa dentro do baú!"
        },

        chave: {
            imagem: "../assets/imagens/chavesolitaria.png",
            nome: "Chave solitária",
            descricao: "Você encontrou uma chave antiga dentro do baú."
        },

        papel: {
            imagem: "../assets/imagens/papelbau.png",
            nome: "Papel do baú",
            descricao: "Você encontrou um papel misterioso dentro do baú."
        }

    };

    const item = itens[tipoItemAdquirido];

    if (!item || !imagem || !nome || !descricao) return;

    imagem.src = item.imagem;
    imagem.alt = item.nome;
    nome.textContent = item.nome;
    descricao.textContent = item.descricao;
}

function fecharItemAdquirido() {

    document.getElementById("itemAdquirido").style.display = "none";

    if (tipoItemAdquirido === "uniforme") {

        if (typeof iniciarEscolhaUniforme === "function") {
            iniciarEscolhaUniforme();
        } else {
            console.error("Função iniciarEscolhaUniforme não encontrada.");
        }
    }

    // Atualiza a continuação depois que a janela do item é fechada.
    verificarItensBauRecolhidos();
}


/* =====================================
   VISUALIZAÇÃO DO INVENTÁRIO
===================================== */

let itemVisualizadoAtual = null;

function abrirVisualizacaoItem(item) {

    if (!item) return;

    const tela = document.getElementById("visualizacaoItemInventario");

    document.getElementById("imagemObjetoInventario").src = item.imagem;
    document.getElementById("imagemObjetoInventario").alt = item.nome;

    document.getElementById("nomeObjetoInventario").textContent = item.nome;

    document.getElementById("descricaoObjetoInventario").textContent =
        item.descricao || "Nenhuma descrição disponível.";

    itemVisualizadoAtual = item;

    tela.style.display = "flex";
}

function fecharVisualizacaoItem() {

    document.getElementById("visualizacaoItemInventario").style.display = "none";

    itemVisualizadoAtual = null;
}


/* =====================================
   CLIQUES NO INVENTÁRIO
===================================== */

const listaObjetosInventario =
    document.getElementById("listaItensInventario");

if (listaObjetosInventario) {

    listaObjetosInventario.addEventListener("click", function(event) {

        const botao = event.target.closest(".item-inventario");

        if (!botao || !listaObjetosInventario.contains(botao)) return;

        if (typeof obterItensSalvosInventario !== "function") return;

        const itens = obterItensSalvosInventario();

        const selecionado = itens.find(
            item => item.nome === botao.title
        );

        if (selecionado) abrirVisualizacaoItem(selecionado);
    });
}


/* =====================================
   BOTÃO SEGUIR AMÉLIA
===================================== */

function verificarItensBauRecolhidos() {

    const area = document.getElementById("areaSalvarClarisse");

    if (!area) return;

    const todosItens =
        bauDesbloqueado &&
        pocaoRecolhida &&
        chaveSolitariaRecolhida &&
        papelBauRecolhido;

    area.style.display = todosItens ? "flex" : "none";
}

function seguirAmelia() {

    const todosItens =
        bauDesbloqueado &&
        pocaoRecolhida &&
        chaveSolitariaRecolhida &&
        papelBauRecolhido;

    if (!todosItens) {
        verificarItensBauRecolhidos();
        return;
    }

    salvarEstadoPorta();

    window.location.href = "solitaria.html";
}


/* =====================================
   VOLTAR AO CORREDOR
===================================== */

function voltarCorredor() {
    window.location.href = "corredor1.html";
}


/* =====================================
   RESTAURAR CENA
===================================== */

function restaurarElementosPorta() {

    fecharZoomQuadro();
    fecharZoomPrancheta();

    fecharCadeado();
    fecharBau();
    fecharJanelaBau();

    const telaItem = document.getElementById("itemAdquirido");

    if (telaItem) telaItem.style.display = "none";

    const visualizacao =
        document.getElementById("visualizacaoItemInventario");

    if (visualizacao) visualizacao.style.display = "none";

    atualizarNumeros();
    atualizarPainelConstelacoes();
    atualizarImagemBau();
    atualizarEstadoItensBau();
    verificarItensBauRecolhidos();
}

window.addEventListener("load", restaurarElementosPorta);
