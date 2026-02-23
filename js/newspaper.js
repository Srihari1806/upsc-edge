// ============================================
//   NEWSPAPER / CURRENT AFFAIRS JS
// ============================================

const ARTICLES = [
    {
        id: 1, source: 'hindu', time: '6:30 AM',
        headline: 'Centre Unveils New Digital Agriculture Mission: ₹2,800 Cr Allocated for AI-Based Crop Advisory',
        summary: 'The government announced a comprehensive digital agriculture stack including AI-powered crop advisory, satellite-based land records, and PM-KISAN integration under the Digital Agriculture Mission 2025-26.',
        body: `<p>The Union Cabinet approved the Digital Agriculture Mission (DAM) 2025-26 with a total outlay of ₹2,817 crore, which includes an AI-based crop advisory system that will provide real-time guidance to over 14 crore farmers.</p>
    <p>The mission encompasses six key components: Agri Data Exchange (ADeX), Digital Crop Survey, Soil Profile Mapping, Soil Health Cards 2.0, Integrated PM-KISAN portal, and Krishi Decision Support System (KDSS).</p>
    <p>The AI advisory system will use satellite imagery, weather data, and IoT sensors to provide hyperlocal recommendations in 22 scheduled languages. This is expected to increase farm productivity by 15-20% over the next five years.</p>`,
        keyPoints: [
            'Total outlay: ₹2,817 crore for 2025-26',
            'AI-powered Krishi Decision Support System (KDSS) for 14 crore farmers',
            'Satellite-based Digital Crop Survey to replace manual surveys',
            'Soil Health Cards integrated with digital land records',
            'Coverage in 22 scheduled languages via mobile app'
        ],
        gs: 'GS3', subject: 'Economy',
        relevance: 'This is directly relevant to GS3 (Agriculture, Technology). Expect Mains questions on Digital Agriculture, PM-KISAN, and technology in farming. Also relevant for GS2 (government schemes).',
        tags: ['Economy', 'GS3', 'Agriculture', 'Technology'],
        importance: 5,
        pyqLinks: [
            { year: '2023', text: 'Prelims: Technologies for agricultural transformation in India' },
            { year: '2021', text: 'Mains GS3: Discuss the role of ICT in transforming Indian agriculture' },
            { year: '2020', text: 'Prelims: E-NAM and digital agricultural marketing platforms' }
        ]
    },
    {
        id: 2, source: 'ie', time: '7:15 AM',
        headline: 'Supreme Court Upholds Right to Speedy Trial as Fundamental Right under Article 21',
        summary: 'In a landmark ruling, the Supreme Court held that the right to speedy trial is an integral part of Article 21 and directed High Courts to create annual disposal plans for pending cases over 5 years old.',
        body: `<p>The Supreme Court of India, in a Constitution Bench ruling, categorically held that the right to expeditious justice is an inalienable component of the right to life and personal liberty guaranteed under Article 21 of the Constitution.</p>
    <p>The bench, led by Chief Justice, directed all High Courts to prepare annual case disposal plans with specific timelines for cases that have been pending for more than five years, with particular attention to undertrial prisoners.</p>
    <p>The Court observed that India's judge-to-population ratio of 21 per 10 lakh remains far below the Law Commission's recommendation of 50 per 10 lakh, contributing to the backlog of over 5 crore pending cases.</p>`,
        keyPoints: [
            'Right to Speedy Trial = Fundamental Right under Article 21 (Constitution Bench)',
            'India has 5 crore+ pending cases in courts',
            'Judge-to-population ratio: 21/lakh vs recommended 50/lakh (Law Commission)',
            'High Courts directed to create annual disposal plans',
            'Special focus on undertrial prisoners (India has 77% undertrials in prisons)'
        ],
        gs: 'GS2', subject: 'Polity',
        relevance: 'Critical for GS2 — Judiciary, Rule of Law, Fundamental Rights. Article 21 jurisprudence is a perennial Mains topic. Access to justice and judicial reforms are high-yield areas.',
        tags: ['Polity', 'GS2', 'Judiciary'],
        importance: 5,
        pyqLinks: [
            { year: '2024', text: 'Prelims: Expanding scope of Article 21 — key Supreme Court judgments' },
            { year: '2022', text: 'Mains GS2: Access to justice as a constitutional value — challenges' },
            { year: '2019', text: 'Prelims: Which of the following are included in Right to Life?' }
        ]
    },
    {
        id: 3, source: 'pib', time: '8:00 AM',
        headline: 'India Ratifies UN Convention Against Cybercrime — Implications for Sovereignty & Cooperation',
        summary: 'India formally ratified the UN Convention Against Cybercrime (Budapest-style framework), becoming one of the first Asian nations to do so, amid debates over data sovereignty and surveillance powers.',
        body: `<p>India ratified the United Nations Convention Against Cybercrime, which establishes an international framework for combating cyber offences including computer crimes, content-related offences, and electronic evidence sharing.</p>
    <p>The Convention enables signatory countries to cooperate on cybercrime investigations, preserve digital evidence across borders, and extradite cybercriminals. Critics, however, have raised concerns about potential surveillance overreach.</p>
    <p>This ratification aligns with India's NCB (National Cyber Bureau) initiative and comes as cybercrime in India rose 46% in 2025, with financial frauds topping the list at ₹1.8 lakh crore loss annually.</p>`,
        keyPoints: [
            'India ratifies UN Convention Against Cybercrime — first major Asian nation',
            'Enables cross-border digital evidence sharing and extradition',
            'India NCB (National Cyber Bureau) coordinates domestic implementation',
            'Critics: concerns over data sovereignty and mass surveillance',
            'Cybercrime losses in India: ₹1.8 lakh crore annually (2025)'
        ],
        gs: 'GS2', subject: 'Polity',
        relevance: 'Relevant for GS2 (International Relations, Cybersecurity policy) and GS3 (Cyber threats, internal security). UN Conventions signed by India are frequently tested.',
        tags: ['IR', 'GS2', 'Cybersecurity', 'GS3'],
        importance: 4,
        pyqLinks: [
            { year: '2023', text: 'Prelims: India\'s obligations under various UN Conventions' },
            { year: '2021', text: 'Mains GS3: Cybersecurity challenges and India\'s preparedness' },
            { year: '2020', text: 'Prelims: Budapest Convention on Cybercrime — which countries?' }
        ]
    },
    {
        id: 4, source: 'hindu', time: '9:00 AM',
        headline: 'Western Ghats: New Amphibian Species Discovered in Uttara Kannada District, Confirms Biodiversity Hotspot Status',
        summary: 'A team of herpetologists from NCBS discovered a new species of night frog (genus Nyctibatrachus) in Karnataka\'s Uttara Kannada, adding to Western Ghats\' count of 508+ endemic amphibian species.',
        body: `<p>Scientists from the National Centre for Biological Sciences (NCBS), Bengaluru, discovered a new species of night frog of genus Nyctibatrachus in the rainforests of Uttara Kannada district.</p>
    <p>The discovery, published in the journal Zootaxa, confirms Western Ghats as one of the world's 36 biodiversity hotspots with 508+ endemic amphibian species — a count higher than the entire North America.</p>
    <p>This discovery comes weeks after the IUCN Red List update that listed 47 amphibian species from Western Ghats as Critically Endangered, largely due to habitat destruction from linear infrastructure development.</p>`,
        keyPoints: [
            'New Nyctibatrachus (night frog) species found in Uttara Kannada, Karnataka',
            'Western Ghats: 36 biodiversity hotspots globally; 508+ endemic amphibians',
            'IUCN listed 47 WG amphibians as Critically Endangered (2025)',
            'Threats: linear infrastructure, habitat fragmentation, invasive species',
            'Conservation: WG ESA (Ecologically Sensitive Area) recommendation still pending'
        ],
        gs: 'GS3', subject: 'Environment',
        relevance: 'Classic UPSC Environment topic — Western Ghats, Biodiversity Hotspots, IUCN categories, Species Discovery. Expected in both Prelims (fact-based) and Mains (conservation policy).',
        tags: ['Environment', 'GS3', 'Biodiversity'],
        importance: 5,
        pyqLinks: [
            { year: '2024', text: 'Prelims: Which of the following statements about biodiversity hotspots is correct?' },
            { year: '2022', text: 'Prelims: Western Ghats and Eastern Himalayas — endemic species comparison' },
            { year: '2020', text: 'Mains GS3: Role of biodiversity in ecosystem services and its conservation' }
        ]
    },
    {
        id: 5, source: 'pib', time: '10:30 AM',
        headline: 'PM Gati Shakti — National Master Plan Reaches 1,500+ Projects Worth ₹20 Lakh Crore Milestone',
        summary: 'PM Gati Shakti NMP platform crossed 1,500 mapped infrastructure projects, coordinating work between 44 ministries to eliminate project delays, and showing 30% reduction in land acquisition disputes.',
        body: `<p>The PM Gati Shakti National Master Plan (NMP), a multimodal connectivity initiative launched in 2021, has reached a landmark milestone of mapping over 1,500 infrastructure projects worth ₹20 lakh crore across 44 ministries and departments.</p>
    <p>The GIS-based platform uses satellite imagery and ground-level data to identify bottlenecks, coordinate between ministries, and enable real-time monitoring of project progress. It has shown measurable results — a 30% reduction in land acquisition disputes.</p>`,
        keyPoints: [
            '1,500+ projects (₹20 lakh crore) mapped on PM Gati Shakti NMP',
            'Integrates 44 ministries via GIS platform',
            '30% reduction in land acquisition disputes reported',
            'Holistic Infrastructure Planning: PM Gati Shakti + NIP + NMP = Trinity',
            'Multimodal connectivity: Road, Rail, Port, Air, Waterway, Digital'
        ],
        gs: 'GS3', subject: 'Economy',
        relevance: 'PM Gati Shakti is a recurring UPSC topic for GS3 (Infrastructure) and GS2 (Government initiatives). Know its objectives, components, and impact metrics.',
        tags: ['Economy', 'GS3', 'Infrastructure'],
        importance: 4,
        pyqLinks: [
            { year: '2023', text: 'Prelims: PM Gati Shakti National Master Plan — scope and objectives' },
            { year: '2022', text: 'Mains GS3: Discuss the importance of multimodal connectivity for logistics efficiency' }
        ]
    },
    {
        id: 6, source: 'ie', time: '11:00 AM',
        headline: 'India\'s G20 Sherpa Warns Against "Fragmentation" of Global Economy; Calls for Rules-Based Trade Order',
        summary: 'India\'s G20 Sherpa at the Paris Finance Summit cautioned against economic fragmentation driven by geopolitical rifts, advocating for WTO reform and "free, fair, and resilient" supply chains.',
        body: `<p>India\'s G20 Sherpa, addressing the Paris Finance Summit ahead of the next G20 presidency, strongly cautioned against the increasing fragmentation of the global economy along geopolitical lines, warning of long-term consequences for developing nations.</p>
    <p>He called for urgent reform of the World Trade Organization (WTO), particularly its dispute settlement mechanism which has been paralyzed since 2019 due to the US blocking appointments to the Appellate Body.</p>`,
        keyPoints: [
            'Global economic fragmentation = major risk for developing nations',
            'WTO Dispute Settlement Mechanism paralyzed since 2019 (US blocking)',
            'India advocates "free, fair, resilient" supply chains — away from friend-shoring',
            'G20 Sherpa role: preparing summit agenda, multilateral negotiations',
            'India\'s key ask: SDR reallocation, debt restructuring for Global South'
        ],
        gs: 'GS2', subject: 'Polity',
        relevance: 'GS2 International Relations and GS3 Economy. WTO, G20, economic multilateralism, and India\'s global positioning are very high-yield areas for Mains 2025-26.',
        tags: ['IR', 'GS2', 'Economy', 'GS3'],
        importance: 5,
        pyqLinks: [
            { year: '2023', text: 'Mains GS2: India\'s role in multilateral organizations — challenges and opportunities' },
            { year: '2022', text: 'Prelims: WTO Trade Facilitation Agreement — key provisions' },
            { year: '2021', text: 'Prelims: G20 — membership, presidency rotation, agenda-setting' }
        ]
    },
    {
        id: 7, source: 'yojana', time: '12:00 PM',
        headline: 'Yojana Focus: Cooperative Federalism 2.0 — How NITI Aayog Is Reshaping Centre-State Relations',
        summary: 'This month\'s Yojana edition analyses the evolution from Planning Commission to NITI Aayog, exploring how competitive and cooperative federalism shapes India\'s development model.',
        body: `<p>Yojana's February 2026 issue examines the paradigm shift from the Planning Commission's directive model to NITI Aayog's transformative approach that positions states as engines of growth rather than recipients of central directives.</p>
    <p>The piece explores three pillars of Cooperative Federalism 2.0: Consensus Building (through CM forums), Competitive Federalism (Aspirational Districts Programme), and Fiscal Federalism (15th Finance Commission recommendations).</p>`,
        keyPoints: [
            'NITI Aayog vs Planning Commission: Indicative planning vs Central allocation',
            'Three pillars: Consensus Building, Competitive Federalism, Fiscal Federalism',
            'Aspirational Districts Programme — 112 districts transformation',
            '15th Finance Commission: 41% devolution to states (from 42%)',
            'Inter-State Council vs GST Council as cooperative federalism bodies'
        ],
        gs: 'GS2', subject: 'Polity',
        relevance: 'Centre-State relations, Federalism, NITI Aayog vs Planning Commission — these are Mains GS2 staples. Yojana articles are particularly relevant for contemporary policy perspective.',
        tags: ['Polity', 'GS2', 'Governance', 'Federalism'],
        importance: 4,
        pyqLinks: [
            { year: '2023', text: 'Mains GS2: Comment on cooperative federalism in the context of GST implementation' },
            { year: '2021', text: 'Mains GS2: Evaluate the performance of NITI Aayog as a replacement for Planning Commission' },
            { year: '2019', text: 'Prelims: Which of the following are characteristics of Indian federalism?' }
        ]
    }
];

