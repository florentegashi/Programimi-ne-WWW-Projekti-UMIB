// Funksione të përbashkëta: gjuha (SQ/EN), header-i dhe footer-i.
let currentLang = localStorage.getItem('lang') || 'sq';

function t(key) {
  const dict = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[currentLang]) || {};
  const fallback = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS.sq) || {};
  return dict[key] ?? fallback[key] ?? key;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  renderLayout();
  if (typeof renderPage === 'function') renderPage();
}

function renderLayout() {
  const page = document.body.dataset.page;
  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
      <div class="bar">
        <a class="brand" href="fakultetet.html">UNIVERSITETI "ISA BOLETINI"</a>
        <nav class="nav">
          <a href="fakultetet.html" class="${page === 'fakultete' ? 'active' : ''}">${escapeHtml(t('header.faculties'))}</a>
          <a href="e-shebimet.html" class="${page === 'e-sherbime' ? 'active' : ''}">${escapeHtml(t('header.eServices'))}</a>
        </nav>
        <button class="lang-toggle" id="lang-btn" type="button">${currentLang === 'sq' ? 'EN' : 'SQ'}</button>
      </div>`;
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => setLanguage(currentLang === 'sq' ? 'en' : 'sq'));
    }
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.textContent = `© ${new Date().getFullYear()} Universiteti "Isa Boletini" Mitrovicë`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.lang = currentLang;
  renderLayout();
  if (typeof renderPage === 'function') renderPage();
});
