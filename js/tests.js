// ============================================
//   TESTS PAGE JS
// ============================================

// Exam type selection
document.querySelectorAll('.exam-type-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.exam-type-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        document.getElementById('bsType').textContent = card.dataset.type.charAt(0).toUpperCase() + card.dataset.type.slice(1);
    });
});

// Filter pills
document.querySelectorAll('.f-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        const parent = pill.closest('.filter-pills');
        parent.querySelectorAll('.f-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
    });
});

// Slider
const slider = document.getElementById('qSlider');
const sliderVal = document.getElementById('qSliderVal');
const bsQ = document.getElementById('bsQ');
slider?.addEventListener('input', () => {
    sliderVal.textContent = slider.value;
    bsQ.textContent = slider.value;
});

// Toggles
document.querySelectorAll('.toggle-switch').forEach(t => {
    t.addEventListener('click', () => t.classList.toggle('active'));
});

// ─── Test Questions Data ─────────────────────
const MINI_QUIZ = [
    { q: 'Which Article of the Constitution deals with the "Right to Equality"?', opts: ['Article 12', 'Article 14', 'Article 19', 'Article 21'], ans: 1, subj: 'Polity' },
    { q: 'The Preamble to the Constitution of India was amended by which Constitutional Amendment Act?', opts: ['24th Amendment', '42nd Amendment', '44th Amendment', '73rd Amendment'], ans: 1, subj: 'Polity' },
    { q: 'Which of the following Upanishads contains the philosophy of "Tat Tvam Asi" (That Thou Art)?', opts: ['Mundaka Upanishad', 'Chandogya Upanishad', 'Brhadaranyaka Upanishad', 'Kena Upanishad'], ans: 1, subj: 'History' },
    { q: '"Inflation targeting" as an objective of monetary policy was adopted by RBI under which framework?', opts: ['Narasimham Committee Recommendations', 'Fiscal Responsibility & Budget Management Act', 'Monetary Policy Framework Agreement 2015', 'RBI Act Amendment 2016'], ans: 2, subj: 'Economy' },
    { q: 'The "Ramsar Convention" is related to which of the following?', opts: ['Wetlands conservation', 'Migratory birds protection', 'Marine biodiversity', 'Ozone layer protection'], ans: 0, subj: 'Environment' },
    { q: 'Which Himalayan peak is known as "Sagarmatha" in Nepal?', opts: ['K2', 'Kanchenjunga', 'Mount Everest', 'Annapurna'], ans: 2, subj: 'Geography' },
    { q: 'The "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)" scheme provides financial assistance of how much annually?', opts: ['₹2,000', '₹4,000', '₹6,000', '₹8,000'], ans: 2, subj: 'Economy' },
    { q: 'Which river is known as the "Sorrow of Bihar"?', opts: ['Gandak', 'Kosi', 'Son', 'Ghaghara'], ans: 1, subj: 'Geography' },
    { q: '"CRISPR-Cas9" is a tool used for which of the following?', opts: ['Climate modelling', 'Gene editing', 'Quantum computing', 'Satellite communication'], ans: 1, subj: 'Science' },
    { q: 'The "73rd Constitutional Amendment" is related to which of the following institutions?', opts: ['Urban Local Bodies', 'Panchayati Raj Institutions', 'State Legislative Assemblies', 'Cooperative Societies'], ans: 1, subj: 'Polity' },
];

let currentTest = null;
let currentQ = 0;
let userAnswers = [];
let testTimerRef = null;
let timeRemaining = 0;
let testAnswerShown = false;

function launchTest(testName, questions, durationMins) {
    currentTest = { name: testName, questions };
    currentQ = 0;
    userAnswers = new Array(questions.length).fill(null);
    timeRemaining = durationMins * 60;
    testAnswerShown = false;

    const modal = document.getElementById('testModal');
    modal.style.display = 'flex';
    document.querySelector('.main-content').style.display = 'none';

    document.getElementById('testModalName').textContent = testName;
    renderTestQuestion();
    startTestTimer();
}

function renderTestQuestion() {
    const q = currentTest.questions[currentQ];
    const pct = ((currentQ + 1) / currentTest.questions.length * 100) + '%';

    document.getElementById('testModalMeta').textContent = `Question ${currentQ + 1} of ${currentTest.questions.length}`;
    document.getElementById('testProgressFill').style.width = pct;
    document.getElementById('testQNum').textContent = `Q${currentQ + 1} · ${q.subj}`;
    document.getElementById('testQuestion').textContent = q.q;
    document.getElementById('testPrev').style.display = currentQ > 0 ? 'flex' : 'none';
    document.getElementById('testNext').textContent = currentQ + 1 < currentTest.questions.length ? 'Next →' : 'Submit Test';

    const opts = document.getElementById('testOptions');
    opts.innerHTML = q.opts.map((o, i) => `
    <button class="test-opt${userAnswers[currentQ] === i ? ' selected' : ''}" data-idx="${i}">
      ${String.fromCharCode(65 + i)}) ${o}
    </button>
  `).join('');

    opts.querySelectorAll('.test-opt').forEach(opt => {
        opt.addEventListener('click', () => {
            userAnswers[currentQ] = parseInt(opt.dataset.idx);
            opts.querySelectorAll('.test-opt').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });

    testAnswerShown = false;
}

function startTestTimer() {
    clearInterval(testTimerRef);
    testTimerRef = setInterval(() => {
        timeRemaining--;
        const m = Math.floor(timeRemaining / 60).toString().padStart(2, '0');
        const s = (timeRemaining % 60).toString().padStart(2, '0');
        const el = document.getElementById('testModalTimer');
        if (el) el.textContent = `${m}:${s}`;
        if (timeRemaining <= 0) finishTest();
    }, 1000);
}

function finishTest() {
    clearInterval(testTimerRef);
    const total = currentTest.questions.length;
    const correct = currentTest.questions.filter((q, i) => userAnswers[i] === q.ans).length;
    const pct = Math.round(correct / total * 100);

    document.getElementById('testModal').style.display = 'none';
    document.querySelector('.main-content').style.display = 'block';

    showToast(`🎉 Test done! Score: ${correct}/${total} (${pct}%)`, pct >= 70 ? 'success' : 'warning');
}

document.getElementById('testNext')?.addEventListener('click', () => {
    if (currentQ + 1 < currentTest.questions.length) {
        currentQ++;
        renderTestQuestion();
    } else {
        finishTest();
    }
});
document.getElementById('testPrev')?.addEventListener('click', () => {
    if (currentQ > 0) { currentQ--; renderTestQuestion(); }
});
document.getElementById('endTestBtn')?.addEventListener('click', () => {
    finishTest();
});

// Quick Test button handlers
document.getElementById('qtDailyBtn')?.addEventListener('click', () => {
    launchTest('Daily Mini Quiz', MINI_QUIZ.slice(0, 10), 15);
});

document.querySelectorAll('.qt-start-btn').forEach((btn, i) => {
    if (i === 0) return;
    btn.addEventListener('click', () => {
        const name = btn.closest('.qt-item').querySelector('.qt-name').textContent;
        const count = [0, 5, 10, 4, 6][i] || 5;
        launchTest(name, MINI_QUIZ.slice(0, Math.min(count, MINI_QUIZ.length)), 30);
    });
});

// Start Test Builder
document.getElementById('startTestBtn')?.addEventListener('click', () => {
    launchTest('Custom Test', MINI_QUIZ, parseInt(slider?.value || 10));
});
