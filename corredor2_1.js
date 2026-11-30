
/* ==========================================
   NAVEGAÇÃO DO CORREDOR 2_1
========================================== */

// REGISTRAR VISITA AO CORREDOR
marcarCenaVisitada("corredor2_1");


/* ==========================================
   ELEMENTOS DA CENA
========================================== */

const cenarioCorredor = document.getElementById("cenarioCorredor");

const overlayJumpscare = document.getElementById("overlayJumpscare");

const imagemCassandra = document.getElementById("imagemCassandra");

const interfaceDialogoCorredor = document.getElementById("interfaceDialogoCorredor");

const nomePersonagemCorredor = document.getElementById("nomePersonagemCorredor");

const textoDialogoCorredor = document.getElementById("textoDialogoCorredor");

const indicadorDialogoCorredor = document.getElementById("indicadorDialogoCorredor");

const escolhasAmelia = document.getElementById("escolhasAmelia");

const audioJumpscare = document.getElementById("audioJumpscare");

const audioPassos = document.getElementById("audioPassos");

const imagemPersonagemCorredor = document.getElementById(
    "imagemPersonagemCorredor"
);


/* ==========================================
   CONTROLE DA SEQUÊNCIA
========================================== */

let eventoCassandraAtivo = false;

let etapaDialogoCorredor = 0;

let passosEmReproducao = false;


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
   FALAS
========================================== */

const falasCassandra = [

    {
        nome: "Cassandra",
        imagem: "../assets/imagens/cassandra.png",
        texto: "Ei! Você sabe onde está meu marido?"
    },

    {
        nome: "Lidia",
        imagem: "../assets/imagens/lidia.png",
        texto: "Sra. Cassandra... Vamos voltar para o quarto, seu marido quer que descanse antes do casamento."
    },

    {
        nome: "Cassandra",
        imagem: "../assets/imagens/cassandra.png",
        texto: "M-Mas Lidia... Tem certeza disso?"
    },

    {
        nome: "Lidia",
        imagem: "../assets/imagens/lidia.png",
        texto: "Lidia suspira."
    },

    {
        nome: "Lidia",
        imagem: "../assets/imagens/lidia.png",
        texto: "Me desculpe pela Cassandra."
    }

];


/* ==========================================
   VERIFICAR SE O EVENTO JÁ ACONTECEU
========================================== */

function verificarEventoCassandra() {

    const estadoCenario3 = lerEstadoCena("cenario3") || {};

    const estadoDialogo = estadoCenario3.dialogo3 || {};

    const estadoCorredor = lerEstadoCena("corredor2_1") || {};

    // O DIÁLOGO DA CENA ANTERIOR PRECISA TER SIDO FINALIZADO
    const dialogoAnteriorFinalizado =
        estadoDialogo.dialogoFinalizado === true;

    // IMPEDIR QUE O EVENTO SE REPITA
    const eventoJaConcluido =
        estadoCorredor.eventoCassandraConcluido === true;

    if (dialogoAnteriorFinalizado && !eventoJaConcluido) {

        iniciarEventoCassandra();

    }

}


/* ==========================================
   ESCONDER NAVEGAÇÃO
========================================== */

function esconderNavegacao() {

    const botoes = document.querySelectorAll(
        ".seta, .botao-voltar"
    );

    botoes.forEach(function(botao) {

        botao.classList.add("navegacao-oculta");

    });

}


/* ==========================================
   MOSTRAR NAVEGAÇÃO
========================================== */

function mostrarNavegacao() {

    const botoes = document.querySelectorAll(
        ".seta, .botao-voltar"
    );

    botoes.forEach(function(botao) {

        botao.classList.remove("navegacao-oculta");

    });

}


/* ==========================================
   INICIAR JUMPSCARE
========================================== */

