/**
 * Chrono Prism - Pure Deterministic Raycasting Engine
 * Supports: dynamic grid sizes, multi-source, multi-color, additive color mixing,
 * half-silvered mirrors, beam splitters, filters, portals, and cycle protection.
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    // Allow running in Node.js for automated level verification
    const constants =
        typeof module !== 'undefined' && module.exports && !CP.TILE
            ? require('./constants.js')
            : CP;

    const { TILE, COLOR, DIRS, REFLECT_SLASH, REFLECT_BACKSLASH } = constants;

    /**
     * Trace all laser beams for a given board state.
     *
     * @param {Object} state
     *   - size: number (grid dimension N x N)
     *   - layers: { top: Cell[][], bottom: Cell[][] }
     *     where each Cell is { type, orient, color, dir }
     * @returns {Object}
     *   - segments: { top: Segment[], bottom: Segment[] }
     *     Segment = { r1, c1, r2, c2, color, stopHalfway?: boolean }
     *   - targetStates: Map-like object { "layer-r-c": { required, received, lit, wrong } }
     *   - activePortals: Set<string> ("r-c")
     *   - litCount: number
     *   - totalTargets: number
     *   - maxDepth: number
     */
    function traceAll(state) {
        const N = state.size;
        const segments = { top: [], bottom: [] };
        const targetReceived = {}; // key: "layer-r-c" -> bitmask
        const targetRequired = {}; // key: "layer-r-c" -> required color
        const activePortals = new Set();
        const hitHazards = new Set(); // key: "layer-r-c"
        const blockedGates = new Set(); // key: "layer-r-c"
        const visited = new Set(); // "layer|r|c|dir|color"
        let maxDepth = 0;

        // Collect all sources and targets across both layers
        const sources = [];
        ['top', 'bottom'].forEach((layerName) => {
            const grid = state.layers[layerName];
            for (let r = 0; r < N; r++) {
                for (let c = 0; c < N; c++) {
                    const cell = grid[r][c];
                    if (cell.type === TILE.SOURCE) {
                        sources.push({
                            layer: layerName,
                            r,
                            c,
                            dir: cell.dir,
                            color: cell.color || COLOR.CYAN
                        });
                    } else if (cell.type === TILE.TARGET) {
                        const key = `${layerName}-${r}-${c}`;
                        targetRequired[key] = cell.color || COLOR.ANY;
                        targetReceived[key] = 0;
                    }
                }
            }
        });

        // Iterative queue (avoids call stack issues completely)
        const queue = sources.map((s) => ({
            layer: s.layer,
            r: s.r,
            c: s.c,
            dir: s.dir,
            color: s.color,
            depth: 0
        }));

        const MAX_STEPS = 400;
        let steps = 0;

        while (queue.length > 0 && steps < MAX_STEPS) {
            steps++;
            const ray = queue.shift();
            const { layer, r, c, dir, color, depth } = ray;

            if (depth > 48) continue;
            if (depth > maxDepth) maxDepth = depth;

            const visitKey = `${layer}|${r}|${c}|${dir}|${color}`;
            if (visited.has(visitKey)) continue;
            visited.add(visitKey);

            const step = DIRS[dir];
            const nextR = r + step.dr;
            const nextC = c + step.dc;

            // Out of bounds -> draw stub to board edge
            if (nextR < 0 || nextR >= N || nextC < 0 || nextC >= N) {
                segments[layer].push({
                    r1: r,
                    c1: c,
                    r2: r + step.dr * 0.5,
                    c2: c + step.dc * 0.5,
                    color
                });
                continue;
            }

            const nextCell = state.layers[layer][nextR][nextC];

            // Wall -> stop cleanly at the wall's face (halfway between centers)
            if (nextCell.type === TILE.WALL) {
                segments[layer].push({
                    r1: r,
                    c1: c,
                    r2: r + step.dr * 0.5,
                    c2: c + step.dc * 0.5,
                    color
                });
                continue;
            }

            // Record segment from current cell center to next cell center
            segments[layer].push({
                r1: r,
                c1: c,
                r2: nextR,
                c2: nextC,
                color
            });

            switch (nextCell.type) {
                case TILE.EMPTY:
                case TILE.SOURCE:
                    queue.push({ layer, r: nextR, c: nextC, dir, color, depth });
                    break;

                case TILE.TARGET: {
                    const key = `${layer}-${nextR}-${nextC}`;
                    targetReceived[key] = (targetReceived[key] || 0) | color;
                    // Targets absorb the beam cleanly
                    break;
                }

                case TILE.PORTAL: {
                    const otherLayer = layer === 'top' ? 'bottom' : 'top';
                    activePortals.add(`${nextR}-${nextC}`);
                    // Teleport to same (r, c) on the other layer, preserving direction & color
                    queue.push({
                        layer: otherLayer,
                        r: nextR,
                        c: nextC,
                        dir,
                        color,
                        depth: depth + 1
                    });
                    break;
                }

                case TILE.MIRROR:
                case TILE.LOCKED_MIRROR:
                case TILE.PORTABLE_MIRROR: {
                    const newDir =
                        nextCell.orient === 0
                            ? REFLECT_SLASH[dir]
                            : REFLECT_BACKSLASH[dir];
                    queue.push({
                        layer,
                        r: nextR,
                        c: nextC,
                        dir: newDir,
                        color,
                        depth: depth + 1
                    });
                    break;
                }

                case TILE.HALF_MIRROR: {
                    const reflectDir =
                        nextCell.orient === 0
                            ? REFLECT_SLASH[dir]
                            : REFLECT_BACKSLASH[dir];
                    // Both reflect 90 degrees AND transmit straight through
                    queue.push({
                        layer,
                        r: nextR,
                        c: nextC,
                        dir: reflectDir,
                        color,
                        depth: depth + 1
                    });
                    queue.push({
                        layer,
                        r: nextR,
                        c: nextC,
                        dir,
                        color,
                        depth: depth + 1
                    });
                    break;
                }

                case TILE.SPLITTER: {
                    const dirA = (dir + 1) % 4;
                    const dirB = (dir + 3) % 4;
                    queue.push({ layer, r: nextR, c: nextC, dir: dirA, color, depth: depth + 1 });
                    queue.push({ layer, r: nextR, c: nextC, dir: dirB, color, depth: depth + 1 });
                    break;
                }

                case TILE.FILTER: {
                    const outColor = nextCell.color || color;
                    queue.push({
                        layer,
                        r: nextR,
                        c: nextC,
                        dir,
                        color: outColor,
                        depth: depth + 1
                    });
                    break;
                }

                case TILE.PHASE_GATE: {
                    // Passes ONLY if incoming beam color matches the gate's color
                    if (color === nextCell.color) {
                        queue.push({ layer, r: nextR, c: nextC, dir, color, depth });
                    } else {
                        blockedGates.add(`${layer}-${nextR}-${nextC}`);
                    }
                    break;
                }

                case TILE.HAZARD: {
                    // Volatile core overloaded — blocks win condition!
                    hitHazards.add(`${layer}-${nextR}-${nextC}`);
                    break;
                }

                default:
                    queue.push({ layer, r: nextR, c: nextC, dir, color, depth });
                    break;
            }
        }

        // Evaluate target satisfaction
        const targetStates = {};
        let litCount = 0;
        const targetKeys = Object.keys(targetRequired);

        for (const key of targetKeys) {
            const req = targetRequired[key];
            const rec = targetReceived[key] || 0;
            let lit = false;
            let wrong = false;

            if (rec !== 0) {
                if (req === COLOR.ANY) {
                    lit = true;
                } else if (rec === req) {
                    lit = true;
                } else {
                    wrong = true;
                }
            }

            if (lit) litCount++;
            targetStates[key] = { required: req, received: rec, lit, wrong };
        }

        return {
            segments,
            targetStates,
            activePortals,
            hitHazards,
            blockedGates,
            litCount,
            totalTargets: targetKeys.length,
            isWon: targetKeys.length > 0 && litCount === targetKeys.length && hitHazards.size === 0,
            maxDepth
        };
    }

    CP.Raycaster = { traceAll };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { traceAll };
    }
})(typeof window !== 'undefined' ? window : globalThis);
