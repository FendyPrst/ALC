/* ==========================================================================
   GRUP ALC 2 - 2D LIQUID GLASS INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------------------------
    // 1. WEB AUDIO API SYNTHESIZER (Glass Sound FX)
    // ----------------------------------------------------------------------
    let audioCtx = null;

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    function playGlassClick() {
        try {
            initAudio();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1400, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.08);

            gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.09);
        } catch (e) {}
    }

    function playHoverShimmer() {
        try {
            initAudio();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(800, audioCtx.currentTime);
            osc.frequency.linearRampToValueAtTime(1200, audioCtx.currentTime + 0.05);

            gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.06);
        } catch (e) {}
    }

    // Attach audio FX to interactive elements
    document.querySelectorAll('button, a, .liquid-card, .tag-pill').forEach(el => {
        el.addEventListener('mouseenter', playHoverShimmer);
        el.addEventListener('click', playGlassClick);
    });

    // ----------------------------------------------------------------------
    // 2. LIVE GROUP SCHEDULE CLOCK & STATUS INDICATOR (WIB / UTC+7)
    // ----------------------------------------------------------------------
    function updateGroupStatusClock() {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        const wibTime = new Date(utc + (3600000 * 7));

        const hours = wibTime.getHours();
        const minutes = wibTime.getMinutes();
        const seconds = wibTime.getSeconds();

        const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} WIB`;

        const currentTotalMin = hours * 60 + minutes;
        const closeTotalMin = 0; // 00:00
        const openTotalMin = 6 * 60 + 30; // 06:30

        const statusBox = document.getElementById('group-live-status-box');
        const statusVal = document.getElementById('status-text-val');

        const isClosed = (currentTotalMin >= closeTotalMin && currentTotalMin < openTotalMin);

        if (statusVal && statusBox) {
            if (isClosed) {
                statusVal.textContent = `STATUS GRUP: TUTUP 🔴 (${timeStr})`;
                statusBox.style.background = 'rgba(255, 107, 107, 0.15)';
                statusBox.style.borderColor = 'rgba(255, 107, 107, 0.4)';
                statusVal.style.color = '#ff8e8e';
            } else {
                statusVal.textContent = `STATUS GRUP: BUKA SEKARANG 🟢 (${timeStr})`;
                statusBox.style.background = 'rgba(81, 207, 102, 0.15)';
                statusBox.style.borderColor = 'rgba(81, 207, 102, 0.4)';
                statusVal.style.color = '#b2f2bb';
            }
        }
    }
    setInterval(updateGroupStatusClock, 1000);
    updateGroupStatusClock();

    // ----------------------------------------------------------------------
    // 3. BIO TIKTOK COPY HANDLERS
    // ----------------------------------------------------------------------
    document.querySelectorAll('.copy-bio-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                copyToClipboard(targetEl.textContent);
                showToast(`Bio TikTok "${targetEl.textContent}" Berhasil Disalin! ✨`);
            }
        });
    });

    // Copy all hashtags
    const btnCopyHashtags = document.getElementById('btn-copy-hashtags');
    if (btnCopyHashtags) {
        btnCopyHashtags.addEventListener('click', () => {
            const tags = Array.from(document.querySelectorAll('.tag-pill')).map(el => el.textContent).join(' ');
            copyToClipboard(tags);
            showToast('Semua Hashtag ALC Berhasil Disalin! 🏷️');
        });
    }

    document.querySelectorAll('.tag-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            copyToClipboard(pill.textContent);
            showToast(`Hashtag ${pill.textContent} Disalin!`);
        });
    });

    // ----------------------------------------------------------------------
    // 4. UTILITY FUNCTIONS (Toast & Clipboard)
    // ----------------------------------------------------------------------
    function copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text);
        } else {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
        }
    }

    let toastTimeout = null;
    function showToast(msg) {
        const toast = document.getElementById('toast-notification');
        const toastMsg = document.getElementById('toast-message');
        if (!toast || !toastMsg) return;

        toastMsg.textContent = msg;
        toast.classList.add('show');

        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    }
});
