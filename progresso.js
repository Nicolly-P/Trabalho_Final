
/* ==========================================
   SISTEMA DE PROGRESSO - SANTA GLÓRIA
========================================== */

// CHAVE PRINCIPAL DO PROGRESSO
const CHAVE_PROGRESSO_JOGO = "santaGloriaProgresso";


/* ==========================================
   CARREGAR TODOS OS DADOS SALVOS
========================================== */

function obterDadosProgresso() {

    try {

        const dados = sessionStorage.getItem(CHAVE_PROGRESSO_JOGO);

        return dados ? JSON.parse(dados) : {};

    } catch (erro) {

        console.error("Erro ao carregar o progresso:", erro);

        return {};

    }

}


/* ==========================================
   SALVAR TODOS OS DADOS
========================================== */

function gravarDadosProgresso(dados) {

    try {

        sessionStorage.setItem(
            CHAVE_PROGRESSO_JOGO,
            JSON.stringify(dados)
        );

    } catch (erro) {

        console.error("Erro ao salvar o progresso:", erro);

    }

}


/* ==========================================
   SALVAR UM DADO DO JOGO
========================================== */

function salvarProgresso(chave, valor) {

    const dados = obterDadosProgresso();

    dados[chave] = valor;

    gravarDadosProgresso(dados);

}


/* ==========================================
   RECUPERAR UM DADO DO JOGO
========================================== */

function lerProgresso(chave, valorPadrao = null) {

    const dados = obterDadosProgresso();

    if (dados[chave] === undefined) {

        return valorPadrao;

    }

    return dados[chave];

}


/* ==========================================
   ATUALIZAR O PROGRESSO DE UMA CENA
========================================== */

function salvarEstadoCena(nomeCena, atualizacoes) {

    const cenas = lerProgresso("cenas", {});

    cenas[nomeCena] = {

        ...(cenas[nomeCena] || {}),

        ...atualizacoes

    };

    salvarProgresso("cenas", cenas);

}


/* ==========================================
   RECUPERAR O PROGRESSO DE UMA CENA
========================================== */

function lerEstadoCena(nomeCena) {

    const cenas = lerProgresso("cenas", {});

    return cenas[nomeCena] || {};

}


/* ==========================================
   REGISTRAR CENA VISITADA
========================================== */

function marcarCenaVisitada(nomeCena) {

    const cenasVisitadas = lerProgresso("cenasVisitadas", []);

    if (!cenasVisitadas.includes(nomeCena)) {

        cenasVisitadas.push(nomeCena);

        salvarProgresso("cenasVisitadas", cenasVisitadas);

    }

}


/* ==========================================
   VERIFICAR SE UMA CENA JÁ FOI VISITADA
========================================== */

function cenaFoiVisitada(nomeCena) {

    const cenasVisitadas = lerProgresso("cenasVisitadas", []);

    return cenasVisitadas.includes(nomeCena);

}
