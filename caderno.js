
/* ========================================
   SISTEMA DE PROGRESSO DO CADERNO
======================================== */

// Recuperar o estado salvo da cena
const estadoCadernoSalvo = lerEstadoCena("cenario3").caderno || {};


/* ========================================
   CONFIGURAÇÃO DO CADEADO
======================================== */

const senhaCorreta = "547";

let combinacao = estadoCadernoSalvo.combinacao || [0, 0, 0];

let cadeadoDestravado = estadoCadernoSalvo.cadeadoDestravado || false;


/* ========================================
   CONTROLE DAS PISTAS ENCONTRADAS
======================================== */

const totalPistas = 2;

let pistasConcluidas = estadoCadernoSalvo.pistasConcluidas || {
    cadernoRato: false,
    carta: false
};

let contadorPistas =
    Number(pistasConcluidas.cadernoRato) +
    Number(pistasConcluidas.carta);

let dialogoFinalIniciado =
    estadoCadernoSalvo.dialogoFinalIniciado || false;


/* ========================================
   SALVAR O ESTADO DO CADERNO
======================================== */

function salvarEstadoCaderno() {

    salvarEstadoCena("cenario3", {

        caderno: {

            combinacao: combinacao,

            cadeadoDestravado: cadeadoDestravado,

            pistasConcluidas: pistasConcluidas,

            contadorPistas: contadorPistas,

            dialogoFinalIniciado: dialogoFinalIniciado,

            paginaAtual: paginaAtual

        }

    });

}


/* ========================================
   VERIFICAR ITENS NO INVENTÁRIO
======================================== */

function verificarItemInventario(id) {

    const itens = obterItensSalvosInventario();

    return itens.some(item => item.id === id);

}


/* ========================================
   ESCONDER OBJETOS JÁ COLETADOS
======================================== */

function atualizarObjetosColetados() {

    // CADERNO DOS RATOS
    if (verificarItemInventario("anotacoes_caderno_rato")) {

        const cadernoRato = document.querySelector(".caderno-rato");

        if (cadernoRato) {
            cadernoRato.style.display = "none";
        }

    }

    // CARTA DE IARA
    if (verificarItemInventario("carta_iara")) {

        const cartaFechada = document.querySelector(".carta-fechada");

        if (cartaFechada) {
            cartaFechada.style.display = "none";
        }

    }

    // FLOR AMARELA
    if (verificarItemInventario("flor_amarela")) {

        const florAmarela = document.querySelector(".amarelo");

        if (florAmarela) {
            florAmarela.style.display = "none";
        }

    }

}


/* ========================================
   COLETAR FLOR AMARELA
======================================== */

function coletarFlorAmarela() {

    // IMPEDIR COLETA DUPLICADA
    if (verificarItemInventario("flor_amarela")) {

        atualizarObjetosColetados();

        return;

    }

    const florAmarela = document.querySelector(".amarelo");

    if (florAmarela) {
        florAmarela.style.display = "none";
    }

    acaoAposNotificacao = null;

    adicionarItemComNotificacao({

        id: "flor_amarela",

        nome: "Planta Arnica",

        imagem: "../assets/imagens/amarelo.png",

        descricao: "Uma pequena flor amarela encontrada no cenário. Sua aparência delicada pode esconder alguma importância para a investigação."

    });

}


/* ========================================
   REGISTRAR PISTA CONCLUÍDA
======================================== */

function registrarPistaConcluida(nomePista) {

    if (pistasConcluidas[nomePista]) return;

    pistasConcluidas[nomePista] = true;

    contadorPistas++;

    salvarEstadoCaderno();

    console.log("Pistas encontradas: " + contadorPistas);

    // VERIFICAR SE TODAS AS PISTAS FORAM ENCONTRADAS
    if (
        contadorPistas === totalPistas &&
        !dialogoFinalIniciado
    ) {

        dialogoFinalIniciado = true;

        salvarEstadoCaderno();

        iniciarDialogoPistas();

    }

}


/* ========================================
   ABRIR CADERNO CADEADO
======================================== */

function abrirCadernoCadeado() {

    if (cadeadoDestravado) {

        abrirCadernoDesbloqueado();

        return;

    }

    document.getElementById("cadernocadeadoOverlay").style.display = "flex";

    mostrarObjetivo();

    atualizarRoldanas();

}


/* ========================================
   FECHAR CADERNO CADEADO
======================================== */

function fecharCadernoCadeado() {

    const overlay = document.getElementById("cadernocadeadoOverlay");

    if (overlay) {
        overlay.style.display = "none";
    }

    limparMensagem();

}


