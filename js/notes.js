// NOTES JS
const NOTE_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#38bdf8', '#a78bfa'];

let NOTES = [
    { id: 1, title: 'Article 21 — Expanded Scope', notebook: 'Polity', tags: ['Important', 'Article'], preview: 'Right to Life under Art 21 includes: Clean environment, Right to healthcare, Right to speedy trial, Right to livelihood, Right to sleep, Right to privacy (KS Puttaswamy judgment 2017)', date: '22 Feb', color: '#6366f1' },
    { id: 2, title: 'PM Gati Shakti — Key Points', notebook: 'Economy', tags: ['Scheme', 'PYQ Linked'], preview: 'Launched Oct 2021. GIS-based platform integrating 44 ministries. National Master Plan for multimodal connectivity. Based on 6 pillars: Roads, Railways, Ports, Waterways, Airports, Mass Transport. Goals: cut logistics cost from 13% to 8% of GDP.', date: '21 Feb', color: '#f59e0b' },
    { id: 3, title: 'Western Ghats Ecology', notebook: 'Environment', tags: ['Important', 'Data'], preview: 'One of 36 global biodiversity hotspots. 508+ endemic amphibian species. Gadgil Report (2011) vs Kasturirangan Report (2013). ESA designation covers 56,800 sq km. Nyctibatrachus genus — new species discovered 2026.', date: '20 Feb', color: '#10b981' },
    { id: 4, title: 'Bhakti Movement — Key Facts', notebook: 'History', tags: ['Revision'], preview: '12th-17th CE. Sant tradition in South (Alvars, Nayanmars). Emphasized personal devotion over rituals. Key figures: Kabir (nirguna), Mirabai, Tukaram, Chaitanya. Link to social reform: caste critique.', date: '19 Feb', color: '#a78bfa' },
    { id: 5, title: 'Cooperative Federalism — Mechanisms', notebook: 'Polity', tags: ['Article', 'PYQ Linked'], preview: 'Key mechanisms: (1) GST Council — Art 279A. (2) Inter-State Council — Art 263. (3) Zonal Councils. (4) NDC (now dissolved). (5) Finance Commission — Art 280. (6) NITI Aayog (advisory). (7) President\'s Rule — Art 356.', date: '18 Feb', color: '#6366f1' },
    { id: 6, title: 'WTO & India — Key Disputes', notebook: 'Economy', tags: ['Important'], preview: 'India is one of the top users of WTO dispute settlement. Key disputes: Solar energy subsidies case (US vs India), Agricultural subsidies (MSP safeguard position), Fisheries subsidies negotiations.', date: '17 Feb', color: '#f43f5e' },
    { id: 7, title: 'National Parks in News (2025-26)', notebook: 'Environment', tags: ['Data', 'Revision'], preview: 'Jim Corbett: Tiger reserve buffer zone controversy. Kaziranga: flooding & one-horned rhino conservation. Kuno: Cheetah reintroduction progress. Sundarbans: Mangrove loss rate. Great Indian Bustard — critically endangered.', date: '16 Feb', color: '#10b981' },
    { id: 8, title: 'Monetary Policy Tools — RBI', notebook: 'Economy', tags: ['Data', 'Important'], preview: 'Policy Repo Rate (current: 6.25%). Reverse Repo Rate. CRR (4%). SLR (18%). MSF. Bank Rate. OMO vs LTRO vs TLTRO. MPC composition: 3 internal + 3 external members. Inflation target: 4% ±2%.', date: '15 Feb', color: '#f59e0b' },
];

let activeNb = 'all';
let editingNote = null;

function renderNotes(filter = '') {
    const grid = document.getElementById('notesGrid');
    let filtered = NOTES.filter(n => {
        const nbOk = activeNb === 'all' || n.notebook.toLowerCase() === activeNb;
        const fOk = !filter || n.title.toLowerCase().includes(filter) || n.preview.toLowerCase().includes(filter);
        return nbOk && fOk;
    });
    grid.innerHTML = '';
    filtered.forEach(n => {
        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
      <div class="nc-color-bar" style="background:${n.color}"></div>
      <div class="nc-notebook"><span>${n.notebook}</span></div>
      <div class="nc-title">${n.title}</div>
      <div class="nc-preview">${n.preview}</div>
      <div class="nc-footer">
        ${n.tags.map(t => `<span class="nc-tag">${t}</span>`).join('')}
        <span class="nc-date">${n.date}</span>
      </div>
    `;
        card.addEventListener('click', () => openEditor(n.id));
        grid.appendChild(card);
    });
}

function openEditor(id) {
    const n = NOTES.find(x => x.id === id);
    if (!n) return;
    editingNote = id;
    document.getElementById('neTitleInput').value = n.title;
    document.getElementById('neBody').value = n.preview;
    const ed = document.getElementById('noteEditor');
    ed.style.display = 'block';
    ed.scrollIntoView({ behavior: 'smooth' });
}

function newNote() {
    const id = Date.now();
    const note = {
        id, title: 'Untitled Note', notebook: 'Polity',
        tags: [], preview: '', date: 'Today',
        color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)]
    };
    NOTES.unshift(note);
    renderNotes();
    openEditor(id);
}

// Notebook filter
document.querySelectorAll('.notebook-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.notebook-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        activeNb = item.dataset.nb;
        renderNotes();
    });
});

// Search
document.getElementById('noteSearch')?.addEventListener('input', e => {
    renderNotes(e.target.value.toLowerCase());
});

// New Note button
document.getElementById('newNoteBtn')?.addEventListener('click', newNote);

// Editor close
document.getElementById('neClose')?.addEventListener('click', () => {
    document.getElementById('noteEditor').style.display = 'none';
    editingNote = null;
});

// Save note
document.getElementById('saveNoteBtn')?.addEventListener('click', () => {
    if (!editingNote) return;
    const note = NOTES.find(n => n.id === editingNote);
    if (note) {
        note.title = document.getElementById('neTitleInput').value || 'Untitled';
        note.preview = document.getElementById('neBody').value;
        note.date = 'Today';
        renderNotes();
        showToast('💾 Note saved!', 'success');
    }
});

// Delete note
document.getElementById('deleteNoteBtn')?.addEventListener('click', () => {
    if (!editingNote) return;
    NOTES = NOTES.filter(n => n.id !== editingNote);
    document.getElementById('noteEditor').style.display = 'none';
    editingNote = null;
    renderNotes();
    showToast('🗑 Note deleted', 'info');
});

// Init
renderNotes();
