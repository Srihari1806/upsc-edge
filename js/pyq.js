// ============================================
//   PYQ BANK JS
// ============================================

const PYQ_DATA = [
    {
        id: 1, year: 2024, exam: 'Prelims', subject: 'Polity',
        q: 'With reference to the "Parliament of India", which of the following is/are correct?\n1. The Lok Sabha Secretariat comes under the direct supervision of Ministry of Home Affairs.\n2. The Constitution of India specifies the salaries and allowances of the members of the Parliament.',
        options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
        correct: 3,
        explanation: 'The Lok Sabha Secretariat is under the supervision of the Speaker of Lok Sabha, not the Ministry of Home Affairs. The Constitution does not specify salaries but authorizes Parliament to fix them by law. Hence neither statement is correct.',
        syllabus: 'GS2 · Parliament & State Legislatures · Constitutional Provisions',
        pattern: 'Parliament-related questions appear almost every year in Prelims. This topic has appeared 14 times since 2010. Focus on powers, privileges, and procedural aspects.',
        links: ['⚖️ Polity PYQ 2023: Parliamentary Committees', '⚖️ Polity PYQ 2022: Speaker\'s Role', '📰 Linked News: Parliament Special Session 2023']
    },
    {
        id: 2, year: 2023, exam: 'Prelims', subject: 'History',
        q: 'In the context of economic history of India, "Drain of Wealth" theory was propounded by which of the following?',
        options: ['Mahatma Gandhi', 'Bal Gangadhar Tilak', 'Dadabhai Naoroji', 'G.K. Gokhale'],
        correct: 2,
        explanation: 'Dadabhai Naoroji propounded the "Drain of Wealth" or "Drain Theory" in his book "Poverty and Un-British Rule in India" (1901). He calculated that Britain was draining India of £12-15 million annually.',
        syllabus: 'GS1 · Modern History · Economic Drain · Nationalist Leaders',
        pattern: 'Economic history questions are frequent. Drain theory, Industrial policy, Land revenue systems appear repeatedly. High-yield topic for 2024–25.',
        links: ['🏛️ History PYQ 2021: Indian National Congress', '📰 Linked: Amrit Mahotsav editorial', '📚 NCERT: Class 12 Modern India Ch.3']
    },
    {
        id: 3, year: 2024, exam: 'Prelims', subject: 'Geography',
        q: 'With reference to "Western Disturbances", which of the following statements is/are correct?\n1. They originate in the Mediterranean Sea.\n2. They are extra-tropical cyclonic disturbances.\n3. They bring winter rainfall to the Indo-Gangetic Plains.',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        correct: 3,
        explanation: 'All three statements are correct. Western Disturbances originate in Mediterranean, Caspian, or Black Sea regions. They are extratropical cyclones that bring winter rain to north-west India and snowfall to Western Himalayas.',
        syllabus: 'GS1 · Physical Geography · Climate · Rainfall Distribution',
        pattern: 'Climate-related questions (monsoon, cyclones, WD) appear 2-3 times per year. Western Disturbances specifically asked in 2018 and 2024.',
        links: ['🌏 Geography PYQ 2022: Monsoon', '🌏 Geography PYQ 2020: Cyclones India', '📰 Linked: Winter rainfall deficiency 2024']
    },
    {
        id: 4, year: 2022, exam: 'Prelims', subject: 'Economy',
        q: 'With reference to "Open Market Operations (OMOs)", which one of the following statements is correct?',
        options: [
            'OMOs are conducted by the RBI to regulate money supply in the economy',
            'OMOs increase Repo Rate when liquidity is low',
            'OMOs involve buying and selling of government securities by commercial banks',
            'OMOs are used to fix the exchange rate of the Indian rupee'
        ],
        correct: 0,
        explanation: 'Open Market Operations (OMOs) are conducted by the RBI by buying or selling government securities to regulate liquidity in the economy. When RBI buys securities, it injects money; when it sells, it absorbs liquidity.',
        syllabus: 'GS3 · Indian Economy · Monetary Policy · RBI Tools',
        pattern: 'RBI monetary policy tools (Repo, CRR, SLR, OMO) appear almost every year. All 5 tools must be mastered. Expected in 2025-26 cycle.',
        links: ['📈 Economy PYQ 2023: Repo Rate', '📈 Economy PYQ 2021: CRR vs SLR', '📰 Linked: RBI MPC Meeting Feb 2026']
    },
    {
        id: 5, year: 2023, exam: 'Mains', subject: 'Polity',
        q: 'Discuss the significance of the 44th Constitutional Amendment Act, 1978 in the context of Fundamental Rights and its practical implications in today\'s democratic governance.',
        options: null,
        correct: null,
        explanation: 'Model Answer Points:\n• 44th Amendment 1978 - Context: Emergency abuse, Janata Party\n• Key Changes: Removed Right to Property from FRs (Art 19/31) → Made it Legal Right (Art 300A)\n• Restored Art 20/21 as non-suspendable during Emergency\n• Added Art 38(2) on minimizing inequalities\n• Practical Implications: Land acquisition disputes today use Art 300A; Emergency powers curbed',
        syllabus: 'GS2 · Constitution · Fundamental Rights · Constitutional Amendments',
        pattern: 'Mains GS2, 10 markers. Constitutional amendments with context are frequently asked. Prepare 44th, 42nd, 73rd, 74th, 86th, 101st, 103rd amendments.',
        links: ['⚖️ Polity PYQ 2019: Emergency Provisions', '📰 Linked: Land Acquisition Bill 2024', '🖊 Mains Answer Template: Constitutional Amendments']
    },
    {
        id: 6, year: 2022, exam: 'Prelims', subject: 'Environment',
        q: 'Which of the following are the reasons for India\'s high vulnerability to climate change?\n1. More than 60% of agriculture is rain-fed\n2. India has a long coastline\n3. Much of the Himalayan glaciers are in different countries',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        correct: 0,
        explanation: 'India\'s climate vulnerability stems from rain-fed agriculture dependency (over 60%), long ~7,500 km coastline vulnerable to sea-level rise, and dependency on monsoon. The third statement about glaciers being in other countries is not relevant to India\'s own vulnerability as India itself has significant Himalayan glacier cover.',
        syllabus: 'GS3 · Environment · Climate Change · India-specific Vulnerability',
        pattern: 'Climate change appears 2–4 times each Prelims. India-specific aspect (vulnerability, NDC, NAPCC) is more common than global frameworks.',
        links: ['🌿 Environment PYQ 2021: Carbon Neutrality', '🌿 Environment PYQ 2023: Wetlands India', '📰 Linked: India Climate Action Plan 2025']
    },
    {
        id: 7, year: 2021, exam: 'Prelims', subject: 'Science',
        q: 'With reference to "mRNA vaccines", which of the following statements is/are correct?\n1. mRNA vaccines cannot be used for making vaccines against cancer.\n2. mRNA vaccines can be designed and produced within a few days of identifying the genetic sequence of a pathogen.',
        options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
        correct: 1,
        explanation: 'Statement 1 is WRONG: mRNA vaccines are actively being researched for cancer treatment (personalized cancer vaccines). Statement 2 is CORRECT: Once the genetic sequence is known, mRNA vaccines can be designed rapidly, as demonstrated by COVID-19 vaccines. Only statement 2 is correct.',
        syllabus: 'GS3 · Science & Technology · Biotechnology · Vaccines',
        pattern: 'Science & Tech has significant weight in Prelims. COVID-era tech (mRNA, CRISPR, AI, Quantum) continues to be examined. Stay current with latest S&T news.',
        links: ['🔬 Sci-Tech PYQ 2022: CRISPR Cas9', '🔬 Sci-Tech PYQ 2023: Quantum Computing', '📰 Linked: mRNA Cancer Vaccine Trials 2026']
    },
    {
        id: 8, year: 2024, exam: 'Prelims', subject: 'History',
        q: 'The "Bardoli Satyagraha" of 1928 is significant in the history of India\'s freedom struggle because it:',
        options: [
            'Was the first successful non-cooperation movement in India',
            'Was led by Vallabhbhai Patel and gave him the title "Sardar"',
            'Resulted in the complete exemption of land revenue for farmers',
            'Marked the beginning of the Civil Disobedience Movement'
        ],
        correct: 1,
        explanation: 'Bardoli Satyagraha (1928) was led by Vallabhbhai Patel against an unjust increase in land revenue in Bardoli, Surat. Its success led to the women of Bardoli giving him the title "Sardar". It was a Peasant Satyagraha, not the start of Civil Disobedience which began in 1930.',
        syllabus: 'GS1 · Modern History · Freedom Struggle · Peasant Movements',
        pattern: 'Freedom movement personalities and events appear 4-5 times per Prelims. Events between 1919-1947 are highest-yield. Gandhian satyagrahas are a regular feature.',
        links: ['🏛️ History PYQ 2023: Khilafat Movement', '🏛️ History PYQ 2022: Simon Commission', '📰 Linked: Sardar Patel Jayanti editorial']
    },
    {
        id: 9, year: 2023, exam: 'Prelims', subject: 'Economy',
        q: 'Consider the following statements about "Purchasing Power Parity (PPP)": 1. PPP is a method of measuring the relative purchasing power of different countries. 2. India ranks higher in GDP (PPP) compared to its GDP (nominal). Which is/are correct?',
        options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
        correct: 2,
        explanation: 'Both statements are correct. PPP adjusts for price level differences between countries. India has significantly lower prices than the US, so GDP measured in PPP terms is much higher than nominal GDP. India is 3rd largest economy by PPP, but 5th by nominal GDP.',
        syllabus: 'GS3 · Indian Economy · National Income · Economic Concepts',
        pattern: 'Basic economic indicators (GDP, PPP, HDI, GNH) appear frequently. Comparative India-world data is important. World Bank and IMF reports are key sources.',
        links: ['📈 Economy PYQ 2022: HDI Ranking', '📈 Economy PYQ 2021: WTO TRIPs', '📰 Linked: IMF World Economic Outlook 2026']
    },
    {
        id: 10, year: 2020, exam: 'Prelims', subject: 'Polity',
        q: 'With reference to the "Lokpal and Lokayukta Act, 2013", which of the following statements is correct?',
        options: [
            'The Lokpal is a constitutional body with full judicial powers',
            'The Prime Minister is outside the purview of the Lokpal',
            'The Lokpal has jurisdiction over public servants at the Centre and quasi-judicial members',
            'All states mandatorily had to establish Lokayuktas within one year of the Act'
        ],
        correct: 3,
        explanation: 'Statement 4 is most accurate. The LokPal Act 2013 mandated all states to establish Lokayuktas within one year. The PM is within Lokpal\'s purview under specific conditions. Lokpal is a statutory body, not constitutional. The Act covers Group A, B, C, D officials.',
        syllabus: 'GS2 · Governance · Anti-Corruption Institutions · Lokpal Act',
        pattern: 'Anti-corruption bodies (Lokpal, CBI, CVC, CAG, ED) are recurring topics. Elections and anti-corruption mechanisms are high-yield for 2025-26.',
        links: ['⚖️ Polity PYQ 2022: CAG Powers', '⚖️ Polity PYQ 2021: CBI Jurisdiction', '📰 Linked: Lokpal Case Proceedings 2025']
    },
    {
        id: 11, year: 2023, exam: 'Prelims', subject: 'Geography',
        q: 'Which of the following is the correct sequence of drainage systems of the Indian subcontinent from west to east?',
        options: [
            'Indus, Ganga, Mahanadi, Brahmaputra',
            'Indus, Ganga, Brahmaputra, Mahanadi',
            'Ganga, Indus, Mahanadi, Brahmaputra',
            'Mahanadi, Ganga, Indus, Brahmaputra'
        ],
        correct: 0,
        explanation: 'From west to east: Indus (western-most, originates Tibet, flows through Pakistan) → Ganga (north-central India) → Mahanadi (Chhattisgarh-Odisha, Bay of Bengal) → Brahmaputra (easternmost, originates Tibet as Tsangpo). Correct sequence: Indus, Ganga, Mahanadi, Brahmaputra.',
        syllabus: 'GS1 · Physical Geography · Indian River Systems · Drainage Patterns',
        pattern: 'River systems appear every year. Origin, tributaries, dams, pollution, interstate disputes — all are exam-ready angles. Especially Ganga-Brahmaputra and peninsular rivers.',
        links: ['🌏 Geography PYQ 2021: Peninsular Rivers', '🌏 Geography PYQ 2022: Indus Waters Treaty', '📰 Linked: Interlinking of Rivers Project 2026']
    },
    {
        id: 12, year: 2024, exam: 'Prelims', subject: 'Environment',
        q: 'What is "Carbon Border Adjustment Mechanism (CBAM)" that is often seen in the news?',
        options: [
            'A mechanism to capture CO2 from industrial smokestacks before it enters the atmosphere',
            'A mechanism by the EU to put a carbon price on imports from non-EU countries with lower carbon costs',
            'A framework to allow developing countries to offset their carbon emissions',
            'A satellite system to monitor national carbon emissions globally'
        ],
        correct: 1,
        explanation: 'CBAM (Carbon Border Adjustment Mechanism) is an EU initiative that puts a carbon price on imports from outside the EU, particularly from countries where carbon costs are lower. It prevents "carbon leakage" where production shifts to less-regulated countries. Became effective from 2023 and directly impacts Indian exports.',
        syllabus: 'GS3 · Environment · Climate Policy · International Agreements · EU Climate Law',
        pattern: 'International environmental mechanisms (CBAM, REDD+, Paris Agreement, UNFCCC mechanisms) are trending. CBAM specifically impacts India-EU trade and is UPSC-relevant.',
        links: ['🌿 Environment PYQ 2023: Paris Agreement NDC', '📰 Linked: CBAM Impact on Indian Steel Exports 2025', '🌿 Environment PYQ 2022: Carbon Credits']
    }
];

