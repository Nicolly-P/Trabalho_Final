
/* ==========================================
   NAVEGAÇÃO DO CORREDOR 2_1
========================================== */

// REGISTRAR VISITA AO CORREDOR
marcarCenaVisitada("corredor1_zoom");


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("corredor2");

    window.location.href = "corredor2.html";

}

/* ==========================================
   VIRAR PARA A ESQUERDA
========================================== */

function virarEsquerda() {

    marcarCenaVisitada("1porta156");

    window.location.href = "1porta156.html";

}


/* ==========================================
   Virar de costas
========================================== */

function voltarCorredor() {

    marcarCenaVisitada("corredor1_2");

    window.location.href = "corredor1_2.html";

}
