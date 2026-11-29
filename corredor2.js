
/* ==========================================
   NAVEGAÇÃO DO CORREDOR 2
========================================== */

// REGISTRAR VISITA AO CORREDOR
marcarCenaVisitada("corredor2");


/* ==========================================
   VIRAR PARA A ESQUERDA
========================================== */

function virarEsquerda() {

    marcarCenaVisitada("paredeEsquerda2");

    window.location.href = "paredeEsquerda2.html";

}


/* ==========================================
   VIRAR PARA A DIREITA
========================================== */

function virarDireita() {

    marcarCenaVisitada("paredeDireita2");

    window.location.href = "paredeDireita2.html";

}


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("solitaria");

    window.location.href = "solitaria.html";

}


/* ==========================================
   VOLTAR PARA O CORREDOR 1
========================================== */

function voltarCorredor() {

    marcarCenaVisitada("corredor1");

    window.location.href = "corredor1.html";

}
