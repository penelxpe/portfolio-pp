const PreviousBtn = document.querySelector(".Previous");
const NextBtn = document.querySelector(".Next");
const carousel = document.querySelector(".carousel");
const cards = carousel.querySelectorAll(".card");
let slideIndex = 0;

NextBtn.addEventListener("click", NextSlide);
PreviousBtn.addEventListener("click", PrevSlide);

function updateCarousel() {
    const firstCard = cards[0];
    if (!firstCard) {
        return;
    }

    const gap = Number.parseFloat(getComputedStyle(carousel).gap) || 0;
    const slideDistance = firstCard.getBoundingClientRect().width + gap;
    carousel.style.setProperty("--slide-offset", `${-slideIndex * slideDistance}px`);
}

function NextSlide() {
    if (slideIndex < cards.length - 1) {
        slideIndex += 1;
    }
    updateCarousel();
}

function PrevSlide() {
    if (slideIndex > 0) {
        slideIndex -= 1;
    }
    updateCarousel();
}

window.addEventListener("resize", updateCarousel);
updateCarousel();