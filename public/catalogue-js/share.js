export async function shareProduct(product) {
    const url = `https://fireworkproductcatalogs.vercel.app/share/${encodeURIComponent(product.id)}`;
    try {
        if (navigator.share) {
            await navigator.share({ title: product.name, text: `${product.name} - ${product.code}`, url });
        } else {
            await navigator.clipboard.writeText(url);
            alert("Product link copied!");
        }
    } catch (error) {
        if (error.name !== "AbortError") console.error("Sharing failed:", error);
    }
}
