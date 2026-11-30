/* ==========================================
   NAVEGAÇÃO DO CORREDOR 1
========================================== */

marcarCenaVisitada("corredor1");


/* ==========================================
   ELEMENTOS DA CENA
========================================== */

const overlayJumpscare = document.getElementById("overlayJumpscare");
const imagemDinalvaJumpscare = document.getElementById("imagemDinalvaJumpscare");

const navegacaoCorredor = document.getElementById("navegacaoCorredor");
const cenarioCorredor = document.getElementById("cenarioCorredor");

const interfaceDialogoCorredor = document.getElementById("interfaceDialogoCorredor");
const imagemPersonagemCorredor = document.getElementById("imagemPersonagemCorredor");
const nomePersonagemCorredor = document.getElementById("nomePersonagemCorredor");
const textoDialogoCorredor = document.getElementById("textoDialogoCorredor");
const indicadorDialogoCorredor = document.getElementById("indicadorDialogoCorredor");

const escolhasDinalva = document.getElementById("escolhasDinalva");

const audioJumpscare = document.getElementById("audioJumpscare");


/* ==========================================
   CONFIGURAÇÕES
========================================== */

const IMAGEM_DINALVA = "../assets/imagens/dinalva.png";
const IMAGEM_AMELIA = "../assets/imagens/personagem.png";

let eventoDinalvaAtivo = false;
let jumpscareAtivo = false;
let aguardandoEscolhaDinalva = false;

let falaAtualDinalva = 0;


/* ==========================================
   FALAS DA DINALVA
========================================== */

const falasDinalva = [

    {
        nome: "Dinalva",
        imagem: IMAGEM_DINALVA,
        texto: "Olhe por onde anda! Sua paspalha. O que você está fazendo?"
    },

    {
        nome: "Dinalva",
        imagem: IMAGEM_DINALVA,
        texto: "De novo?"
    },

    {
        nome: "Dinalva",
        imagem: IMAGEM_DINALVA,
        texto: "..."
    },

    {
        nome: "Dinalva",
        imagem: IMAGEM_DINALVA,
        texto: "Mas que dor de cabeça."
    },

    {
        nome: "Dinalva",
        imagem: IMAGEM_DINALVA,
        texto: "Tá, não ligo. Aproveite que você está perto do quarto 096 e vá lá ver como está a Olga."
    }

];


/* ==========================================
   VERIFICAR EFEITOS SONOROS
========================================== */

function efeitosSonorosAtivos() {

    if (typeof efeitosAtivos !== "undefined") {
        return efeitosAtivos !== false;
    }

    return localStorage.getItem("efeitosAtivos") !== "false";

}


/* ==========================================
   VERIFICAR SE O EVENTO DEVE ACONTECER
========================================== */

function verificarEventoDinalva() {

    const estadoQuarto = lerEstadoCena("quarto156");
    const estadoCorredor = lerEstadoCena("corredor1");

    const arnicaEntregue = estadoQuarto.arnicaEntregue === true;
    const eventoConcluido = estadoCorredor.eventoDinalvaConcluido === true;

    if (arnicaEntregue && !eventoConcluido) {
        iniciarEventoDinalva();
    }

}


/* ==========================================
   INICIAR EVENTO
========================================== */

function iniciarEventoDinalva() {

    if (eventoDinalvaAtivo) return;

    eventoDinalvaAtivo = true;

    navegacaoCorredor.classList.add("oculta");

    setTimeout(() => {

        jumpscareAtivo = true;

        overlayJumpscare.classList.add("ativo");
        cenarioCorredor.classList.add("tremendo");

        if (efeitosSonorosAtivos()) {

            audioJumpscare.currentTime = 0;

            audioJumpscare.play().catch(erro => {
                console.warn("Não foi possível reproduzir o áudio do susto:", erro);
            });

        }

    }, 700);

}


/* ==========================================
   ENCERRAR JUMPSCARE
========================================== */

function encerrarJumpscare() {

    if (!jumpscareAtivo) return;

    jumpscareAtivo = false;

    overlayJumpscare.classList.remove("ativo");
    cenarioCorredor.classList.remove("tremendo");

    audioJumpscare.pause();
    audioJumpscare.currentTime = 0;

    iniciarDialogoDinalva();

}


/* ==========================================
   INICIAR DIÁLOGO
========================================== */

function iniciarDialogoDinalva() {

    interfaceDialogoCorredor.classList.add("ativo");

    falaAtualDinalva = 0;

    mostrarFalaDinalva();

}