function iniciarEventoCassandra() {

    eventoCassandraAtivo = true;

    esconderNavegacao();

    // ESPERAR DOIS SEGUNDOS
    setTimeout(function() {

        overlayJumpscare.classList.add("ativo");

        // LIBERAR A PORTA 156 QUANDO O JUMPSCARE APARECER
        salvarEstadoCena("corredor2_1", {
            jumpscareCassandraAconteceu: true
        });

        // INICIAR TREMOR
        cenarioCorredor.classList.add("tremendo");

        // REINICIAR ANIMAÇÃO DA IMAGEM
        imagemCassandra.style.animation = "none";

        void imagemCassandra.offsetWidth;

        imagemCassandra.style.animation = "";

        // TOCAR ÁUDIO DO JUMPSCARE
        if (efeitosSonorosAtivos()) {

            audioJumpscare.currentTime = 0;

            audioJumpscare.play().catch(function() {
                console.log("Não foi possível reproduzir o áudio do jumpscare.");
            });

        }

    }, 2000);

}


/* ==========================================
   ENCERRAR JUMPSCARE
========================================== */

function encerrarJumpscare() {

    overlayJumpscare.classList.remove("ativo");

    cenarioCorredor.classList.remove("tremendo");

    // PARAR ÁUDIO DO JUMPSCARE
    audioJumpscare.pause();

    audioJumpscare.currentTime = 0;

    // COMEÇAR DIÁLOGO
    mostrarFalaCorredor();

}


/* ==========================================
   MOSTRAR FALA
========================================== */

function mostrarFalaCorredor() {

    if (etapaDialogoCorredor >= falasCassandra.length) {

        finalizarFalasCassandra();

        return;

    }

    const fala = falasCassandra[etapaDialogoCorredor];

    nomePersonagemCorredor.textContent = fala.nome;

    textoDialogoCorredor.textContent = fala.texto;

    // MOSTRAR INDICADOR DE CONTINUAÇÃO
    indicadorDialogoCorredor.style.display = "block";

    // ATUALIZAR IMAGEM DA PERSONAGEM
    if (fala.imagem) {

        imagemPersonagemCorredor.src = fala.imagem;

        imagemPersonagemCorredor.classList.remove("oculta");

    } else {

        imagemPersonagemCorredor.classList.add("oculta");

    }

    // ESCONDER ESCOLHAS ANTERIORES
    escolhasAmelia.classList.remove("ativo");

    // MOSTRAR INTERFACE
    interfaceDialogoCorredor.classList.add("ativo");

}


/* ==========================================
   AVANÇAR DIÁLOGO
========================================== */

function avancarDialogoCorredor() {

    if (!eventoCassandraAtivo) return;

    // NÃO AVANÇAR DURANTE OS PASSOS
    if (passosEmReproducao) return;

    // NÃO AVANÇAR COM ESCOLHAS ABERTAS
    if (escolhasAmelia.classList.contains("ativo")) {
        return;
    }

    // NÃO AVANÇAR SE A INTERFACE ESTIVER FECHADA
    if (!interfaceDialogoCorredor.classList.contains("ativo")) {
        return;
    }

    etapaDialogoCorredor++;

    // VERIFICAR SE CHEGOU AO FINAL DAS FALAS
    if (etapaDialogoCorredor >= falasCassandra.length) {

        finalizarFalasCassandra();

        return;

    }

    // MOSTRAR PRÓXIMA FALA
    mostrarFalaCorredor();

}


/* ==========================================
   FINALIZAR DIÁLOGO E TOCAR PASSOS
========================================== */

function finalizarFalasCassandra() {

    // ESCONDER INTERFACE DE DIÁLOGO
    interfaceDialogoCorredor.classList.remove("ativo");

    // ESCONDER IMAGEM DA PERSONAGEM
    imagemPersonagemCorredor.classList.add("oculta");

    // GARANTIR QUE AS ESCOLHAS AINDA NÃO APAREÇAM
    escolhasAmelia.classList.remove("ativo");

    // ESCONDER INDICADOR
    indicadorDialogoCorredor.style.display = "none";

    // REPRODUZIR PASSOS SE OS EFEITOS ESTIVEREM ATIVOS
    if (efeitosSonorosAtivos()) {

        tocarPassosLidia();

    } else {

        mostrarEscolhasAmelia();

    }

}


