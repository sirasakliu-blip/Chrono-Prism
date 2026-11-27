/**
 * Chrono Prism - 8 Unique Sector Soundtracks & Crystalline SFX Engine
 * Pure Web Audio API: Each of the 8 Sectors has its own key, chord progression,
 * melody scale, synth timbre, and tempo so the music evolves throughout the game.
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    // 8 Distinct Sector Musical Themes
    const SECTOR_MUSIC = {
        1: { // Sector I — Awakening: Serene C Major 9 glass ambience
            padWave: 'triangle',
            chimeWave: 'sine',
            padMs: 6000,
            arpMs: 1150,
            filterBright: 1350,
            chords: [
                [130.81, 196.00, 246.94, 293.66, 329.63], // Cmaj9
                [110.00, 164.81, 220.00, 261.63, 329.63], // Am9
                [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
                [146.83, 196.00, 246.94, 293.66, 329.63]  // G6/9
            ],
            scale: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99]
        },
        2: { // Sector II — Echo Chamber: Reflective D Dorian bell pulse
            padWave: 'sine',
            chimeWave: 'triangle',
            padMs: 5600,
            arpMs: 960,
            filterBright: 1200,
            chords: [
                [146.83, 220.00, 261.63, 329.63, 349.23], // Dm9
                [196.00, 246.94, 293.66, 349.23, 440.00], // G9
                [130.81, 196.00, 261.63, 329.63, 392.00], // Cmaj7
                [110.00, 164.81, 196.00, 261.63, 329.63]  // Am7
            ],
            scale: [293.66, 329.63, 349.23, 440.00, 493.88, 523.25, 587.33, 659.25, 783.99]
        },
        3: { // Sector III — Chromatic Shift: Luminous F Lydian shimmer
            padWave: 'triangle',
            chimeWave: 'sine',
            padMs: 5200,
            arpMs: 880,
            filterBright: 1550,
            chords: [
                [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
                [196.00, 246.94, 293.66, 392.00, 440.00], // Gadd9
                [164.81, 196.00, 246.94, 329.63, 392.00], // Em7
                [146.83, 220.00, 261.63, 329.63, 392.00]  // Dm11
            ],
            scale: [349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99]
        },
        4: { // Sector IV — Prism Forge: Focused A Minor rhythmic pulse
            padWave: 'sawtooth',
            chimeWave: 'triangle',
            padMs: 4800,
            arpMs: 780,
            filterBright: 980,
            chords: [
                [110.00, 164.81, 196.00, 246.94, 261.63], // Am9
                [174.61, 220.00, 261.63, 329.63, 349.23], // Fmaj7
                [130.81, 196.00, 246.94, 293.66, 329.63], // Cmaj9
                [164.81, 196.00, 246.94, 293.66, 329.63]  // Em7
            ],
            scale: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25]
        },
        5: { // Sector V — Architect Grid: Noble G Mixolydian golden harmony
            padWave: 'triangle',
            chimeWave: 'sine',
            padMs: 5400,
            arpMs: 840,
            filterBright: 1400,
            chords: [
                [196.00, 246.94, 293.66, 349.23, 440.00], // G9
                [174.61, 220.00, 261.63, 349.23, 392.00], // Fadd9
                [130.81, 196.00, 261.63, 293.66, 329.63], // Cadd9
                [146.83, 220.00, 261.63, 293.66, 392.00]  // Dm11
            ],
            scale: [392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.00]
        },
        6: { // Sector VI — Quantum Vault: Mysterious E Minor 11 deep crystal
            padWave: 'sine',
            chimeWave: 'sine',
            padMs: 6200,
            arpMs: 1050,
            filterBright: 1100,
            chords: [
                [164.81, 196.00, 246.94, 293.66, 369.99], // Em9
                [130.81, 196.00, 246.94, 329.63, 369.99], // Cmaj7#11
                [110.00, 164.81, 196.00, 246.94, 329.63], // Am9
                [123.47, 185.00, 220.00, 293.66, 369.99]  // Bm7
            ],
            scale: [329.63, 369.99, 392.00, 493.88, 587.33, 659.25, 739.99, 783.99, 987.77]
        },
        7: { // Sector VII — Jade Aurora: Ethereal Eb Major 7 northern lights
            padWave: 'triangle',
            chimeWave: 'sine',
            padMs: 5800,
            arpMs: 900,
            filterBright: 1600,
            chords: [
                [155.56, 196.00, 233.08, 293.66, 349.23], // Ebmaj9
                [130.81, 155.56, 196.00, 233.08, 293.66], // Cm9
                [207.65, 261.63, 311.13, 392.00, 466.16], // Abmaj9
                [116.54, 174.61, 233.08, 261.63, 311.13]  // Bb6sus4
            ],
            scale: [311.13, 349.23, 392.00, 466.16, 523.25, 622.25, 698.46, 783.99, 932.33]
        },
        8: { // Sector VIII — Chrono Singularity: Transcendent B Minor -> D Major finale
            padWave: 'sawtooth',
            chimeWave: 'triangle',
            padMs: 4600,
            arpMs: 700,
            filterBright: 1500,
            chords: [
                [123.47, 185.00, 220.00, 277.18, 293.66], // Bm9
                [196.00, 246.94, 293.66, 369.99, 440.00], // Gmaj9
                [146.83, 220.00, 277.18, 329.63, 369.99], // Dmaj9
                [164.81, 220.00, 277.18, 329.63, 440.00]  // A6/9
            ],
            scale: [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25, 739.99, 880.00]
        }
    };

    let audioCtx = null;
    let masterGain = null;
    let bgmGain = null;
    let bgmFilter = null;
    let delayNode = null;
    let delayFeedback = null;
    let delayWet = null;

    let isMuted = false;
    let bgmStarted = false;
    let chordIndex = 0;
    let chordTimer = null;
    let arpTimer = null;
    let currentLayer = 'top';
    let currentSector = 1;

    function getTheme() {
        return SECTOR_MUSIC[currentSector] || SECTOR_MUSIC[1];
    }

    function ensureContext() {
        if (!audioCtx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return false;
            audioCtx = new AudioCtx();

            masterGain = audioCtx.createGain();
            masterGain.gain.value = isMuted ? 0 : 0.85;
            masterGain.connect(audioCtx.destination);

            delayNode = audioCtx.createDelay(1.0);
            delayNode.delayTime.value = 0.36;

            delayFeedback = audioCtx.createGain();
            delayFeedback.gain.value = 0.34;

            const delayFilter = audioCtx.createBiquadFilter();
            delayFilter.type = 'lowpass';
            delayFilter.frequency.value = 1800;

            delayWet = audioCtx.createGain();
            delayWet.gain.value = 0.32;

            delayNode.connect(delayFilter);
            delayFilter.connect(delayFeedback);
            delayFeedback.connect(delayNode);
            delayFilter.connect(delayWet);
            delayWet.connect(masterGain);

            bgmFilter = audioCtx.createBiquadFilter();
            bgmFilter.type = 'lowpass';
            bgmFilter.frequency.value = currentLayer === 'bottom' ? 480 : getTheme().filterBright;
            bgmFilter.Q.value = 0.7;

            bgmGain = audioCtx.createGain();
            bgmGain.gain.value = 0.34;

            bgmFilter.connect(bgmGain);
            bgmGain.connect(masterGain);
        }

        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return true;
    }

    function triggerPadChord() {
        if (!audioCtx || isMuted) return;
        const theme = getTheme();
        const now = audioCtx.currentTime;
        const notes = theme.chords[chordIndex % theme.chords.length];
        chordIndex++;

        const durSec = theme.padMs / 1000;
        notes.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = i === 0 ? 'sine' : theme.padWave;
            osc.frequency.setValueAtTime(freq, now);
            osc.detune.setValueAtTime((i % 2 === 0 ? 1 : -1) * (3 + i), now);

            const baseVol = theme.padWave === 'sawtooth' ? 0.032 : 0.055;
            const peak = i === 0 ? 0.13 : baseVol;
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(peak, now + durSec * 0.35);
            gain.gain.setValueAtTime(peak * 0.85, now + durSec * 0.72);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 1.18);

            osc.connect(gain);
            gain.connect(bgmFilter);

            osc.start(now);
            osc.stop(now + durSec * 1.22);
        });
    }

    function triggerAmbientChime() {
        if (!audioCtx || isMuted) return;
        if (Math.random() < 0.3) return;

        const theme = getTheme();
        const now = audioCtx.currentTime;
        const scale = theme.scale;
        const maxIdx = currentLayer === 'bottom' ? Math.max(4, scale.length - 3) : scale.length;
        const freq = scale[Math.floor(Math.random() * maxIdx)];

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = theme.chimeWave;
        osc.frequency.setValueAtTime(currentLayer === 'bottom' ? freq * 0.75 : freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.048, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

        osc.connect(gain);
        gain.connect(bgmFilter);
        gain.connect(delayNode);

        osc.start(now);
        osc.stop(now + 1.75);
    }

    function restartLoops() {
        clearInterval(chordTimer);
        clearInterval(arpTimer);
        if (!bgmStarted || !audioCtx) return;

        const theme = getTheme();
        chordIndex = 0;
        triggerPadChord();
        chordTimer = setInterval(triggerPadChord, theme.padMs);
        arpTimer = setInterval(triggerAmbientChime, theme.arpMs);
    }

    function startBGM() {
        if (bgmStarted) return;
        if (!ensureContext()) return;
        bgmStarted = true;
        restartLoops();
    }

    function init() {
        if (!ensureContext()) return;
        if (!isMuted) {
            startBGM();
        }
    }

    function setSector(sectorNum) {
        const nextSector = SECTOR_MUSIC[sectorNum] ? sectorNum : 1;
        if (nextSector === currentSector) return;
        currentSector = nextSector;

        if (audioCtx && bgmFilter) {
            const now = audioCtx.currentTime;
            const targetFreq = currentLayer === 'bottom' ? 480 : getTheme().filterBright;
            bgmFilter.frequency.setTargetAtTime(targetFreq, now, 0.3);
        }
        if (bgmStarted) {
            restartLoops();
        }
    }

    function setLayerMood(layerName) {
        currentLayer = layerName;
        if (!audioCtx || !bgmFilter) return;
        const now = audioCtx.currentTime;
        const targetFreq = layerName === 'bottom' ? 480 : getTheme().filterBright;
        bgmFilter.frequency.cancelScheduledValues(now);
        bgmFilter.frequency.setTargetAtTime(targetFreq, now, 0.25);
    }

    function setMuted(muted) {
        isMuted = Boolean(muted);
        if (audioCtx && masterGain) {
            const now = audioCtx.currentTime;
            masterGain.gain.cancelScheduledValues(now);
            masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.85, now, 0.06);
        }
        if (!isMuted && audioCtx && !bgmStarted) {
            startBGM();
        }
    }

    function getMuted() {
        return isMuted;
    }

    function playTone(freq, duration, type, volume, delay, sendToEcho) {
        if (isMuted) return;
        if (!ensureContext()) return;
        try {
            const now = audioCtx.currentTime + (delay || 0);
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(freq, now);

            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(volume || 0.14, now + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 0.5));

            osc.connect(gain);
            gain.connect(masterGain);
            if (sendToEcho && delayNode) {
                gain.connect(delayNode);
            }

            osc.start(now);
            osc.stop(now + (duration || 0.5) + 0.03);
        } catch (_) {
            // Ignore
        }
    }

    function playCrystalNote(bounceCount) {
        init();
        const scale = getTheme().scale;
        const idx = Math.max(0, bounceCount) % scale.length;
        const freq = scale[idx];
        playTone(freq, 0.65, 'sine', 0.15, 0, true);
        playTone(freq * 2, 0.35, 'triangle', 0.04, 0.015, true);
    }

    function playDimensionShift(toBottom) {
        init();
        setLayerMood(toBottom ? 'bottom' : 'top');
        if (isMuted || !audioCtx) return;
        try {
            const now = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(toBottom ? 360 : 185, now);
            osc.frequency.exponentialRampToValueAtTime(toBottom ? 155 : 390, now + 0.28);

            gain.gain.setValueAtTime(0.11, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

            osc.connect(gain);
            gain.connect(masterGain);
            gain.connect(delayNode);
            osc.start(now);
            osc.stop(now + 0.34);
        } catch (_) {
            // Ignore
        }
    }

    function playPlace() {
        init();
        const scale = getTheme().scale;
        playTone(scale[3], 0.22, 'triangle', 0.11, 0, true);
        playTone(scale[5], 0.28, 'sine', 0.1, 0.045, true);
    }

    function playRemove() {
        init();
        const scale = getTheme().scale;
        playTone(scale[3], 0.18, 'triangle', 0.09, 0, false);
        playTone(scale[0], 0.24, 'sine', 0.08, 0.045, false);
    }

    function playWinChord() {
        init();
        const scale = getTheme().scale;
        [0, 2, 4, 5, 7, 8].forEach((noteIdx, i) => {
            const freq = scale[noteIdx % scale.length];
            playTone(freq, 1.3, 'sine', 0.13, i * 0.09, true);
            playTone(freq * 1.5, 0.8, 'triangle', 0.035, i * 0.09 + 0.03, true);
        });
    }

    function bindAutoUnlock() {
        const unlock = () => {
            if (!isMuted) {
                init();
            }
            window.removeEventListener('pointerdown', unlock);
            window.removeEventListener('keydown', unlock);
        };
        window.addEventListener('pointerdown', unlock, { passive: true });
        window.addEventListener('keydown', unlock, { passive: true });
    }

    if (typeof window !== 'undefined') {
        bindAutoUnlock();
    }

    CP.Audio = {
        init,
        setSector,
        setLayerMood,
        setMuted,
        getMuted,
        playCrystalNote,
        playDimensionShift,
        playPlace,
        playRemove,
        playWinChord
    };
})(typeof window !== 'undefined' ? window : globalThis);
