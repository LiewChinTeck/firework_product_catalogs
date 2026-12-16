const toast = document.createElement("div");
toast.className = "video-toast";
toast.setAttribute("role", "status");
document.body.append(toast);
let toastTimer;

function showToast(text) {
    clearTimeout(toastTimer);
    const message = document.createElement("span");
    message.textContent = text;
    toast.replaceChildren(message);
    toastTimer = setTimeout(() => toast.replaceChildren(), 2200);
}

export async function shareProduct(product) {
    const url = new URL(`/share/${encodeURIComponent(product.id)}`, location.origin).href;
    if (typeof navigator.share === "function") {
        try {
            await navigator.share({ title: product.name, url });
            return;
        } catch (error) {
            if (error.name === "AbortError") return;
            console.error("Share failed:", error);
        }
    }

    try {
        await navigator.clipboard.writeText(url);
        showToast("Product copied!");
    } catch (error) {
        console.error("Copy failed:", error);
        showToast("Failed to copy link.");
    }
}