// ============================================
// HERO BALL
// A basketball made of data points, spinning slowly.
// Uses motionOn() from script.js: when animations are off it stands still.
// ============================================
{
    const canvas = document.getElementById('ball');
    const ctx = canvas.getContext('2d');
    const styles = getComputedStyle(canvas);
    const skinColor = styles.getPropertyValue('--orange');
    const seamColor = styles.getPropertyValue('--white');

    const DOTS = 4200;
    const TILT = 0.42;
    const INTRO_MS = 1400;

    // The curved seam on each side: x as a function of height y
    const seamCurve = y => 0.45 + 0.35 * y * y;

    const seams = [];
    for (let a = 0; a < Math.PI * 2; a += 0.028) {
        seams.push([0, Math.cos(a), Math.sin(a)], [Math.cos(a), 0, Math.sin(a)]);
    }
    for (let y = -0.8; y <= 0.8; y += 0.022) {
        const x = seamCurve(y);
        const z = Math.sqrt(Math.max(0, 1 - x * x - y * y));
        for (const side of [-1, 1]) seams.push([side * x, y, z], [side * x, y, -z]);
    }

    // Evenly spread points (Fibonacci sphere), leaving a gap along the seams
    const skin = [];
    for (let i = 0; i < DOTS; i++) {
        const y = 1 - 2 * (i + 0.5) / DOTS;
        const r = Math.sqrt(1 - y * y);
        const x = r * Math.cos(i * 2.399963);
        const z = r * Math.sin(i * 2.399963);
        const gap = Math.min(Math.abs(x), Math.abs(y), Math.abs(Math.abs(x) - seamCurve(y)));
        if (gap > 0.035) skin.push([x, y, z]);
    }

    let size = 0;
    let lean = 0;       // follows the pointer
    let leanTarget = 0;
    let spin = 0.5;
    let intro = 0;      // 0 = dots scattered, 1 = ball assembled
    let lastTime = 0;
    let onScreen = true;
    let frame;

    function drawDots(points, color, dotSize, spread) {
        const sinS = Math.sin(spin + lean), cosS = Math.cos(spin + lean);
        const sinT = Math.sin(TILT), cosT = Math.cos(TILT);
        const radius = size * 0.49;

        ctx.fillStyle = color;
        ctx.beginPath();
        points.forEach(([px, py, pz], i) => {
            const x1 = px * cosS + pz * sinS;
            const z = pz * cosS - px * sinS;
            const x = x1 * cosT - py * sinT;
            const y = x1 * sinT + py * cosT;
            if (z < 0) return; // far side

            // Light from the upper left; dots shrink into the shadow
            const light = Math.max(0, -0.45 * x - 0.5 * y + 0.74 * z);
            const r = size * dotSize * (0.3 + 0.7 * light);
            const push = 1 + spread * (0.3 + (i * 0.618) % 1);
            const cx = size / 2 + x * radius * push;
            const cy = size / 2 + y * radius * push;
            ctx.moveTo(cx + r, cy);
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
        });
        ctx.fill();
    }

    function draw(time) {
        const moving = motionOn();
        if (moving) {
            const step = Math.min(time - lastTime, 50);
            spin += step * 0.00022;
            intro = Math.min(1, intro + step / INTRO_MS);
            lean += (leanTarget - lean) * 0.06;
        } else {
            intro = 1;
        }
        lastTime = time;

        const spread = (1 - intro) ** 3;
        ctx.clearRect(0, 0, size, size);
        drawDots(skin, skinColor, 0.0098, spread);
        drawDots(seams, seamColor, 0.0062, spread);
        if (moving && onScreen) frame = requestAnimationFrame(draw);
    }

    function restart() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
    }

    document.addEventListener('motionchange', restart);

    new ResizeObserver(() => {
        const ratio = Math.min(devicePixelRatio, 2);
        size = canvas.clientWidth;
        canvas.width = canvas.height = size * ratio;
        ctx.scale(ratio, ratio);
        restart();
    }).observe(canvas);

    // Stop drawing while the ball is off screen
    new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) restart();
    }).observe(canvas);

    document.getElementById('top').addEventListener('pointermove', event => {
        leanTarget = (event.clientX / innerWidth - 0.5) * 1.2;
    });
}
