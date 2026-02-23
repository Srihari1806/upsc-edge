// SYLLABUS JS
const SYLLABUS_DATA = [
    {
        section: 'Prelims GS', icon: '🎯', pct: 42,
        topics: [
            { name: 'Indian Polity & Constitution', status: 'done', pyq: '48 PYQs' },
            { name: 'History — Ancient & Medieval', status: 'done', pyq: '36 PYQs' },
            { name: 'History — Modern', status: 'progress', pyq: '42 PYQs' },
            { name: 'Geography — Physical', status: 'done', pyq: '28 PYQs' },
            { name: 'Geography — Indian', status: 'progress', pyq: '31 PYQs' },
            { name: 'Indian Economy Basics', status: 'todo', pyq: '38 PYQs' },
            { name: 'Environment & Ecology', status: 'todo', pyq: '35 PYQs' },
            { name: 'Science & Technology', status: 'todo', pyq: '29 PYQs' },
            { name: 'Current Affairs (Annual)', status: 'progress', pyq: '55 PYQs' },
        ]
    },
    {
        section: 'CSAT (Paper II)', icon: '🔢', pct: 30,
        topics: [
            { name: 'Reading Comprehension', status: 'progress', pyq: '22 PYQs' },
            { name: 'Basic Numeracy', status: 'todo', pyq: '18 PYQs' },
            { name: 'Data Sufficiency', status: 'todo', pyq: '12 PYQs' },
            { name: 'Logical Reasoning', status: 'progress', pyq: '20 PYQs' },
            { name: 'Analytical Ability', status: 'todo', pyq: '15 PYQs' },
        ]
    },
    {
        section: 'Mains GS1', icon: '📜', pct: 35,
        topics: [
            { name: 'Indian Culture & Heritage', status: 'done', pyq: '24 PYQs' },
            { name: 'Modern Indian History', status: 'progress', pyq: '32 PYQs' },
            { name: 'Post-Independence India', status: 'todo', pyq: '18 PYQs' },
            { name: 'World History', status: 'todo', pyq: '14 PYQs' },
            { name: 'Indian Society', status: 'progress', pyq: '20 PYQs' },
            { name: 'Social Empowerment', status: 'todo', pyq: '16 PYQs' },
            { name: 'World Geography', status: 'todo', pyq: '22 PYQs' },
        ]
    },
    {
        section: 'Mains GS2', icon: '⚖️', pct: 48,
        topics: [
            { name: 'Indian Constitution', status: 'done', pyq: '38 PYQs' },
            { name: 'Parliament & Federalism', status: 'done', pyq: '28 PYQs' },
            { name: 'Governance & E-Governance', status: 'progress', pyq: '22 PYQs' },
            { name: 'Judiciary & Rights', status: 'done', pyq: '30 PYQs' },
            { name: 'International Relations', status: 'progress', pyq: '25 PYQs' },
            { name: 'Social Issues', status: 'todo', pyq: '18 PYQs' },
        ]
    },
    {
        section: 'Mains GS3', icon: '📈', pct: 29,
        topics: [
            { name: 'Indian Economy', status: 'progress', pyq: '32 PYQs' },
            { name: 'Agriculture', status: 'todo', pyq: '24 PYQs' },
            { name: 'Infrastructure', status: 'todo', pyq: '16 PYQs' },
            { name: 'Science & Technology', status: 'progress', pyq: '28 PYQs' },
            { name: 'Environment & Conservation', status: 'todo', pyq: '22 PYQs' },
            { name: 'Internal Security', status: 'todo', pyq: '20 PYQs' },
            { name: 'Disaster Management', status: 'todo', pyq: '14 PYQs' },
        ]
    },
    {
        section: 'Mains GS4', icon: '🧭', pct: 55,
        topics: [
            { name: 'Ethics Basics & Theories', status: 'done', pyq: '18 PYQs' },
            { name: 'Integrity & Aptitude', status: 'done', pyq: '14 PYQs' },
            { name: 'Emotional Intelligence', status: 'done', pyq: '10 PYQs' },
            { name: 'Public Service Ethics', status: 'progress', pyq: '16 PYQs' },
            { name: 'Case Studies', status: 'progress', pyq: '20 PYQs' },
            { name: 'Thinkers & Philosophers', status: 'todo', pyq: '12 PYQs' },
        ]
    },
];

const statuses = ['todo', 'progress', 'done'];
const statusLabels = { todo: '', progress: '◐', done: '✓' };

function renderSyllabus() {
    const grid = document.getElementById('syllabusGrid');
    grid.innerHTML = '';
    SYLLABUS_DATA.forEach((sec, si) => {
        const section = document.createElement('div');
        section.className = 'syllabus-section';
        section.innerHTML = `
      <div class="ss-header" id="ssh-${si}">
        <div class="ss-title">
          <span class="ss-icon">${sec.icon}</span>
          <span>${sec.section}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <span class="ss-pct">${sec.pct}%</span>
          <span class="ss-chevron">›</span>
        </div>
      </div>
      <div class="ss-progress"><div class="ss-prog-fill" style="width:${sec.pct}%"></div></div>
      <div class="ss-topics" id="sst-${si}">
        ${sec.topics.map((t, ti) => `
          <div class="topic-item" id="ti-${si}-${ti}">
            <div class="topic-status ${t.status}" id="ts-${si}-${ti}" data-si="${si}" data-ti="${ti}" title="Click to toggle">
              ${statusLabels[t.status]}
            </div>
            <span class="topic-name">${t.name}</span>
            <span class="topic-pyq">${t.pyq}</span>
          </div>
        `).join('')}
      </div>
    `;
        grid.appendChild(section);

        // Expand/collapse
        document.getElementById(`ssh-${si}`)?.addEventListener('click', () => {
            const hdr = document.getElementById(`ssh-${si}`);
            const tps = document.getElementById(`sst-${si}`);
            hdr.classList.toggle('expanded');
            tps.classList.toggle('expanded');
        });

        // Expand first two by default
        if (si < 2) {
            document.getElementById(`ssh-${si}`)?.classList.add('expanded');
            document.getElementById(`sst-${si}`)?.classList.add('expanded');
        }

        // Topic status toggle
        sec.topics.forEach((t, ti) => {
            document.getElementById(`ts-${si}-${ti}`)?.addEventListener('click', (e) => {
                e.stopPropagation();
                const cur = SYLLABUS_DATA[si].topics[ti].status;
                const next = statuses[(statuses.indexOf(cur) + 1) % 3];
                SYLLABUS_DATA[si].topics[ti].status = next;
                renderSyllabus();
                showToast(next === 'done' ? '✅ Topic marked complete!' : next === 'progress' ? '◐ Marked in progress' : '○ Marked as todo', 'success');
            });
        });
    });
}

renderSyllabus();
