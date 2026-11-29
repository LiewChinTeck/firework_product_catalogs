export function bindLanterns(grid) {
    let lanterns = [], lastY = window.scrollY, lastTime = performance.now();
    let scrollVelocity = 0, smoothVelocity = 0;
    function refreshCardLanterns() {
        lanterns = Array.from(grid.querySelectorAll(".card-lantern"), element => ({
            element, angle: 0, velocity: 0,
            sensitivity: 0.75 + Math.random() * 0.7,
            spring: 0.035 + Math.random() * 0.012,
            damping: 0.88 + Math.random() * 0.035,
            maxAngle: 22 + Math.random() * 10
        }));
    }
    window.addEventListener("scroll", () => {
        const y = window.scrollY;
        scrollVelocity = Math.max(-35, Math.min(35, scrollVelocity + (y - lastY) * 0.8));
        lastY = y;
    }, { passive: true });
    function animateCardLanterns(time) {
        const dt = Math.min((time - lastTime) / 16.67, 2);
        lastTime = time;
        smoothVelocity += (scrollVelocity - smoothVelocity) * 0.25;
        scrollVelocity *= 0.90;
        for (const lantern of lanterns) {
            lantern.velocity += smoothVelocity * lantern.sensitivity * 0.10 * dt;
            lantern.velocity -= lantern.angle * lantern.spring * dt;
            lantern.velocity *= Math.pow(lantern.damping, dt);
            lantern.angle = Math.max(-lantern.maxAngle, Math.min(lantern.maxAngle, lantern.angle + lantern.velocity * dt));
            lantern.element.style.transform = `rotate(${lantern.angle}deg)`;
        }
        requestAnimationFrame(animateCardLanterns);
    }
    refreshCardLanterns();
    requestAnimationFrame(animateCardLanterns);
    return refreshCardLanterns;
}
