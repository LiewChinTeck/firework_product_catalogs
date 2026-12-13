import { loadCatalogue } from "./data.js";
import { renderFilters, bindCategoryFilters, getFilteredProducts } from "./filters.js";
import { bindSearch } from "./search.js";
import { createProductCards, renderProducts, bindProductCards } from "./cards.js";
import { bindVideoViewer } from "./video.js";
import { shareProduct } from "./share.js";
import { bindLanterns } from "./lanterns.js";
import { bindScrollHeader } from "./scroll.js";
import { escapeHTML } from "./html.js";

const byId = id => document.getElementById(id);
const grid = byId("productGrid"), input = byId("searchInput"), filters = byId("categoryFilters");
const count = byId("productCount"), empty = byId("emptyState");
let products = [], activeCategory = "all";

const refreshLanterns = bindLanterns(grid);
const playVideo = bindVideoViewer(byId("videoViewer"), byId("productVideo"), byId("closeVideo"));

function refreshProducts() {
    renderProducts(grid, count, empty, getFilteredProducts(products, input.value, activeCategory));
    refreshLanterns();
}

bindProductCards(grid, order => {
    const product = products.find(item => item.order === order);
    if (product) playVideo(product);
}, id => {
    const product = products.find(item => item.id === id);
    if (product) shareProduct(product);
});

bindCategoryFilters(filters, category => {
    activeCategory = category;
    refreshProducts();
});

bindSearch(input, byId("clearSearch"), refreshProducts);
bindScrollHeader(document.querySelector(".search-section"), document.querySelector(".category-section"));

async function startCatalogue() {
    try {
        const data = await loadCatalogue();
        products = data.products;
        createProductCards(grid, products);
        renderFilters(filters, data.categories);
        refreshProducts();

        if (location.hash.startsWith("#product-")) {
            const card = document.getElementById(decodeURIComponent(location.hash.slice(1)));
            if (card) requestAnimationFrame(() => {
                const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
                card.focus({ preventScroll: true });
                card.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "center" });
            });
        }
    } catch (error) {
        console.error("Catalogue loading error:", error);
        count.textContent = "Loading error";
        empty.hidden = false;
        empty.innerHTML = `<div>✧</div><p>${escapeHTML(error.message)}</p><p>Please check your CSV folder and filenames.</p>`;
    }
}

startCatalogue();