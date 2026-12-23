// ============================================
// THE MACHINE
// A computer assembles itself, switches on, and a small convolutional
// network rises from its graphics card. The network is real: 3x3 filters
// scan a 9x9 picture down to a single value (9 > 7 > 5 > 3 > 1).
// ============================================
{
    const canvas = document.getElementById('machine');
    const ctx = canvas.getContext('2d');
    const button = document.getElementById('machineToggle');
    const status = document.getElementById('machineStatus');

    const NIGHT = [13, 11, 18];
    const PLUM = [54, 42, 86];
    const BOARD = [82, 56, 148];
    const LAVENDER = [128, 104, 182];
    const SILVER = [236, 231, 245];
    const GLOW = [196, 156, 255];

    const PHONE = 800;        // same breakpoint as the CSS
    const PHONE_BAND = 440;   // height of the drawing below the text on phones
    const FIRST = 0.5;        // seconds before the first part arrives
    const EVERY = 0.58;       // seconds between parts
    const FLIGHT = 0.95;      // seconds a part takes to land

    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const easeOut = v => 1 - (1 - clamp(v)) ** 3;
    const easeInOut = v => { v = clamp(v); return v < 0.5 ? 4 * v ** 3 : 1 - (2 - 2 * v) ** 3 / 2; };
    const mix = (a, b, t) => a.map((c, i) => c + (b[i] - c) * t);
    const rgb = (c, alpha = 1) => `rgb(${c.map(Math.round).join(' ')} / ${alpha})`;

    // ---------- projection ----------
    let width, height, unit, originX, originY;

    function measure() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.lineJoin = 'round';

        const phone = width <= PHONE;
        const areaHeight = phone ? PHONE_BAND : height - 130;
        const areaWidth = phone ? width - 24 : Math.min(width * 0.45, 620);
        unit = Math.min(areaWidth / 19, areaHeight / 25.8);
        const middle = phone ? width / 2 : Math.min(width - 24, width / 2 + 640) - areaWidth / 2;
        originX = middle - unit * 2.51;
        originY = (phone ? height - PHONE_BAND : 80) + (areaHeight - 25.8 * unit) / 2 + 18.2 * unit;
    }

    const project = (x, y, z) => [originX + (x - y) * 0.866 * unit, originY + (x + y) * 0.5 * unit - z * unit];

    function shape(points, fill, stroke, lineWidth = 1) {
        ctx.beginPath();
        points.forEach((p, i) => (i ? ctx.lineTo(...project(...p)) : ctx.moveTo(...project(...p))));
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
    }

    function line(points, color, lineWidth = 0.07) {
        ctx.beginPath();
        points.forEach((p, i) => (i ? ctx.lineTo(...project(...p)) : ctx.moveTo(...project(...p))));
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(1, unit * lineWidth);
        ctx.stroke();
    }

    // Light comes from the left, where the case is open
    function box(x, y, z, w, d, h, color) {
        const X = x + w, Y = y + d, Z = z + h;
        const edge = rgb(mix(color, NIGHT, 0.75), 0.6);
        shape([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], rgb(mix(color, NIGHT, 0.14)), edge);
        shape([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]], rgb(mix(color, NIGHT, 0.55)), edge);
        shape([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], rgb(color), edge);
    }

    // Upright fan; side: true when it faces right instead of left
    function fan(x, y, z, radius, angle, body, blades, side = false) {
        const at = (r, a) => (side
            ? [x, y - r * Math.cos(a), z + r * Math.sin(a)]
            : [x + r * Math.cos(a), y, z + r * Math.sin(a)]);
        const ring = r => Array.from({ length: 32 }, (_, i) => at(r, i * Math.PI / 16));
        shape(ring(radius), body && rgb(body), rgb(lit(blades, GLOW)), Math.max(1, unit * 0.08));
        for (let i = 0; i < 7; i++) {
            const a = angle + i * Math.PI * 2 / 7;
            shape([at(radius * 0.2, a), at(radius * 0.86, a + 0.2), at(radius * 0.86, a + 0.68)], rgb(blades, 0.85));
        }
        shape(ring(radius * 0.26), rgb(blades));
    }

    // ---------- parts, from back to front ----------
    // An upright tower, open on the left. Parts slide in through that side.
    // order: when it is installed; pull: how far it slides out when taken apart
    const W = 10, D = 4.2, H = 10.4; // size of the case
    let turn = 0;  // angle of the fans
    let power = 0; // 0 = off, 1 = on
    const lit = (from, to) => mix(from, to, power);

    const PARTS = [
        { order: 0, pull: 0, name: ['Case', 'Case'], draw() {
            for (const [x, y] of [[0.4, 0.3], [8.6, 0.3], [0.4, 3.3], [8.6, 3.3]]) box(x, y, -0.35, 1, 0.6, 0.35, PLUM);
            box(0, 0, 0, W, D, 0.25, PLUM);
            shape([[0, 0, 0.25], [W, 0, 0.25], [W, 0, H], [0, 0, H]], rgb(mix(PLUM, NIGHT, 0.45)), rgb(PLUM));
            shape([[0, 0, 0.25], [0, D, 0.25], [0, D, H], [0, 0, H]], rgb(PLUM, 0.3), rgb(PLUM));
            line([[0, D, H], [0, D, 0], [W, D, 0]], rgb(LAVENDER), 0.1);
        } },
        { order: 1, pull: 1.2, name: ['Motherboard', 'Scheda madre'], draw(y) {
            box(0.7, y + 0.1, 2.9, 7.4, 0.2, 7.1, BOARD);
            const f = y + 0.31;
            const trace = rgb(lit(LAVENDER, GLOW), 0.8);
            for (const path of [[[5, 6.4], [5.6, 5.8], [7.8, 5.8]], [[5, 6.1], [5.5, 5.5], [7.8, 5.5]], [[1.1, 6], [2.6, 6], [3, 6.4]],
                [[1.1, 3.2], [7.6, 3.2]], [[1.1, 9.7], [5, 9.7]], [[1.8, 8.2], [2.4, 8.2]], [[1.8, 7.7], [2.4, 7.7]], [[1.8, 7.2], [2.4, 7.2]]]) {
                line(path.map(([x, z]) => [x, f, z]), trace);
            }
            box(0.8, y + 0.3, 6.9, 0.8, 0.9, 2.7, LAVENDER);   // rear connectors
            box(2, y + 0.3, 9.1, 3, 0.4, 0.4, LAVENDER);       // heat sink
            box(6.4, y + 0.3, 3.5, 1.2, 0.2, 1.2, LAVENDER);   // chipset
            box(7.6, y + 0.3, 6.4, 0.3, 0.4, 1.8, SILVER);  // power connector
        } },
        { order: 6, pull: 3.4, name: ['Power supply', 'Alimentatore'], draw(y) {
            box(0.5, y + 0.4, 0.25, 4, 3.4, 2.2, LAVENDER);
            fan(1.75, y + 3.81, 1.35, 0.85, turn, NIGHT, LAVENDER);
            for (let i = 0; i < 4; i++) line([[3.1, y + 3.81, 0.8 + i * 0.36], [4.1, y + 3.81, 0.8 + i * 0.36]], rgb(NIGHT, 0.7));
        } },
        { order: 5, pull: 2.4, name: ['Storage', 'Archiviazione'], draw(y) {
            for (const z of [0.25, 1.25]) {
                box(5.5, y + 0.7, z, 3.2, 2.8, 0.75, SILVER);
                line([[5.8, y + 3.51, z + 0.38], [7.4, y + 3.51, z + 0.38]], rgb(PLUM));
                line([[8.1, y + 3.51, z + 0.38], [8.4, y + 3.51, z + 0.38]], rgb(lit(PLUM, [110, 50, 220])), 0.16);
            }
        } },
        { order: 4, pull: 4.4, name: ['Graphics card', 'Scheda grafica'], draw(y) {
            box(0.8, y + 2, 3.1, 7.2, 1, 2.4, SILVER);
            fan(2.05, y + 3.01, 4.3, 0.98, -turn, PLUM, SILVER);
            fan(4.4, y + 3.01, 4.3, 0.98, -turn, PLUM, SILVER);
            fan(6.75, y + 3.01, 4.3, 0.98, -turn, PLUM, SILVER);
            box(1.1, y + 2.35, 5.5, 6.6, 0.3, 0.1, lit(LAVENDER, GLOW));
        } },
        { order: 2, pull: 3, name: ['Processor and cooler', 'Processore e dissipatore'], draw(y) {
            box(2.7, y + 0.3, 6.6, 2, 0.3, 2, LAVENDER);
            for (let i = 0; i < 4; i++) box(2.5, y + 0.6 + i * 0.32, 6.3, 2.5, 0.16, 2.5, LAVENDER);
            box(2.5, y + 1.9, 6.3, 2.5, 0.45, 2.5, SILVER);
            fan(3.75, y + 2.36, 7.55, 1.1, turn, PLUM, SILVER);
        } },
        { order: 3, pull: 1.8, name: ['Memory', 'Memoria'], draw(y) {
            for (let i = 0; i < 4; i++) {
                box(5.4 + i * 0.5, y + 0.3, 6.3, 0.24, 1.1, 3.1, BOARD);
                box(5.4 + i * 0.5, y + 1.4, 6.3, 0.24, 0.2, 3.1, lit(LAVENDER, GLOW));
            }
        } },
        // Front and top of the case, in front of everything inside it
        { order: 0, pull: 0, draw() {
            shape([[W, 0, 0], [W, D, 0], [W, D, H], [W, 0, H]], rgb(PLUM, 0.42), rgb(LAVENDER), 1.5);
            for (const z of [2, 5.2, 8.4]) fan(W, D / 2, z, 1.35, turn, null, LAVENDER, true);
            shape([[0, 0, H], [W, 0, H], [W, D, H], [0, D, H]], rgb(PLUM, 0.42), rgb(LAVENDER), 1.5);
            for (let i = 0; i < 7; i++) line([[1.2 + i * 0.6, 0.8, H], [1.2 + i * 0.6, D - 0.8, H]], rgb(LAVENDER, 0.6));
            box(8.7, 1.8, H, 0.6, 0.6, 0.08, lit(LAVENDER, GLOW)); // power button
            line([[W, D, 0], [W, D, H]], rgb(LAVENDER), 0.1);
        } },
        { order: 7, pull: 5, glass: true, name: ['Glass panel', 'Pannello di vetro'], draw(y) {
            const f = y + D;
            shape([[0, f, 0], [W, f, 0], [W, f, H], [0, f, H]], rgb(SILVER, 0.05), rgb(SILVER, 0.7), 1.5);
            shape([[1, f, H], [2.6, f, H], [0, f, H - 5.2], [0, f, H - 2]], rgb(SILVER, 0.08));
            shape([[3.1, f, H], [3.7, f, H], [0, f, H - 7.4], [0, f, H - 6.2]], rgb(SILVER, 0.06));
        } },
    ];
    const LAST = Math.max(...PARTS.map(part => part.order));
    const BUILT = FIRST + EVERY * LAST + FLIGHT;

    // ---------- network ----------
    const PICTURES = [
        ['.........', '.#######.', '.#.....#.', '.#.....#.', '.#######.', '....#....', '...###...', '.........', '.........'], // computer
        ['.........', '....#....', '...###...', '..#####..', '.#######.', '..#.#.#..', '..#.#.#..', '.#######.', '.........'], // temple
        ['.........', '..#####..', '.##...##.', '.#..#..#.', '.#.###.#.', '.#..#..#.', '.##...##.', '..#####..', '.........'], // eye
    ].map(rows => rows.map(row => [...row].map(cell => +(cell === '#'))));
    const FILTERS = [
        [[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]], // edges
        [[1, 2, 1], [2, 4, 2], [1, 2, 1]],         // smoothing
        [[1, 2, 1], [2, 4, 2], [1, 2, 1]],
        [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
    ];

    function convolve(input, filter) {
        const size = input.length - 2;
        const output = Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) =>
            Math.max(0, filter.flat().reduce((sum, weight, i) => sum + weight * input[r + Math.floor(i / 3)][c + i % 3], 0))));
        const largest = Math.max(...output.flat()) || 1;
        return output.map(row => row.map(value => value / largest));
    }

    const RUNS = PICTURES.map(picture => FILTERS.reduce((layers, filter) => [...layers, convolve(layers.at(-1), filter)], [picture]));
    const HEIGHTS = [2.2, 4.9, 7.2, 9.1, 10.5].map(z => z + H);
    const CELL = 0.52;
    const STEP = [0.05, 0.075, 0.14, 0.6]; // seconds per filter position
    const REST = 1.8;                      // seconds to look at the result
    const SCANS = STEP.map((seconds, i) => seconds * (7 - 2 * i) ** 2);
    const CYCLE = SCANS.reduce((a, b) => a + b) + REST;

    const corner = (layer, size, r, c) => [W / 2 + (c - size / 2) * CELL, D / 2 + (r - size / 2) * CELL, HEIGHTS[layer]];
    const tile = (layer, size, r, c, span = 1) => [
        corner(layer, size, r, c), corner(layer, size, r, c + span),
        corner(layer, size, r + span, c + span), corner(layer, size, r + span, c)];

    function drawNetwork(clock) {
        const layers = RUNS[Math.floor(clock / CYCLE) % RUNS.length];
        let left = clock % CYCLE;

        // Data climbing from the graphics card to the picture
        for (let i = 0; i < 4; i++) {
            const from = [4.4, 2.5, 5.6];
            const to = tile(0, 9, 0, 0, 9)[i];
            ctx.globalAlpha = 0.28 * easeOut(power * 3);
            shape([from, to], null, rgb(GLOW));
            const t = (clock * 0.55 + i * 0.25) % 1;
            const [x, y] = project(...from.map((v, k) => v + (to[k] - v) * t));
            ctx.globalAlpha = power;
            ctx.fillStyle = rgb(GLOW);
            ctx.beginPath();
            ctx.arc(x, y, Math.max(1.5, unit * 0.1), 0, 7);
            ctx.fill();
        }

        layers.forEach((layer, index) => {
            const size = layer.length;
            const shown = easeOut(power * 2.4 - index * 0.32);
            if (!shown) return;

            // How many cells the filter has produced so far
            let done = size * size;
            let active = -1;
            if (index) {
                done = clamp(Math.floor(left / STEP[index - 1]), 0, size * size);
                if (left >= 0 && done < size * size) active = done;
                left -= SCANS[index - 1];
            }

            ctx.globalAlpha = shown;
            shape(tile(index, size, -0.35, -0.35, size + 0.7), rgb(NIGHT, 0.82), rgb(LAVENDER, 0.8));
            layer.forEach((row, r) => row.forEach((value, c) => {
                const ready = r * size + c < done;
                shape(tile(index, size, r + 0.07, c + 0.07, 0.86), rgb(ready ? mix(PLUM, GLOW, value) : NIGHT, ready ? 1 : 0.6), ready ? null : rgb(LAVENDER, 0.25));
            }));

            // The filter: a 3x3 window below, one cell above
            if (active >= 0) {
                const r = Math.floor(active / size);
                const c = active % size;
                const window3 = tile(index - 1, size + 2, r, c, 3);
                const target = tile(index, size, r, c);
                window3.forEach((p, i) => shape([p, target[i]], null, rgb(SILVER, 0.55)));
                shape(window3, rgb(SILVER, 0.12), rgb(SILVER), 1.6);
                shape(target, rgb(SILVER));
            }
        });

        // The result lights up
        const glow = clamp((clock % CYCLE - (CYCLE - REST)) * 2) * power;
        if (glow) {
            const [x, y] = project(W / 2, D / 2, HEIGHTS[4]);
            ctx.globalAlpha = glow * (0.55 + 0.25 * Math.sin(clock * 6));
            ctx.strokeStyle = rgb(GLOW);
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(x, y, unit * 1.15, unit * 0.68, 0, 0, 7);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }

    // ---------- timeline ----------
    let time = 0;         // since the page opened
    let network = 0;      // since the machine was switched on
    let apart = 0;        // 0 = assembled, 1 = taken apart
    let wantApart = false;
    let lastFrame = 0;
    let onScreen = false;
    let frame;
    let shownStatus = '';

    function say(message) {
        const text = message[root.lang === 'it' ? 1 : 0];
        if (text !== shownStatus) status.textContent = shownStatus = text;
    }

    function update(seconds) {
        time += seconds;
        apart = clamp(apart + (wantApart ? 1 : -1) * seconds / 1.3);
        const on = time > BUILT + 0.3 && !wantApart && apart === 0;
        power = clamp(power + (on ? seconds / 1.8 : -seconds / 0.35));
        turn += seconds * 9 * power;
        network = power ? network + seconds * (power === 1 ? 1 : 0) : 0;
        if (!on && !power) network = 0;

        button.hidden = time < BUILT + 0.3;
        if (time < BUILT) {
            const index = clamp(Math.floor((time - FIRST) / EVERY), 0, LAST);
            say(PARTS.find(part => part.order === index).name);
        } else if (wantApart) say(['Taken apart, like I used to do', 'Smontato, come facevo da bambino']);
        else if (power < 1) say(['Switching on', 'Accensione']);
        else say(['A 3×3 filter reads the picture, layer by layer', 'Un filtro 3×3 legge l’immagine, strato dopo strato']);
    }

    function paint() {
        ctx.clearRect(0, 0, width, height);
        const spread = easeInOut(apart);
        for (const part of PARTS) {
            const landed = (time - FIRST - part.order * EVERY) / FLIGHT;
            if (landed <= 0) continue;
            ctx.globalAlpha = clamp(landed * 2.5) * (part.glass ? 1 - spread : 1);
            part.draw(part.order ? (1 - easeOut(landed)) * 5 + spread * part.pull : 0);
        }
        ctx.globalAlpha = 1;
        if (power) drawNetwork(network);
    }

    function loop(now) {
        update(Math.min(now - lastFrame, 50) / 1000);
        lastFrame = now;
        paint();
        if (onScreen) frame = requestAnimationFrame(loop);
    }

    function label() {
        const it = root.lang === 'it';
        button.textContent = wantApart ? (it ? 'Rimontalo' : 'Put it back together') : (it ? 'Smontalo' : 'Take it apart');
    }

    button.addEventListener('click', () => {
        wantApart = !wantApart;
        label();
    });
    new MutationObserver(label).observe(root, { attributeFilter: ['lang'] });
    label();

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
