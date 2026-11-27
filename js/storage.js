/**
 * Chrono Prism - LocalStorage Persistence & Progression Locking
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    function defaultData() {
        return {
            muted: false,
            theme: 'night',
            guideSeen: false,
            completed: {}, // { [levelId]: { stars: 1-3, bestMoves: number } }
            lastLevelIdx: 0
        };
    }

    function load() {
        try {
            const raw = localStorage.getItem(CP.STORAGE_KEY);
            if (!raw) return defaultData();
            const parsed = JSON.parse(raw);
            return Object.assign(defaultData(), parsed, {
                completed: Object.assign({}, parsed.completed || {})
            });
        } catch (_) {
            return defaultData();
        }
    }

    function save(data) {
        try {
            localStorage.setItem(CP.STORAGE_KEY, JSON.stringify(data));
        } catch (_) {
            // Storage quota or private mode
        }
    }

    /**
     * Level 0 (LV.01) is always unlocked.
     * Level idx > 0 requires LEVELS[idx - 1] to be completed.
     */
    function isLevelUnlocked(idx, levels, data) {
        if (idx <= 0) return true;
        const saveData = data || load();
        const prevLevel = levels[idx - 1];
        if (!prevLevel) return false;
        return Boolean(saveData.completed && saveData.completed[prevLevel.id]);
    }

    /**
     * Return highest unlocked level index.
     */
    function getHighestUnlockedIdx(levels, data) {
        const saveData = data || load();
        let highest = 0;
        for (let i = 1; i < levels.length; i++) {
            if (isLevelUnlocked(i, levels, saveData)) {
                highest = i;
            } else {
                break;
            }
        }
        return highest;
    }

    function recordWin(levelId, moves, par) {
        const data = load();
        const stars = moves <= par ? 3 : moves <= par + 2 ? 2 : 1;
        const prev = data.completed[levelId];
        if (!prev) {
            data.completed[levelId] = { stars, bestMoves: moves };
        } else {
            data.completed[levelId] = {
                stars: Math.max(prev.stars, stars),
                bestMoves: Math.min(prev.bestMoves, moves)
            };
        }
        data.guideSeen = true;
        save(data);
        return stars;
    }

    function markGuideSeen() {
        const data = load();
        if (!data.guideSeen) {
            data.guideSeen = true;
            save(data);
        }
    }

    function setMuted(muted) {
        const data = load();
        data.muted = Boolean(muted);
        save(data);
    }

    function setLastLevel(idx) {
        const data = load();
        data.lastLevelIdx = idx;
        save(data);
    }

    function setTheme(theme) {
        const data = load();
        data.theme = theme === 'day' ? 'day' : 'night';
        save(data);
    }

    CP.Storage = {
        load,
        save,
        isLevelUnlocked,
        getHighestUnlockedIdx,
        recordWin,
        markGuideSeen,
        setMuted,
        setTheme,
        setLastLevel
    };
})(typeof window !== 'undefined' ? window : globalThis);
