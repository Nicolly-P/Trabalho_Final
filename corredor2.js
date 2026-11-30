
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
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("solitaria");

    window.location.href = "solitaria.html";

}


/* ==========================================
   Virar de costas
========================================== */

function voltarCorredor() {

    marcarCenaVisitada("corredor1");

    window.location.href = "corredor2_1.html";

}
