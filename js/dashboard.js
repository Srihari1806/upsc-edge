// ============================================
//   UPSC EDGE — DASHBOARD JS
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ─── Heatmap Generation ──────────────────────
    const heatmap = document.getElementById('dashboardHeatmap');
    if (heatmap) {
        const levels = [0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 4, 'ip', 'ip'];
        const topics = 84; // cells to show
        for (let i = 0; i < topics; i++) {
            const cell = document.createElement('div');
            const lvl = levels[Math.floor(Math.random() * levels.length)];
            cell.className = `hm-cell hm-${lvl}`;
            cell.title = `Topic ${i + 1}: ${['Covered', 'In Progress', 'Not Started'][lvl === 'ip' ? 1 : lvl >= 3 ? 0 : lvl === 0 ? 2 : 1]}`;
            heatmap.appendChild(cell);
        }
    }

    // ─── Animate Ring Progress ────────────────────
    document.querySelectorAll('.ring-fill').forEach(ring => {
        const target = ring.style.strokeDasharray;
        ring.style.strokeDasharray = '0 100';
        setTimeout(() => {
            ring.style.transition = 'stroke-dasharray 1.5s cubic-bezier(0.4,0,0.2,1)';
            ring.style.strokeDasharray = target;
        }, 400);
    });

    // ─── Animate Progress Bars ────────────────────
    document.querySelectorAll('.progress-fill').forEach(bar => {
        const target = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = target;
        }, 300);
    });

    // ─── Animate Bar Chart ─────────────────────────
    document.querySelectorAll('.bar').forEach(bar => {
        const target = bar.style.height;
        bar.style.height = '0%';
        setTimeout(() => {
            bar.style.transition = 'height 0.8s cubic-bezier(0.4,0,0.2,1)';
            bar.style.height = target;
        }, 500);
    });

    // ─── Task Completion Toggle ────────────────────
    document.querySelectorAll('.task-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    });

    // ─── Daily Greeting Based on Time ─────────────
    const greetEl = document.querySelector('.page-title');
    if (greetEl) {
        const h = new Date().getHours();
        const greet = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : h < 21 ? 'Good Evening' : 'Good Night';
        greetEl.textContent = `${greet}, Aspirant 👋`;
    }

    // ─── Live Date Update ──────────────────────────
    const subtitleEl = document.querySelector('.page-subtitle');
    if (subtitleEl) {
        const now = new Date();
        const opts = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
        const dateStr = now.toLocaleDateString('en-IN', opts);
        subtitleEl.textContent = `${dateStr} · Day 47 of your prep journey`;
    }

});
