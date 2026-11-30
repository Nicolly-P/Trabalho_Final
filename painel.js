
/* ==========================================
   SISTEMA DE PAINEL - SANTA GLÓRIA
========================================== */

let senha = "";

const chavePainel = "painelSantaGloriaDesbloqueado";


/* ==========================================
   VERIFICAR SE O PAINEL JÁ FOI DESTRANCADO
========================================== */

function painelDesbloqueado() {

    return lerProgresso(chavePainel, false) === true;

}


/* ==========================================
   SALVAR DESBLOQUEIO DO PAINEL
========================================== */

function salvarDesbloqueioPainel() {

    salvarProgresso(chavePainel, true);

}


/* ==========================================
   ABRIR PAINEL
========================================== */

function abrirPainel() {

    // SE JÁ ESTIVER DESTRANCADO, IR PARA OUTRA PÁGINA
    if (painelDesbloqueado()) {

        window.location.href = "porta.html";

        return;

    }

    // CASO AINDA ESTEJA TRANCADO, ABRIR TECLADO
    document.getElementById("quadroOverlay").style.display = "flex";

    mostrarObjetivo();

}


/* ==========================================
   FECHAR PAINEL
========================================== */

function fecharPainel() {

    const overlay = document.getElementById("quadroOverlay");

    if (overlay) {

        overlay.style.display = "none";

    }

    limpar();

}


/* ==========================================
   DIGITAR SENHA
========================================== */

function digitar(numero) {

    if (senha.length >= 6) return;

    senha += numero;

    document.getElementById("visor").value = senha;

    if (senha.length === 6) {

        const senhaDigitada = senha;

        setTimeout(() => {

            if (senhaDigitada === "162940") {

                // SALVAR O DESBLOQUEIO
                salvarDesbloqueioPainel();

                // MOSTRAR O SÍMBOLO DENTRO DO PAINEL
                const wrapper = document.querySelector(".quadro-grande-wrapper");

                if (wrapper) {

                    wrapper.classList.add("desbloqueado");

                }

                // LIMPAR A SENHA
                limpar();

            } else {

                alert("SENHA INCORRETA!");

                limpar();

            }

        }, 300);

    }

}


/* ==========================================
   LIMPAR SENHA
========================================== */

function limpar() {

    senha = "";

    const visor = document.getElementById("visor");

    if (visor) {

        visor.value = "";

    }

}


/* ==========================================
   VERIFICAR SE O PAPEL JÁ FOI RECOLHIDO
========================================== */

function papelJaFoiRecolhido() {

    const itens = obterItensSalvosInventario();

    return itens.some(item => item.id === "papel_ampli");

}


/* ==========================================
   ABRIR PAPEL E ADICIONAR AO INVENTÁRIO
========================================== */

function abrirPapel() {

    const overlay = document.getElementById("papelOverlay");

    // VERIFICAR SE O PAPEL JÁ ESTÁ NO INVENTÁRIO
    if (!papelJaFoiRecolhido()) {

        // ADICIONAR A ANOTAÇÃO AO INVENTÁRIO
        adicionarItemInventario({

            id: "papel_ampli",

            nome: "Anotação",

            imagem: "../assets/imagens/papel_ampli.png",

            descricao: "Uma anotação encontrada próxima à planta. Talvez contenha informações importantes."

        });

        // ESCONDER O PAPEL DO CENÁRIO
        const botaoPapel = document.querySelector(".papel-botao");

        if (botaoPapel) {

            botaoPapel.style.display = "none";

        }

    }

    // ABRIR A IMAGEM AMPLIADA
    if (overlay) {

        overlay.style.display = "flex";

    }

}


/* ==========================================
   FECHAR PAPEL
========================================== */

function fecharPapel() {

    const overlay = document.getElementById("papelOverlay");

    if (overlay) {

        overlay.style.display = "none";

    }

}


/* ==========================================
   RESTAURAR ESTADO DO PAPEL
========================================== */

function restaurarPapel() {

    const botaoPapel = document.querySelector(".papel-botao");

    // SE JÁ FOI RECOLHIDO, NÃO MOSTRAR NOVAMENTE NO CENÁRIO
    if (botaoPapel && papelJaFoiRecolhido()) {

        botaoPapel.style.display = "none";

    }

}


/* ==========================================
   RESTAURAR ESTADO DO PAINEL
========================================== */

function restaurarPainel() {

    // GARANTIR QUE OS PAINÉIS COMECEM FECHADOS
    const quadroOverlay = document.getElementById("quadroOverlay");

    const papelOverlay = document.getElementById("papelOverlay");

    if (quadroOverlay) {

        quadroOverlay.style.display = "none";

    }

    if (papelOverlay) {

        papelOverlay.style.display = "none";

    }

    // LIMPAR QUALQUER SENHA PARCIAL
    limpar();

    // RESTAURAR O SÍMBOLO SE JÁ FOI DESTRANCADO
    if (painelDesbloqueado()) {

        const wrapper = document.querySelector(".quadro-grande-wrapper");

        if (wrapper) {

            wrapper.classList.add("desbloqueado");

        }

    }

    // RESTAURAR O ESTADO DO PAPEL
    restaurarPapel();

}


/* ==========================================
   FECHAR COM ESC
========================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        fecharPainel();

        fecharPapel();

    }

});


/* ==========================================
   INICIALIZAÇÃO
========================================== */

window.addEventListener("load", restaurarPainel);
