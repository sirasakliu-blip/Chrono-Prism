/**
 * Chrono Prism - Natural Optical Laser Scatter & Subtle Dust Motes
 * Physically-grounded, restrained 60fps VFX:
 *  - Soft atmospheric light scatter around active laser beams (no heavy fog)
 *  - Fine microscopic dust specks catching the laser light as they drift nearby
 *  - Subtle sleek light glints gliding along the beam core
 *  - Natural soft specular glow at mirror reflections & targets (no cartoon stars)
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    const SECTOR_PALETTES = {
        1: { moteA: [125, 211, 252], moteB: [94, 234, 212] },
        2: { moteA: [165, 180, 252], moteB: [129, 140, 248] },
        3: { moteA: [251, 113, 133], moteB: [244, 114, 182] },
        4: { moteA: [253, 186, 116], moteB: [251, 146, 60] },
        5: { moteA: [253, 224, 71],  moteB: [251, 191, 36] },
        6: { moteA: [216, 180, 254], moteB: [192, 132, 252] },
        7: { moteA: [110, 231, 183], moteB: [45, 212, 191] },
        8: { moteA: [248, 250, 252], moteB: [186, 230, 253] }
    };

    const spriteCache = new Map();

    let canvas = null;
    let ctx = null;
    let particles = [];
    let sparks = [];
    let rings = [];
    let beamDust = [];
    let activeBeamPaths = [];
    let activeJunctions = [];
    let beamGlints = [];
    let beamAlpha = 1;
    let beamAlphaTarget = 1;
    let dustAccum = 0;
    let glintAccum = 0;
    let clock = 0;
    let isShadow = false;
    let isDayTheme = false;
    let currentSector = 1;
    let isPaused = false;
    let rafId = 0;
    let lastTime = 0;
    let width = 0;
    let height = 0;

    function hexToRgb(hex) {
        if (!hex || hex[0] !== '#') return [0, 240, 255];
        const clean = hex.slice(1);
        const num = parseInt(
            clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean,
            16
        );
        return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    }

    function getSoftWhiteSprite() {
        if (spriteCache.has('__soft_white__')) return spriteCache.get('__soft_white__');
        const off = document.createElement('canvas');
        off.width = 40;
        off.height = 40;
        const octx = off.getContext('2d');
        const grad = octx.createRadialGradient(20, 20, 0, 20, 20, 20);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        grad.addColorStop(0.3, 'rgba(244, 248, 255, 0.48)');
        grad.addColorStop(0.65, 'rgba(226, 236, 255, 0.14)');
        grad.addColorStop(1, 'rgba(226, 236, 255, 0)');
        octx.fillStyle = grad;
        octx.fillRect(0, 0, 40, 40);
        spriteCache.set('__soft_white__', off);
        return off;
    }

    function getGlowSprite(hex) {
        const key = hex || '#00f0ff';
        if (spriteCache.has(key)) return spriteCache.get(key);

        const off = document.createElement('canvas');
        off.width = 32;
        off.height = 32;
        const octx = off.getContext('2d');
        const rgb = hexToRgb(key);
        const grad = octx.createRadialGradient(16, 16, 0, 16, 16, 16);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        grad.addColorStop(0.25, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.72)`);
        grad.addColorStop(0.6, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.18)`);
        grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
        octx.fillStyle = grad;
        octx.fillRect(0, 0, 32, 32);

        spriteCache.set(key, off);
        return off;
    }

    function createParticles(count) {
        const list = [];
        for (let i = 0; i < count; i++) {
            list.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: 1.2 + Math.random() * 1.4,
                vx: (Math.random() - 0.5) * 0.14,
                vy: -0.05 - Math.random() * 0.14,
                phase: Math.random() * Math.PI * 2,
                speed: 0.014 + Math.random() * 0.018,
                alt: i % 2 === 0
            });
        }
        return list;
    }

    function resize() {
        if (!canvas || !ctx) return;
        const isSmallScreen = window.innerWidth < 768;
        const dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.25 : 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = isSmallScreen ? 12 : 22;
        if (particles.length !== targetCount) {
            particles = createParticles(targetCount);
        }
    }

    function emitBurst(x, y, hexColor, count, ringMaxRadius) {
        if (!ctx) return;
        const hex = hexColor || '#38bdf8';
        const rgb = hexToRgb(hex);

        const n = Math.min(Math.round((count || 10) * 0.65), 20);
        for (let i = 0; i < n; i++) {
            const angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.45;
            const speed = 1.2 + Math.random() * 2.4;
            sparks.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 2.6 + Math.random() * 2.8,
                life: 0.85,
                decay: 0.028 + Math.random() * 0.022,
                hex,
                rgb
            });
        }

        if (ringMaxRadius > 0) {
            rings.push({ x, y, r: 6, maxR: ringMaxRadius * 0.78, life: 0.72, rgb });
        }

        if (sparks.length > 60) sparks.splice(0, sparks.length - 60);
        if (rings.length > 6) rings.splice(0, rings.length - 6);
        ensureRunning();
    }

    function emitDimensionWave(toBottom) {
        if (!ctx) return;
        const pal = SECTOR_PALETTES[currentSector] || SECTOR_PALETTES[1];
        const rgb = toBottom ? [192, 132, 252] : pal.moteA;
        rings.push({
            x: width * 0.5,
            y: height * 0.5,
            r: 20,
            maxR: Math.min(width, height) * 0.36,
            life: 0.65,
            rgb
        });
        ensureRunning();
    }

    function emitVictoryBurst() {
        if (!ctx) return;
        const cx = width * 0.5;
        const cy = height * 0.5;
        const pal = SECTOR_PALETTES[currentSector] || SECTOR_PALETTES[1];
        const hexA = `#${pal.moteA.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
        const hexB = `#${pal.moteB.map((v) => v.toString(16).padStart(2, '0')).join('')}`;

        emitBurst(cx, cy, hexA, 18, Math.min(width, height) * 0.32);
        setTimeout(() => emitBurst(cx, cy, hexB, 14, Math.min(width, height) * 0.42), 140);
    }

    function clearBeamPaths() {
        beamAlphaTarget = 0;
    }

    function setActiveBeamPaths(paths, junctions) {
        activeBeamPaths = Array.isArray(paths) ? paths : [];
        activeJunctions = Array.isArray(junctions) ? junctions : [];
        beamGlints = [];
        beamDust = [];
        beamAlpha = 0;
        beamAlphaTarget = 1;

        const seedGlints = Math.min(activeBeamPaths.length, 4);
        for (let i = 0; i < seedGlints; i++) {
            spawnBeamGlint(Math.random());
        }

        const seedDust = Math.min(activeBeamPaths.length * 3, 22);
        for (let i = 0; i < seedDust; i++) {
            spawnBeamDust(0.25 + Math.random() * 0.75);
        }

        ensureRunning();
    }

    function spawnBeamGlint(initialT) {
        if (activeBeamPaths.length === 0 || beamGlints.length >= 10) return;
        const seg = activeBeamPaths[Math.floor(Math.random() * activeBeamPaths.length)];
        beamGlints.push({
            seg,
            t: initialT !== undefined ? initialT : 0,
            speed: 0.024 + Math.random() * 0.018
        });
    }

    /**
     * Spawn fine, natural airborne dust motes illuminated near the laser beam
     * (like real micro-dust floating through a laser in a dark room).
     */
    function spawnBeamDust(initialLife) {
        const maxDust = width < 600 ? 24 : 40;
        if (activeBeamPaths.length === 0 || beamDust.length >= maxDust) return;

        const seg = activeBeamPaths[Math.floor(Math.random() * activeBeamPaths.length)];
        const t = Math.random();
        const dx = seg.x2 - seg.x1;
        const dy = seg.y2 - seg.y1;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const side = Math.random() < 0.5 ? -1 : 1;
        const offset = (2 + Math.random() * 14) * side;

        beamDust.push({
            x: seg.x1 + dx * t + nx * offset,
            y: seg.y1 + dy * t + ny * offset,
            vx: nx * side * (0.06 + Math.random() * 0.16) + (Math.random() - 0.5) * 0.14,
            vy: ny * side * (0.06 + Math.random() * 0.16) - 0.08 - Math.random() * 0.16,
            size: 1.6 + Math.random() * 2.8,
            isCrispSpeck: Math.random() < 0.55,
            phase: Math.random() * Math.PI * 2,
            life: initialLife !== undefined ? initialLife : 1,
            decay: 0.008 + Math.random() * 0.01,
            hex: seg.hex,
            rgb: hexToRgb(seg.hex)
        });
    }

    function loop(now) {
        if (isPaused || document.hidden) {
            rafId = 0;
            return;
        }
        rafId = requestAnimationFrame(loop);

        const hasVfx = activeBeamPaths.length > 0 || sparks.length > 0 || rings.length > 0;
        const minInterval = hasVfx ? 16 : 32;
        if (now - lastTime < minInterval) return;
        const dtMs = lastTime ? Math.min(48, now - lastTime) : 16.67;
        const dtScale = dtMs / 16.67;
        lastTime = now;
        clock += 0.045 * dtScale;

        dustAccum += dtMs;
        if (dustAccum >= 65) {
            dustAccum = 0;
            spawnBeamDust(1);
        }

        glintAccum += dtMs;
        if (glintAccum >= 220) {
            glintAccum = 0;
            spawnBeamGlint(0);
        }

        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, width, height);
        const pal = SECTOR_PALETTES[currentSector] || SECTOR_PALETTES[1];

        // 1. Subtle distant background dust
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx * dtScale;
            p.y += p.vy * dtScale;
            p.phase += p.speed * dtScale;

            if (p.y < -6) {
                p.y = height + 6;
                p.x = Math.random() * width;
            } else if (p.x < -6) {
                p.x = width + 6;
            } else if (p.x > width + 6) {
                p.x = -6;
            }

            const alpha = (isDayTheme
                ? 0.22 + 0.26 * (0.5 + 0.5 * Math.sin(p.phase))
                : 0.12 + 0.22 * (0.5 + 0.5 * Math.sin(p.phase))
            ).toFixed(2);
            const rgb = isDayTheme
                ? (p.alt ? [255, 255, 255] : [Math.round(pal.moteA[0] * 0.55), Math.round(pal.moteA[1] * 0.55), Math.round(pal.moteA[2] * 0.65)])
                : (isShadow
                    ? (p.alt ? [196, 181, 253] : pal.moteA)
                    : (p.alt ? pal.moteA : pal.moteB));

            ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        // Smoothly interpolate beam overlay opacity (prevents abrupt blink during layer switch)
        const fadeStep = (beamAlphaTarget > beamAlpha ? 0.14 : 0.24) * dtScale;
        if (beamAlpha < beamAlphaTarget) {
            beamAlpha = Math.min(beamAlphaTarget, beamAlpha + fadeStep);
        } else if (beamAlpha > beamAlphaTarget) {
            beamAlpha = Math.max(beamAlphaTarget, beamAlpha - fadeStep);
            if (beamAlpha === 0) {
                activeBeamPaths = [];
                activeJunctions = [];
                beamGlints = [];
                beamDust = [];
            }
        }

        // Use normal alpha blend in Day Mode so soft glints stay visible on light porcelain
        ctx.globalCompositeOperation = isDayTheme ? 'source-over' : 'lighter';

        // 2. Sleek, delicate pearl-white light glints gliding along the laser core
        for (let i = beamGlints.length - 1; i >= 0; i--) {
            const g = beamGlints[i];
            g.t += g.speed * dtScale;
            if (g.t >= 1) {
                beamGlints.splice(i, 1);
                continue;
            }
            const seg = g.seg;
            const headX = seg.x1 + (seg.x2 - seg.x1) * g.t;
            const headY = seg.y1 + (seg.y2 - seg.y1) * g.t;
            const tailT = Math.max(0, g.t - 0.24);
            const tailX = seg.x1 + (seg.x2 - seg.x1) * tailT;
            const tailY = seg.y1 + (seg.y2 - seg.y1) * tailT;

            const fade = Math.sin(g.t * Math.PI) * beamAlpha;
            ctx.strokeStyle = `rgba(240, 247, 255, ${(0.38 * fade).toFixed(2)})`;
            ctx.lineWidth = 3.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(headX, headY);
            ctx.stroke();

            ctx.strokeStyle = `rgba(255, 255, 255, ${(0.72 * fade).toFixed(2)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(headX - (headX - tailX) * 0.4, headY - (headY - tailY) * 0.4);
            ctx.lineTo(headX, headY);
            ctx.stroke();
        }

        // 3. Soft creamy-white specular bloom at mirror reflections & targets (skip Source so housing stays crisp)
        if (beamAlpha > 0.01) {
            const whiteSprite = getSoftWhiteSprite();
            for (let i = 0; i < activeJunctions.length; i++) {
                const j = activeJunctions[i];
                if (j.isSource) continue;
                const pulse = 0.88 + 0.12 * Math.sin(clock * 1.4 + i);
                const r = (j.big ? 13 : 9) * pulse;
                ctx.globalAlpha = 0.48 * beamAlpha;
                ctx.drawImage(whiteSprite, j.x - r, j.y - r, r * 2, r * 2);
            }
            ctx.globalAlpha = 1;
        }

        // 5. Fine airborne pearl-white dust motes drifting gently beside the laser
        const whiteDustSprite = getSoftWhiteSprite();
        for (let i = beamDust.length - 1; i >= 0; i--) {
            const d = beamDust[i];
            d.x += d.vx * dtScale;
            d.y += d.vy * dtScale;
            d.phase += 0.08 * dtScale;
            d.life -= d.decay * dtScale;

            if (d.life <= 0) {
                beamDust.splice(i, 1);
                continue;
            }

            const env = d.life > 0.8 ? (1 - d.life) / 0.2 : d.life / 0.8;
            const shimmer = 0.65 + 0.35 * Math.sin(d.phase);
            const alpha = Math.max(0, Math.min(0.85, env * shimmer * beamAlpha));

            if (d.isCrispSpeck) {
                const r = d.size * 0.52;
                ctx.beginPath();
                ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
                ctx.fillStyle = isDayTheme
                    ? `rgba(${d.rgb[0]}, ${d.rgb[1]}, ${d.rgb[2]}, ${(alpha * 0.72).toFixed(2)})`
                    : `rgba(244, 248, 255, ${(alpha * 0.88).toFixed(2)})`;
                ctx.fill();
            } else {
                const r = d.size * 1.65;
                ctx.globalAlpha = alpha * (isDayTheme ? 0.45 : 0.62);
                ctx.drawImage(isDayTheme ? getGlowSprite(d.hex) : whiteDustSprite, d.x - r, d.y - r, r * 2, r * 2);
                ctx.globalAlpha = 1;
            }
        }
        ctx.globalAlpha = 1;

        // 6. Subtle interaction ripples
        for (let i = rings.length - 1; i >= 0; i--) {
            const ring = rings[i];
            ring.r += (ring.maxR - ring.r) * 0.14 * dtScale + 1.2 * dtScale;
            ring.life -= 0.036 * dtScale;

            if (ring.life <= 0 || ring.r >= ring.maxR) {
                rings.splice(i, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${ring.rgb[0]},${ring.rgb[1]},${ring.rgb[2]},${(ring.life * 0.5).toFixed(2)})`;
            ctx.lineWidth = 1.5 * ring.life + 0.5;
            ctx.stroke();
        }

        // 7. Restrained interaction sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx * dtScale;
            s.y += s.vy * dtScale;
            s.vx *= 0.93;
            s.vy *= 0.93;
            s.life -= s.decay * dtScale;

            if (s.life <= 0) {
                sparks.splice(i, 1);
                continue;
            }

            const sprite = getGlowSprite(s.hex);
            const r = s.size * s.life;
            ctx.globalAlpha = s.life * 0.85;
            ctx.drawImage(sprite, s.x - r, s.y - r, r * 2, r * 2);
        }
        ctx.globalAlpha = 1;
    }

    function ensureRunning() {
        if (!rafId && !isPaused && !document.hidden && ctx) {
            lastTime = 0;
            rafId = requestAnimationFrame(loop);
        }
    }

    function setPaused(paused) {
        isPaused = Boolean(paused);
        if (isPaused && rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
        } else {
            ensureRunning();
        }
    }

    function setLayer(layerName) {
        isShadow = layerName === 'bottom';
    }

    function setSector(sectorNum) {
        currentSector = SECTOR_PALETTES[sectorNum] ? sectorNum : 1;
    }

    function init() {
        canvas = document.getElementById('bg-canvas');
        if (!canvas) return;
        ctx = canvas.getContext('2d', { alpha: true });
        resize();
        window.addEventListener('resize', resize, { passive: true });
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) ensureRunning();
        });
        ensureRunning();
    }

    function setTheme(theme) {
        isDayTheme = theme === 'day';
    }

    CP.Backdrop = {
        setLayer,
        setSector,
        setTheme,
        setPaused,
        clearBeamPaths,
        setActiveBeamPaths,
        emitBurst,
        emitDimensionWave,
        emitVictoryBurst
    };
    window.addEventListener('DOMContentLoaded', init);
})(typeof window !== 'undefined' ? window : globalThis);
