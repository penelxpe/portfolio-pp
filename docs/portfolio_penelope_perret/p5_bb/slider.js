document.querySelectorAll(".gallery-slider").forEach((slider) => {
    const track = slider.querySelector(".gallery-slider__track");
    const slides = track.querySelectorAll("img");
    const previousButton = slider.querySelector(".gallery-slider__previous");
    const nextButton = slider.querySelector(".gallery-slider__next");

    if (slides.length === 0) {
        return;
    }

    let activeIndex = 0;

    function updateButtons() {
        activeIndex = Math.round(track.scrollLeft / track.clientWidth);
        previousButton.disabled = activeIndex === 0;
        nextButton.disabled = activeIndex === slides.length - 1;
    }

    function goToSlide(index) {
        const targetIndex = Math.max(0, Math.min(index, slides.length - 1));
        track.scrollTo({
            left: targetIndex * track.clientWidth,
            behavior: "smooth",
        });
    }

    previousButton.addEventListener("click", () => goToSlide(activeIndex - 1));
    nextButton.addEventListener("click", () => goToSlide(activeIndex + 1));
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    updateButtons();
});
