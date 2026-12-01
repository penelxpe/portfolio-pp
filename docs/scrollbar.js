const scrollbar = document.createElement('div');
scrollbar.className = 'custom-scrollbar';
scrollbar.setAttribute('aria-hidden', 'true');

const thumb = document.createElement('div');
thumb.className = 'custom-scrollbar__thumb';
scrollbar.append(thumb);
document.body.append(scrollbar);

let dragStartY = 0;
let dragStartScroll = 0;
let isDragging = false;
let thumbTravel = 0;

function updateScrollbar() {
    const root = document.documentElement;
    const maxScroll = root.scrollHeight - root.clientHeight;
    const thumbHeight = Math.min(
        window.innerHeight,
        Math.max(24, window.innerHeight * root.clientHeight / root.scrollHeight)
    );

    thumbTravel = window.innerHeight - thumbHeight;
    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translateY(${maxScroll > 0 ? root.scrollTop / maxScroll * thumbTravel : 0}px)`;
    scrollbar.hidden = maxScroll <= 0;
}

scrollbar.addEventListener('pointerdown', (event) => {
    event.preventDefault();

    if (event.target === thumb) {
        isDragging = true;
        dragStartY = event.clientY;
        dragStartScroll = document.documentElement.scrollTop;
    } else {
        const root = document.documentElement;
        const maxScroll = root.scrollHeight - root.clientHeight;
        window.scrollTo(0, event.clientY / window.innerHeight * maxScroll);
    }

    scrollbar.setPointerCapture(event.pointerId);
});

scrollbar.addEventListener('pointermove', (event) => {
    if (!isDragging || thumbTravel <= 0) {
        return;
    }

    const root = document.documentElement;
    const maxScroll = root.scrollHeight - root.clientHeight;
    window.scrollTo(0, dragStartScroll + (event.clientY - dragStartY) / thumbTravel * maxScroll);
});

scrollbar.addEventListener('pointerup', () => {
    isDragging = false;
});

window.addEventListener('scroll', updateScrollbar, { passive: true });
window.addEventListener('resize', updateScrollbar);
new ResizeObserver(updateScrollbar).observe(document.documentElement);
new ResizeObserver(updateScrollbar).observe(document.body);
updateScrollbar();
