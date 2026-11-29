import { getProductVideo } from "./media.js";

export function bindVideoViewer(viewer, video, closeButton) {
    let historyOpen = false;
    function resetVideo() {
        video.pause();
        video.removeAttribute("src");
        video.load();
    }
    function closeProductVideo(fromBackButton = false) {
        if (!viewer.classList.contains("open")) return;
        viewer.classList.remove("open");
        viewer.setAttribute("aria-hidden", "true");
        resetVideo();
        document.body.classList.remove("video-open");
        if (historyOpen && !fromBackButton) history.back();
        historyOpen = false;
        const toast = document.createElement("div");
        toast.className = "video-toast";
        toast.setAttribute("role", "status");
        document.body.append(toast);
        let toastTimer;

        video.addEventListener("error", () => {
            if (!viewer.classList.contains("open") || !video.error || video.error.code === 1) return;
            closeProductVideo();

            clearTimeout(toastTimer);
            const message = document.createElement("span");
            message.textContent = "Video not found";
            toast.replaceChildren(message);
            toastTimer = setTimeout(() => toast.replaceChildren(), 2200);
        });
    }
    closeButton.addEventListener("click", () => closeProductVideo());
    window.addEventListener("popstate", () => closeProductVideo(true));
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeProductVideo();
    });
    return function openProductVideo(product) {
        resetVideo();
        video.src = getProductVideo(product);
        viewer.classList.add("open");
        viewer.setAttribute("aria-hidden", "false");
        document.body.classList.add("video-open");
        if (!historyOpen) {
            history.pushState({ productVideo: true }, "", window.location.href);
            historyOpen = true;
        }
        video.play().catch(error => console.log("Video autoplay blocked:", error));
    };
}
