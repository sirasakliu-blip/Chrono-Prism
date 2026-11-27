/**
 * Chrono Prism - Main Game Controller
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    const STAR_POLYGON = '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>';
    const LOCK_SVG = '<svg class="lock-icon" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>';

    let currentLevelIdx = 0;
    let activeLayer = 'top';
    let state = null;
    let moveCount = 0;
    let history = [];
    let isLevelWon = false;
    let winTimer = null;
    let layerSyncTimer = null;
    let lastTraceResult = null;

    function syncBackdropPause() {
        if (CP.Backdrop && CP.Backdrop.setPaused) {
            CP.Backdrop.setPaused(isAnyModalOpen());
        }
    }

    function buildStarsMarkup(earned, maxStars, cls) {
        let html = '';
        for (let i = 1; i <= maxStars; i++) {
            html += `<svg class="${cls}${i <= earned ? ' earned' : ''}" viewBox="0 0 24 24">${STAR_POLYGON}</svg>`;
        }
        return html;
    }

    function cloneState(s) {
        return {
            levelId: s.levelId,
            size: s.size,
            portableRemaining: s.portableRemaining,
            portableTotal: s.portableTotal,
            layers: {
                top: s.layers.top.map((row) => row.map((cell) => ({ ...cell }))),
                bottom: s.layers.bottom.map((row) => row.map((cell) => ({ ...cell })))
            }
        };
    }

    function pushHistory() {
        history.push({
            state: cloneState(state),
            moveCount,
            activeLayer
        });
        if (history.length > 60) history.shift();
    }

    function updateHUD(traceResult) {
        const level = CP.LEVELS[currentLevelIdx];
        document.getElementById('level-indicator').textContent = `LV.${String(level.id).padStart(2, '0')}`;
        document.getElementById('level-name').textContent = level.title;
        document.getElementById('lit-targets').textContent = traceResult.litCount;
        document.getElementById('total-targets').textContent = traceResult.totalTargets;
        document.getElementById('moves-counter').textContent = `${moveCount} / ${level.par}`;
        const hintEl = document.getElementById('level-hint');
        if (traceResult.hitHazards && traceResult.hitHazards.size > 0) {
            hintEl.textContent = 'คำเตือน: ลำแสงพุ่งชนแกนอันตรายสีแดง! ต้องเบี่ยงลำแสงหลบออกจึงจะผ่านด่านได้';
            hintEl.style.color = '#fb7185';
        } else {
            hintEl.textContent = level.hint || '';
            hintEl.style.color = '';
        }

        const invBadge = document.getElementById('inventory-badge');
        if (state.portableTotal > 0) {
            invBadge.classList.remove('hidden');
            document.getElementById('portable-count').textContent =
                `${state.portableRemaining}/${state.portableTotal}`;
        } else {
            invBadge.classList.add('hidden');
        }

        document.getElementById('btn-undo').disabled = history.length === 0 || isLevelWon;
    }

    function syncBeamSparkles() {
        if (!lastTraceResult || !state || !CP.Backdrop || !CP.Backdrop.setActiveBeamPaths) return;
        const segs = activeLayer === 'bottom'
            ? lastTraceResult.segments.bottom
            : lastTraceResult.segments.top;
        const layerGrid = activeLayer === 'bottom' ? state.layers.bottom : state.layers.top;
        const data = CP.Renderer.getScreenBeamData(activeLayer, segs, layerGrid);
        CP.Backdrop.setActiveBeamPaths(data.segments, data.junctions);
    }

    function recalculate(playSound) {
        const prevTargets = lastTraceResult ? lastTraceResult.targetStates : {};
        const res = CP.Raycaster.traceAll(state);
        lastTraceResult = res;
        CP.Renderer.renderBeams(res);
        updateHUD(res);
        requestAnimationFrame(syncBeamSparkles);

        // Emit luminous burst on newly-ignited targets
        if (playSound && CP.Backdrop && CP.Backdrop.emitBurst) {
            Object.keys(res.targetStates).forEach((key) => {
                const nowLit = res.targetStates[key].lit;
                const wasLit = prevTargets[key] && prevTargets[key].lit;
                if (nowLit && !wasLit) {
                    const [lName, rStr, cStr] = key.split('-');
                    const pos = CP.Renderer.getCellScreenCenter(lName, Number(rStr), Number(cStr));
                    const colorHex = (CP.COLOR_META[res.targetStates[key].required] || CP.COLOR_META[0]).hex;
                    if (pos) {
                        CP.Backdrop.emitBurst(pos.x, pos.y, colorHex, 16, 68);
                    }
                }
            });
        }

        if (playSound) {
            CP.Audio.playCrystalNote(res.maxDepth);
        }

        if (res.isWon && !isLevelWon) {
            isLevelWon = true;
            document.getElementById('btn-undo').disabled = true;
            const level = CP.LEVELS[currentLevelIdx];
            const stars = CP.Storage.recordWin(level.id, moveCount, level.par);
            CP.Audio.playWinChord();
            if (CP.Backdrop && CP.Backdrop.emitVictoryBurst) {
                CP.Backdrop.emitVictoryBurst();
            }

            clearTimeout(winTimer);
            const isFinalLevel = currentLevelIdx === CP.LEVELS.length - 1;
            if (isFinalLevel && CP.Feedback && CP.Feedback.openModal) {
                winTimer = setTimeout(() => {
                    CP.Feedback.openModal({
                        required: true,
                        onSubmitted: () => showWinModal(level, stars)
                    });
                }, 620);
            } else {
                winTimer = setTimeout(() => showWinModal(level, stars), 560);
            }
        }
    }

    function showWinModal(level, stars) {
        const isLast = currentLevelIdx === CP.LEVELS.length - 1;
        document.getElementById('win-title').textContent = isLast
            ? 'ALL SECTORS ALIGNED'
            : 'RESONANCE ACHIEVED';
        document.getElementById('win-desc').textContent = isLast
            ? `คุณพิชิตการทดสอบแสงครบทั้ง ${CP.LEVELS.length} ด่านอย่างสมบูรณ์`
            : `ด่าน LV.${String(level.id).padStart(2, '0')} — ${level.title} ปลดล็อกด่านถัดไปเรียบร้อยแล้ว`;
        document.getElementById('win-stars').innerHTML = buildStarsMarkup(stars, 3, 'win-star');
        document.getElementById('win-moves').textContent = moveCount;
        document.getElementById('win-par').textContent = level.par;
        document.getElementById('btn-next').textContent = isLast ? 'Replay Lv.01' : 'Next Sector';
        document.getElementById('win-modal').classList.remove('hidden');
        syncBackdropPause();
    }

    function loadLevel(requestedIdx) {
        clearTimeout(winTimer);
        const save = CP.Storage.load();
        const clampedIdx = Math.max(0, Math.min(CP.LEVELS.length - 1, requestedIdx));

        // Enforce strict sequential progression: cannot jump ahead of highest unlocked level
        const safeIdx = CP.Storage.isLevelUnlocked(clampedIdx, CP.LEVELS, save)
            ? clampedIdx
            : CP.Storage.getHighestUnlockedIdx(CP.LEVELS, save);

        currentLevelIdx = safeIdx;
        CP.Storage.setLastLevel(currentLevelIdx);

        const level = CP.LEVELS[currentLevelIdx];
        const sectorNum = level.sectorId || (Math.floor(currentLevelIdx / 3) + 1);
        document.body.dataset.sector = String(sectorNum);
        if (CP.Backdrop) CP.Backdrop.setSector(sectorNum);
        if (CP.Audio && CP.Audio.setSector) CP.Audio.setSector(sectorNum);

        state = CP.buildLevelState(level);
        activeLayer = 'top';
        moveCount = 0;
        history = [];
        isLevelWon = false;

        document.getElementById('win-modal').classList.add('hidden');
        document.getElementById('levels-modal').classList.add('hidden');
        syncBackdropPause();

        CP.Renderer.updateDimensionUI(activeLayer);
        if (CP.Backdrop) CP.Backdrop.setLayer(activeLayer);
        CP.Audio.setLayerMood(activeLayer);
        CP.Renderer.renderBoard(state, handleCellClick, handleCellRightClick);
        recalculate(false);
    }

    function handleCellClick(layerName, r, c) {
        if (isLevelWon || activeLayer !== layerName) return;
        const { TILE } = CP;
        const cell = state.layers[layerName][r][c];

        // 1. Smoothly rotate existing Mirror or Half-Mirror in-place
        if (cell.type === TILE.MIRROR || cell.type === TILE.HALF_MIRROR) {
            pushHistory();
            cell.orient = cell.orient === 0 ? 1 : 0;
            moveCount++;
            CP.Renderer.updateMirrorInPlace(layerName, r, c, cell.orient);
            const pos = CP.Renderer.triggerCellRipple(layerName, r, c);
            if (pos && CP.Backdrop) CP.Backdrop.emitBurst(pos.x, pos.y, null, 8, 34);
            recalculate(true);
            return;
        }

        // 2. Place a Portable Mirror on an Empty cell
        if (cell.type === TILE.EMPTY && state.portableRemaining > 0) {
            pushHistory();
            cell.type = TILE.PORTABLE_MIRROR;
            cell.orient = 0;
            state.portableRemaining--;
            moveCount++;
            CP.Audio.playPlace();
            CP.Renderer.renderBoard(state, handleCellClick, handleCellRightClick);
            const pos = CP.Renderer.triggerCellRipple(layerName, r, c);
            if (pos && CP.Backdrop) CP.Backdrop.emitBurst(pos.x, pos.y, '#fbbf24', 10, 40);
            recalculate(true);
            return;
        }

        // 3. Cycle Portable Mirror: '/' -> '\' -> remove back to inventory
        if (cell.type === TILE.PORTABLE_MIRROR) {
            pushHistory();
            if (cell.orient === 0) {
                cell.orient = 1;
                moveCount++;
                CP.Renderer.updateMirrorInPlace(layerName, r, c, cell.orient);
                const pos = CP.Renderer.triggerCellRipple(layerName, r, c);
                if (pos && CP.Backdrop) CP.Backdrop.emitBurst(pos.x, pos.y, '#fbbf24', 8, 34);
                recalculate(true);
            } else {
                cell.type = TILE.EMPTY;
                cell.orient = 0;
                state.portableRemaining++;
                CP.Audio.playRemove();
                CP.Renderer.renderBoard(state, handleCellClick, handleCellRightClick);
                recalculate(false);
            }
        }
    }

    function handleCellRightClick(layerName, r, c) {
        if (isLevelWon || activeLayer !== layerName) return;
        const { TILE } = CP;
        const cell = state.layers[layerName][r][c];

        if (cell.type === TILE.PORTABLE_MIRROR) {
            pushHistory();
            cell.type = TILE.EMPTY;
            cell.orient = 0;
            state.portableRemaining++;
            CP.Audio.playRemove();
            CP.Renderer.renderBoard(state, handleCellClick, handleCellRightClick);
            recalculate(false);
        }
    }

    function undo() {
        if (isLevelWon || history.length === 0) return;
        const snap = history.pop();
        state = snap.state;
        moveCount = snap.moveCount;
        activeLayer = snap.activeLayer;
        CP.Audio.playRemove();
        CP.Renderer.updateDimensionUI(activeLayer);
        if (CP.Backdrop) CP.Backdrop.setLayer(activeLayer);
        CP.Audio.setLayerMood(activeLayer);
        CP.Renderer.renderBoard(state, handleCellClick, handleCellRightClick);
        recalculate(false);
    }

    function setDimension(targetLayer) {
        if (isLevelWon || activeLayer === targetLayer) return;
        activeLayer = targetLayer;
        clearTimeout(layerSyncTimer);

        // 1. Trigger GPU CSS transform FIRST for 0ms input latency
        CP.Renderer.updateDimensionUI(activeLayer);

        // 2. Fade out old beam scatter smoothly & update layer mood
        if (CP.Backdrop) {
            if (CP.Backdrop.clearBeamPaths) CP.Backdrop.clearBeamPaths();
            CP.Backdrop.setLayer(activeLayer);
        }

        // 3. Schedule audio on next microtask so visual frame commits instantly
        Promise.resolve().then(() => CP.Audio.playDimensionShift(activeLayer === 'bottom'));

        // 4. Fade in new layer's optical scatter (0 DOM queries via cached affine basis!)
        layerSyncTimer = setTimeout(syncBeamSparkles, 150);
    }

    function toggleDimension() {
        setDimension(activeLayer === 'top' ? 'bottom' : 'top');
    }

    function applyTheme(theme) {
        const isDay = theme === 'day';
        document.body.dataset.theme = isDay ? 'day' : 'night';
        const sun = document.getElementById('icon-theme-sun');
        const moon = document.getElementById('icon-theme-moon');
        if (sun) sun.classList.toggle('hidden', isDay);
        if (moon) moon.classList.toggle('hidden', !isDay);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', isDay ? '#eef3fa' : '#060714');
        if (CP.Backdrop && CP.Backdrop.setTheme) CP.Backdrop.setTheme(isDay ? 'day' : 'night');
    }

    function toggleTheme() {
        const next = document.body.dataset.theme === 'day' ? 'night' : 'day';
        applyTheme(next);
        CP.Storage.setTheme(next);
    }

    function toggleMute() {
        const nextMuted = !CP.Audio.getMuted();
        CP.Audio.setMuted(nextMuted);
        CP.Storage.setMuted(nextMuted);
        updateMuteButton();
    }

    function updateMuteButton() {
        const btn = document.getElementById('btn-mute');
        const muted = CP.Audio.getMuted();
        btn.classList.toggle('muted', muted);
        document.getElementById('icon-sound-on').classList.toggle('hidden', muted);
        document.getElementById('icon-sound-off').classList.toggle('hidden', !muted);
    }

    function renderLevelSelectModal() {
        const container = document.getElementById('levels-list');
        const save = CP.Storage.load();
        container.innerHTML = '';

        const sectors = [];
        const sectorMap = new Map();
        CP.LEVELS.forEach((lvl, idx) => {
            if (!sectorMap.has(lvl.sector)) {
                const group = { name: lvl.sector, items: [] };
                sectorMap.set(lvl.sector, group);
                sectors.push(group);
            }
            sectorMap.get(lvl.sector).items.push({ lvl, idx });
        });

        let totalStars = 0;
        Object.values(save.completed).forEach((entry) => {
            totalStars += entry.stars || 0;
        });
        document.getElementById('total-stars-label').textContent =
            `${totalStars} / ${CP.LEVELS.length * 3}`;

        sectors.forEach((sec, secIdx) => {
            const section = document.createElement('div');
            section.className = 'sector-section';
            const secId = (sec.items[0] && sec.items[0].lvl.sectorId) || (secIdx + 1);
            section.dataset.sector = String(secId);

            const clearedInSector = sec.items.filter(({ lvl }) => Boolean(save.completed[lvl.id])).length;

            const header = document.createElement('div');
            header.className = 'sector-header';
            header.innerHTML = `
                <h3 class="sector-title">${sec.name}</h3>
                <span class="sector-progress">${clearedInSector}/${sec.items.length} CLEARED</span>
            `;
            section.appendChild(header);

            const grid = document.createElement('div');
            grid.className = 'level-grid';

            sec.items.forEach(({ lvl, idx }) => {
                const unlocked = CP.Storage.isLevelUnlocked(idx, CP.LEVELS, save);
                const record = save.completed[lvl.id];

                const card = document.createElement('button');
                card.type = 'button';
                card.className = 'level-card';

                if (!unlocked) {
                    card.classList.add('locked');
                    card.disabled = true;
                    const prevCode = `LV.${String(CP.LEVELS[idx - 1].id).padStart(2, '0')}`;
                    card.innerHTML = `
                        <div class="level-card-top">
                            <span>LV.${String(lvl.id).padStart(2, '0')} · ${lvl.size}×${lvl.size}</span>
                            ${LOCK_SVG}
                        </div>
                        <div class="level-card-name">Locked Sector</div>
                        <div class="level-card-meta">ผ่านด่าน ${prevCode} เพื่อปลดล็อก</div>
                    `;
                } else {
                    if (idx === currentLevelIdx) card.classList.add('active');
                    if (record) card.classList.add('completed');

                    const earnedStars = record ? record.stars : 0;
                    const metaParts = [`PAR ${lvl.par}`];
                    if (lvl.portableMirrors) metaParts.push(`MIRRORS ×${lvl.portableMirrors}`);
                    if (record) metaParts.push(`BEST ${record.bestMoves}`);

                    card.innerHTML = `
                        <div class="level-card-top">
                            <span>LV.${String(lvl.id).padStart(2, '0')} · ${lvl.size}×${lvl.size}</span>
                            <span class="star-row">${buildStarsMarkup(earnedStars, 3, 'star-pip')}</span>
                        </div>
                        <div class="level-card-name">${lvl.title}</div>
                        <div class="level-card-meta">${metaParts.join(' · ')}</div>
                    `;

                    card.addEventListener('click', () => {
                        CP.Audio.init();
                        loadLevel(idx);
                    });
                }

                grid.appendChild(card);
            });

            section.appendChild(grid);
            container.appendChild(section);
        });
    }

    function closeRulesModal() {
        CP.Storage.markGuideSeen();
        document.getElementById('rules-modal').classList.add('hidden');
        syncBackdropPause();
    }

    function isAnyModalOpen() {
        return (
            !document.getElementById('rules-modal').classList.contains('hidden') ||
            !document.getElementById('levels-modal').classList.contains('hidden') ||
            !document.getElementById('win-modal').classList.contains('hidden') ||
            !document.getElementById('feedback-modal').classList.contains('hidden')
        );
    }

    function bindEvents() {
        document.getElementById('btn-start').addEventListener('click', () => {
            CP.Audio.init();
            closeRulesModal();
        });

        document.getElementById('btn-close-rules').addEventListener('click', closeRulesModal);

        document.getElementById('btn-help').addEventListener('click', () => {
            document.getElementById('rules-modal').classList.remove('hidden');
            syncBackdropPause();
        });

        document.getElementById('btn-levels').addEventListener('click', () => {
            renderLevelSelectModal();
            document.getElementById('levels-modal').classList.remove('hidden');
            syncBackdropPause();
        });

        document.getElementById('btn-close-levels').addEventListener('click', () => {
            document.getElementById('levels-modal').classList.add('hidden');
            syncBackdropPause();
        });

        document.getElementById('btn-theme').addEventListener('click', toggleTheme);
        document.getElementById('btn-mute').addEventListener('click', toggleMute);
        document.getElementById('btn-swap').addEventListener('click', toggleDimension);
        document.getElementById('tab-layer-top').addEventListener('click', () => setDimension('top'));
        document.getElementById('tab-layer-bottom').addEventListener('click', () => setDimension('bottom'));
        document.getElementById('btn-undo').addEventListener('click', undo);

        document.getElementById('btn-reset').addEventListener('click', () => {
            CP.Audio.init();
            loadLevel(currentLevelIdx);
        });

        document.getElementById('btn-next').addEventListener('click', () => {
            CP.Audio.init();
            const nextIdx = (currentLevelIdx + 1) % CP.LEVELS.length;
            loadLevel(nextIdx);
        });

        document.getElementById('btn-replay').addEventListener('click', () => {
            CP.Audio.init();
            loadLevel(currentLevelIdx);
        });

        // Keyboard Shortcuts
        window.addEventListener('keydown', (e) => {
            if (e.repeat) return;
            if (e.code === 'Escape') {
                closeRulesModal();
                document.getElementById('levels-modal').classList.add('hidden');
                if (!CP.Feedback || !CP.Feedback.isRequired || !CP.Feedback.isRequired()) {
                    document.getElementById('feedback-modal').classList.add('hidden');
                }
                syncBackdropPause();
                return;
            }
            const tag = e.target && e.target.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;
            if (isAnyModalOpen()) return;

            if (e.code === 'Space') {
                e.preventDefault();
                toggleDimension();
            } else if (e.code === 'KeyZ') {
                e.preventDefault();
                undo();
            } else if (e.code === 'KeyR') {
                e.preventDefault();
                loadLevel(currentLevelIdx);
            } else if (e.code === 'KeyM') {
                toggleMute();
            } else if (e.code === 'KeyT') {
                toggleTheme();
            } else if (e.code === 'KeyL') {
                renderLevelSelectModal();
                document.getElementById('levels-modal').classList.remove('hidden');
            } else if (e.code === 'KeyH') {
                document.getElementById('rules-modal').classList.remove('hidden');
            }
        });

        let resizeRaf = null;
        const handleViewportChange = () => {
            if (!state) return;
            cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
                CP.Renderer.updateResponsiveSizing(state.size);
                if (lastTraceResult) {
                    CP.Renderer.renderBeams(lastTraceResult);
                    syncBeamSparkles();
                }
            });
        };
        window.addEventListener('resize', handleViewportChange, { passive: true });
        window.addEventListener('orientationchange', () => setTimeout(handleViewportChange, 150), { passive: true });

        // ResizeObserver handles iOS Safari / Android Chrome dynamic address bar changes
        const sceneEl = document.querySelector('.scene');
        if (sceneEl && typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(handleViewportChange);
            ro.observe(sceneEl);
        }
    }

    function init() {
        const save = CP.Storage.load();
        applyTheme(save.theme || 'night');
        CP.Audio.setMuted(save.muted);
        updateMuteButton();
        bindEvents();

        const startIdx = CP.Storage.isLevelUnlocked(save.lastLevelIdx || 0, CP.LEVELS, save)
            ? (save.lastLevelIdx || 0)
            : CP.Storage.getHighestUnlockedIdx(CP.LEVELS, save);
        loadLevel(startIdx);

        // Only auto-show Field Manual on first-ever session
        if (!save.guideSeen && Object.keys(save.completed).length === 0) {
            document.getElementById('rules-modal').classList.remove('hidden');
        }
        syncBackdropPause();
    }

    CP.getCurrentLevel = () => CP.LEVELS[currentLevelIdx] || null;

    window.addEventListener('DOMContentLoaded', init);
})(typeof window !== 'undefined' ? window : globalThis);