let readArticles = new Set();
let selectedArticle = null;
let activeSrc = 'all';
let activeGs = 'all';

function renderFeed() {
    const feed = document.getElementById('newsFeed');
    const filtered = ARTICLES.filter(a => {
        const srcOk = activeSrc === 'all' || a.source === activeSrc;
        const gsOk = activeGs === 'all' || a.gs === activeGs;
        return srcOk && gsOk;
    });

    feed.innerHTML = '';
    filtered.forEach(article => {
        const isRead = readArticles.has(article.id);
        const isSel = selectedArticle === article.id;
        const imp = '★'.repeat(article.importance) + '☆'.repeat(5 - article.importance);

        const card = document.createElement('div');
        card.className = `news-article-card${isSel ? ' selected' : ''}${isRead ? ' read' : ''}`;
        card.innerHTML = `
      <div class="nac-top">
        <span class="nac-source ${article.source}">${article.source === 'hindu' ? 'THE HINDU' : article.source === 'ie' ? 'INDIAN EXPRESS' : article.source === 'pib' ? 'PIB' : 'YOJANA'}</span>
        <span class="nac-time">${article.time}</span>
        ${!isRead ? '<div class="nac-read-dot"></div>' : ''}
      </div>
      <div class="nac-headline">${article.headline}</div>
      <div class="nac-summary">${article.summary}</div>
      <div class="nac-footer">
        ${article.tags.map(t => `<span class="nac-tag${t === 'PYQ' ? ' pyq' : ''}">${t}</span>`).join('')}
        <div class="nac-importance">
          <span class="importance-star">${imp}</span>
        </div>
      </div>
    `;

        card.addEventListener('click', () => openArticle(article.id));
        feed.appendChild(card);
    });
}

