
/* =====================================
   SISTEMA DE CARTA 3D
   SANTA GLÓRIA
===================================== */

/* =====================================
   ELEMENTOS HTML
===================================== */

const interfaceCarta = document.getElementById("interfaceCarta");

const closedEnvelope = document.getElementById("closedEnvelope");

const openCard = document.getElementById("openCard");

const letterWrapper = document.getElementById("letterWrapper");

const photoWrapper = document.getElementById("photoWrapper");

const photoInner = document.getElementById("photoInner");

/* =====================================
   ESTADOS DA CARTA
===================================== */

let isOpened = false;
let isOpening = false;

let cardRotX = 0;
let cardRotY = 0;

let isCardZoomed = false;

let isDraggingCard = false;
let hasMovedCard = false;

let cardStartX = 0;
let cardStartY = 0;

/* =====================================
   ESTADOS DA FOTOGRAFIA
===================================== */

let photoRotX = 0;
let photoRotY = 0;

let isDraggingPhoto = false;
let hasMovedPhoto = false;

let photoStartX = 0;
let photoStartY = 0;

let isPhotoZoomed = false;

let photoEventsEnabled = false;

/* =====================================
   ABRIR A INTERFACE PELO INVENTÁRIO
===================================== */

function abrirCartaInventario() {

    if (!interfaceCarta) return;

    interfaceCarta.style.display = "flex";

}

/* =====================================
   FECHAR A INTERFACE DA CARTA
===================================== */

function fecharCartaInventario() {

    if (!interfaceCarta) return;

    interfaceCarta.style.display = "none";

}

/* =====================================
   ABRIR O ENVELOPE
===================================== */

function abrirCarta() {

    if (isOpened || isOpening) return;

    isOpening = true;

    closedEnvelope.classList.add("zooming");

    setTimeout(() => {

        closedEnvelope.classList.remove("zooming");

        closedEnvelope.classList.add("opened");

        openCard.classList.add("visible");

        letterWrapper.classList.add("opened-state");

        isOpened = true;

        isOpening = false;

        setTimeout(() => {

            photoWrapper.classList.add("emerged");

            enablePhoto3D();

        }, 420);

    }, 380);

}

/* =====================================
   CLIQUE NO ENVELOPE
===================================== */

closedEnvelope.addEventListener("click", abrirCarta);

/* =====================================
   ATUALIZAR ROTAÇÃO E ZOOM DA CARTA
===================================== */

function updateCardTransform() {

    const scale = isCardZoomed ? 1.65 : 1;

    const zPos = isCardZoomed ? 130 : 0;

    letterWrapper.style.transform =
        `translate3d(0px, 0px, ${zPos}px) scale(${scale})`;

    openCard.style.transform =
        `rotateX(${cardRotX}deg) rotateY(${cardRotY}deg)`;

}

/* =====================================
   APROXIMAR OU AFASTAR A CARTA
===================================== */

function toggleCardZoom() {

    isCardZoomed = !isCardZoomed;

    letterWrapper.classList.toggle("zoomed", isCardZoomed);

    updateCardTransform();

}

/* =====================================
   MOVIMENTAÇÃO 3D DA CARTA
===================================== */

letterWrapper.addEventListener("pointerdown", (event) => {

    if (!isOpened) return;

    if (event.target.closest(".photo-wrapper")) return;

    isDraggingCard = true;

    hasMovedCard = false;

    letterWrapper.classList.add("dragging");

    cardStartX = event.clientX;

    cardStartY = event.clientY;

    letterWrapper.setPointerCapture(event.pointerId);

});

letterWrapper.addEventListener("pointermove", (event) => {

    if (!isDraggingCard) return;

    const deltaX = event.clientX - cardStartX;

    const deltaY = event.clientY - cardStartY;

    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {

        hasMovedCard = true;

    }

    cardRotY += deltaX * 0.65;

    cardRotX -= deltaY * 0.35;

    cardRotX = Math.max(-45, Math.min(45, cardRotX));

    updateCardTransform();

    cardStartX = event.clientX;

    cardStartY = event.clientY;

});

function stopCardDrag() {

    if (!isDraggingCard) return;

    isDraggingCard = false;

    letterWrapper.classList.remove("dragging");

    if (!hasMovedCard) {

        toggleCardZoom();

    }

}

letterWrapper.addEventListener("pointerup", stopCardDrag);

letterWrapper.addEventListener("pointercancel", stopCardDrag);

/* =====================================
   ATIVAR INTERAÇÃO DA FOTOGRAFIA
===================================== */

function enablePhoto3D() {

    // EVITA ADICIONAR OS EVENTOS MAIS DE UMA VEZ
    if (photoEventsEnabled) return;

    photoEventsEnabled = true;

    /* ---------------------------------
       INICIAR MOVIMENTO DA FOTOGRAFIA
    --------------------------------- */

    photoWrapper.addEventListener("pointerdown", (event) => {

        event.stopPropagation();

        isDraggingPhoto = true;

        hasMovedPhoto = false;

        photoWrapper.classList.add("dragging");

        photoStartX = event.clientX;

        photoStartY = event.clientY;

        photoWrapper.setPointerCapture(event.pointerId);

    });

    /* ---------------------------------
       GIRAR A FOTOGRAFIA
    --------------------------------- */

    photoWrapper.addEventListener("pointermove", (event) => {

        if (!isDraggingPhoto) return;

        event.stopPropagation();

        const deltaX = event.clientX - photoStartX;

        const deltaY = event.clientY - photoStartY;

        if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {

            hasMovedPhoto = true;

        }

        photoRotY += deltaX * 0.65;

        photoRotX -= deltaY * 0.45;

        photoRotX = Math.max(-55, Math.min(55, photoRotX));

        photoInner.style.transform =
            `rotateX(${photoRotX}deg) rotateY(${photoRotY}deg)`;

        photoStartX = event.clientX;

        photoStartY = event.clientY;

    });

    /* ---------------------------------
       PARAR MOVIMENTO DA FOTOGRAFIA
    --------------------------------- */

    function stopPhotoDrag(event) {

        if (!isDraggingPhoto) return;

        event.stopPropagation();

        isDraggingPhoto = false;

        photoWrapper.classList.remove("dragging");

        // SE NÃO ARRASTOU, ALTERNAR O ZOOM
        if (!hasMovedPhoto) {

            isPhotoZoomed = !isPhotoZoomed;

            photoWrapper.classList.toggle(
                "zoomed",
                isPhotoZoomed
            );

        }

    }

    photoWrapper.addEventListener("pointerup", stopPhotoDrag);

    photoWrapper.addEventListener("pointercancel", stopPhotoDrag);

}

/* =====================================
   FECHAR COM ESC
===================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        fecharCartaInventario();

    }

});