let activeFilters = { exam: 'all', subj: 'all', year: 'all', status: 'all' };
let bookmarked = new Set([3, 7]);
let selectedId = null;
let drillIndex = 0;
let drillData = [];
let drillTimer = null;
let drillSecs = 0;
let answerShown = false;

function renderPYQ() {
    const list = document.getElementById('pyqList');
    const search = document.getElementById('pyqSearch')?.value.toLowerCase() || '';

    const filtered = PYQ_DATA.filter(q => {
        const examOk = activeFilters.exam === 'all' || q.exam.toLowerCase().includes(activeFilters.exam);
        const subjOk = activeFilters.subj === 'all' || q.subject.toLowerCase() === activeFilters.subj;
        const statusOk = activeFilters.status === 'all' ||
            (activeFilters.status === 'bookmarked' && bookmarked.has(q.id));
        const searchOk = !search || q.q.toLowerCase().includes(search) || q.subject.toLowerCase().includes(search);
        return examOk && subjOk && statusOk && searchOk;
    });

    document.getElementById('qCount').textContent = filtered.length;
    list.innerHTML = '';

    filtered.forEach(q => {
        const isBkmk = bookmarked.has(q.id);
        const isPrelims = q.exam === 'Prelims';
        const card = document.createElement('div');
        card.className = `pyq-card${selectedId === q.id ? ' selected' : ''}`;
        card.dataset.id = q.id;

        let optionHTML = '';
        if (isPrelims && q.options) {
            optionHTML = `<div class="pyq-options">
        ${q.options.map((o, i) => `<div class="pyq-opt" data-idx="${i}" data-qid="${q.id}">${String.fromCharCode(65 + i)}) ${o}</div>`).join('')}
      </div>`;
        }

        card.innerHTML = `
      <div class="pyq-meta">
        <span class="pyq-year">${q.year}</span>
        <span class="pyq-exam">${q.exam}</span>
        <span class="pyq-subject">${q.subject}</span>
        ${q.exam === 'Mains' ? '<span class="pyq-subject" style="background:rgba(245,158,11,0.1);color:#f59e0b">Descriptive</span>' : ''}
      </div>
      <p class="pyq-q">${q.q.substring(0, 200)}${q.q.length > 200 ? '...' : ''}</p>
      ${optionHTML}
      <div class="pyq-footer">
        <span class="pyq-status-tag">📅 UPSC ${q.exam} ${q.year}</span>
        <div class="pyq-actions">
          <button class="pyq-action-btn${isBkmk ? ' bookmarked' : ''}" data-bkmk="${q.id}" title="Bookmark">🔖</button>
          <button class="pyq-action-btn" onclick="openDetail(${q.id})" title="View Details">→</button>
        </div>
      </div>
    `;

        card.addEventListener('click', (e) => {
            if (!e.target.closest('.pyq-opt') && !e.target.closest('.pyq-action-btn')) {
                openDetail(q.id);
            }
        });
        list.appendChild(card);
    });

    // Option click handlers
    list.querySelectorAll('.pyq-opt').forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.stopPropagation();
            const qid = parseInt(opt.dataset.qid);
            const idx = parseInt(opt.dataset.idx);
            const q = PYQ_DATA.find(x => x.id === qid);
            const opts = list.querySelectorAll(`.pyq-opt[data-qid="${qid}"]`);
            opts.forEach((o, i) => {
                o.classList.remove('correct', 'wrong', 'selected');
                if (i === q.correct) o.classList.add('correct');
                else if (i === idx) o.classList.add('wrong');
            });
        });
    });

    // Bookmark handlers
    list.querySelectorAll('[data-bkmk]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.bkmk);
            bookmarked.has(id) ? bookmarked.delete(id) : bookmarked.add(id);
            renderPYQ();
            showToast(bookmarked.has(id) ? '🔖 Bookmarked!' : 'Bookmark removed', 'info');
        });
    });
}

