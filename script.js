/* ============================================================
   NWU FIRST-YEAR GUIDE — JAVASCRIPT
   Features: Navigation, Search, Checklist, FAQ dropdowns,
             Campus Map, Helpful popups, Virtual Tour, Toast
============================================================ */

/* ─── SEARCH DATA ─── */
const SEARCH_DATA = [
  { page: 'home',  tag: 'Values',      text: 'Integrity',                       section: 'NWU Core Values' },
  { page: 'home',  tag: 'Values',      text: 'Ubuntu & Respect',                section: 'NWU Core Values' },
  { page: 'home',  tag: 'Values',      text: 'Academic Excellence',             section: 'NWU Core Values' },
  { page: 'home',  tag: 'Values',      text: 'Innovation',                      section: 'NWU Core Values' },
  { page: 'home',  tag: 'Values',      text: 'Inclusivity',                     section: 'NWU Core Values' },
  { page: 'home',  tag: 'Values',      text: 'Sustainability',                  section: 'NWU Core Values' },
  { page: 'home',  tag: 'Values',      text: 'Research-led Learning',           section: 'NWU Core Values' },
  { page: 'home',  tag: 'Values',      text: 'Community Engagement',            section: 'NWU Core Values' },
  { page: 'map',   tag: 'Campus',      text: 'Administration Hub directions',   section: 'Campus Map' },
  { page: 'map',   tag: 'Campus',      text: 'FP Library location',             section: 'Campus Map' },
  { page: 'map',   tag: 'Campus',      text: 'Sports Complex',                  section: 'Campus Map' },
  { page: 'map',   tag: 'Campus',      text: 'Campus Health Centre',            section: 'Campus Map' },
  { page: 'map',   tag: 'Campus',      text: 'Cafeteria & food court',          section: 'Campus Map' },
  { page: 'map',   tag: 'Campus',      text: 'Gate 1 – Main entrance',          section: 'Campus Map' },
  { page: 'map',   tag: 'Campus',      text: 'Residences / Koshuise',           section: 'Campus Map' },
  { page: 'bring', tag: 'Checklist',   text: 'ID & documents to bring',         section: 'What to Bring' },
  { page: 'bring', tag: 'Checklist',   text: 'Laptop and tech essentials',      section: 'What to Bring' },
  { page: 'bring', tag: 'Checklist',   text: 'Bedding for residence',           section: 'What to Bring' },
  { page: 'bring', tag: 'Checklist',   text: 'Toiletries and health items',     section: 'What to Bring' },
  { page: 'bring', tag: 'Checklist',   text: 'Clothing and shoes to pack',      section: 'What to Bring' },
  { page: 'life',  tag: 'Tip',         text: 'How to use eFundi',               section: 'Academic Tips' },
  { page: 'life',  tag: 'Tip',         text: 'Creating a study group',          section: 'Academic Tips' },
  { page: 'life',  tag: 'Tip',         text: 'NSFAS allowances explained',      section: 'Finance Tips' },
  { page: 'life',  tag: 'Tip',         text: 'Campus Health Services',          section: 'Wellness Tips' },
  { page: 'life',  tag: 'Tip',         text: 'Student discount card usage',     section: 'Finance Tips' },
  { page: 'life',  tag: 'Tip',         text: 'Balance sleep and studies',       section: 'Wellness Tips' },
  { page: 'faq',   tag: 'FAQ',         text: 'How do I register at NWU?',       section: 'Registration' },
  { page: 'faq',   tag: 'FAQ',         text: 'How does NSFAS work?',            section: 'Fees & NSFAS' },
  { page: 'faq',   tag: 'FAQ',         text: 'How to apply for residence?',     section: 'Accommodation' },
  { page: 'faq',   tag: 'FAQ',         text: 'What is eFundi?',                 section: 'Academic' },
  { page: 'faq',   tag: 'FAQ',         text: 'Campus shuttle schedule',         section: 'Campus Life' },
  { page: 'faq',   tag: 'FAQ',         text: 'Wi-Fi access on campus',          section: 'Campus Life' },
  { page: 'faq',   tag: 'FAQ',         text: 'Pass mark and supplementary exams', section: 'Academic' },
  { page: 'faq',   tag: 'FAQ',         text: 'Campus safety and security',      section: 'Campus Life' },
];