/* ==========================================
   PASSOS DE LÍDIA
========================================== */

function tocarPassosLidia() {

    // EVITAR REPRODUÇÃO DUPLICADA
    if (passosEmReproducao) return;

    passosEmReproducao = true;

    audioPassos.pause();

    audioPassos.currentTime = 0;

    let passosFinalizados = false;

    // FUNÇÃO CHAMADA QUANDO O ÁUDIO TERMINAR
    function finalizarPassos() {

        if (passosFinalizados) return;

        passosFinalizados = true;

        passosEmReproducao = false;

        audioPassos.removeEventListener("ended", finalizarPassos);

        audioPassos.removeEventListener("error", finalizarPassos);

        // AGORA SIM, MOSTRAR AS ESCOLHAS
        mostrarEscolhasAmelia();

    }

    // ESPERAR O ÁUDIO TERMINAR
    audioPassos.addEventListener("ended", finalizarPassos);

    // SE HOUVER ERRO NO ÁUDIO, NÃO PRENDER O JOGO
    audioPassos.addEventListener("error", finalizarPassos);

    audioPassos.play().catch(function() {

        console.log("Não foi possível reproduzir o áudio dos passos.");

        finalizarPassos();

    });

}


/* ==========================================
   MOSTRAR ESCOLHAS DE AMÉLIA
========================================== */

function mostrarEscolhasAmelia() {

    // GARANTIR QUE A INTERFACE ESTEJA VISÍVEL
    interfaceDialogoCorredor.classList.add("ativo");

    // ESCONDER IMAGEM E NOME DA PERSONAGEM
    imagemPersonagemCorredor.classList.add("oculta");

    nomePersonagemCorredor.textContent = "";

    textoDialogoCorredor.textContent = "";

    // ESCONDER INDICADOR DE CONTINUAÇÃO
    indicadorDialogoCorredor.style.display = "none";

    // MOSTRAR AS DUAS OPÇÕES
    escolhasAmelia.classList.add("ativo");

}


/* ==========================================
   ESCOLHER PENSAMENTO DE AMÉLIA
========================================== */

function escolherPensamento(opcao) {

    if (!eventoCassandraAtivo) return;

    // IMPEDIR OUTRA ESCOLHA
    eventoCassandraAtivo = false;

    // ESCONDER ESCOLHAS
    escolhasAmelia.classList.remove("ativo");

    // FECHAR INTERFACE
    interfaceDialogoCorredor.classList.remove("ativo");

    // SALVAR CONCLUSÃO DO EVENTO
    salvarEstadoCena("corredor2_1", {
        eventoCassandraConcluido: true,
        pensamentoEscolhido: opcao
    });

    // MOSTRAR SETAS E BOTÃO VOLTAR
    mostrarNavegacao();

}


/* ==========================================
   CONTROLE PELO TECLADO
========================================== */

document.addEventListener("keydown", function(event) {

    if (event.code !== "Space" && event.code !== "Enter") {
        return;
    }

    if (!eventoCassandraAtivo) return;

    event.preventDefault();

    // NÃO AVANÇAR DURANTE OS PASSOS
    if (passosEmReproducao) return;

    // NÃO AVANÇAR COM ESCOLHAS ABERTAS
    if (escolhasAmelia.classList.contains("ativo")) {
        return;
    }

    // SE O JUMPSCARE ESTIVER VISÍVEL, ENCERRÁ-LO
    if (overlayJumpscare.classList.contains("ativo")) {

        encerrarJumpscare();

        return;

    }

    avancarDialogoCorredor();

});


/* ==========================================
   VIRAR PARA A DIREITA
========================================== */

function virarDireita() {

    marcarCenaVisitada("pareDir1");

    window.location.href = "paredeEsquerda2.html";

}


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("corredor1_2");

    window.location.href = "corredor1_2.html";

}


/* ==========================================
   VOLTAR
========================================== */

function voltarCorredor() {

    marcarCenaVisitada("corredor2");

    window.location.href = "corredor2.html";

}


/* ==========================================
   INICIALIZAÇÃO
========================================== */

verificarEventoCassandra();
