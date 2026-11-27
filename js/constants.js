/**
 * Chrono Prism - Core Constants, Tile Types, Colors & Direction Tables
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    // Tile Types
    const TILE = Object.freeze({
        EMPTY: 0,
        SOURCE: 1,
        MIRROR: 2,          // Rotatable mirror ('/' or '\')
        SPLITTER: 3,        // Crystal splitter (splits perpendicular)
        PORTAL: 4,          // Dimensional portal (top <-> bottom)
        WALL: 5,            // Solid opaque wall
        LOCKED_MIRROR: 6,   // Fixed non-rotatable mirror
        HALF_MIRROR: 7,     // Rotatable half-silvered mirror (reflects 90° + passes straight)
        FILTER: 8,          // Color converter crystal (changes beam color, passes straight)
        TARGET: 9,          // Resonance target crystal
        PORTABLE_MIRROR: 10,// Player-placed mirror from inventory
        PHASE_GATE: 11,     // Color-locked gate: only lets matching beam color pass
        HAZARD: 12          // Volatile core: MUST NOT be hit by any laser beam
    });

    // Color Bitmask (Additive Spectrum)
    const COLOR = Object.freeze({
        ANY: 0,      // Target accepts any beam color
        CYAN: 1,     // Primary 1
        MAGENTA: 2,  // Primary 2
        VIOLET: 3,   // Cyan + Magenta
        GOLD: 4,     // Primary 3
        EMERALD: 5,  // Cyan + Gold
        CORAL: 6,    // Magenta + Gold
        WHITE: 7     // Cyan + Magenta + Gold (Prismatic)
    });

    const COLOR_META = Object.freeze({
        [COLOR.ANY]:     { hex: '#00ff88', name: 'Any',     th: 'สีใดก็ได้' },
        [COLOR.CYAN]:    { hex: '#00f0ff', name: 'Cyan',    th: 'ฟ้า (Cyan)' },
        [COLOR.MAGENTA]: { hex: '#e040fb', name: 'Orchid',  th: 'ม่วงชมพู (Orchid)' },
        [COLOR.VIOLET]:  { hex: '#6366f1', name: 'Indigo',  th: 'คราม (Cyan+Orchid)' },
        [COLOR.GOLD]:    { hex: '#ffd000', name: 'Gold',    th: 'ทอง (Gold)' },
        [COLOR.EMERALD]: { hex: '#00ff88', name: 'Emerald', th: 'มรกต (Cyan+Gold)' },
        [COLOR.CORAL]:   { hex: '#fb923c', name: 'Amber',   th: 'ส้ม (Orchid+Gold)' },
        [COLOR.WHITE]:   { hex: '#ffffff', name: 'Prism',   th: 'ขาว (ครบ 3 สี)' }
    });

    // Directions: 0=Right, 1=Down, 2=Left, 3=Up
    const DIRS = Object.freeze([
        { dr: 0, dc: 1 },
        { dr: 1, dc: 0 },
        { dr: 0, dc: -1 },
        { dr: -1, dc: 0 }
    ]);

    // Mirror Orientations: 0 = Slash '/', 1 = Backslash '\'
    // Reflect mapping: incoming dir -> outgoing dir
    const REFLECT_SLASH     = Object.freeze([3, 2, 1, 0]);
    const REFLECT_BACKSLASH = Object.freeze([1, 0, 3, 2]);

    const STORAGE_KEY = 'chrono_prism_v2_save';

    CP.TILE = TILE;
    CP.COLOR = COLOR;
    CP.COLOR_META = COLOR_META;
    CP.DIRS = DIRS;
    CP.REFLECT_SLASH = REFLECT_SLASH;
    CP.REFLECT_BACKSLASH = REFLECT_BACKSLASH;
    CP.STORAGE_KEY = STORAGE_KEY;

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { TILE, COLOR, COLOR_META, DIRS, REFLECT_SLASH, REFLECT_BACKSLASH, STORAGE_KEY };
    }
})(typeof window !== 'undefined' ? window : globalThis);
