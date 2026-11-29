export function bindSearch(input, clear, onChange) {
    const hints = ["Search by product name...", "Try product code...", "Search by product ID..."];
    let index = 0;
    setInterval(() => {
        if (document.activeElement !== input && !input.value) {
            index = (index + 1) % hints.length;
            input.placeholder = hints[index];
        }
    }, 2500);
    input.addEventListener("input", () => {
        clear.hidden = !input.value;
        onChange();
    });
    clear.addEventListener("click", () => {
        input.value = "";
        clear.hidden = true;
        input.focus();
        onChange();
    });
}
