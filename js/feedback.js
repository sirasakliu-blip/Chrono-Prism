/**
 * Chrono Prism - Player Feedback System (Google Sheets Integration)
 *
 * วิธีเชื่อมต่อ Google Sheet:
 * 1. เปิด Google Sheet ของคุณ -> เมนู "ส่วนขยาย" (Extensions) -> "Apps Script"
 * 2. คัดลอกโค้ดจากไฟล์ docs/google-apps-script.gs ไปวาง แล้วกด Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 3. นำ Web App URL ที่ได้มาวางแทนค่าใน GOOGLE_SHEET_WEBAPP_URL ด้านล่างนี้
 */
(function (root) {
    'use strict';

    const CP = (root.ChronoPrism = root.ChronoPrism || {});

    // Google Apps Script Web App URL
    const GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwzgo5rDwjPjSpEzK-8ZG15d9WrhOp6wODX80YuqB800vj2HHf4PW7_r0Vx5ufWN26pfw/exec';

    const RATING_LABELS = {
        0: 'เลือกคะแนนความพึงพอใจ (1 - 5 ดาว)',
        1: '1 / 5 — ต้องปรับปรุงอีกมาก',
        2: '2 / 5 — พอใช้ ยังมีจุดที่ติดขัด',
        3: '3 / 5 — สนุกดี เล่นได้เพลิน',
        4: '4 / 5 — สนุกและออกแบบได้ดีมาก',
        5: '5 / 5 — ยอดเยี่ยม สมบูรณ์แบบ'
    };

    let selectedRating = 0;
    let hoverRating = 0;
    let isSubmitting = false;
    let isRequiredMode = false;
    let onSubmittedCallback = null;
    let toastTimer = null;

    function showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.remove('hidden');
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.classList.add('hidden'), 240);
        }, 3000);
    }

    function renderStars() {
        const active = hoverRating || selectedRating;
        document.querySelectorAll('#star-picker .star-btn').forEach((btn) => {
            const val = Number(btn.dataset.value);
            btn.classList.toggle('active', val <= active);
        });
        const label = document.getElementById('rating-label');
        if (label) {
            label.textContent = RATING_LABELS[active] || RATING_LABELS[0];
        }
    }

    function resetForm() {
        selectedRating = 0;
        hoverRating = 0;
        renderStars();
        const likedEl = document.getElementById('fb-liked');
        const dislikedEl = document.getElementById('fb-disliked');
        const suggestEl = document.getElementById('fb-suggest');
        const errEl = document.getElementById('fb-error');
        if (likedEl) likedEl.value = '';
        if (dislikedEl) dislikedEl.value = '';
        if (suggestEl) suggestEl.value = '';
        if (errEl) errEl.classList.add('hidden');
    }

    function openModal(options) {
        const modal = document.getElementById('feedback-modal');
        if (!modal) return;
        const opts = options || {};
        isRequiredMode = Boolean(opts.required);
        onSubmittedCallback = typeof opts.onSubmitted === 'function' ? opts.onSubmitted : null;

        const closeBtn = document.getElementById('btn-close-feedback');
        const kicker = modal.querySelector('.modal-kicker');
        const title = modal.querySelector('.modal-title');

        if (isRequiredMode) {
            if (closeBtn) closeBtn.classList.add('hidden');
            if (kicker) kicker.textContent = 'ALL 24 SECTORS CLEARED';
            if (title) title.textContent = 'ยินดีด้วย! กรุณาส่งฟีดแบ็กก่อนจบเกม';
        } else {
            if (closeBtn) closeBtn.classList.remove('hidden');
            if (kicker) kicker.textContent = 'TELEMETRY REPORT';
            if (title) title.textContent = 'ส่งความคิดเห็นผู้เล่น';
        }

        document.getElementById('fb-error').classList.add('hidden');
        modal.classList.remove('hidden');
        if (CP.Backdrop && CP.Backdrop.setPaused) CP.Backdrop.setPaused(true);
    }

    function closeModal(force) {
        if (isRequiredMode && !force) return;
        isRequiredMode = false;
        const closeBtn = document.getElementById('btn-close-feedback');
        if (closeBtn) closeBtn.classList.remove('hidden');
        const modal = document.getElementById('feedback-modal');
        if (modal) modal.classList.add('hidden');
        if (CP.Backdrop && CP.Backdrop.setPaused) CP.Backdrop.setPaused(false);
    }

    function isRequired() {
        return isRequiredMode;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (isSubmitting) return;

        const errEl = document.getElementById('fb-error');
        const submitBtn = document.getElementById('btn-fb-submit');

        if (selectedRating < 1 || selectedRating > 5) {
            errEl.textContent = 'กรุณาเลือกคะแนนดาวอย่างน้อย 1 - 5 ดาวก่อนส่ง';
            errEl.classList.remove('hidden');
            return;
        }

        if (!GOOGLE_SHEET_WEBAPP_URL) {
            errEl.textContent = 'ยังไม่ได้ตั้งค่าลิงก์ Google Sheet (กรุณาวาง Web App URL ในไฟล์ js/feedback.js)';
            errEl.classList.remove('hidden');
            return;
        }

        errEl.classList.add('hidden');
        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.textContent = 'กำลังส่งข้อมูล...';

        const currentLevel = typeof CP.getCurrentLevel === 'function' ? CP.getCurrentLevel() : null;
        const payload = {
            timestamp: new Date().toISOString(),
            rating: selectedRating,
            liked: document.getElementById('fb-liked').value.trim(),
            disliked: document.getElementById('fb-disliked').value.trim(),
            suggestion: document.getElementById('fb-suggest').value.trim(),
            level: currentLevel ? `Lv.${currentLevel.id} - ${currentLevel.title}` : '-'
        };

        try {
            await fetch(GOOGLE_SHEET_WEBAPP_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });

            if (CP.Audio && typeof CP.Audio.playCrystalNote === 'function') {
                CP.Audio.playCrystalNote(selectedRating);
            }

            const cb = onSubmittedCallback;
            onSubmittedCallback = null;
            resetForm();
            closeModal(true);
            showToast('ส่งความคิดเห็นเรียบร้อยแล้ว ขอบคุณครับ');
            if (cb) cb();
        } catch (_) {
            errEl.textContent = 'ส่งข้อมูลไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง';
            errEl.classList.remove('hidden');
        } finally {
            isSubmitting = false;
            submitBtn.disabled = false;
            submitBtn.textContent = 'ส่งความคิดเห็น';
        }
    }

    function init() {
        const picker = document.getElementById('star-picker');
        if (picker) {
            picker.querySelectorAll('.star-btn').forEach((btn) => {
                const val = Number(btn.dataset.value);
                btn.addEventListener('mouseenter', () => {
                    hoverRating = val;
                    renderStars();
                });
                btn.addEventListener('click', () => {
                    selectedRating = val;
                    if (CP.Audio && typeof CP.Audio.playCrystalNote === 'function') {
                        CP.Audio.playCrystalNote(val - 1);
                    }
                    renderStars();
                });
            });
            picker.addEventListener('mouseleave', () => {
                hoverRating = 0;
                renderStars();
            });
        }

        ['btn-feedback', 'btn-win-feedback'].forEach((id) => {
            const btn = document.getElementById(id);
            if (btn) btn.addEventListener('click', () => openModal({ required: false }));
        });

        const closeBtn = document.getElementById('btn-close-feedback');
        if (closeBtn) closeBtn.addEventListener('click', () => closeModal(false));

        const form = document.getElementById('feedback-form');
        if (form) form.addEventListener('submit', handleSubmit);

        renderStars();
    }

    CP.Feedback = { openModal, closeModal, isRequired };
    window.addEventListener('DOMContentLoaded', init);
})(typeof window !== 'undefined' ? window : globalThis);