/* ─── TOAST ─── */
function showToast(msg, duration = 3000) {
  let toast = document.getElementById('mainToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'mainToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ─── PAGE NAVIGATION ─── */
function goTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (activeLink) activeLink.classList.add('active');

  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
}

/* ─── NAVBAR LINKS ─── */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    goTo(link.dataset.page);
  });
});

/* ─── HAMBURGER ─── */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

/* ─── GLOBAL SEARCH ─── */
const searchInput   = document.getElementById('globalSearch');
const searchResults = document.getElementById('searchResults');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 2) {
    searchResults.classList.remove('active');
    searchResults.innerHTML = '';
    return;
  }

  const matches = SEARCH_DATA.filter(item =>
    item.text.toLowerCase().includes(q) ||
    item.section.toLowerCase().includes(q) ||
    item.tag.toLowerCase().includes(q)
  ).slice(0, 8);

  if (!matches.length) {
    searchResults.innerHTML = '<div class="sr-item" style="color:rgba(255,255,255,0.4)">No results found</div>';
    searchResults.classList.add('active');
    return;
  }

  searchResults.innerHTML = matches.map(m => `
    <div class="sr-item" data-page="${m.page}">
      <span class="sr-tag">${m.tag} · ${m.section}</span>
      ${m.text}
    </div>
  `).join('');
  searchResults.classList.add('active');

  searchResults.querySelectorAll('.sr-item[data-page]').forEach(el => {
    el.addEventListener('click', () => {
      goTo(el.dataset.page);
      searchResults.classList.remove('active');
      searchInput.value = '';
    });
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('.nav-search')) {
    searchResults.classList.remove('active');
  }
});

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    searchResults.classList.remove('active');
    searchInput.value = '';
  }
});

/* ─── CAMPUS MAP ─── */
document.querySelectorAll('.campus-building').forEach(building => {
  building.addEventListener('click', () => {
    document.querySelectorAll('.campus-building').forEach(b => b.classList.remove('selected'));
    building.classList.add('selected');

    const info = building.dataset.info || 'No information available.';
    const dir  = building.dataset.dir  || '';
    const name = building.querySelector('small')?.textContent || 'Building';

    const panel = document.getElementById('mapInfoPanel');
    panel.innerHTML = `
      <div class="mip-content">
        <h4>${name}</h4>
        <div class="mip-info-label">About this building</div>
        <p>${info}</p>
        ${dir ? `<div class="mip-info-label">Directions</div><div class="dir-badge">🧭 ${dir}</div>` : ''}
      </div>
    `;
  });
});

/* ─── CHECKLIST ─── */
function updateChecklistProgress() {
  const items   = document.querySelectorAll('.cl-item');
  const checked = document.querySelectorAll('.cl-item:checked');
  const total   = items.length;
  const done    = checked.length;
  const pct     = total ? Math.round((done / total) * 100) : 0;

  document.getElementById('clCount').textContent = `${done} / ${total}`;
  document.getElementById('clFill').style.width  = `${pct}%`;

  if (done === total && total > 0) {
    showToast('🎉 All packed! You\'re ready for NWU!', 4000);
  }
}

document.querySelectorAll('.cl-item').forEach(cb => {
  cb.addEventListener('change', () => {
    const label = cb.closest('label');
    label.classList.toggle('checked', cb.checked);
    updateChecklistProgress();
  });
});

document.getElementById('resetChecklist').addEventListener('click', () => {
  document.querySelectorAll('.cl-item').forEach(cb => {
    cb.checked = false;
    cb.closest('label').classList.remove('checked');
  });
  updateChecklistProgress();
  showToast('Checklist reset ✓');
});

updateChecklistProgress();

/* ─── CAMPUS LIFE TABS ─── */
document.querySelectorAll('.lt-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.lt-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.life-tab-content').forEach(c => c.classList.remove('active'));

    tab.classList.add('active');
    const content = document.getElementById(`tab-${tab.dataset.tab}`);
    if (content) content.classList.add('active');
  });
});

