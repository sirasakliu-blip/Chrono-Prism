/**
 * Chrono Prism - High-Performance DOM & SVG Isometric Board Renderer
 * Optimized for 60/120fps across Smartphones, iPads, Tablets, and Desktops:
 *  - Exact trigonometric container-based sizing (never clips on any aspect ratio)
 *  - 1:1 pixel-accurate SVG viewBox & merged collinear laser segments
 *  - Touch long-press support (420ms) for picking up portable mirrors on mobile/iPad
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    const SVG_NS = 'http://www.w3.org/2000/svg';

    let currentCellPx = 58;
    let currentGapPx = 4;
    let currentGridCols = 5;
    let cachedBasis = null; // { ox, oy, rx, ry, cx, cy } for O(1) zero-DOM-query screen coordinates

    function invalidateBasis() {
        cachedBasis = null;
    }

    function computeActiveBasis(layerName) {
        const p00 = getCellScreenCenter(layerName, 0, 0);
        const p10 = getCellScreenCenter(layerName, 1, 0);
        const p01 = getCellScreenCenter(layerName, 0, 1);
        if (!p00 || !p10 || !p01) return null;
        cachedBasis = {
            ox: p00.x,
            oy: p00.y,
            rx: p10.x - p00.x,
            ry: p10.y - p00.y,
            cx: p01.x - p00.x,
            cy: p01.y - p00.y
        };
        return cachedBasis;
    }

    function projectGridPoint(r, c, basis) {
        return {
            x: basis.ox + r * basis.rx + c * basis.cx,
            y: basis.oy + r * basis.ry + c * basis.cy
        };
    }

    function getCellCenter(r, c) {
        const pitch = currentCellPx + currentGapPx;
        return {
            x: c * pitch + currentCellPx * 0.5,
            y: r * pitch + currentCellPx * 0.5
        };
    }

    /**
     * Exact isometric container-based sizing for scaleY(0.56) rotate(-45deg):
     *   Projected width  = S * 1.414
     *   Projected height = S * 0.792 + 2 * layerShiftY
     * Guarantees zero clipping on 320px phones, landscape phones, iPads, and 4K monitors.
     */
    function updateResponsiveSizing(gridSize) {
        currentGridCols = gridSize;
        const sceneEl = document.querySelector('.scene');
        const sceneW = sceneEl && sceneEl.clientWidth > 0 ? sceneEl.clientWidth : window.innerWidth - 16;
        const sceneH = sceneEl && sceneEl.clientHeight > 0 ? sceneEl.clientHeight : window.innerHeight - 200;

        // Adapt vertical layer separation cleanly to available height
        const layerShift = sceneH < 260 ? 18 : sceneH < 380 ? 26 : 36;
        const shiftScreenH = layerShift * 0.8 + 16;

        const maxBoardFromW = (sceneW - 18) / 1.43;
        const maxBoardFromH = (sceneH - shiftScreenH * 2) / 0.81;
        const maxBoardPx = Math.max(110, Math.min(maxBoardFromW, maxBoardFromH));

        const prelimCell = (maxBoardPx - 4 * (gridSize - 1)) / gridSize;
        const gapPx = prelimCell < 36 ? 2 : prelimCell < 46 ? 3 : 5;
        const rawCell = Math.floor((maxBoardPx - gapPx * (gridSize - 1)) / gridSize);

        // Scales smoothly from 20px (tiny/landscape phones on 7x7) up to 76px (iPad Pro / desktop)
        const cellPx = Math.max(20, Math.min(76, rawCell));

        currentCellPx = cellPx;
        currentGapPx = gapPx;
        invalidateBasis();

        const rootStyle = document.documentElement.style;
        rootStyle.setProperty('--grid-cols', String(gridSize));
        rootStyle.setProperty('--grid-size', `${cellPx}px`);
        rootStyle.setProperty('--grid-gap', `${gapPx}px`);
        rootStyle.setProperty('--layer-shift', `${layerShift}px`);

        const viewSize = gridSize * cellPx + (gridSize - 1) * gapPx;
        const svgTop = document.getElementById('svg-top');
        const svgBottom = document.getElementById('svg-bottom');
        if (svgTop) svgTop.setAttribute('viewBox', `0 0 ${viewSize} ${viewSize}`);
        if (svgBottom) svgBottom.setAttribute('viewBox', `0 0 ${viewSize} ${viewSize}`);
    }

    /**
     * Create a single tile DOM element with both click and touch long-press support.
     */
    function createCellElement(layerName, r, c, cellData, hasPortable, onInteract, onRightClick) {
        const { TILE, COLOR_META } = CP;
        const el = document.createElement('div');
        el.className = 'cell';
        el.dataset.layer = layerName;
        el.dataset.r = r;
        el.dataset.c = c;

        const colorHex = (COLOR_META[cellData.color] || COLOR_META[1]).hex;
        el.style.setProperty('--tile-color', colorHex);

        switch (cellData.type) {
            case TILE.EMPTY:
                if (hasPortable) {
                    el.classList.add('interactive', 'placeable');
                    el.title = 'แตะเพื่อวางกระจกพกพา';
                }
                break;

            case TILE.SOURCE: {
                el.classList.add('cell-source');
                const deg = cellData.dir * 90;
                const emitter = document.createElement('div');
                emitter.className = 'source-emitter';
                emitter.innerHTML = `
                    <svg class="source-ring-svg" viewBox="0 0 64 64" aria-hidden="true">
                        <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="12 8 4 8" opacity="0.7"></circle>
                        <circle cx="32" cy="32" r="22" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 6" opacity="0.5"></circle>
                    </svg>
                    <svg class="source-turret-svg" viewBox="0 0 64 64" style="transform: rotate(${deg}deg);" aria-hidden="true">
                        <!-- Sleek optical housing ring -->
                        <circle class="source-housing" cx="32" cy="32" r="16" fill="#0b1224" stroke="#94a3b8" stroke-opacity="0.55" stroke-width="1.4"></circle>
                        <circle class="source-inner-ring" cx="32" cy="32" r="12" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.2"></circle>
                        <!-- Minimalist directional chevron aperture (no bulky barrel) -->
                        <polyline class="source-chevron" points="46,25 54,32 46,39" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></polyline>
                        <polyline class="source-chevron-hi" points="47.5,27.5 52,32 47.5,36.5" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"></polyline>
                        <!-- Faceted luminous crystal core -->
                        <polygon class="source-gem" points="32,22 42,32 32,42 22,32" fill="currentColor" fill-opacity="0.88" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"></polygon>
                        <polygon class="source-gem-hi" points="32,25 39,32 32,39 25,32" fill="#ffffff" fill-opacity="0.92"></polygon>
                    </svg>
                `;
                el.appendChild(emitter);
                break;
            }

            case TILE.WALL:
                el.classList.add('cell-wall');
                break;

            case TILE.PORTAL: {
                el.classList.add('cell-portal');
                const ring = document.createElement('div');
                ring.className = 'portal-ring';
                el.appendChild(ring);
                el.title = 'หลุมมิติ (เชื่อมชั้นบน-ชั้นล่าง)';
                break;
            }

            case TILE.TARGET: {
                el.classList.add('cell-target');
                const receptor = document.createElement('div');
                receptor.className = 'target-receptor';
                receptor.innerHTML = `
                    <svg class="target-svg" viewBox="0 0 64 64" aria-hidden="true">
                        <!-- Corner lock-on reticle brackets -->
                        <g class="target-brackets" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                            <path d="M9,18 L9,9 L18,9"></path>
                            <path d="M46,9 L55,9 L55,18"></path>
                            <path d="M55,46 L55,55 L46,55"></path>
                            <path d="M18,55 L9,55 L9,46"></path>
                        </g>
                        <!-- Subtle rotating resonance ring -->
                        <circle class="target-ring" cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="6 6" opacity="0.55"></circle>
                        <!-- Recessed optical socket -->
                        <polygon class="target-socket" points="32,14 50,32 32,50 14,32" fill="#070c1a" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"></polygon>
                        <!-- 3D Faceted Cut Crystal (4 shaded planes for true depth) -->
                        <g class="target-crystal">
                            <polygon points="32,16 48,32 32,32" fill="currentColor" fill-opacity="0.32"></polygon>
                            <polygon points="32,16 16,32 32,32" fill="#ffffff" fill-opacity="0.22"></polygon>
                            <polygon points="48,32 32,48 32,32" fill="currentColor" fill-opacity="0.14"></polygon>
                            <polygon points="16,32 32,48 32,32" fill="currentColor" fill-opacity="0.45"></polygon>
                            <!-- Crisp outer crystal edges + inner bevel ridges -->
                            <polygon points="32,16 48,32 32,48 16,32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></polygon>
                            <line x1="32" y1="16" x2="32" y2="48" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1"></line>
                            <line x1="16" y1="32" x2="48" y2="32" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1"></line>
                            <!-- Center energy aperture -->
                            <polygon class="target-core-gem" points="32,25 39,32 32,39 25,32" fill="currentColor" stroke="#ffffff" stroke-width="1"></polygon>
                            <circle class="target-core-pip" cx="32" cy="32" r="2.6" fill="#ffffff"></circle>
                        </g>
                    </svg>
                `;
                el.appendChild(receptor);
                const meta = COLOR_META[cellData.color] || COLOR_META[0];
                el.title = `เป้าหมาย: ต้องการแสงสี ${meta.th}`;
                break;
            }

            case TILE.MIRROR: {
                el.classList.add('interactive');
                const m = document.createElement('div');
                m.className = `mirror-body ${cellData.orient === 0 ? 'mirror-slash' : 'mirror-backslash'}`;
                el.appendChild(m);
                el.title = 'กระจกสะท้อนแสง (แตะเพื่อหมุน)';
                break;
            }

            case TILE.PORTABLE_MIRROR: {
                el.classList.add('interactive');
                const m = document.createElement('div');
                m.className = `mirror-body mirror-portable ${cellData.orient === 0 ? 'mirror-slash' : 'mirror-backslash'}`;
                el.appendChild(m);
                el.title = 'กระจกพกพา (แตะเพื่อหมุน/เก็บคืน หรือแตะค้างเพื่อเก็บทันที)';
                break;
            }

            case TILE.LOCKED_MIRROR: {
                const m = document.createElement('div');
                m.className = `mirror-body mirror-locked ${cellData.orient === 0 ? 'mirror-slash' : 'mirror-backslash'}`;
                el.appendChild(m);
                el.title = 'กระจกตรึงตายตัว (หมุนไม่ได้)';
                break;
            }

            case TILE.HALF_MIRROR: {
                el.classList.add('interactive');
                const m = document.createElement('div');
                m.className = `half-mirror-body ${cellData.orient === 0 ? 'mirror-slash' : 'mirror-backslash'}`;
                el.appendChild(m);
                el.title = 'กระจกครึ่งเงา: สะท้อน 90° + ทะลุตรง (แตะเพื่อหมุน)';
                break;
            }

            case TILE.SPLITTER: {
                const sp = document.createElement('div');
                sp.className = 'splitter-body';
                el.appendChild(sp);
                el.title = 'คริสตัลแยกแสง (แยกออก 2 ทิศตั้งฉาก)';
                break;
            }

            case TILE.FILTER: {
                const fl = document.createElement('div');
                fl.className = 'filter-body';
                el.appendChild(fl);
                const meta = COLOR_META[cellData.color] || COLOR_META[4];
                el.title = `คริสตัลกรองสี: เปลี่ยนแสงเป็นสี ${meta.th}`;
                break;
            }

            case TILE.PHASE_GATE: {
                el.classList.add('cell-gate');
                const gate = document.createElement('div');
                gate.className = 'gate-body';
                el.appendChild(gate);
                const meta = COLOR_META[cellData.color] || COLOR_META[1];
                el.title = `ประตูสี (Phase Gate): ให้ผ่านเฉพาะแสงสี ${meta.th} เท่านั้น`;
                break;
            }

            case TILE.HAZARD: {
                el.classList.add('cell-hazard');
                const hazard = document.createElement('div');
                hazard.className = 'hazard-unit';
                hazard.innerHTML = `
                    <svg class="hazard-svg" viewBox="0 0 64 64" aria-hidden="true">
                        <!-- Outer segmented warning ring -->
                        <circle class="hazard-ring" cx="32" cy="32" r="25" fill="none" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="7 5" opacity="0.72"></circle>
                        <!-- 4 inward containment spikes -->
                        <g fill="#f43f5e" opacity="0.85">
                            <polygon points="32,8 35,15 29,15"></polygon>
                            <polygon points="56,32 49,35 49,29"></polygon>
                            <polygon points="32,56 29,49 35,49"></polygon>
                            <polygon points="8,32 15,29 15,35"></polygon>
                        </g>
                        <!-- 3D Faceted Containment Octagon Core -->
                        <g class="hazard-core-group">
                            <polygon class="hazard-oct" points="24,16 40,16 48,24 48,40 40,48 24,48 16,40 16,24" fill="#1a060e" stroke="#f43f5e" stroke-width="2"></polygon>
                            <polygon class="hazard-facet-a" points="24,16 40,16 32,32" fill="#f43f5e" fill-opacity="0.34"></polygon>
                            <polygon class="hazard-facet-b" points="16,24 24,16 32,32 16,40" fill="#fb7185" fill-opacity="0.2"></polygon>
                            <polygon class="hazard-facet-c" points="48,24 48,40 40,48 32,32" fill="#881337" fill-opacity="0.5"></polygon>
                            <!-- Sharp X danger emblem (diagonal in local space -> crisp X in isometric) -->
                            <line class="hazard-cross" x1="25" y1="25" x2="39" y2="39" stroke="#fda4af" stroke-width="2.4" stroke-linecap="round"></line>
                            <line class="hazard-cross" x1="39" y1="25" x2="25" y2="39" stroke="#fda4af" stroke-width="2.4" stroke-linecap="round"></line>
                            <circle class="hazard-pip" cx="32" cy="32" r="3" fill="#ff2e55"></circle>
                        </g>
                    </svg>
                `;
                el.appendChild(hazard);
                el.title = 'แกนอันตราย (Volatile Core): ห้ามให้ลำแสงใดๆ พุ่งชนเด็ดขาด!';
                break;
            }
        }

        // Long-press support for mobile/tablet portable mirror pickup
        let pressTimer = 0;
        let longPressed = false;

        if (cellData.type === TILE.PORTABLE_MIRROR) {
            el.addEventListener('pointerdown', (e) => {
                if (e.button && e.button !== 0) return;
                longPressed = false;
                clearTimeout(pressTimer);
                pressTimer = setTimeout(() => {
                    longPressed = true;
                    onRightClick(layerName, r, c);
                }, 420);
            }, { passive: true });

            const cancelPress = () => clearTimeout(pressTimer);
            el.addEventListener('pointerup', cancelPress, { passive: true });
            el.addEventListener('pointercancel', cancelPress, { passive: true });
            el.addEventListener('pointerleave', cancelPress, { passive: true });
        }

        el.addEventListener('click', (e) => {
            e.stopPropagation();
            if (longPressed) {
                longPressed = false;
                return;
            }
            onInteract(layerName, r, c);
        });

        el.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            onRightClick(layerName, r, c);
        });

        return el;
    }

    function triggerCellRipple(layerName, r, c) {
        const cellEl = document.querySelector(`.cell[data-layer="${layerName}"][data-r="${r}"][data-c="${c}"]`);
        if (!cellEl) return null;
        const ripple = document.createElement('div');
        ripple.className = 'cell-ripple';
        cellEl.appendChild(ripple);
        setTimeout(() => ripple.remove(), 360);
        const rect = cellEl.getBoundingClientRect();
        return { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5 };
    }

    function getCellScreenCenter(layerName, r, c) {
        const cellEl = document.querySelector(`.cell[data-layer="${layerName}"][data-r="${r}"][data-c="${c}"]`);
        if (!cellEl) return null;
        const rect = cellEl.getBoundingClientRect();
        return { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5 };
    }

    function updateMirrorInPlace(layerName, r, c, orient) {
        const cellEl = document.querySelector(`.cell[data-layer="${layerName}"][data-r="${r}"][data-c="${c}"]`);
        if (!cellEl) return false;
        const mirrorEl = cellEl.querySelector('.mirror-body, .half-mirror-body');
        if (!mirrorEl) return false;
        mirrorEl.classList.toggle('mirror-slash', orient === 0);
        mirrorEl.classList.toggle('mirror-backslash', orient === 1);
        return true;
    }

    function renderBoard(state, onInteract, onRightClick) {
        const N = state.size;
        updateResponsiveSizing(N);

        const topLayer = document.getElementById('layer-top');
        const bottomLayer = document.getElementById('layer-bottom');
        const svgTop = document.getElementById('svg-top');
        const svgBottom = document.getElementById('svg-bottom');

        const topFrag = document.createDocumentFragment();
        const bottomFrag = document.createDocumentFragment();
        topFrag.appendChild(svgTop);
        bottomFrag.appendChild(svgBottom);

        const hasPortable = state.portableRemaining > 0;

        for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
                topFrag.appendChild(
                    createCellElement('top', r, c, state.layers.top[r][c], hasPortable, onInteract, onRightClick)
                );
                bottomFrag.appendChild(
                    createCellElement('bottom', r, c, state.layers.bottom[r][c], hasPortable, onInteract, onRightClick)
                );
            }
        }

        topLayer.replaceChildren(topFrag);
        bottomLayer.replaceChildren(bottomFrag);
    }

    /**
     * Merge collinear adjacent segments of identical color to minimize SVG DOM nodes.
     */
    function mergeCollinearSegments(segs) {
        const edgeMap = new Map();
        for (let i = 0; i < segs.length; i++) {
            const seg = segs[i];
            const a = `${seg.r1.toFixed(2)},${seg.c1.toFixed(2)}`;
            const b = `${seg.r2.toFixed(2)},${seg.c2.toFixed(2)}`;
            const key = a < b ? `${a}|${b}` : `${b}|${a}`;
            const existing = edgeMap.get(key);
            if (existing) {
                existing.color |= seg.color;
            } else {
                edgeMap.set(key, {
                    r1: seg.r1,
                    c1: seg.c1,
                    r2: seg.r2,
                    c2: seg.c2,
                    color: seg.color
                });
            }
        }

        // Normalize segment direction (top-to-bottom or left-to-right) and merge straight runs
        const list = Array.from(edgeMap.values()).map((s) => {
            if (s.r1 > s.r2 || (s.r1 === s.r2 && s.c1 > s.c2)) {
                return { r1: s.r2, c1: s.c2, r2: s.r1, c2: s.c1, color: s.color };
            }
            return s;
        });

        list.sort((a, b) => (a.r1 - b.r1) || (a.c1 - b.c1) || (a.r2 - b.r2) || (a.c2 - b.c2));

        const merged = [];
        const used = new Uint8Array(list.length);

        for (let i = 0; i < list.length; i++) {
            if (used[i]) continue;
            used[i] = 1;
            const cur = { ...list[i] };
            const isHoriz = Math.abs(cur.r1 - cur.r2) < 0.001;

            let extended = true;
            while (extended) {
                extended = false;
                for (let j = i + 1; j < list.length; j++) {
                    if (used[j]) continue;
                    const cand = list[j];
                    if (cand.color !== cur.color) continue;
                    const candHoriz = Math.abs(cand.r1 - cand.r2) < 0.001;
                    if (isHoriz !== candHoriz) continue;

                    if (Math.abs(cand.r1 - cur.r2) < 0.001 && Math.abs(cand.c1 - cur.c2) < 0.001) {
                        cur.r2 = cand.r2;
                        cur.c2 = cand.c2;
                        used[j] = 1;
                        extended = true;
                    }
                }
            }
            merged.push(cur);
        }

        return merged;
    }

    function renderBeams(traceResult) {
        const { COLOR_META } = CP;
        const svgTop = document.getElementById('svg-top');
        const svgBottom = document.getElementById('svg-bottom');

        const drawLayerSegments = (svgEl, segs) => {
            const frag = document.createDocumentFragment();
            const merged = mergeCollinearSegments(segs);
            const veilW = Math.max(16, currentCellPx * 0.4).toFixed(1);
            const auraW = Math.max(11, currentCellPx * 0.25).toFixed(1);
            const glowW = Math.max(6.5, currentCellPx * 0.145).toFixed(1);
            const coreW = Math.max(2.6, currentCellPx * 0.062).toFixed(1);
            const hotW = Math.max(1.2, currentCellPx * 0.025).toFixed(1);
            const nodeR = Math.max(2.0, currentCellPx * 0.048).toFixed(1);
            const haloR = Math.max(4.8, currentCellPx * 0.12).toFixed(1);
            const drawnNodes = new Set();

            for (let i = 0; i < merged.length; i++) {
                const seg = merged[i];
                const p1 = getCellCenter(seg.r1, seg.c1);
                const p2 = getCellCenter(seg.r2, seg.c2);
                const hex = (COLOR_META[seg.color] || COLOR_META[1]).hex;

                const veil = document.createElementNS(SVG_NS, 'line');
                veil.setAttribute('x1', p1.x);
                veil.setAttribute('y1', p1.y);
                veil.setAttribute('x2', p2.x);
                veil.setAttribute('y2', p2.y);
                veil.setAttribute('stroke-width', veilW);
                veil.setAttribute('class', 'beam-veil');

                const aura = document.createElementNS(SVG_NS, 'line');
                aura.setAttribute('x1', p1.x);
                aura.setAttribute('y1', p1.y);
                aura.setAttribute('x2', p2.x);
                aura.setAttribute('y2', p2.y);
                aura.setAttribute('stroke', hex);
                aura.setAttribute('stroke-width', auraW);
                aura.setAttribute('class', 'beam-aura');

                const glow = document.createElementNS(SVG_NS, 'line');
                glow.setAttribute('x1', p1.x);
                glow.setAttribute('y1', p1.y);
                glow.setAttribute('x2', p2.x);
                glow.setAttribute('y2', p2.y);
                glow.setAttribute('stroke', hex);
                glow.setAttribute('stroke-width', glowW);
                glow.setAttribute('class', 'beam-glow');

                const core = document.createElementNS(SVG_NS, 'line');
                core.setAttribute('x1', p1.x);
                core.setAttribute('y1', p1.y);
                core.setAttribute('x2', p2.x);
                core.setAttribute('y2', p2.y);
                core.setAttribute('stroke', hex);
                core.setAttribute('stroke-width', coreW);
                core.setAttribute('class', 'beam-core');

                const hot = document.createElementNS(SVG_NS, 'line');
                hot.setAttribute('x1', p1.x);
                hot.setAttribute('y1', p1.y);
                hot.setAttribute('x2', p2.x);
                hot.setAttribute('y2', p2.y);
                hot.setAttribute('stroke-width', hotW);
                hot.setAttribute('class', 'beam-hot');

                frag.appendChild(veil);
                frag.appendChild(aura);
                frag.appendChild(glow);
                frag.appendChild(core);
                frag.appendChild(hot);

                // Subtle plasma node only at endpoints of merged straight segments (bounces/impacts)
                [
                    { r: seg.r1, c: seg.c1, pt: p1 },
                    { r: seg.r2, c: seg.c2, pt: p2 }
                ].forEach((end) => {
                    if (Number.isInteger(end.r) && Number.isInteger(end.c)) {
                        const nKey = `${end.r},${end.c}`;
                        if (!drawnNodes.has(nKey)) {
                            drawnNodes.add(nKey);
                            const halo = document.createElementNS(SVG_NS, 'circle');
                            halo.setAttribute('cx', end.pt.x);
                            halo.setAttribute('cy', end.pt.y);
                            halo.setAttribute('r', haloR);
                            halo.setAttribute('fill', hex);
                            halo.setAttribute('class', 'beam-node-halo');

                            const dot = document.createElementNS(SVG_NS, 'circle');
                            dot.setAttribute('cx', end.pt.x);
                            dot.setAttribute('cy', end.pt.y);
                            dot.setAttribute('r', nodeR);
                            dot.setAttribute('class', 'beam-node');

                            frag.appendChild(halo);
                            frag.appendChild(dot);
                        }
                    }
                });
            }

            svgEl.replaceChildren(frag);
        };

        drawLayerSegments(svgTop, traceResult.segments.top);
        drawLayerSegments(svgBottom, traceResult.segments.bottom);

        document.querySelectorAll('.cell-target').forEach((el) => {
            const key = `${el.dataset.layer}-${el.dataset.r}-${el.dataset.c}`;
            const st = traceResult.targetStates[key];
            el.classList.toggle('lit', Boolean(st && st.lit));
            el.classList.toggle('wrong-color', Boolean(st && st.wrong));
        });

        document.querySelectorAll('.cell-portal').forEach((el) => {
            const key = `${el.dataset.r}-${el.dataset.c}`;
            el.classList.toggle('portal-active', traceResult.activePortals.has(key));
        });

        document.querySelectorAll('.cell-hazard').forEach((el) => {
            const key = `${el.dataset.layer}-${el.dataset.r}-${el.dataset.c}`;
            el.classList.toggle('hazard-hit', Boolean(traceResult.hitHazards && traceResult.hitHazards.has(key)));
        });

        document.querySelectorAll('.cell-gate').forEach((el) => {
            const key = `${el.dataset.layer}-${el.dataset.r}-${el.dataset.c}`;
            el.classList.toggle('gate-blocked', Boolean(traceResult.blockedGates && traceResult.blockedGates.has(key)));
        });
    }

    function updateDimensionUI(activeLayer) {
        const wrapper = document.getElementById('board-wrapper');
        const tabTop = document.getElementById('tab-layer-top');
        const tabBottom = document.getElementById('tab-layer-bottom');

        const isBottom = activeLayer === 'bottom';
        wrapper.classList.toggle('view-bottom', isBottom);
        tabTop.classList.toggle('active-light', !isBottom);
        tabBottom.classList.toggle('active-shadow', isBottom);
    }

    /**
     * Convert active layer beam segments & optical junctions into screen-space coordinates
     * using cached affine basis vectors (ZERO DOM queries / ZERO layout reflow on layer switch!).
     */
    function getScreenBeamData(layerName, segs, layerGrid) {
        if (!segs || segs.length === 0) return { segments: [], junctions: [] };
        const basis = cachedBasis || computeActiveBasis(layerName);
        if (!basis) return { segments: [], junctions: [] };

        const { TILE, COLOR_META } = CP;
        const segments = [];
        const junctionMap = new Map();

        for (let i = 0; i < segs.length; i++) {
            const s = segs[i];
            const a = projectGridPoint(s.r1, s.c1, basis);
            const b = projectGridPoint(s.r2, s.c2, basis);
            const hex = (COLOR_META[s.color] || COLOR_META[1]).hex;
            segments.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, hex });

            if (layerGrid && Number.isInteger(s.r2) && Number.isInteger(s.c2)) {
                const cell = layerGrid[s.r2] && layerGrid[s.r2][s.c2];
                if (cell && cell.type !== TILE.EMPTY && cell.type !== TILE.WALL) {
                    const key = `${s.r2},${s.c2}`;
                    const big = cell.type === TILE.TARGET || cell.type === TILE.SOURCE || cell.type === TILE.SPLITTER;
                    junctionMap.set(key, { x: b.x, y: b.y, hex, big });
                }
            }
            if (layerGrid && Number.isInteger(s.r1) && Number.isInteger(s.c1)) {
                const cell = layerGrid[s.r1] && layerGrid[s.r1][s.c1];
                if (cell && cell.type === TILE.SOURCE) {
                    const key = `${s.r1},${s.c1}`;
                    junctionMap.set(key, { x: a.x, y: a.y, hex, big: true, isSource: true });
                }
            }
        }

        return { segments, junctions: Array.from(junctionMap.values()) };
    }

    CP.Renderer = {
        renderBoard,
        updateMirrorInPlace,
        triggerCellRipple,
        getCellScreenCenter,
        getScreenBeamData,
        renderBeams,
        updateDimensionUI,
        updateResponsiveSizing
    };
})(typeof window !== 'undefined' ? window : globalThis);
