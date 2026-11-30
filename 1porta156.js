
const porta156 = document.getElementById("porta156");
const transicaoCena = document.getElementById("transicaoCena");
const somPorta = document.getElementById("somPorta");
const somPassos = document.getElementById("somPassos");

let transicaoIniciada = false;

// VERIFICA SE A PORTA 156 FOI LIBERADA
function porta156EstaLiberada() {
    const estadoCorredor = lerEstadoCena("corredor2_1");

    return estadoCorredor.jumpscareCassandraAconteceu === true;
}

// REPRODUZ UM ÁUDIO E AGUARDA TERMINAR
function reproduzirAudio(audio) {
    return new Promise((resolve) => {
        if (!audio) {
            resolve();
            return;
        }

        audio.currentTime = 0;

        let finalizado = false;

        function finalizarAudio() {
            if (finalizado) return;

            finalizado = true;

            audio.removeEventListener("ended", finalizarAudio);
            audio.removeEventListener("error", finalizarAudio);

            resolve();
        }

        audio.addEventListener("ended", finalizarAudio);
        audio.addEventListener("error", finalizarAudio);

        audio.play().catch((erro) => {
            console.error("Erro ao reproduzir áudio:", erro);
            finalizarAudio();
        });
    });
}

// ENTRA NO QUARTO 156
async function entrarNoQuarto156() {

    // BLOQUEIA A PORTA CASO O JUMPSCARE AINDA NÃO TENHA ACONTECIDO
    if (!porta156EstaLiberada()) {
        console.log("A porta 156 ainda está bloqueada.");
        return;
    }

    if (transicaoIniciada) return;

    transicaoIniciada = true;

    porta156.style.pointerEvents = "none";

    // INICIA A TRANSIÇÃO
    transicaoCena.classList.add("ativa");

    await new Promise(resolve => setTimeout(resolve, 1300));

    // REPRODUZ OS SONS NA ORDEM
    await reproduzirAudio(somPorta);
    await reproduzirAudio(somPassos);

    // VAI PARA O QUARTO
    window.location.href = "quarto156.html";
}

 /* =====================================
           VOLTAR AO CORREDOR
        ===================================== */

        function voltarCorredor() {

            marcarCenaVisitada("corredor1");

            window.location.href = "corredor1.html";

        }

// CLIQUE NA PORTA
if (porta156) {
    porta156.addEventListener("click", entrarNoQuarto156);
}
