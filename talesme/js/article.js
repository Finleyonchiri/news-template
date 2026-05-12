/* ===================================================
   TALES — Article Page JavaScript
   =================================================== */

function goToArticle(slug) {
  window.location.href = `article.html?story=${slug}`;
}

function toggleBookmark(btn) {
  btn.classList.toggle('saved');
  const svg = btn.querySelector('svg');
  if (btn.classList.contains('saved')) {
    svg.setAttribute('fill', 'currentColor');
    btn.childNodes[btn.childNodes.length - 1].textContent = ' Saved';
  } else {
    svg.setAttribute('fill', 'none');
    btn.childNodes[btn.childNodes.length - 1].textContent = ' Save';
  }
}

function shareArticle() {
  if (navigator.share) {
    navigator.share({
      title: document.title,
      url: window.location.href
    });
  } else {
    copyLink();
  }
}

function shareOn(platform) {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.title);
  const links = {
    twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`,
    whatsapp: `https://wa.me/?text=${title}%20${url}`
  };
  if (links[platform]) window.open(links[platform], '_blank', 'width=600,height=400');
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const btns = document.querySelectorAll('.share-btn');
    btns.forEach(b => {
      if (b.textContent === 'Copy Link') {
        const orig = b.textContent;
        b.textContent = '✓ Copied!';
        b.style.background = 'var(--forest)';
        b.style.color = '#fff';
        setTimeout(() => {
          b.textContent = orig;
          b.style.background = '';
          b.style.color = '';
        }, 2000);
      }
    });
  });
}

// Estimated read time
(function() {
  const body = document.querySelector('.article-body');
  if (!body) return;
  const words = body.innerText.split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 220));
  const dateEl = document.querySelector('.byline-date');
  if (dateEl && !dateEl.textContent.includes('min read')) {
    dateEl.textContent = dateEl.textContent + ' · ' + mins + ' min read';
  }
})();

// Font size control (accessibility)
(function() {
  const control = document.createElement('div');
  control.className = 'font-control';
  control.innerHTML = `
    <span class="fc-label">Text size</span>
    <button onclick="setFontSize(0.9)" title="Small">A</button>
    <button onclick="setFontSize(1.07)" title="Medium" class="active">A</button>
    <button onclick="setFontSize(1.22)" title="Large">A</button>
  `;
  const article = document.querySelector('.article-page');
  if (article) {
    const byline = document.querySelector('.article-byline');
    if (byline) article.insertBefore(control, byline.nextSibling);
  }
})();

function setFontSize(size) {
  const body = document.querySelector('.article-body');
  if (body) body.style.fontSize = size + 'rem';
  document.querySelectorAll('.font-control button').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
}
