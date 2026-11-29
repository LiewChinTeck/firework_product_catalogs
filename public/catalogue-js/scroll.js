export function bindScrollHeader(searchSection, categorySection) {
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
        const y = window.scrollY, difference = y - lastY;
        if (Math.abs(difference) < 8) return;
        if (difference > 0 && y > 100) {
            searchSection.classList.add("search-hidden");
            categorySection.classList.remove("search-visible");
        } else if (difference < 0) {
            searchSection.classList.remove("search-hidden");
            categorySection.classList.add("search-visible");
        }
        categorySection.classList.toggle("sticky-active", y > 10);
        lastY = y;
    }, { passive: true });
}
