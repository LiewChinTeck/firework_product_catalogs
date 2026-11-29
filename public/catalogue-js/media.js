export const MEDIA_PATH = "2026/media/";

function getProductFilename(product) {
    return `${String(product.id).padStart(3, "0")}_${encodeURIComponent(product.code)}`;
}

export const getProductImage = product => `${MEDIA_PATH}fireworks/images/${getProductFilename(product)}.jpg`;
export const getProductVideo = product => `${MEDIA_PATH}fireworks/videos/${getProductFilename(product)}.mp4`;