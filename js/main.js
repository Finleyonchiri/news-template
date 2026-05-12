/* ===================================================
   TALES — Main JavaScript
   talesme.top · by Finley Nyabuga
   =================================================== */

// Live date
(function() {
  const el = document.getElementById('live-date');
  if (!el) return;
  const d = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  el.textContent = d.toLocaleDateString('en-GB', opts);
})();

// Toggle search
function toggleSearch() {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 50);
  }
}

// Do search
function doSearch() {
  const q = document.getElementById('searchInput').value.trim();
  if (q) alert(`Searching for: "${q}"\n(Search feature coming soon)`);
}

// Toggle mobile menu
function toggleMenu() {
  const overlay = document.getElementById('mobileOverlay');
  overlay.classList.toggle('open');
  document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
}

// Navigate to article
function goToArticle(slug) {
  window.location.href = `pages/article.html?story=${slug}`;
}

// Newsletter
function subscribeNewsletter() {
  const inputs = document.querySelectorAll('.nl-input');
  inputs.forEach(inp => {
    const val = inp.value.trim();
    if (val && val.includes('@')) {
      inp.value = '';
      inp.placeholder = '✓ You\'re subscribed!';
      inp.style.borderColor = '#c8a96e';
    } else {
      inp.style.borderColor = '#c0492d';
    }
  });
}

// Reading progress bar (for article pages)
(function() {
  const bar = document.createElement('div');
  bar.className = 'reading-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';

    // Back to top button
    const btt = document.getElementById('backTop');
    if (btt) {
      if (scrollTop > 400) btt.classList.add('show');
      else btt.classList.remove('show');
    }
  });
})();

// Back to top button
(function() {
  const btn = document.createElement('button');
  btn.id = 'backTop';
  btn.className = 'back-top';
  btn.innerHTML = '↑';
  btn.setAttribute('aria-label', 'Back to top');
  btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(btn);
})();

// Scroll reveal
(function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

  // Auto-add to certain elements
  setTimeout(() => {
    document.querySelectorAll('.list-story, .spot-card, .spot-mini, .sidebar-widget').forEach(el => {
      el.classList.add('scroll-reveal');
      observer.observe(el);
    });
  }, 100);
})();

// Keyboard shortcut: / for search
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    toggleSearch();
  }
  if (e.key === 'Escape') {
    const bar = document.getElementById('searchBar');
    if (bar.classList.contains('open')) toggleSearch();
    const overlay = document.getElementById('mobileOverlay');
    if (overlay.classList.contains('open')) toggleMenu();
  }
});
