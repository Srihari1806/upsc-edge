// ANALYTICS JS

document.addEventListener('DOMContentLoaded', () => {

    // ─── Line Chart ─────────────────────────────
    const DATA_7D = [55, 72, 48, 81, 64, 90, 73];
    const LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
    renderLineChart(DATA_7D, LABELS);

    document.querySelectorAll('[data-range]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-range]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const r = btn.dataset.range;
            if (r === '7d') renderLineChart([55, 72, 48, 81, 64, 90, 73], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today']);
            if (r === '30d') renderLineChart([45, 50, 55, 48, 60, 65, 70, 68, 73, 75, 72, 78, 74, 80, 76, 82, 73, 79, 83, 77, 85, 81, 87, 79, 84, 88, 82, 90, 73, 75], Array.from({ length: 30 }, (_, i) => `D${i + 1}`));
            if (r === 'all') renderLineChart([35, 40, 42, 50, 48, 55, 58, 60, 65, 63, 70, 73], ['Wk1', 'Wk2', 'Wk3', 'Wk4', 'Wk5', 'Wk6', 'Wk7', 'Wk8', 'Wk9', 'Wk10', 'Wk11', 'Now']);
        });
    });

    // ─── Activity Calendar ────────────────────────
    const cal = document.getElementById('activityCal');
    if (cal) {
        for (let w = 0; w < 10; w++) {
            for (let d = 0; d < 7; d++) {
                const cell = document.createElement('div');
                const lvl = Math.floor(Math.random() * 5);
                cell.className = `hm-cell hm-${lvl}`;
                const styles = ['hm-0', 'hm-1', 'hm-2', 'hm-3', 'hm-4'];
                cell.className = `hm-cell ${styles[lvl]}`;
                cell.style.cssText = 'aspect-ratio:1;border-radius:3px;cursor:pointer;';
                cal.appendChild(cell);
            }
        }
        // make last 12 days active
        const cells = cal.querySelectorAll('.hm-cell');
        [...cells].slice(-12).forEach((c, i) => {
            const lvls = [2, 3, 4, 3, 4, 3, 2, 4, 3, 4, 3, 2];
            c.className = `hm-cell hm-${lvls[i] || 2}`;
            c.style.cssText = '';
        });
    }

    // ─── Animate Bars ─────────────────────────────
    document.querySelectorAll('.progress-fill, .criteria-fill').forEach(bar => {
        const target = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = target; }, 400);
    });

});

function renderLineChart(data, labels) {
    const svg = document.getElementById('lcSvg');
    const line = document.getElementById('lcLine');
    const fill = document.getElementById('lcFill');
    const dots = document.getElementById('lcDots');
    const xLab = document.getElementById('lcLabelsX');
    if (!svg) return;

    const W = 700, H = 200, PAD = 12;
    const max = 100, min = 0;

    const points = data.map((v, i) => ({
        x: PAD + (i / (data.length - 1)) * (W - PAD * 2),
        y: H - PAD - ((v - min) / (max - min)) * (H - PAD * 2)
    }));

    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
    const fillD = `${pathD} L${points[points.length - 1].x},${H} L${points[0].x},${H} Z`;

    line.setAttribute('d', pathD);
    fill.setAttribute('d', fillD);

    dots.innerHTML = points.map(p => `
    <circle cx="${p.x}" cy="${p.y}" r="4" fill="#6366f1" opacity="0.9"/>
    <circle cx="${p.x}" cy="${p.y}" r="8" fill="#6366f1" opacity="0.15"/>
  `).join('');

    xLab.innerHTML = '';
    // show max 7 labels
    const step = Math.max(1, Math.floor(labels.length / 7));
    labels.forEach((l, i) => {
        if (i % step !== 0 && i !== labels.length - 1) return;
        const sp = document.createElement('span');
        sp.style.fontSize = '0.65rem';
        sp.style.color = 'var(--text-muted)';
        sp.textContent = l;
        xLab.appendChild(sp);
    });
}
