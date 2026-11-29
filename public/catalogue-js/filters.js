import { escapeHTML } from "./html.js";

export function renderFilters(container, categories) {
    container.innerHTML = '<button class="category-btn active" data-category="all">All Products</button>' +
        categories.map(category => `<button class="category-btn" data-category="${escapeHTML(category.id)}">${escapeHTML(category.name)}</button>`).join("");
}

export function bindCategoryFilters(container, onChange) {
    container.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");
        if (!button) return;
        container.querySelectorAll(".category-btn").forEach(item => item.classList.toggle("active", item === button));
        button.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        onChange(button.dataset.category);
    });
}

export function getFilteredProducts(products, search, category) {
    const keyword = search.trim().toLowerCase();
    return products.filter(product =>
        (category === "all" || product.categoryIds.includes(category)) &&
        ["id", "name", "eng_name", "code", "desc"].some(key => String(product[key] || "").toLowerCase().includes(keyword))
    ).sort((a, b) => Number(b.id) - Number(a.id));
}
