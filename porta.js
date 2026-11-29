
/* =====================================
   SISTEMA DE PROGRESSO - PORTA
===================================== */

// Recuperar o estado salvo do armário
const estadoArmarioSalvo = lerEstadoCena("porta");

// Números iniciais das quatro roletas
let numerosCadeado = estadoArmarioSalvo.numerosCadeado || [0, 0, 0, 0];

// Estados do armário
let armarioDestrancado = estadoArmarioSalvo.armarioDestrancado || false;
let itemRecolhido = estadoArmarioSalvo.itemRecolhido || false;

// Senha correta
const senhaArmario = "1247";


/* =====================================
   SALVAR PROGRESSO DO ARMÁRIO
===================================== */

function salvarEstadoArmario() {

    salvarEstadoCena("porta", {

        numerosCadeado: numerosCadeado,

        armarioDestrancado: armarioDestrancado,

        itemRecolhido: itemRecolhido

    });

}


/* =====================================
   ABRIR E FECHAR ZOOM DO QUADRO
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
   ABRIR CADEADO
===================================== */

function abrirCadeado() {

    document.getElementById("cadeadoArmario").style.display = "block";

    const recompensa = document.getElementById("recompensaArmario");

    const mensagem = document.getElementById("mensagemCadeado");

    if (itemRecolhido) {

        // O item já foi recolhido
        document.querySelector(".roletas").style.display = "none";

        document.querySelector(".confirmar-senha").style.display = "none";

        recompensa.style.display = "none";

        mensagem.style.color = "#72d572";

        mensagem.textContent = "Este armário já está vazio.";

    } else if (armarioDestrancado) {

        // O armário já foi aberto, mas o item ainda está disponível
        document.querySelector(".roletas").style.display = "none";

        document.querySelector(".confirmar-senha").style.display = "none";

        recompensa.style.display = "block";

        mensagem.style.color = "#72d572";

        mensagem.textContent = "Cadeado destrancado!";

    } else {

        // O armário continua trancado.
        // Recupera os números que o jogador deixou anteriormente.
        atualizarNumeros();

        document.querySelector(".roletas").style.display = "flex";

        document.querySelector(".confirmar-senha").style.display = "block";

        recompensa.style.display = "none";

        mensagem.textContent = "";

    }

}


/* =====================================
   FECHAR CADEADO
===================================== */

function fecharCadeado() {

    document.getElementById("cadeadoArmario").style.display = "none";

    // Os números já foram salvos ao girar as roletas.
    // Não é necessário zerá-los.

}


/* =====================================
   GIRAR UMA ROLETA
===================================== */

function girarNumero(indice, direcao) {

    numerosCadeado[indice] += direcao;

    // Se passar de 9, volta para 0
    if (numerosCadeado[indice] > 9) {

        numerosCadeado[indice] = 0;

    }

    // Se passar de 0 para baixo, vai para 9
    if (numerosCadeado[indice] < 0) {

        numerosCadeado[indice] = 9;

    }

    atualizarNumeros();

    // Salvar imediatamente a alteração
    salvarEstadoArmario();

}


/* =====================================
   ATUALIZAR OS NÚMEROS NA TELA
===================================== */

function atualizarNumeros() {

    for (let i = 0; i < 4; i++) {

        const elemento = document.getElementById("numero" + i);

        if (elemento) {

            elemento.textContent = numerosCadeado[i];

        }

    }

}


/* =====================================
   VERIFICAR SENHA DO ARMÁRIO
===================================== */

function verificarSenha() {

    let senhaDigitada = numerosCadeado.join("");

    const mensagem = document.getElementById("mensagemCadeado");

    if (senhaDigitada === senhaArmario) {

        mensagem.style.color = "#72d572";

        mensagem.textContent = "Cadeado destrancado!";

        // Registrar que o armário foi destrancado
        armarioDestrancado = true;

        // Salvar o progresso
        salvarEstadoArmario();

        // Esconder as roletas
        document.querySelector(".roletas").style.display = "none";

        // Esconder o botão de confirmação
        document.querySelector(".confirmar-senha").style.display = "none";

        // Mostrar a indicação para recolher o item
        document.getElementById("recompensaArmario").style.display = "block";

    } else {

        mensagem.style.color = "#e57373";

        mensagem.textContent = "Senha incorreta. Tente novamente.";

    }

}


/* =====================================
   RECOLHER ITEM DO ARMÁRIO
===================================== */

function recolherItem() {

    // Evitar recolher o mesmo item novamente
    if (itemRecolhido) return;

    // Registrar que o jogador recolheu o item
    itemRecolhido = true;

    // Salvar imediatamente
    salvarEstadoArmario();

    // Fechar o cadeado
    document.getElementById("cadeadoArmario").style.display = "none";

    // Mostrar a tela de item adquirido
    document.getElementById("itemAdquirido").style.display = "flex";

}


/* =====================================
   FECHAR TELA DE ITEM ADQUIRIDO
===================================== */

function fecharItemAdquirido() {

    // Fechar a tela de item adquirido
    document.getElementById("itemAdquirido").style.display = "none";

    // Iniciar a escolha na caixa de diálogo
    iniciarEscolhaUniforme();

}

/* ========================================
   VOLTAR PARA O CORREDOR
======================================== */

function voltarCorredor() {

    window.location.href = "corredor1.html";

}


/* =====================================
   RESTAURAR ELEMENTOS TEMPORÁRIOS
===================================== */

function restaurarElementosPorta() {

    // Fechar os zooms
    document.getElementById("zoomQuadro").style.display = "none";

    document.getElementById("zoomPrancheta").style.display = "none";

    // Fechar o cadeado
    document.getElementById("cadeadoArmario").style.display = "none";

    // Fechar a tela de item adquirido
    document.getElementById("itemAdquirido").style.display = "none";

    // Atualizar os números de acordo com o progresso salvo
    atualizarNumeros();

}


// Restaurar os elementos assim que a página carregar
window.addEventListener("load", restaurarElementosPorta);
