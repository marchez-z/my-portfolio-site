// ============================================
// LIVING SURFACE
// A landscape of dots in perspective, rolling slowly behind the hero.
// It starts flat and rises; it only runs while it is on screen.
// ============================================
{
    const canvas = document.getElementById('surface');
    const text = document.querySelector('.hero-text');
    const ctx = canvas.getContext('2d');
    const RISE_S = 2.2;     // seconds to go from flat to full waves
    const PHONE = 800;      // same breakpoint as the CSS
    const PHONE_BAND = 360; // height of the surface below the text on phones

    // Troughs are moss, crests are lime
    const styles = getComputedStyle(document.documentElement);
    const toRgb = name => {
        const hex = styles.getPropertyValue(name).trim();
        return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    };
    const low = toRgb('--moss');
    const high = toRgb('--lime');
    const TONES = Array.from({ length: 9 }, (_, i) =>
        `rgb(${low.map((channel, k) => Math.round(channel + (high[k] - channel) * i / 8)).join(' ')})`);

    let width, height, fadeFrom;
    let time = 0;
    let lastFrame = 0;
    let onScreen = false;
    let frame;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    function measure() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        fadeFrom = text.getBoundingClientRect().right;
    }

    function paint() {
        const phone = width <= PHONE;
        const rows = phone ? 30 : 46;
        const columns = phone ? 34 : 90;
        const horizon = phone ? height - PHONE_BAND : height * 0.26;
        const depth = height - horizon;
        const rise = 1 - (1 - Math.min(1, time / RISE_S)) ** 3;

        ctx.clearRect(0, 0, width, height);
        for (let row = 0; row < rows; row++) {
            const near = row / (rows - 1); // 0 = horizon, 1 = closest
            const distance = 1 / (0.16 + 0.84 * near);

            for (let column = 0; column <= columns; column++) {
                const across = (column / columns - 0.5) * 1.5;
                const x = width * (phone ? 0.5 : 0.62) + across * width * (0.75 + 0.6 * near);
                if (x < -5 || x > width + 5) continue;

                // On wide screens the dots fade out before they reach the text
                const fade = phone ? 1 : clamp((x - fadeFrom + 40) / (width * 0.16), 0, 1);
                if (!fade) continue;

                const u = across * (1 + distance * 0.55) * 3;
                const v = distance * 1.7 + time * 0.35;
                const wave = rise * 0.5 * (Math.sin(u * 1.1 + v) + Math.sin(u * 0.55 - v * 1.3 + time * 0.2));
                const y = horizon + depth * (0.12 + 0.95 * near ** 1.35) - wave * depth * (0.07 + 0.12 * near);
                if (y > height + 5) continue;

                ctx.globalAlpha = clamp(0.35 + 0.6 * near + wave * 0.3, 0.12, 1) * fade;
                ctx.fillStyle = TONES[Math.round(clamp(0.5 + wave * 0.75, 0, 1) * 8)];
                ctx.beginPath();
                ctx.arc(x, y, (0.7 + 1.5 * near) * (1 + wave * 0.3), 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function loop(now) {
        time += Math.min(now - lastFrame, 50) / 1000;
        lastFrame = now;
        paint();
        if (onScreen) frame = requestAnimationFrame(loop);
    }

    new ResizeObserver(() => {
        measure();
        paint();
    }).observe(canvas);

    new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        cancelAnimationFrame(frame);
        if (onScreen) frame = requestAnimationFrame(loop);
    }).observe(canvas);
}