window.openDetail = function (id) {
    selectedId = id;
    const q = PYQ_DATA.find(x => x.id === id);
    const panel = document.getElementById('pyqDetail');

    const optHTML = q.options
        ? `<p class="detail-section-title">Answer Choices</p>
       <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
         ${q.options.map((o, i) => `
           <div class="detail-link-item" style="${i === q.correct ? 'border-color:rgba(16,185,129,0.4);background:rgba(16,185,129,0.08);color:#10b981' : ''}">
             ${i === q.correct ? '✓' : String.fromCharCode(65 + i) + ')'} ${o}
           </div>`).join('')}
       </div>`
        : `<p class="detail-section-title">Answer Type</p>
       <div class="detail-link-item">🖊 Descriptive Mains Answer (150–200 words recommended)</div>`;

    panel.innerHTML = `
    <div class="detail-content">
      <div class="detail-header">
        <div class="detail-tags">
          <span class="pyq-year">${q.year}</span>
          <span class="pyq-exam">${q.exam}</span>
          <span class="pyq-subject">${q.subject}</span>
        </div>
        <button class="detail-close" onclick="closeDetail()">✕</button>
      </div>
      <div class="detail-q">${q.q}</div>
      ${optHTML}
      <p class="detail-section-title">📖 Explanation</p>
      <div class="detail-explanation">${q.explanation.replace(/\n/g, '<br>')}</div>
      <p class="detail-section-title">📊 Exam Pattern Insight</p>
      <div class="detail-pattern-box">${q.pattern}</div>
      <p class="detail-section-title">🔗 Related Resources</p>
      <div class="detail-links">
        ${q.links.map(l => `<div class="detail-link-item">${l}</div>`).join('')}
      </div>
      <div style="margin-top:16px;display:flex;gap:10px;">
        <button class="btn-primary" style="flex:1">🔖 Bookmark</button>
        <button class="btn-secondary" style="flex:1">📝 Add Note</button>
      </div>
    </div>
  `;
    renderPYQ(); // re-render to show selected state
};

