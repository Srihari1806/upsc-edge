// ============================================
//   UPSC EDGE — SHARED JS (main.js)
// ============================================

// ─── Sidebar Toggle (Mobile) ─────────────────
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const overlay = document.createElement('div');
overlay.className = 'sidebar-overlay';
document.body.appendChild(overlay);
overlay.style.cssText = `
  position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:99;
  display:none;backdrop-filter:blur(4px);
`;

menuBtn?.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
});
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.style.display = 'none';
});

// ─── AI Tutor Panel ──────────────────────────
const aiFloatBtn = document.getElementById('aiFloatBtn');
const aiPanel    = document.getElementById('aiPanel');
const aiClose    = document.getElementById('aiClose');

aiFloatBtn?.addEventListener('click', () => {
  aiPanel.classList.toggle('open');
});
aiClose?.addEventListener('click', () => {
  aiPanel.classList.remove('open');
});

// AI Chat Responses (Simulated)
const AI_RESPONSES = [
  "Great question! In UPSC context, this topic has appeared in Prelims 2019 and Mains GS2 2021. Let me break it down...",
  "This is a high-yield topic for GS1. The UPSC pattern shows increasing frequency since 2018. Key points to cover: historical context, constitutional provisions, and recent developments.",
  "For your Mains answer, use IPOS structure — Introduction, Point, Opinion, Summary. Aim for 150-200 words with 2-3 examples.",
  "This was asked in UPSC Prelims 2022 (Q.47). The correct answer is linked to Article 356 of the Constitution. Would you like the full explanation?",
  "Current affairs link: This concept was recently in news when the government announced the new policy in January 2026. Relevant for GS3 — Economy and Infrastructure.",
  "Excellent observation! This is one of the trending topics in UPSC 2026 — expect questions on both Prelims and Mains. The syllabus mapping is: GS2 → Governance → E-governance initiatives.",
];

const aiInput   = document.getElementById('aiInput');
const aiSend    = document.getElementById('aiSend');
const aiMessages= document.getElementById('aiMessages');

function addMsg(text, isUser = false) {
  const msg = document.createElement('div');
  msg.className = `ai-msg ${isUser ? 'ai-msg-user' : 'ai-msg-bot'}`;
  msg.innerHTML = `
    <div class="ai-msg-avatar">${isUser ? '👤' : '🤖'}</div>
    <div class="ai-msg-text">${text}</div>
  `;
  aiMessages.appendChild(msg);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function showTyping() {
  const t = document.createElement('div');
  t.className = 'ai-msg ai-msg-bot';
  t.id = 'typingIndicator';
  t.innerHTML = `
    <div class="ai-msg-avatar">🤖</div>
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  aiMessages.appendChild(t);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function hideTyping() {
  document.getElementById('typingIndicator')?.remove();
}

function sendMessage() {
  const text = aiInput?.value.trim();
  if (!text) return;
  addMsg(text, true);
  aiInput.value = '';
  showTyping();
  setTimeout(() => {
    hideTyping();
    const resp = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
    addMsg(resp);
  }, 1500 + Math.random() * 1000);
}

aiSend?.addEventListener('click', sendMessage);
aiInput?.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

// ─── Active Nav Highlight ─────────────────────
document.querySelectorAll('.nav-item').forEach(item => {
  if (item.href && item.href.includes(location.pathname.split('/').pop())) {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  }
});

// ─── Animate elements on load ─────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card, .stat-chip').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 80 * i);
  });
});

// ─── Toast Notification ───────────────────────
function showToast(msg, type = 'info') {
  const colors = { info: '#6366f1', success: '#10b981', warning: '#f59e0b', error: '#f43f5e' };
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:100px; left:50%; transform:translateX(-50%);
    background:rgba(10,15,30,0.97); border:1px solid ${colors[type]};
    color:#f1f5f9; padding:12px 20px; border-radius:12px; font-size:0.85rem;
    font-weight:500; z-index:9999; backdrop-filter:blur(20px);
    box-shadow:0 8px 30px rgba(0,0,0,0.5);
    animation: toastIn 0.3s ease;
    font-family:'Inter',sans-serif;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

window.showToast = showToast;
