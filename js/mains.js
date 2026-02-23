// ============================================
//   MAINS ANSWER WRITING JS
// ============================================

const MAINS_QUESTIONS = [
    { id: 1, gs: 'GS1', year: 2024, marks: 15, q: 'The Bhakti movement in medieval India was more than a religious reform — it was a social revolution. Examine.' },
    { id: 2, gs: 'GS1', year: 2023, marks: 10, q: 'How did the transfer of power in 1947 reshape the administrative legacy of colonial India? Discuss with examples.' },
    { id: 3, gs: 'GS2', year: 2024, marks: 15, q: 'The doctrine of Basic Structure has proven to be a vital safeguard for Indian democracy. Critically examine.' },
    { id: 4, gs: 'GS2', year: 2023, marks: 10, q: 'Discuss the role of the Governor in Centre-State relations and the controversies it has generated in recent years.' },
    { id: 5, gs: 'GS3', year: 2024, marks: 15, q: 'India\'s transition to a clean energy economy is critical yet challenging. Analyze the barriers and the policy framework in place.' },
    { id: 6, gs: 'GS3', year: 2023, marks: 10, q: 'How does the PM Gati Shakti National Master Plan aim to transform India\'s logistics and infrastructure sector? Evaluate.' },
    { id: 7, gs: 'GS4', year: 2024, marks: 20, q: 'A civil servant faces a situation where following the law would cause significant harm to a vulnerable community. How should they balance rule of law with compassion? (Case Study)' },
    { id: 8, gs: 'Essay', year: 2023, marks: 125, q: '"A nation\'s strength ultimately consists in what it can do on its own, and not in what it can borrow from others." Discuss.' },
];

const AI_EVALUATIONS = [
    {
        score: 14, label: 'Good', feedback: [
            { type: 'good', text: 'Clear introduction with definition and context' },
            { type: 'good', text: 'Used 3 structured points with examples' },
            { type: 'warn', text: 'More contemporary examples needed (post-2020 data)' },
            { type: 'warn', text: 'Conclusion lacks a forward-looking policy recommendation' },
        ], criteria: [
            { name: 'Introduction', score: 4, max: 5 },
            { name: 'Body & Arguments', score: 5, max: 8 },
            { name: 'Examples & Data', score: 3, max: 4 },
            { name: 'Conclusion', score: 2, max: 3 },
        ]
    },
    {
        score: 16, label: 'Excellent', feedback: [
            { type: 'good', text: 'Comprehensive coverage with 4 dimensions' },
            { type: 'good', text: 'Excellent use of examples and constitutional provisions' },
            { type: 'good', text: 'Clear IPOS structure maintained throughout' },
            { type: 'warn', text: 'Could include a counterargument for balance' },
        ], criteria: [
            { name: 'Introduction', score: 5, max: 5 },
            { name: 'Body & Arguments', score: 7, max: 8 },
            { name: 'Examples & Data', score: 3, max: 4 },
            { name: 'Conclusion', score: 3, max: 3 },
        ]
    },
    {
        score: 11, label: 'Average', feedback: [
            { type: 'warn', text: 'Introduction is too long — should be under 50 words' },
            { type: 'warn', text: 'Key dimensions missing: economic, social, political' },
            { type: 'good', text: 'Some good examples cited' },
            { type: 'warn', text: 'Conclusion is weak — needs a stronger value statement' },
        ], criteria: [
            { name: 'Introduction', score: 3, max: 5 },
            { name: 'Body & Arguments', score: 5, max: 8 },
            { name: 'Examples & Data', score: 2, max: 4 },
            { name: 'Conclusion', score: 1, max: 3 },
        ]
    },
];

let activeQ = null;
let activeGS = 'GS1';

function renderMainsQs() {
    const list = document.getElementById('mainsQList');
    list.innerHTML = '';
    const filtered = MAINS_QUESTIONS.filter(q => q.gs === activeGS || activeGS === 'all');
    filtered.forEach(q => {
        const item = document.createElement('div');
        item.className = `mains-q-item${activeQ === q.id ? ' selected' : ''}`;
        item.innerHTML = `
      <div class="mq-top">
        <span class="mq-gs">${q.gs}</span>
        <span class="mq-year">UPSC ${q.year}</span>
        <span class="mq-marks">${q.marks}M</span>
      </div>
      <div class="mq-q">${q.q.substring(0, 150)}${q.q.length > 150 ? '...' : ''}</div>
    `;
        item.addEventListener('click', () => selectQuestion(q.id));
        list.appendChild(item);
    });
}