/* ─── FAQ DROPDOWNS ─── */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));

    // Open clicked if it was closed
    if (!isOpen) item.classList.add('open');
  });
});

/* FAQ Category Filter */
document.querySelectorAll('.faq-cat').forEach(cat => {
  cat.addEventListener('click', () => {
    document.querySelectorAll('.faq-cat').forEach(c => c.classList.remove('active'));
    cat.classList.add('active');

    const selected = cat.dataset.cat;
    document.querySelectorAll('.faq-item').forEach(item => {
      if (selected === 'all' || item.dataset.cat === selected) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
        item.classList.remove('open');
      }
    });
  });
});

/* ─── HELPFUL BAR POPUP ─── */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalBody    = document.getElementById('modalBody');

function showHelpfulModal(helpful, page) {
  const pageNames = { home: 'Overview', map: 'Campus Map', bring: 'What to Bring', life: 'Campus Life Tips', faq: 'FAQs' };
  const name = pageNames[page] || page;

  if (helpful) {
    modalBody.innerHTML = `
      <div class="modal-icon">🌟</div>
      <h3>Glad it helped!</h3>
      <p>We're happy the <strong>${name}</strong> section was useful. Good luck on your NWU journey — you've got this!</p>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="closeModal()">Continue Exploring</button>
      </div>
    `;
  } else {
    modalBody.innerHTML = `
      <div class="modal-icon">📝</div>
      <h3>We want to do better</h3>
      <p>Sorry the <strong>${name}</strong> section didn't fully help. For more support, contact NWU Student Affairs directly at <strong>018 299 1111</strong> or visit the Admin Hub on campus.</p>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="closeModal()">Got it</button>
        <button class="btn btn-outline" style="color:var(--navy);border-color:var(--border)" onclick="goTo('faq'); closeModal()">Check FAQs</button>
      </div>
    `;
  }

  modalOverlay.classList.add('active');
}

function closeModal() {
  modalOverlay.classList.remove('active');
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

document.querySelectorAll('.hb-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const helpful = btn.classList.contains('yes');
    const page    = btn.dataset.page;

    // Mark both buttons as voted in this bar
    btn.closest('.helpful-bar').querySelectorAll('.hb-btn').forEach(b => b.classList.add('voted'));

    showHelpfulModal(helpful, page);
  });
});

/* ─── VIRTUAL TOUR ─── */
const tourOverlay = document.getElementById('tourOverlay');
const tourClose   = document.getElementById('tourClose');
const tourStops   = document.querySelectorAll('.tour-stop');
const tourPrev    = document.getElementById('tourPrev');
const tourNext    = document.getElementById('tourNext');
const tourProgress = document.getElementById('tourProgress');

let currentStop = 0;

function showStop(index) {
  tourStops.forEach(s => s.classList.remove('active'));
  tourStops[index].classList.add('active');
  tourProgress.textContent = `${index + 1} / ${tourStops.length}`;
  tourPrev.disabled = index === 0;
  tourNext.textContent = index === tourStops.length - 1 ? 'Finish Tour ✓' : 'Next →';
}

document.querySelectorAll('.tourBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentStop = 0;
    showStop(0);
    tourOverlay.classList.add('active');
  });
});

tourClose.addEventListener('click', () => tourOverlay.classList.remove('active'));
tourOverlay.addEventListener('click', e => { if (e.target === tourOverlay) tourOverlay.classList.remove('active'); });

tourPrev.addEventListener('click', () => {
  if (currentStop > 0) {
    currentStop--;
    showStop(currentStop);
  }
});

tourNext.addEventListener('click', () => {
  if (currentStop < tourStops.length - 1) {
    currentStop++;
    showStop(currentStop);
  } else {
    tourOverlay.classList.remove('active');
    showToast('🎓 Tour complete! Welcome to NWU Potchefstroom!', 4000);
  }
});

/* ─── KEYBOARD NAVIGATION ─── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    tourOverlay.classList.remove('active');
    searchResults.classList.remove('active');
    searchInput.value = '';
  }
});

/* ─── NAVBAR SCROLL STYLE ─── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 30) {
    nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

/* ─── INIT ─── */
goTo('home');