function openArticle(id) {
    selectedArticle = id;
    readArticles.add(id);
    const a = ARTICLES.find(x => x.id === id);
    const reader = document.getElementById('articleReader');

    reader.innerHTML = `
    <div class="reader-content">
      <div class="reader-header">
        <div class="reader-source-row">
          <span class="nac-source ${a.source}">${a.source === 'hindu' ? 'THE HINDU' : a.source === 'ie' ? 'INDIAN EXPRESS' : a.source === 'pib' ? 'PIB' : 'YOJANA'}</span>
          <span class="reader-date">23 February 2026 · ${a.time}</span>
        </div>
        <h2 class="reader-headline">${a.headline}</h2>
        <div class="nac-footer" style="margin-bottom:0">
          ${a.tags.map(t => `<span class="nac-tag">${t}</span>`).join('')}
        </div>
      </div>

      <div class="reader-relevance-banner">
        <h4>🎯 Why it matters for UPSC</h4>
        <p>${a.relevance}</p>
      </div>

      <p class="reader-section-title">📰 Full Analysis</p>
      <div class="reader-body">${a.body}</div>

      <div class="reader-divider"></div>
      <p class="reader-section-title">⚡ Key Points for Revision</p>
      <div class="key-points">
        ${a.keyPoints.map((k, i) => `
          <div class="key-point">
            <span class="key-point-num">${i + 1}</span>
            <span>${k}</span>
          </div>`).join('')}
      </div>

      <div class="reader-divider"></div>
      <p class="reader-section-title">🔗 Linked PYQs</p>
      <div class="pyq-link-list">
        ${a.pyqLinks.map(p => `
          <div class="pyq-link-chip" onclick="window.location='pyq.html'">
            <span class="pyq-link-year">${p.year}</span>
            <span>${p.text}</span>
          </div>`).join('')}
      </div>

      <div class="reader-actions">
        <button class="btn-primary" onclick="saveNote(${a.id})">📝 Save Note</button>
        <button class="btn-secondary" onclick="bookmarkArticle(${a.id})">🔖 Bookmark</button>
      </div>
    </div>
  `;
    renderFeed();
}

window.saveNote = (id) => showToast('📝 Article saved to notes!', 'success');
window.bookmarkArticle = (id) => showToast('🔖 Article bookmarked!', 'info');

// Tab handlers
document.querySelectorAll('.source-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.source-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeSrc = tab.dataset.src;
        renderFeed();
    });
});

document.querySelectorAll('.gs-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('.gs-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeGs = pill.dataset.gs;
        renderFeed();
    });
});

document.getElementById('markAllRead')?.addEventListener('click', () => {
    ARTICLES.forEach(a => readArticles.add(a.id));
    renderFeed();
    showToast('✓ All articles marked as read', 'success');
});

// Init
renderFeed();