function selectQuestion(id) {
    activeQ = id;
    const q = MAINS_QUESTIONS.find(x => x.id === id);
    const wa = document.getElementById('writingArea');
    wa.style.display = 'block';
    document.getElementById('activeQDisplay').textContent = q.q;
    document.getElementById('answerTextarea').value = '';
    updateWordCount();
    renderMainsQs();
    wa.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateWordCount() {
    const text = document.getElementById('answerTextarea').value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    const limit = 250;
    const pct = Math.min(100, (words / limit * 100));
    document.getElementById('wordCount').textContent = words;
    document.getElementById('wcFill').style.width = pct + '%';
    if (words > limit) {
        document.getElementById('wcFill').style.background = 'var(--accent-rose)';
    } else {
        document.getElementById('wcFill').style.background = '';
    }
}

document.getElementById('answerTextarea')?.addEventListener('input', updateWordCount);

// GS filter pills on mains page
document.querySelectorAll('.question-selector .f-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('.question-selector .f-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeGS = pill.dataset.gs || 'all';
        renderMainsQs();
    });
});

// Save draft
document.getElementById('saveAnswer')?.addEventListener('click', () => {
    showToast('💾 Draft saved!', 'success');
});

// Clear
document.getElementById('clearAnswer')?.addEventListener('click', () => {
    document.getElementById('answerTextarea').value = '';
    updateWordCount();
});

// AI Evaluate
document.getElementById('submitForEval')?.addEventListener('click', () => {
    const text = document.getElementById('answerTextarea').value.trim();
    if (!text || text.split(/\s+/).length < 30) {
        showToast('Please write at least 30 words before evaluating', 'warning');
        return;
    }

    const evalPanel = document.getElementById('evalPanel');
    evalPanel.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:200px;flex-direction:column;gap:12px">
    <div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>
    <p style="font-size:0.82rem;color:var(--text-muted)">AI is analyzing your answer...</p>
  </div>`;

    setTimeout(() => {
        const ev = AI_EVALUATIONS[Math.floor(Math.random() * AI_EVALUATIONS.length)];
        const scoreArr = Math.round(ev.score / 20 * 88);

        evalPanel.className = 'card eval-panel eval-report';
        evalPanel.innerHTML = `
      <div class="eval-score-header">
        <div class="total-score-ring">
          <svg viewBox="0 0 36 36">
            <circle class="tscore-bg" cx="18" cy="18" r="14"/>
            <circle class="tscore-fill" cx="18" cy="18" r="14" style="stroke-dasharray:${scoreArr} 100"/>
          </svg>
          <div class="tscore-val">${ev.score}/20</div>
        </div>
        <div class="eval-score-info">
          <h3>${ev.label} Answer ✦</h3>
          <p>Overall score: ${ev.score}/20 · ${ev.label}</p>
          <p style="margin-top:4px">Click below for detailed breakdown</p>
        </div>
      </div>
      <div class="eval-criteria">
        ${ev.criteria.map(c => `
          <div class="criteria-item">
            <div class="criteria-top">
              <span class="criteria-name">${c.name}</span>
              <span class="criteria-score">${c.score}/${c.max}</span>
            </div>
            <div class="criteria-bar">
              <div class="criteria-fill" style="width:${c.score / c.max * 100}%"></div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="eval-feedback">
        <div class="feedback-title">✦ AI Feedback</div>
        ${ev.feedback.map(f => `
          <div class="feedback-point ${f.type}">
            <span>${f.type === 'good' ? '✅' : '⚠️'}</span>
            <span>${f.text}</span>
          </div>
        `).join('')}
      </div>
    `;
        showToast('🤖 AI evaluation complete!', 'success');
    }, 2500);
});

// Init
renderMainsQs();
