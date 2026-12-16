import { escapeHTML } from "./html.js";
import { getProductImage, MEDIA_PATH } from "./media.js";

function productCard(product, index) {
    const id = escapeHTML(product.id), order = escapeHTML(product.order), name = escapeHTML(product.name);
    return `<button id="product-${id}" class="product-card" type="button" data-product-order="${order}" aria-label="Play ${name}">
        <span class="card-lantern" data-share-product="${id}" title="Share product"><img src="${MEDIA_PATH}lantern.svg" alt=""></span>
        <div class="product-image-wrapper">
            <span class="product-id">${index + 1}</span>
            <img class="product-image" src="${escapeHTML(getProductImage(product))}" alt="${name}" loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
            <div class="image-placeholder">Not Available</div>
            <span class="play-icon">▶</span>
        </div>
        <div class="product-info">
            <div class="product-code">
                <span>${escapeHTML(product.code)}</span>
                ${product.inch_shot ? `<span class="product-inch-shot">${escapeHTML(product.inch_shot)}</span>` : ""}
            </div>
            <div class="product-name">${name}</div>
            <div class="product-eng-name" title="${escapeHTML(product.eng_name)}">${escapeHTML(product.eng_name)}</div>
            <div class="product-footer">
                <div class="card-fireworks"><img src="${MEDIA_PATH}fireworks.gif" class="fw" alt=""></div>
                ${product.content?.trim() ? `<span class="product-content">${escapeHTML(product.content)}</span>` : ""}
            </div>
        </div>
    </button>`;
}

export function createProductCards(grid, products) {
    grid.innerHTML = products.map(productCard).join("");
}

export function renderProducts(grid, count, empty, products) {
    count.classList.remove("count-pop");
    void count.offsetWidth;
    count.textContent = `${products.length} Products`;
    count.classList.add("count-pop");
    empty.hidden = products.length !== 0;
    const visibleOrders = new Set(products.map(product => product.order));
    for (const card of grid.children) card.hidden = !visibleOrders.has(card.dataset.productOrder);
}

export function bindProductCards(grid, onPlay, onShare) {
    grid.addEventListener("click", event => {
        const lantern = event.target.closest(".card-lantern");
        if (lantern) {
            event.preventDefault();
            event.stopPropagation();
            onShare(lantern.dataset.shareProduct);
            return;
        }
        const card = event.target.closest("[data-product-order]");
        if (card) onPlay(card.dataset.productOrder);
    });
}