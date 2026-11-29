
/* ==========================================
   NAVEGAÇÃO DO CORREDOR 2_1
========================================== */

// REGISTRAR VISITA AO CORREDOR
marcarCenaVisitada("corredorVest");


/* ==========================================
   SEGUIR EM FRENTE
========================================== */

function seguirEmFrente() {

    marcarCenaVisitada("porta");

    window.location.href = "porta.html";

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

    marcarCenaVisitada("corredor1");

    window.location.href = "corredor1.html";

}