window.closeDetail = function () {
    selectedId = null;
    document.getElementById('pyqDetail').innerHTML = `
    <div class="detail-placeholder">
      <div class="detail-placeholder-icon">📚</div>
      <h3>Select a question to view</h3>
      <p>Click any question from the list to see detailed explanation, analysis, and related topics.</p>
    </div>`;
    renderPYQ();
};

// Filter pill handlers
document.querySelectorAll('.f-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        const f = pill.dataset.filter;
        const v = pill.dataset.val;
        if (!f) return;
        document.querySelectorAll(`.f-pill[data-filter="${f}"]`).forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeFilters[f] = v;
        renderPYQ();
    });
});

document.getElementById('pyqSearch')?.addEventListener('input', renderPYQ);

window.resetFilters = function () {
    activeFilters = { exam: 'all', subj: 'all', year: 'all', status: 'all' };
    document.querySelectorAll('.f-pill').forEach(p => {
        p.classList.toggle('active', p.dataset.val === 'all');
    });
    document.getElementById('pyqSearch').value = '';
    renderPYQ();
};

// ─── Drill Mode ──────────────────────────────
const startDrillBtn = document.getElementById('startDrillBtn');
startDrillBtn?.addEventListener('click', () => {
    drillData = PYQ_DATA.filter(q => q.options); // only MCQs
    startDrill();
});

