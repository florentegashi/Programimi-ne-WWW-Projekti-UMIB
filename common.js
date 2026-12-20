// Funksione të përbashkëta: gjuha (SQ/EN), header-i dhe footer-i.
let currentLang = localStorage.getItem('lang') || 'sq';

function t(key) {
  const dict = TRANSLATIONS[currentLang] || {};
  return dict[key] ?? TRANSLATIONS.sq[key] ?? key;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  renderLayout();
  renderPage();
}

function renderLayout() {
  const page = document.body.dataset.page;
  const header = document.getElementById('site-header');
  header.innerHTML = `
    <div class="bar">
      <a class="brand" href="fakultete.html">UNIVERSITETI "ISA BOLETINI"</a>
      <nav class="nav">
        <a href="fakultete.html" class="${page === 'fakultete' ? 'active' : ''}">${escapeHtml(t('header.faculties'))}</a>
        <a href="e-sherbime.html" class="${page === 'e-sherbime' ? 'active' : ''}">${escapeHtml(t('header.eServices'))}</a>
      </nav>
      <button class="lang-toggle" id="lang-btn" type="button">${currentLang === 'sq' ? 'EN' : 'SQ'}</button>
    </div>`;
  document.getElementById('lang-btn').addEventListener('click', () => setLanguage(currentLang === 'sq' ? 'en' : 'sq'));
  document.getElementById('site-footer').textContent = `© ${new Date().getFullYear()} Universiteti "Isa Boletini" Mitrovicë`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.lang = currentLang;
  renderLayout();
  renderPage();
});
