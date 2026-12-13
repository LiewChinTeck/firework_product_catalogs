import { loadCSV } from "./csv.js";

const byOrder = (a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0);

export async function loadCatalogue() {
    const [rows, categories, collections, productCategories, productCollections] = await Promise.all([
        "products.csv", "categories.csv", "collections.csv", "product-category.csv", "product-collection.csv"
    ].map(loadCSV));

    const products = rows.filter(row => row.status?.toLowerCase() === "active")
        .sort((a, b) => Number(a.order) - Number(b.order));

    for (const product of products) {
        product.categoryIds = productCategories.filter(row => row.product_id === product.id).map(row => row.category_id);
        product.collectionIds = productCollections.filter(row => row.product_id === product.id).sort(byOrder).map(row => row.collection_id);
    }
    return { products, categories: categories.sort(byOrder), collections: collections.sort(byOrder) };
}