// COMPATIBILIDADE COM A FUNÇÃO ANTIGA
function fecharPainel() {

    fecharCadernoCadeado();

}


/* ========================================
   ATUALIZAR NÚMEROS DAS ROLDANAS
======================================== */

function atualizarRoldanas() {

    for (let i = 0; i < 3; i++) {

        const roldana = document.getElementById("roldana" + i);

        if (roldana) {
            roldana.textContent = combinacao[i];
        }

    }

}


/* ========================================
   GIRAR ROLDANAS
======================================== */

function girarRoldana(indice, direcao) {

    if (cadeadoDestravado) return;

    if (indice < 0 || indice > 2) return;

    combinacao[indice] += direcao;

    if (combinacao[indice] > 9) {
        combinacao[indice] = 0;
    }

    if (combinacao[indice] < 0) {
        combinacao[indice] = 9;
    }

    atualizarRoldanas();

    salvarEstadoCaderno();

    limparMensagem();

}


/* ========================================
   VERIFICAR COMBINAÇÃO
======================================== */

function verificarCombinacao() {

    if (cadeadoDestravado) return;

    const tentativa = combinacao.join("");

    const mensagem = document.getElementById("mensagemCadeado");

    const cadeia = document.querySelector(".cadeado-container");


    if (tentativa === senhaCorreta) {

        mensagem.textContent = "CADEADO DESTRANCADO!";

        mensagem.className = "sucesso";

        if (cadeia) {
            cadeia.classList.add("destravado");
        }

        cadeadoDestravado = true;

        salvarEstadoCaderno();


        setTimeout(function() {

            fecharCadernoCadeado();

            abrirCadernoDesbloqueado();

        }, 1000);


    } else {

        mensagem.textContent = "Combinação incorreta. Tente novamente.";

        mensagem.className = "erro";

    }

}


/* ========================================
   LIMPAR MENSAGEM
======================================== */

function limparMensagem() {

    const mensagem = document.getElementById("mensagemCadeado");

    if (mensagem) {

        mensagem.textContent = "";

        mensagem.className = "";

    }

}


/* ========================================
   CADERNO DOS RATOS
======================================== */

const paginasRato = [

    "../assets/imagens/cadernoampliado.png",
    "../assets/imagens/pag1.png",
    "../assets/imagens/pag2.png",
    "../assets/imagens/pag3.png",
    "../assets/imagens/pag4.png"

];

let paginaAtual = estadoCadernoSalvo.paginaAtual || 0;


/* ========================================
   ABRIR CADERNO DOS RATOS
======================================== */

function abrirCadernoRato() {

    // NÃO PERMITIR COLETAR DUAS VEZES
    if (verificarItemInventario("anotacoes_caderno_rato")) {

        atualizarObjetosColetados();

        return;

    }

    // REGISTRAR A PISTA
    registrarPistaConcluida("cadernoRato");

    // ESCONDER O CADERNO DO CENÁRIO
    const cadernoRato = document.querySelector(".caderno-rato");

    if (cadernoRato) {
        cadernoRato.style.display = "none";
    }

    // DEFINIR A AÇÃO ANTES DE MOSTRAR A NOTIFICAÇÃO
    acaoAposNotificacao = function() {

        document.getElementById("paginasOverlay").style.display = "flex";

        atualizarPagina();

    };

    // ADICIONAR ITEM E MOSTRAR NOTIFICAÇÃO
    adicionarItemComNotificacao({

        id: "anotacoes_caderno_rato",

        nome: "Anotações do caderno",

        imagem: "../assets/imagens/cadernoampliado.png",

        descricao: "Anotações encontradas no caderno dos ratos. Essas informações podem ajudar Amélia durante sua investigação."

    });

}


/* ========================================
   ATUALIZAR IMAGEM E CONTADOR
======================================== */

function atualizarPagina() {

    const imagem = document.getElementById("imagemPagina");

    const contador = document.getElementById("contadorPaginas");

    if (imagem) {
        imagem.src = paginasRato[paginaAtual];
    }

    if (contador) {

        contador.textContent =
            (paginaAtual + 1) + " / " + paginasRato.length;

    }

    salvarEstadoCaderno();

}


/* ========================================
   AVANÇAR OU VOLTAR PÁGINAS
======================================== */

function mudarPagina(direcao) {

    paginaAtual += direcao;

    if (paginaAtual < 0) {
        paginaAtual = paginasRato.length - 1;
    }

    if (paginaAtual >= paginasRato.length) {
        paginaAtual = 0;
    }

    atualizarPagina();

}


