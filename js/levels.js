/**
 * Chrono Prism - 24 Handcrafted Levels across 4 Themed Sectors (6 Levels / Sector)
 *
 * Tile Types: SOURCE, MIRROR, SPLITTER, PORTAL, WALL, LOCKED_MIRROR, HALF_MIRROR, FILTER, TARGET
 * Directions: 0=Right, 1=Down, 2=Left, 3=Up
 * Orientations: 0=Slash '/', 1=Backslash '\'
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});
    const constants =
        typeof module !== 'undefined' && module.exports && !CP.TILE
            ? require('./constants.js')
            : CP;

    const { TILE, COLOR } = constants;

    const LEVELS = [
        // =====================================================================
        // SECTOR I — AWAKENING (5x5, Astral Sapphire, Levels 1-6)
        // =====================================================================
        {
            id: 1,
            sectorId: 1,
            sector: 'SECTOR I — AWAKENING',
            title: 'First Resonance',
            size: 5,
            par: 4,
            portableMirrors: 0,
            hint: 'หมุนกระจกเพื่อส่งลำแสงลงหลุมมิติไปยังชั้นล่าง แล้วสะท้อนกลับขึ้นมาสู่เป้าหมาย (ระวังแกนอันตรายสีแดง!)',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 1, type: TILE.WALL },
                { r: 1, c: 2, type: TILE.PORTAL },
                { r: 1, c: 3, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 2, c: 0, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.WALL },
                { r: 3, c: 1, type: TILE.HAZARD },
                { r: 3, c: 2, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.MIRROR, orient: 1 },
                { r: 4, c: 4, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 0, c: 0, type: TILE.HAZARD },
                { r: 1, c: 0, type: TILE.MIRROR, orient: 1 },
                { r: 1, c: 2, type: TILE.PORTAL },
                { r: 2, c: 1, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 3, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 3, c: 2, type: TILE.PORTAL },
                { r: 4, c: 0, type: TILE.HAZARD }
            ]
        },
        {
            id: 2,
            sectorId: 1,
            sector: 'SECTOR I — AWAKENING',
            title: 'Dual Prism',
            size: 5,
            par: 5,
            portableMirrors: 0,
            hint: 'คริสตัลแยกแสงแตกเลเซอร์ออก 2 ทาง ระวังอย่าหมุนกระจกผิดมุมไปโดนแกนอันตรายสีแดง!',
            top: [
                { r: 0, c: 0, type: TILE.HAZARD },
                { r: 0, c: 2, type: TILE.SOURCE, dir: 1, color: COLOR.CYAN },
                { r: 0, c: 4, type: TILE.HAZARD },
                { r: 1, c: 0, type: TILE.MIRROR, orient: 1 },
                { r: 1, c: 2, type: TILE.SPLITTER },
                { r: 1, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 2, c: 2, type: TILE.WALL },
                { r: 3, c: 0, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.WALL },
                { r: 3, c: 3, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.MIRROR, orient: 1 },
                { r: 4, c: 4, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 0, c: 2, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 1, c: 4, type: TILE.WALL },
                { r: 2, c: 1, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 3, c: 0, type: TILE.PORTAL },
                { r: 3, c: 1, type: TILE.HAZARD },
                { r: 3, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 3, c: 3, type: TILE.PORTAL },
                { r: 4, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 2, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 4, c: 3, type: TILE.WALL }
            ]
        },
        {
            id: 3,
            sectorId: 1,
            sector: 'SECTOR I — AWAKENING',
            title: 'Half-Phase',
            size: 5,
            par: 6,
            portableMirrors: 0,
            hint: 'กระจกครึ่งเงาจะทั้งสะท้อนและทะลุตรง ต้องวางมุมให้ทั้ง 2 สายหลบแกนอันตรายสีแดงไปพร้อมกัน!',
            top: [
                { r: 0, c: 0, type: TILE.HAZARD },
                { r: 0, c: 2, type: TILE.MIRROR, orient: 1 },
                { r: 0, c: 3, type: TILE.PORTAL },
                { r: 1, c: 4, type: TILE.WALL },
                { r: 2, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 2, c: 2, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 2, c: 4, type: TILE.LOCKED_MIRROR, orient: 1 },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 3, c: 2, type: TILE.HAZARD },
                { r: 4, c: 0, type: TILE.WALL },
                { r: 4, c: 2, type: TILE.PORTAL },
                { r: 4, c: 4, type: TILE.MIRROR, orient: 1 }
            ],
            bottom: [
                { r: 0, c: 0, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 0, c: 2, type: TILE.WALL },
                { r: 0, c: 3, type: TILE.PORTAL },
                { r: 0, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 2, type: TILE.HAZARD },
                { r: 2, c: 0, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 2, c: 3, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 3, c: 4, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 4, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 2, type: TILE.PORTAL },
                { r: 4, c: 4, type: TILE.HAZARD }
            ]
        },
        {
            id: 4,
            sectorId: 2,
            sector: 'SECTOR II — ECHO CHAMBER',
            title: 'Echo Chamber',
            size: 5,
            par: 5,
            portableMirrors: 0,
            hint: 'หลบแกนอันตรายสีแดงทั้ง 2 ชั้น พร้อมส่งแสงข้ามหลุมมิติไปกลับอ้อมกำแพงทึบแสง',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 1, color: COLOR.CYAN },
                { r: 0, c: 1, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.WALL },
                { r: 1, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 2, type: TILE.PORTAL },
                { r: 1, c: 4, type: TILE.HAZARD },
                { r: 2, c: 1, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 3, c: 0, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 3, c: 2, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.HAZARD },
                { r: 4, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 3, type: TILE.TARGET, color: COLOR.CYAN }
            ],
            bottom: [
                { r: 0, c: 4, type: TILE.HAZARD },
                { r: 1, c: 1, type: TILE.WALL },
                { r: 1, c: 2, type: TILE.PORTAL },
                { r: 1, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 2, c: 1, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 3, c: 0, type: TILE.HAZARD },
                { r: 3, c: 2, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.MIRROR, orient: 1 },
                { r: 4, c: 4, type: TILE.HAZARD }
            ]
        },
        {
            id: 5,
            sectorId: 2,
            sector: 'SECTOR II — ECHO CHAMBER',
            title: 'Twin Split',
            size: 5,
            par: 5,
            portableMirrors: 0,
            hint: 'แยกแสง 2 ต่อผ่านทั้งชั้นบนและชั้นล่าง ระวังกระจกผิดมุมจะยิงแสงชนแกนอันตรายสีแดง',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 2, type: TILE.SPLITTER },
                { r: 0, c: 4, type: TILE.HAZARD },
                { r: 1, c: 1, type: TILE.WALL },
                { r: 1, c: 3, type: TILE.WALL },
                { r: 2, c: 0, type: TILE.HAZARD },
                { r: 2, c: 2, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 2, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 4, c: 0, type: TILE.HAZARD },
                { r: 4, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 3, type: TILE.PORTAL },
                { r: 4, c: 4, type: TILE.TARGET, color: COLOR.CYAN }
            ],
            bottom: [
                { r: 0, c: 2, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 0, c: 4, type: TILE.HAZARD },
                { r: 1, c: 1, type: TILE.WALL },
                { r: 2, c: 0, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.SPLITTER },
                { r: 2, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 3, c: 3, type: TILE.HAZARD },
                { r: 4, c: 2, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 4, c: 3, type: TILE.PORTAL },
                { r: 4, c: 4, type: TILE.MIRROR, orient: 1 }
            ]
        },
        {
            id: 6,
            sectorId: 2,
            sector: 'SECTOR II — ECHO CHAMBER',
            title: 'Sapphire Spire',
            size: 5,
            par: 6,
            portableMirrors: 0,
            hint: 'ด่านบอส Sector II เต็มไปด้วยกำแพงและแกนอันตราย วางมุมกระจกให้แม่นยำทั้งสองชั้น!',
            top: [
                { r: 0, c: 0, type: TILE.WALL },
                { r: 0, c: 1, type: TILE.MIRROR, orient: 1 },
                { r: 0, c: 4, type: TILE.SOURCE, dir: 2, color: COLOR.CYAN },
                { r: 1, c: 3, type: TILE.WALL },
                { r: 2, c: 0, type: TILE.HAZARD },
                { r: 2, c: 1, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 3, c: 3, type: TILE.WALL },
                { r: 3, c: 4, type: TILE.HAZARD },
                { r: 4, c: 0, type: TILE.HAZARD },
                { r: 4, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 2, type: TILE.PORTAL }
            ],
            bottom: [
                { r: 0, c: 2, type: TILE.WALL },
                { r: 0, c: 3, type: TILE.HAZARD },
                { r: 0, c: 4, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 1, c: 0, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 1, c: 3, type: TILE.MIRROR, orient: 0 },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 2, c: 4, type: TILE.MIRROR, orient: 1 },
                { r: 3, c: 0, type: TILE.WALL },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 3, c: 4, type: TILE.HAZARD },
                { r: 4, c: 2, type: TILE.PORTAL },
                { r: 4, c: 3, type: TILE.MIRROR, orient: 1 },
                { r: 4, c: 4, type: TILE.HAZARD }
            ]
        },

        // =====================================================================
        // SECTOR II — CHROMATIC SHIFT (6x6, Nebula Crimson, Levels 7-12)
        // =====================================================================
        {
            id: 7,
            sectorId: 3,
            sector: 'SECTOR III — CHROMATIC SHIFT',
            title: 'Dual Spectrum',
            size: 6,
            par: 6,
            portableMirrors: 0,
            hint: 'ประตูสี (Phase Gate) จะยอมให้เฉพาะแสงสีเดียวกันผ่านเท่านั้น! ระวังอย่าให้แสงชนแกนอันตรายด้วย',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 2, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.MIRROR, orient: 0 },
                { r: 0, c: 5, type: TILE.HAZARD },
                { r: 1, c: 2, type: TILE.MIRROR, orient: 1 },
                { r: 1, c: 4, type: TILE.PORTAL },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 3, c: 2, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 4, c: 4, type: TILE.WALL },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 5, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 5, c: 5, type: TILE.SOURCE, dir: 2, color: COLOR.MAGENTA }
            ],
            bottom: [
                { r: 0, c: 5, type: TILE.HAZARD },
                { r: 1, c: 4, type: TILE.PORTAL },
                { r: 1, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 2, c: 4, type: TILE.WALL },
                { r: 3, c: 1, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 4, c: 1, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 4, c: 2, type: TILE.WALL },
                { r: 4, c: 5, type: TILE.TARGET, color: COLOR.MAGENTA },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 5, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 5, c: 3, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 5, type: TILE.HAZARD }
            ]
        },
        {
            id: 8,
            sectorId: 3,
            sector: 'SECTOR III — CHROMATIC SHIFT',
            title: 'Filter Cascade',
            size: 6,
            par: 7,
            portableMirrors: 0,
            hint: 'เปลี่ยนสีลำแสงด้วยคริสตัลกรองสีก่อนพุ่งผ่านประตูสี (Phase Gate) และหลบแกนอันตรายสีแดง',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 2, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 4, type: TILE.FILTER, color: COLOR.GOLD },
                { r: 0, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 0, type: TILE.PORTAL },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 2, c: 5, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 3, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 3, c: 1, type: TILE.FILTER, color: COLOR.MAGENTA },
                { r: 3, c: 2, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 3, c: 4, type: TILE.HAZARD },
                { r: 3, c: 5, type: TILE.PORTAL },
                { r: 4, c: 0, type: TILE.HAZARD },
                { r: 5, c: 0, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 5, c: 2, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 4, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 0, c: 0, type: TILE.MIRROR, orient: 1 },
                { r: 0, c: 2, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 0, c: 3, type: TILE.TARGET, color: COLOR.MAGENTA },
                { r: 1, c: 0, type: TILE.PORTAL },
                { r: 2, c: 2, type: TILE.WALL },
                { r: 2, c: 4, type: TILE.WALL },
                { r: 3, c: 5, type: TILE.PORTAL },
                { r: 4, c: 1, type: TILE.HAZARD },
                { r: 5, c: 2, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 5, c: 4, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 5, c: 5, type: TILE.MIRROR, orient: 1 }
            ]
        },
        {
            id: 9,
            sectorId: 3,
            sector: 'SECTOR III — CHROMATIC SHIFT',
            title: 'Violet Resonance',
            size: 6,
            par: 7,
            portableMirrors: 0,
            hint: 'ผสมแสงฟ้า+ชมพูเป็นสีม่วง (Violet) ผ่านประตูสีและหลบแกนอันตรายทั้ง 2 มิติ',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 4, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 2, type: TILE.WALL },
                { r: 1, c: 5, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 2, c: 2, type: TILE.WALL },
                { r: 2, c: 5, type: TILE.PORTAL },
                { r: 3, c: 0, type: TILE.HAZARD },
                { r: 3, c: 2, type: TILE.TARGET, color: COLOR.VIOLET },
                { r: 3, c: 3, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 3, c: 4, type: TILE.MIRROR, orient: 1 },
                { r: 4, c: 2, type: TILE.PORTAL },
                { r: 5, c: 4, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 0, c: 0, type: TILE.HAZARD },
                { r: 1, c: 0, type: TILE.MIRROR, orient: 1 },
                { r: 1, c: 2, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 1, c: 3, type: TILE.TARGET, color: COLOR.MAGENTA },
                { r: 2, c: 5, type: TILE.PORTAL },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 3, c: 3, type: TILE.WALL },
                { r: 4, c: 2, type: TILE.PORTAL },
                { r: 4, c: 3, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 4, c: 5, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 5, c: 2, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 5, c: 5, type: TILE.SOURCE, dir: 2, color: COLOR.MAGENTA }
            ]
        },
        {
            id: 10,
            sectorId: 4,
            sector: 'SECTOR IV — PRISM FORGE',
            title: 'Emerald Cross',
            size: 6,
            par: 7,
            portableMirrors: 0,
            hint: 'นำแสงฟ้า+ทองมาผสมเป็นสีมรกต ผ่านประตูสีและหลบแกนอันตรายสีแดงรอบกระดาน',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 1, color: COLOR.CYAN },
                { r: 0, c: 1, type: TILE.MIRROR, orient: 1 },
                { r: 0, c: 2, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 0, c: 5, type: TILE.SOURCE, dir: 2, color: COLOR.GOLD },
                { r: 1, c: 4, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 3, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 3, c: 3, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 3, c: 4, type: TILE.PORTAL },
                { r: 4, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 2, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 4, c: 3, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 5, c: 1, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 1, c: 2, type: TILE.HAZARD },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 2, c: 5, type: TILE.HAZARD },
                { r: 3, c: 0, type: TILE.WALL },
                { r: 3, c: 2, type: TILE.TARGET, color: COLOR.EMERALD },
                { r: 3, c: 4, type: TILE.PORTAL },
                { r: 3, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 2, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 4, c: 4, type: TILE.WALL },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 5, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 5, c: 5, type: TILE.MIRROR, orient: 1 }
            ]
        },
        {
            id: 11,
            sectorId: 4,
            sector: 'SECTOR IV — PRISM FORGE',
            title: 'Coral Refract',
            size: 6,
            par: 7,
            portableMirrors: 0,
            hint: 'แตกแสงชมพูและกรองเป็นสีทองให้ผ่านประตูสีทอง ระวังอย่าให้แสงหลุดไปชนแกนอันตราย!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.MAGENTA },
                { r: 0, c: 3, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 4, type: TILE.FILTER, color: COLOR.GOLD },
                { r: 0, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 5, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 2, c: 1, type: TILE.HAZARD },
                { r: 2, c: 3, type: TILE.TARGET, color: COLOR.CORAL },
                { r: 2, c: 5, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 4, c: 3, type: TILE.WALL },
                { r: 4, c: 5, type: TILE.PORTAL },
                { r: 5, c: 5, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 1, c: 1, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 2, c: 1, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 3, c: 4, type: TILE.HAZARD },
                { r: 4, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 5, type: TILE.PORTAL },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 5, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 5, c: 5, type: TILE.MIRROR, orient: 1 }
            ]
        },
        {
            id: 12,
            sectorId: 4,
            sector: 'SECTOR IV — PRISM FORGE',
            title: 'Crimson Nexus',
            size: 6,
            par: 8,
            portableMirrors: 0,
            hint: 'ด่านบอส Sector IV ผสมทั้งสีม่วงและสีมรกตผ่านประตูสี 3 จุด โดยห้ามโดนแกนอันตรายแม้แต่จุดเดียว!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 2, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 4, type: TILE.WALL },
                { r: 1, c: 5, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 2, c: 5, type: TILE.PORTAL },
                { r: 3, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.MAGENTA },
                { r: 3, c: 1, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 3, c: 2, type: TILE.TARGET, color: COLOR.VIOLET },
                { r: 4, c: 3, type: TILE.HAZARD },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 5, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 5, c: 2, type: TILE.FILTER, color: COLOR.GOLD },
                { r: 5, c: 3, type: TILE.PORTAL }
            ],
            bottom: [
                { r: 1, c: 2, type: TILE.HAZARD },
                { r: 2, c: 2, type: TILE.MIRROR, orient: 1 },
                { r: 2, c: 3, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 2, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 2, c: 5, type: TILE.PORTAL },
                { r: 3, c: 3, type: TILE.WALL },
                { r: 4, c: 2, type: TILE.TARGET, color: COLOR.EMERALD },
                { r: 4, c: 3, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 4, c: 5, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 1, type: TILE.HAZARD },
                { r: 5, c: 3, type: TILE.PORTAL },
                { r: 5, c: 4, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 5, type: TILE.HAZARD }
            ]
        },

        // =====================================================================
        // SECTOR III — ARCHITECT GRID (6x6, Solar Relic, Levels 13-18)
        // =====================================================================
        {
            id: 13,
            sectorId: 5,
            sector: 'SECTOR V — ARCHITECT GRID',
            title: 'Spatial Architect',
            size: 6,
            par: 6,
            portableMirrors: 3,
            hint: 'วางกระจกพกพา 3 บานอ้อมกำแพงและแกนอันตรายสีแดงทั้ง 2 ชั้น!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 1, color: COLOR.CYAN },
                { r: 0, c: 1, type: TILE.WALL },
                { r: 0, c: 2, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.WALL },
                { r: 1, c: 2, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 1, c: 3, type: TILE.PORTAL },
                { r: 1, c: 5, type: TILE.HAZARD },
                { r: 2, c: 0, type: TILE.WALL },
                { r: 2, c: 1, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.WALL },
                { r: 4, c: 2, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 0, c: 4, type: TILE.HAZARD },
                { r: 1, c: 3, type: TILE.PORTAL },
                { r: 1, c: 5, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 3, c: 3, type: TILE.WALL },
                { r: 4, c: 1, type: TILE.WALL },
                { r: 4, c: 4, type: TILE.LOCKED_MIRROR, orient: 0 },
                { r: 5, c: 2, type: TILE.HAZARD }
            ]
        },
        {
            id: 14,
            sectorId: 5,
            sector: 'SECTOR V — ARCHITECT GRID',
            title: 'Quantum Bridge',
            size: 6,
            par: 5,
            portableMirrors: 3,
            hint: 'วางกระจกพกพา 3 บานให้ถูกช่องเพื่อเชื่อมตัวแยกแสงเข้าเป้าหมายโดยไม่โดนแกนอันตราย',
            top: [
                { r: 0, c: 0, type: TILE.HAZARD },
                { r: 0, c: 2, type: TILE.SOURCE, dir: 1, color: COLOR.CYAN },
                { r: 0, c: 5, type: TILE.HAZARD },
                { r: 1, c: 0, type: TILE.WALL },
                { r: 1, c: 5, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.SPLITTER },
                { r: 3, c: 2, type: TILE.WALL },
                { r: 4, c: 0, type: TILE.PORTAL },
                { r: 4, c: 3, type: TILE.HAZARD },
                { r: 4, c: 5, type: TILE.PORTAL }
            ],
            bottom: [
                { r: 1, c: 4, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 2, c: 1, type: TILE.HAZARD },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 3, c: 2, type: TILE.WALL },
                { r: 3, c: 4, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 4, c: 0, type: TILE.PORTAL },
                { r: 4, c: 2, type: TILE.WALL },
                { r: 4, c: 5, type: TILE.PORTAL },
                { r: 5, c: 0, type: TILE.LOCKED_MIRROR, orient: 1 },
                { r: 5, c: 2, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 5, c: 3, type: TILE.WALL },
                { r: 5, c: 5, type: TILE.LOCKED_MIRROR, orient: 0 }
            ]
        },
        {
            id: 15,
            sectorId: 5,
            sector: 'SECTOR V — ARCHITECT GRID',
            title: 'Spectrum Forge',
            size: 6,
            par: 6,
            portableMirrors: 3,
            hint: 'วางกระจกพกพา 3 บานผสมสีฟ้า+ทองเป็นมรกต ผ่านประตูสีและหลบแกนอันตรายสีแดง',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 4, type: TILE.FILTER, color: COLOR.GOLD },
                { r: 2, c: 1, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 2, c: 5, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 3, c: 5, type: TILE.PORTAL },
                { r: 4, c: 3, type: TILE.HAZARD },
                { r: 4, c: 4, type: TILE.WALL }
            ],
            bottom: [
                { r: 1, c: 5, type: TILE.HAZARD },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.WALL },
                { r: 3, c: 5, type: TILE.PORTAL },
                { r: 4, c: 0, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 4, c: 1, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 4, c: 2, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 5, c: 2, type: TILE.TARGET, color: COLOR.EMERALD },
                { r: 5, c: 4, type: TILE.PHASE_GATE, color: COLOR.GOLD }
            ]
        },
        {
            id: 16,
            sectorId: 6,
            sector: 'SECTOR VI — QUANTUM VAULT',
            title: 'Golden Relay',
            size: 6,
            par: 7,
            portableMirrors: 4,
            hint: 'วางกระจกพกพา 4 บานเชื่อมต่อเส้นทางแสงสีทองผ่านประตูสีและหลบแกนอันตรายทั้งหมด',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.GOLD },
                { r: 0, c: 4, type: TILE.WALL },
                { r: 1, c: 3, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 2, c: 1, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 3, c: 5, type: TILE.HAZARD },
                { r: 4, c: 2, type: TILE.HAZARD },
                { r: 4, c: 4, type: TILE.PORTAL },
                { r: 5, c: 2, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 5, c: 4, type: TILE.PHASE_GATE, color: COLOR.GOLD }
            ],
            bottom: [
                { r: 1, c: 1, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 2, c: 1, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.WALL },
                { r: 4, c: 0, type: TILE.HAZARD },
                { r: 4, c: 3, type: TILE.SPLITTER },
                { r: 4, c: 4, type: TILE.PORTAL },
                { r: 5, c: 1, type: TILE.HAZARD }
            ]
        },
        {
            id: 17,
            sectorId: 6,
            sector: 'SECTOR VI — QUANTUM VAULT',
            title: 'Chromatic Vault',
            size: 6,
            par: 5,
            portableMirrors: 3,
            hint: 'วางกระจกพกพา 3 บานหลบแกนอันตรายและผสมสีม่วง (Violet) ผ่านประตูสีทั้งสองฝั่ง',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 2, c: 5, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 3, c: 1, type: TILE.WALL },
                { r: 3, c: 4, type: TILE.HAZARD },
                { r: 4, c: 2, type: TILE.PORTAL },
                { r: 4, c: 5, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 5, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.MAGENTA },
                { r: 5, c: 4, type: TILE.WALL }
            ],
            bottom: [
                { r: 1, c: 2, type: TILE.HAZARD },
                { r: 1, c: 4, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 3, c: 3, type: TILE.TARGET, color: COLOR.VIOLET },
                { r: 3, c: 5, type: TILE.HAZARD },
                { r: 4, c: 2, type: TILE.PORTAL },
                { r: 5, c: 3, type: TILE.WALL }
            ]
        },
        {
            id: 18,
            sectorId: 6,
            sector: 'SECTOR VI — QUANTUM VAULT',
            title: 'Solar Citadel',
            size: 6,
            par: 7,
            portableMirrors: 3,
            hint: 'ด่านบอส Sector VI วางกระจกพกพา 3 บานฝ่าประตูสีและแกนอันตรายให้ครบทั้งสองมิติ!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 2, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 4, type: TILE.FILTER, color: COLOR.GOLD },
                { r: 1, c: 5, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 2, c: 5, type: TILE.PORTAL },
                { r: 3, c: 1, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 3, c: 4, type: TILE.HAZARD },
                { r: 4, c: 1, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 4, c: 3, type: TILE.WALL },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 5, c: 3, type: TILE.PORTAL }
            ],
            bottom: [
                { r: 1, c: 2, type: TILE.HAZARD },
                { r: 2, c: 2, type: TILE.PORTAL },
                { r: 2, c: 5, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 4, c: 2, type: TILE.TARGET, color: COLOR.EMERALD },
                { r: 4, c: 3, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 4, c: 5, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 5, c: 1, type: TILE.HAZARD },
                { r: 5, c: 3, type: TILE.PORTAL }
            ]
        },

        // =====================================================================
        // SECTOR IV — CHRONO MASTERY (7x7, Jade Aurora, Levels 19-24)
        // =====================================================================
        {
            id: 19,
            sectorId: 7,
            sector: 'SECTOR VII — JADE AURORA',
            title: 'Labyrinth of Echoes',
            size: 7,
            par: 7,
            portableMirrors: 0,
            hint: 'เขาวงกต 7×7 พร้อมประตูสีและแกนอันตรายจำนวนมาก กรองสีให้ตรงก่อนผ่านประตูทุกจุด!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 4, type: TILE.PORTAL },
                { r: 1, c: 6, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 2, c: 2, type: TILE.WALL },
                { r: 2, c: 5, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 3, c: 0, type: TILE.HAZARD },
                { r: 3, c: 2, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 3, c: 5, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 4, c: 3, type: TILE.WALL },
                { r: 6, c: 0, type: TILE.HAZARD },
                { r: 6, c: 2, type: TILE.PORTAL },
                { r: 6, c: 5, type: TILE.MIRROR, orient: 1 }
            ],
            bottom: [
                { r: 0, c: 0, type: TILE.HAZARD },
                { r: 0, c: 5, type: TILE.TARGET, color: COLOR.MAGENTA },
                { r: 1, c: 0, type: TILE.MIRROR, orient: 1 },
                { r: 1, c: 2, type: TILE.FILTER, color: COLOR.GOLD },
                { r: 1, c: 3, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 1, c: 4, type: TILE.PORTAL },
                { r: 2, c: 3, type: TILE.WALL },
                { r: 2, c: 5, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 3, c: 0, type: TILE.MIRROR, orient: 0 },
                { r: 3, c: 2, type: TILE.PORTAL },
                { r: 4, c: 0, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 4, c: 1, type: TILE.SPLITTER },
                { r: 4, c: 3, type: TILE.FILTER, color: COLOR.MAGENTA },
                { r: 4, c: 5, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 0, type: TILE.HAZARD },
                { r: 6, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 6, c: 2, type: TILE.PORTAL },
                { r: 6, c: 5, type: TILE.HAZARD }
            ]
        },
        {
            id: 20,
            sectorId: 7,
            sector: 'SECTOR VII — JADE AURORA',
            title: 'Tri-Chromatic Core',
            size: 7,
            par: 10,
            portableMirrors: 0,
            hint: 'ควบคุมแสง 3 แม่สีผ่านประตูสีและหลบแกนอันตรายเพื่อผสมสีม่วงและสีส้มข้ามมิติ',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.MIRROR, orient: 0 },
                { r: 0, c: 6, type: TILE.SOURCE, dir: 1, color: COLOR.GOLD },
                { r: 1, c: 3, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 2, c: 2, type: TILE.HAZARD },
                { r: 2, c: 4, type: TILE.MIRROR, orient: 1 },
                { r: 2, c: 5, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 2, c: 6, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 3, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.MAGENTA },
                { r: 3, c: 1, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 3, c: 2, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 3, c: 3, type: TILE.TARGET, color: COLOR.VIOLET },
                { r: 3, c: 4, type: TILE.PORTAL },
                { r: 4, c: 2, type: TILE.WALL },
                { r: 5, c: 1, type: TILE.PORTAL },
                { r: 5, c: 3, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 5, c: 5, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 5, c: 6, type: TILE.MIRROR, orient: 1 },
                { r: 6, c: 1, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 1, c: 5, type: TILE.HAZARD },
                { r: 2, c: 2, type: TILE.WALL },
                { r: 3, c: 4, type: TILE.PORTAL },
                { r: 3, c: 5, type: TILE.TARGET, color: COLOR.CORAL },
                { r: 3, c: 6, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 6, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 1, type: TILE.PORTAL },
                { r: 5, c: 5, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 6, c: 0, type: TILE.HAZARD },
                { r: 6, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 6, c: 5, type: TILE.MIRROR, orient: 1 },
                { r: 6, c: 6, type: TILE.HAZARD }
            ]
        },
        {
            id: 21,
            sectorId: 7,
            sector: 'SECTOR VII — JADE AURORA',
            title: 'Chrono Convergence',
            size: 7,
            par: 7,
            portableMirrors: 3,
            hint: 'รวม 3 แม่สีผ่านประตูสีเข้าสู่แกนสีขาว (Prism) พร้อมจุดสีมรกตโดยห้ามโดนแกนอันตราย!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 6, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 1, type: TILE.WALL },
                { r: 1, c: 3, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 1, c: 5, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.HAZARD },
                { r: 2, c: 6, type: TILE.PORTAL },
                { r: 3, c: 1, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 3, c: 3, type: TILE.TARGET, color: COLOR.WHITE },
                { r: 4, c: 5, type: TILE.HAZARD },
                { r: 5, c: 1, type: TILE.WALL },
                { r: 5, c: 3, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 5, c: 5, type: TILE.WALL },
                { r: 6, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.MAGENTA },
                { r: 6, c: 6, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 1, color: COLOR.GOLD },
                { r: 1, c: 3, type: TILE.WALL },
                { r: 2, c: 4, type: TILE.HAZARD },
                { r: 2, c: 6, type: TILE.PORTAL },
                { r: 3, c: 0, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 3, c: 1, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.WALL },
                { r: 5, c: 2, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 5, c: 3, type: TILE.TARGET, color: COLOR.EMERALD },
                { r: 5, c: 4, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 6, c: 0, type: TILE.HAZARD },
                { r: 6, c: 6, type: TILE.HAZARD }
            ]
        },
        {
            id: 22,
            sectorId: 8,
            sector: 'SECTOR VIII — CHRONO SINGULARITY',
            title: 'Aurora Lattice',
            size: 7,
            par: 12,
            portableMirrors: 0,
            hint: 'ด่าน 7×7 ผสมสีครบ 3 คู่ (Violet, Emerald, Coral) ฝ่าดงประตูสีและแกนอันตราย!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 2, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 6, type: TILE.MIRROR, orient: 0 },
                { r: 1, c: 4, type: TILE.HAZARD },
                { r: 1, c: 6, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 2, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.MAGENTA },
                { r: 2, c: 1, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 2, c: 2, type: TILE.TARGET, color: COLOR.VIOLET },
                { r: 2, c: 6, type: TILE.PORTAL },
                { r: 3, c: 3, type: TILE.PORTAL },
                { r: 3, c: 4, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 3, c: 5, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.GOLD },
                { r: 4, c: 2, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 4, c: 5, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 1, type: TILE.PORTAL },
                { r: 5, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 5, c: 3, type: TILE.PORTAL },
                { r: 6, c: 2, type: TILE.HAZARD },
                { r: 6, c: 5, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 1, c: 2, type: TILE.HAZARD },
                { r: 2, c: 6, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.MIRROR, orient: 1 },
                { r: 3, c: 3, type: TILE.PORTAL },
                { r: 4, c: 2, type: TILE.MIRROR, orient: 0 },
                { r: 4, c: 3, type: TILE.TARGET, color: COLOR.EMERALD },
                { r: 4, c: 5, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 4, c: 6, type: TILE.MIRROR, orient: 1 },
                { r: 5, c: 1, type: TILE.PORTAL },
                { r: 5, c: 3, type: TILE.PORTAL },
                { r: 5, c: 4, type: TILE.MIRROR, orient: 0 },
                { r: 6, c: 0, type: TILE.HAZARD },
                { r: 6, c: 1, type: TILE.MIRROR, orient: 0 },
                { r: 6, c: 2, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 6, c: 4, type: TILE.TARGET, color: COLOR.CORAL },
                { r: 6, c: 6, type: TILE.HAZARD }
            ]
        },
        {
            id: 23,
            sectorId: 8,
            sector: 'SECTOR VIII — CHRONO SINGULARITY',
            title: 'Phantom Architect',
            size: 7,
            par: 7,
            portableMirrors: 4,
            hint: 'ด่านสถาปนิก 7×7 วางกระจกพกพา 4 บานฝ่าประตูสี 3 สีและหลบแกนอันตรายทั่วกระดาน!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 0, c: 5, type: TILE.FILTER, color: COLOR.MAGENTA },
                { r: 1, c: 2, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 2, c: 6, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 3, c: 1, type: TILE.HAZARD },
                { r: 3, c: 6, type: TILE.PORTAL },
                { r: 4, c: 1, type: TILE.PORTAL },
                { r: 4, c: 4, type: TILE.WALL },
                { r: 5, c: 0, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 5, c: 3, type: TILE.HAZARD },
                { r: 6, c: 2, type: TILE.TARGET, color: COLOR.CYAN },
                { r: 6, c: 5, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 1, c: 5, type: TILE.WALL },
                { r: 2, c: 3, type: TILE.PORTAL },
                { r: 3, c: 6, type: TILE.PORTAL },
                { r: 4, c: 1, type: TILE.PORTAL },
                { r: 4, c: 3, type: TILE.SPLITTER },
                { r: 4, c: 4, type: TILE.FILTER, color: COLOR.GOLD },
                { r: 4, c: 5, type: TILE.TARGET, color: COLOR.GOLD },
                { r: 5, c: 2, type: TILE.WALL },
                { r: 5, c: 6, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 6, c: 1, type: TILE.HAZARD },
                { r: 6, c: 3, type: TILE.TARGET, color: COLOR.MAGENTA },
                { r: 6, c: 4, type: TILE.PHASE_GATE, color: COLOR.MAGENTA }
            ]
        },
        {
            id: 24,
            sectorId: 8,
            sector: 'SECTOR VIII — CHRONO SINGULARITY',
            title: 'Grand Singularity',
            size: 7,
            par: 10,
            portableMirrors: 4,
            hint: 'ด่านสุดท้าย! รวมทุกกลไก ประตูสี แกนอันตราย และกระจกพกพา 4 บาน เพื่อปลุกแกนสีขาว ม่วง และมรกตพร้อมกัน!',
            top: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.CYAN },
                { r: 0, c: 3, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 1, c: 1, type: TILE.WALL },
                { r: 1, c: 3, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 1, c: 5, type: TILE.WALL },
                { r: 2, c: 2, type: TILE.HAZARD },
                { r: 2, c: 6, type: TILE.PORTAL },
                { r: 3, c: 1, type: TILE.PORTAL },
                { r: 3, c: 2, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 3, c: 3, type: TILE.TARGET, color: COLOR.WHITE },
                { r: 3, c: 5, type: TILE.HAZARD },
                { r: 5, c: 1, type: TILE.WALL },
                { r: 5, c: 3, type: TILE.PHASE_GATE, color: COLOR.MAGENTA },
                { r: 5, c: 5, type: TILE.WALL },
                { r: 6, c: 0, type: TILE.SOURCE, dir: 0, color: COLOR.MAGENTA },
                { r: 6, c: 3, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 6, c: 4, type: TILE.PORTAL },
                { r: 6, c: 6, type: TILE.HAZARD }
            ],
            bottom: [
                { r: 0, c: 0, type: TILE.SOURCE, dir: 1, color: COLOR.GOLD },
                { r: 1, c: 3, type: TILE.WALL },
                { r: 2, c: 4, type: TILE.HAZARD },
                { r: 2, c: 6, type: TILE.PORTAL },
                { r: 3, c: 0, type: TILE.HALF_MIRROR, orient: 0 },
                { r: 3, c: 1, type: TILE.PORTAL },
                { r: 3, c: 5, type: TILE.HAZARD },
                { r: 4, c: 5, type: TILE.TARGET, color: COLOR.VIOLET },
                { r: 4, c: 6, type: TILE.HALF_MIRROR, orient: 1 },
                { r: 5, c: 2, type: TILE.PHASE_GATE, color: COLOR.GOLD },
                { r: 5, c: 3, type: TILE.TARGET, color: COLOR.EMERALD },
                { r: 5, c: 4, type: TILE.PHASE_GATE, color: COLOR.CYAN },
                { r: 6, c: 0, type: TILE.HAZARD },
                { r: 6, c: 4, type: TILE.PORTAL }
            ]
        }
    ];

    /**
     * Build a fresh mutable board state from a level definition.
     */
    function buildLevelState(level) {
        const N = level.size;
        const createEmptyGrid = () =>
            Array.from({ length: N }, () =>
                Array.from({ length: N }, () => ({
                    type: TILE.EMPTY,
                    orient: 0,
                    dir: 0,
                    color: COLOR.ANY
                }))
            );

        const top = createEmptyGrid();
        const bottom = createEmptyGrid();

        const populate = (grid, list) => {
            (list || []).forEach((item) => {
                grid[item.r][item.c] = {
                    type: item.type,
                    orient: item.orient !== undefined ? item.orient : 0,
                    dir: item.dir !== undefined ? item.dir : 0,
                    color: item.color !== undefined ? item.color : COLOR.ANY
                };
            });
        };

        populate(top, level.top);
        populate(bottom, level.bottom);

        return {
            levelId: level.id,
            size: N,
            portableRemaining: level.portableMirrors || 0,
            portableTotal: level.portableMirrors || 0,
            layers: { top, bottom }
        };
    }

    CP.LEVELS = LEVELS;
    CP.buildLevelState = buildLevelState;

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { LEVELS, buildLevelState };
    }
})(typeof window !== 'undefined' ? window : globalThis);
