export const MEDIA_PATH = "2026/media/";

const getProductFilename = product => encodeURIComponent(product.code.trim());

export const getProductImage = product => `${MEDIA_PATH}fireworks/images/${getProductFilename(product)}.jpg`;
export const getProductVideo = product => `${MEDIA_PATH}fireworks/videos/${getProductFilename(product)}.mp4`;