/* ========================================
   FECHAR CARROSSEL
======================================== */

function fecharPaginas() {

    const overlay = document.getElementById("paginasOverlay");

    if (overlay) {
        overlay.style.display = "none";
    }

}


/* ========================================
   FECHAR CADERNO RATO
======================================== */

function fecharCadernoRato() {

    fecharPaginas();

}


/* ========================================
   NOVO CADERNO DESBLOQUEADO
======================================== */

function abrirCadernoDesbloqueado() {

    if (!cadeadoDestravado) return;

    const overlay = document.getElementById("cadernoDesbloqueadoOverlay");

    if (overlay) {
        overlay.style.display = "flex";
    }

}


/* ========================================
   FECHAR NOVO CADERNO
======================================== */

function fecharCadernoDesbloqueado() {

    const overlay = document.getElementById("cadernoDesbloqueadoOverlay");

    if (overlay) {
        overlay.style.display = "none";
    }

}


/* ========================================
   CARTA DE IARA
======================================== */

function abrirCarta() {

    // NÃO PERMITIR COLETAR DUAS VEZES
    if (verificarItemInventario("carta_iara")) {

        atualizarObjetosColetados();

        return;

    }

    // REGISTRAR A PISTA
    registrarPistaConcluida("carta");

    // ESCONDER A CARTA FECHADA
    const cartaFechada = document.querySelector(".carta-fechada");

    if (cartaFechada) {
        cartaFechada.style.display = "none";
    }

    // FECHAR O CADERNO
    fecharCadernoDesbloqueado();

    // DEFINIR A AÇÃO ANTES DE MOSTRAR A NOTIFICAÇÃO
    acaoAposNotificacao = function() {

        document.getElementById("cartaabertaOverlay").style.display = "flex";

    };

    // ADICIONAR ITEM E MOSTRAR NOTIFICAÇÃO
    adicionarItemComNotificacao({

        id: "carta_iara",

        nome: "Carta de Iara",

        imagem: "../assets/imagens/cartaaberta.png",

        descricao: "Carta deixada por Iara e destinada a Dinalva. O documento pode conter pistas."

    });

}


/* ========================================
   FECHAR CARTA ABERTA
======================================== */

function fecharCartaAberta() {

    const overlay = document.getElementById("cartaabertaOverlay");

    if (overlay) {
        overlay.style.display = "none";
    }

}


/* ========================================
   RESTAURAR ESTADO DO CADERNO
======================================== */

function restaurarEstadoCaderno() {

    // ATUALIZAR OS OBJETOS DO CENÁRIO
    atualizarObjetosColetados();

    // RESTAURAR AS ROldANAS
    atualizarRoldanas();

    // RESTAURAR A APARÊNCIA DO CADEADO
    if (cadeadoDestravado) {

        const cadeia = document.querySelector(".cadeado-container");

        if (cadeia) {
            cadeia.classList.add("destravado");
        }

    }

    // FECHAR TODOS OS PAINÉIS AO RETORNAR À CENA
    const overlays = [

        "cadernocadeadoOverlay",
        "paginasOverlay",
        "cadernoDesbloqueadoOverlay",
        "cartaabertaOverlay"

    ];

    overlays.forEach(function(id) {

        const overlay = document.getElementById(id);

        if (overlay) {
            overlay.style.display = "none";
        }

    });

    // GARANTIR QUE A PÁGINA SALVA SEJA VÁLIDA
    if (paginaAtual < 0 || paginaAtual >= paginasRato.length) {

        paginaAtual = 0;

        salvarEstadoCaderno();

    }

}


/* ========================================
   FECHAR COM ESC
======================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        // NÃO FECHAR OS OUTROS OVERLAYS
        // ENQUANTO A NOTIFICAÇÃO ESTIVER ABERTA
        const notificacao = document.getElementById(
            "notificacaoItemInventario"
        );

        if (notificacao && notificacao.style.display === "flex") {
            return;
        }

        fecharPaginas();

        fecharCadernoRato();

        fecharCadernoCadeado();

        fecharCadernoDesbloqueado();

        fecharCartaAberta();

    }

});


/* ========================================
   INICIALIZAÇÃO
======================================== */

window.addEventListener("load", function() {

    restaurarEstadoCaderno();

});


/* ========================================
   VOLTAR PARA O CORREDOR
======================================== */

function voltarCorredor() {

    window.location.href = "corredor2_1.html";

}