/* ==========================================
   MOSTRAR FALA
========================================== */

function mostrarFalaDinalva() {

    const fala = falasDinalva[falaAtualDinalva];

    if (!fala) {
        finalizarEventoDinalva();
        return;
    }

    nomePersonagemCorredor.textContent = fala.nome;
    textoDialogoCorredor.textContent = fala.texto;

    imagemPersonagemCorredor.src = fala.imagem;
    imagemPersonagemCorredor.alt = fala.nome;

    escolhasDinalva.classList.remove("ativo");

    indicadorDialogoCorredor.style.display = "block";

}


/* ==========================================
   AVANÇAR DIÁLOGO
========================================== */

function avancarDialogoDinalva() {

    if (!eventoDinalvaAtivo) return;
    if (jumpscareAtivo) return;
    if (aguardandoEscolhaDinalva) return;

    falaAtualDinalva++;

    /*
       Depois da primeira fala da Dinalva,
       a Amélia poderá escolher uma resposta.
    */

    if (falaAtualDinalva === 1) {

        mostrarEscolhasDinalva();
        return;

    }

    if (falaAtualDinalva >= falasDinalva.length) {

        finalizarEventoDinalva();
        return;

    }

    mostrarFalaDinalva();

}


/* ==========================================
   MOSTRAR ESCOLHAS DA AMÉLIA
========================================== */

function mostrarEscolhasDinalva() {

    aguardandoEscolhaDinalva = true;

    nomePersonagemCorredor.textContent = "Amélia";

    imagemPersonagemCorredor.src = IMAGEM_AMELIA;
    imagemPersonagemCorredor.alt = "Amélia";

    textoDialogoCorredor.textContent = "Eu...";

    escolhasDinalva.classList.add("ativo");

    indicadorDialogoCorredor.style.display = "none";

}


/* ==========================================
   ESCOLHER RESPOSTA
========================================== */

function escolherRespostaDinalva(opcao) {

    if (!aguardandoEscolhaDinalva) return;

    aguardandoEscolhaDinalva = false;

    escolhasDinalva.classList.remove("ativo");

    /*
       As duas respostas levam à mesma sequência
       de falas da Dinalva.
    */

    salvarEstadoCena("corredor1", {
        respostaDinalva: opcao
    });

    falaAtualDinalva = 1;

    mostrarFalaDinalva();

}


/* ==========================================
   FINALIZAR EVENTO
========================================== */

function finalizarEventoDinalva() {

    eventoDinalvaAtivo = false;
    aguardandoEscolhaDinalva = false;

    interfaceDialogoCorredor.classList.remove("ativo");
    overlayJumpscare.classList.remove("ativo");

    cenarioCorredor.classList.remove("tremendo");

    audioJumpscare.pause();
    audioJumpscare.currentTime = 0;

    /*
       Registrar que o evento já aconteceu.
       Assim, ele não será repetido ao voltar
       para o corredor ou atualizar a página.
    */

    salvarEstadoCena("corredor1", {
        eventoDinalvaConcluido: true
    });

    navegacaoCorredor.classList.remove("oculta");

}


/* ==========================================
   CONTROLES DE TECLADO
========================================== */

document.addEventListener("keydown", function (evento) {

    if (evento.key !== "Enter" && evento.code !== "Space") {
        return;
    }

    if (jumpscareAtivo) {

        evento.preventDefault();
        encerrarJumpscare();

        return;

    }

    if (eventoDinalvaAtivo && !aguardandoEscolhaDinalva) {

        evento.preventDefault();
        avancarDialogoDinalva();

    }

});


/* ==========================================
   CLIQUE PARA AVANÇAR
========================================== */

interfaceDialogoCorredor.addEventListener("click", function (evento) {

    if (evento.target.closest("button")) {
        return;
    }

    if (eventoDinalvaAtivo && !aguardandoEscolhaDinalva) {
        avancarDialogoDinalva();
    }

});


/* ==========================================
   VIRAR PARA A DIREITA
========================================== */

function virarDireita() {

    if (eventoDinalvaAtivo) return;

    marcarCenaVisitada("1porta156");

    window.location.href = "1porta156.html";

}


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    if (eventoDinalvaAtivo) return;

    marcarCenaVisitada("corredor1_zoom");

    window.location.href = "corredor1_zoom.html";

}


/* ==========================================
   INICIAR VERIFICAÇÃO
========================================== */

verificarEventoDinalva();