function startDrill() {
    if (!drillData.length) return;

    const overlay = document.createElement('div');
    overlay.className = 'drill-modal-overlay';
    overlay.id = 'drillOverlay';
    overlay.innerHTML = `<div class="drill-modal" id="drillModal"></div>`;
    document.body.appendChild(overlay);
    setTimeout(() => overlay.classList.add('open'), 10);

    drillIndex = 0;
    drillSecs = 0;
    answerShown = false;
    startDrillTimer();
    renderDrillQuestion();
}

function startDrillTimer() {
    clearInterval(drillTimer);
    drillTimer = setInterval(() => {
        drillSecs++;
        const t = document.getElementById('drillTimerDisplay');
        if (t) {
            const m = Math.floor(drillSecs / 60).toString().padStart(2, '0');
            const s = (drillSecs % 60).toString().padStart(2, '0');
            t.textContent = `${m}:${s}`;
        }
    }, 1000);
}

function renderDrillQuestion() {
    const q = drillData[drillIndex];
    const modal = document.getElementById('drillModal');
    if (!modal) return;
    answerShown = false;

    const pct = ((drillIndex) / drillData.length * 100).toFixed(0);

    modal.innerHTML = `
    <div class="drill-header">
      <div>
        <div class="drill-question-num">Question ${drillIndex + 1} of ${drillData.length}</div>
        <div style="font-size:0.72rem;color:var(--text-muted)">${q.year} · ${q.exam} · ${q.subject}</div>
      </div>
      <div id="drillTimerDisplay" class="drill-timer">00:00</div>
      <button class="drill-exit" onclick="endDrill()">✕ Exit</button>
    </div>
    <div class="drill-progress" style="margin-bottom:24px">
      <div class="drill-progress-bar">
        <div class="drill-progress-fill" style="width:${pct}%"></div>
      </div>
    </div>
    <div class="drill-q">${q.q}</div>
    <div class="drill-options" id="drillOptions">
      ${q.options.map((o, i) => `
        <button class="drill-opt" data-idx="${i}" onclick="drillAnswer(${i})">
          ${String.fromCharCode(65 + i)}) ${o}
        </button>`).join('')}
    </div>
    <div class="drill-footer">
      <div></div>
      <button class="btn-primary" id="drillNext" style="display:none" onclick="drillNextQ()">
        ${drillIndex + 1 < drillData.length ? 'Next →' : 'See Results'}
      </button>
    </div>
  `;
}

window.drillAnswer = function (idx) {
    if (answerShown) return;
    answerShown = true;
    const q = drillData[drillIndex];
    document.querySelectorAll('.drill-opt').forEach((opt, i) => {
        if (i === q.correct) opt.classList.add('correct');
        else if (i === idx) opt.classList.add('wrong');
    });
    document.getElementById('drillNext').style.display = 'inline-flex';
};

window.drillNextQ = function () {
    drillIndex++;
    if (drillIndex >= drillData.length) {
        endDrill(true);
    } else {
        renderDrillQuestion();
        startDrillTimer(); // reset per-question timer display
    }
};

window.endDrill = function (completed = false) {
    clearInterval(drillTimer);
    const overlay = document.getElementById('drillOverlay');
    if (overlay) {
        overlay.classList.remove('open');
        setTimeout(() => overlay.remove(), 300);
    }
    if (completed) {
        showToast(`🎉 Drill complete! Answered ${drillData.length} questions`, 'success');
    }
};

// Init
renderPYQ();
