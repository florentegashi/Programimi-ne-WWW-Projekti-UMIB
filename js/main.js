/* =========================================================
   Universiteti "Isa Boletini" - Ballina
   Logjika e faqes me JavaScript të pastër (pa framework)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initLanguageSwitcher();
  initSubPages();
  initToastNotifications();
  initComingSoonLinks();
  initSmoothScrollToTop();
  initMobileMenu();
  initNavigationDropdowns();
  initHeaderSearch();
  initHeroSlider();
  initInfoTabs();
  initModals();
  initNewsDetails();
  initUserAccount();
  initSignInForm();
  initAboutSection();
  initContactForm();
  initFooter();
  runPendingSearchResult();
});

/* Faqja aktuale: "home" (index.html), "about" (about.html), "news" (news.html),
   "faculties" (faculties.html) ose "eservices" (e-services.html) */
const currentPageName = document.body.dataset.page || 'home';
const pageFiles = { home: 'index.html', about: 'about.html', news: 'news.html', faculties: 'faculties.html', eservices: 'e-services.html' };

/* ---------------------------------------------------------
   Toast: mesazh i shkurtër në fund të ekranit
   --------------------------------------------------------- */
let toastHideTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  toastMessage.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastHideTimer);
  toastHideTimer = setTimeout(() => toast.classList.remove('is-visible'), 3000);
}

function initToastNotifications() {
  document.getElementById('toast').addEventListener('click', (event) => {
    event.currentTarget.classList.remove('is-visible');
  });
}

/* Lidhjet drejt faqeve që ende nuk janë ndërtuar */
function initComingSoonLinks() {
  document.querySelectorAll('[data-coming-soon]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      closeAllDropdowns();
      closeMobileMenu();
      showToast(`Faqja "${link.dataset.comingSoon}" është në zhvillim dhe do të shtohet së shpejti.`);
    });
  });
}

/* ---------------------------------------------------------
   Kthimi në fillim të faqes
   --------------------------------------------------------- */
function initSmoothScrollToTop() {
  document.querySelectorAll('[data-scroll-top]').forEach((element) => {
    element.addEventListener('click', (event) => {
      event.preventDefault();
      closeMobileMenu();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Mbyll menunë mobile kur klikohet një lidhje brenda faqes
  document.querySelectorAll('.main-nav a[href^="#"]:not([data-coming-soon])').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/* ---------------------------------------------------------
   Menuja për telefon
   --------------------------------------------------------- */
const mainNavigation = document.getElementById('mainNav');
const menuToggleButton = document.getElementById('menuToggle');

function closeMobileMenu() {
  mainNavigation.classList.remove('is-open');
  menuToggleButton.setAttribute('aria-expanded', 'false');
  menuToggleButton.setAttribute('aria-label', 'Hap menunë');
}

function initMobileMenu() {
  menuToggleButton.addEventListener('click', () => {
    const isOpen = mainNavigation.classList.toggle('is-open');
    menuToggleButton.setAttribute('aria-expanded', String(isOpen));
    menuToggleButton.setAttribute('aria-label', isOpen ? 'Mbyll menunë' : 'Hap menunë');
    if (!isOpen) closeAllDropdowns();
  });

  // Kur ekrani zmadhohet përsëri, menuja mobile mbyllet
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMobileMenu();
  });
}

/* ---------------------------------------------------------
   Menutë rënëse: Fakultetet dhe E-Shërbime
   --------------------------------------------------------- */
function closeAllDropdowns(exceptDropdown = null) {
  document.querySelectorAll('.nav-item-dropdown.is-open').forEach((dropdown) => {
    if (dropdown === exceptDropdown) return;
    dropdown.classList.remove('is-open');
    dropdown.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
  });
}

function initNavigationDropdowns() {
  document.querySelectorAll('.nav-item-dropdown').forEach((dropdown) => {
    const toggleButton = dropdown.querySelector('.dropdown-toggle');
    toggleButton.addEventListener('click', (event) => {
      event.stopPropagation();
      closeAllDropdowns(dropdown);
      const isOpen = dropdown.classList.toggle('is-open');
      toggleButton.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-item-dropdown')) closeAllDropdowns();
  });
}

/* ---------------------------------------------------------
   Kërkimi në header me sugjerime
   Çdo sugjerim të çon te seksioni përkatës i ballinës
   ose tregon që faqja është në zhvillim.
   --------------------------------------------------------- */
const searchableItems = [
  { label: 'Të gjitha njoftimet', category: 'Njoftime', url: 'news.html' },
  { label: 'Njoftime të rëndësishme', category: 'Njoftime', targetId: 'announcements' },
  { label: 'Lajmet e fundit', category: 'Njoftime', targetId: 'latestNews' },
  { label: 'Njoftimet akademike', category: 'Njoftime', targetId: 'announcements' },
  { label: 'Orar i ri akademik 2026/2027', category: 'Lajme', newsId: 'academicSchedule' },
  { label: 'Konferenca ndërkombëtare e shkencës', category: 'Lajme', newsId: 'scienceConference' },
  { label: 'Bursa për studentë të shkëlqyer', category: 'Lajme', newsId: 'scholarships' },
  { label: 'Regjistrimi i studentëve', category: 'Lajme', newsId: 'registration' },
  { label: 'Seminari mbi karrierën', category: 'Lajme', newsId: 'careerSeminar' },
  { label: 'Qasje e shpejtë', category: 'Ballina', targetId: 'quickAccess' },
  { label: 'SMU - Sistemi i Menaxhimit Universitar', category: 'Qasje e shpejtë', targetId: 'quickAccess' },
  { label: 'Hulumtim shkencor', category: 'Qasje e shpejtë', targetId: 'quickAccess' },
  { label: 'Afatet e provimeve', category: 'Qasje e shpejtë', targetId: 'quickAccess' },
  { label: 'Dokumente dhe vërtetim', category: 'Qasje e shpejtë', targetId: 'quickAccess' },
  { label: 'E-Biblioteka', category: 'Qasje e shpejtë', targetId: 'quickAccess' },
  { label: 'Mbështetje për studentët', category: 'Studentët', tabId: 'tabStudents' },
  { label: 'Studentët e rinj', category: 'Studentët', tabId: 'tabStudents' },
  { label: 'Studentët ndërkombëtarë', category: 'Studentët', tabId: 'tabStudents' },
  { label: 'Alumni', category: 'Studentët', tabId: 'tabStudents' },
  { label: 'Parlamenti studentor', category: 'Studentët', tabId: 'tabStudents' },
  { label: 'Pagesat për studentë', category: 'Studentët', tabId: 'tabStudents' },
  { label: 'Kalendari akademik', category: 'Mësimdhënia', tabId: 'tabTeaching' },
  { label: 'Trajnime dhe seminare', category: 'Mësimdhënia', tabId: 'tabTeaching' },
  { label: 'Komisioni Qendror i Studimeve', category: 'Mësimdhënia', tabId: 'tabTeaching' },
  { label: 'Erasmus+', category: 'Ndërkombëtare', tabId: 'tabInternational' },
  { label: 'Marrëveshjet e bashkëpunimit', category: 'Ndërkombëtare', tabId: 'tabInternational' },
  { label: 'Projektet HERAS+', category: 'Ndërkombëtare', tabId: 'tabInternational' },
  { label: 'Fakulteti i Inxhinierisë', category: 'Fakultetet', url: 'faculties.html?id=inxhinieri' },
  { label: 'Fakulteti i Ekonomisë', category: 'Fakultetet', url: 'faculties.html?id=ekonomi' },
  { label: 'Fakulteti i Mjekësisë', category: 'Fakultetet', url: 'faculties.html?id=mjekesi' },
  { label: 'Fakulteti Juridik', category: 'Fakultetet', url: 'faculties.html?id=juridik' },
  { label: 'Të gjitha fakultetet', category: 'Fakultetet', url: 'faculties.html' },
  { label: 'Të gjitha e-shërbimet', category: 'E-Shërbime', url: 'e-services.html' },
  { label: 'Fletëaplikacioni', category: 'E-Shërbime', url: 'e-services.html?service=fleteaplikacioni' },
  { label: 'Fletëpagesa', category: 'E-Shërbime', url: 'e-services.html?service=fletepagesa' },
  { label: 'Diploma', category: 'E-Shërbime', url: 'e-services.html?service=diploma' },
  { label: 'Verifikimi i dokumenteve', category: 'E-Shërbime', url: 'e-services.html?service=verifikimi' },
  { label: 'Fakulteti i Filologjisë', category: 'Fakultetet', url: 'faculties.html?id=filologji' },
  { label: 'Fakulteti i Shkencave Natyrore', category: 'Fakultetet', url: 'faculties.html?id=shkenca' },
  { label: 'Rreth nesh', category: 'Rreth nesh', targetId: 'about', page: 'about' },
  { label: 'Misioni ynë', category: 'Rreth nesh', targetId: 'aboutMission', page: 'about' },
  { label: 'Vizioni ynë', category: 'Rreth nesh', targetId: 'aboutVision', page: 'about' },
  { label: 'Universiteti në shifra', category: 'Rreth nesh', targetId: 'aboutStats', page: 'about' },
  { label: 'Historia e universitetit', category: 'Rreth nesh', targetId: 'aboutHistory', page: 'about' },
  { label: 'Vlerat tona', category: 'Rreth nesh', targetId: 'aboutValues', page: 'about' },
  { label: 'Na kontaktoni', category: 'Kontakti', targetId: 'aboutContact', page: 'about' },
  { label: 'Dërgo një mesazh', category: 'Kontakti', targetId: 'contactForm', page: 'about' },
  { label: 'Orari i punës', category: 'Kontakti', targetId: 'aboutContact', page: 'about' },
  { label: 'Vizitoni kampusin', category: 'Kontakti', targetId: 'aboutContact', page: 'about' },
  { label: 'Adresa dhe lokacioni', category: 'Kontakti', targetId: 'contact', page: 'any' },
  { label: 'Informacion i kontaktit', category: 'Kontakti', targetId: 'contact', page: 'any' },
  { label: 'Kyçu në llogari', category: 'Llogaria', modalId: 'signInModal', showWhen: 'signedOut' },
  { label: 'Dil nga llogaria', category: 'Llogaria', action: 'signOut', showWhen: 'signedIn' }
];

/* Faqja ku ndodhet rezultati; "any" do të thotë që gjendet në të dyja faqet */
function getSearchItemPage(item) {
  if (item.page) return item.page;
  if (item.newsId) return 'news';
  if (item.tabId || item.targetId) return 'home';
  return 'any';
}

/* Kur rezultati është në faqen tjetër, e ruajmë dhe e hapim pasi të ngarkohet ajo faqe */
const pendingSearchKey = 'umibPendingSearchResult';

function runPendingSearchResult() {
  const pendingLabel = sessionStorage.getItem(pendingSearchKey);
  if (!pendingLabel) return;
  sessionStorage.removeItem(pendingSearchKey);
  const pendingItem = searchableItems.find((item) => item.label === pendingLabel);
  if (pendingItem) setTimeout(() => runSearchAction(pendingItem), 150);
}

function runSearchAction(item) {
  if (item.url) {
    window.location.href = item.url;
    return;
  }

  if (item.newsId) {
    openNewsDetails(item.newsId);
    return;
  }

  const itemPage = getSearchItemPage(item);
  if (itemPage !== 'any' && itemPage !== currentPageName) {
    sessionStorage.setItem(pendingSearchKey, item.label);
    window.location.href = pageFiles[itemPage];
    return;
  }

  if (item.newsId) {
    openNewsDetails(item.newsId);
  } else if (item.action === 'signOut') {
    signOutUser();
  } else if (item.modalId) {
    openModal(item.modalId);
  } else if (item.tabId) {
    activateInfoTab(item.tabId);
    scrollToSection('infoSection');
  } else if (item.targetId) {
    scrollToSection(item.targetId);
  } else if (item.comingSoon) {
    showToast(`Faqja "${item.label}" është në zhvillim dhe do të shtohet së shpejti.`);
  }
}

/* Disa rezultate shfaqen vetëm kur përdoruesi është (ose nuk është) i kyçur */
function isSearchItemAvailable(item) {
  if (item.showWhen === 'signedIn') return Boolean(signedInUsername);
  if (item.showWhen === 'signedOut') return !signedInUsername;
  return true;
}

/* Heq shkronjat me theks që "e" të gjejë edhe "ë" dhe "c" edhe "ç" */
function normalizeText(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

/* Titulli dhe kategoria e rezultatit në gjuhën e zgjedhur (AL/EN) */
function getSearchItemLabel(item) {
  return translateText(item.label);
}

function getSearchItemCategory(item) {
  return translateText(item.category);
}

/* Renditja: së pari titujt që fillojnë me fjalën e kërkuar,
   pastaj ata ku një fjalë fillon me të, në fund të tjerët */
function getSearchRank(item, normalizedQuery) {
  const normalizedLabel = normalizeText(getSearchItemLabel(item));
  if (normalizedLabel.startsWith(normalizedQuery)) return 0;
  if (normalizedLabel.split(/\s+/).some((word) => word.startsWith(normalizedQuery))) return 1;
  if (normalizedLabel.includes(normalizedQuery)) return 2;
  return 3;
}

/* Thekson pjesën e tekstit që përputhet me kërkimin */
function highlightMatch(label, query) {
  const matchStart = normalizeText(label).indexOf(normalizeText(query));
  if (matchStart === -1) return escapeHtml(label);
  const matchEnd = matchStart + query.length;
  return escapeHtml(label.slice(0, matchStart))
    + '<mark>' + escapeHtml(label.slice(matchStart, matchEnd)) + '</mark>'
    + escapeHtml(label.slice(matchEnd));
}

function initHeaderSearch() {
  const searchBox = document.getElementById('searchBox');
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  const clearButton = document.getElementById('searchClear');
  const suggestionsList = document.getElementById('searchSuggestions');
  const searchIconSvg = document.querySelector('.search-icon').innerHTML;

  let visibleResults = [];
  let highlightedIndex = -1;

  function hideSuggestions() {
    suggestionsList.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    highlightedIndex = -1;
  }

  function renderSuggestions() {
    const query = searchInput.value.trim();
    clearButton.hidden = query.length === 0;

    if (!query) {
      hideSuggestions();
      return;
    }

    const normalizedQuery = normalizeText(query);
    visibleResults = searchableItems
      .filter((item) => isSearchItemAvailable(item) && (
        normalizeText(getSearchItemLabel(item)).includes(normalizedQuery) ||
        normalizeText(getSearchItemCategory(item)).includes(normalizedQuery) ||
        normalizeText(item.label).includes(normalizedQuery)
      ))
      .sort((firstItem, secondItem) => getSearchRank(firstItem, normalizedQuery) - getSearchRank(secondItem, normalizedQuery));
    highlightedIndex = -1;

    if (visibleResults.length === 0) {
      suggestionsList.innerHTML = '<li class="suggestion-empty">Nuk u gjet asnjë rezultat për "' + escapeHtml(query) + '"</li>';
    } else {
      suggestionsList.innerHTML = visibleResults.map((item, index) => `
        <li class="suggestion-item" role="option" data-result-index="${index}">
          ${searchIconSvg}
          <span>${highlightMatch(getSearchItemLabel(item), query)}</span>
          <span class="suggestion-category">${escapeHtml(getSearchItemCategory(item))}</span>
        </li>`).join('');
    }

    suggestionsList.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
  }

  function updateHighlightedSuggestion() {
    suggestionsList.querySelectorAll('.suggestion-item').forEach((element, index) => {
      element.classList.toggle('is-highlighted', index === highlightedIndex);
      if (index === highlightedIndex) element.scrollIntoView({ block: 'nearest' });
    });
  }

  function openSearchResult(item) {
    searchInput.value = getSearchItemLabel(item);
    clearButton.hidden = false;
    hideSuggestions();
    searchInput.blur();
    closeMobileMenu();
    runSearchAction(item);
  }

  searchInput.addEventListener('input', renderSuggestions);
  searchInput.addEventListener('focus', renderSuggestions);

  searchInput.addEventListener('keydown', (event) => {
    if (suggestionsList.hidden || visibleResults.length === 0) {
      if (event.key === 'Escape') hideSuggestions();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      highlightedIndex = (highlightedIndex + 1) % visibleResults.length;
      updateHighlightedSuggestion();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      highlightedIndex = (highlightedIndex - 1 + visibleResults.length) % visibleResults.length;
      updateHighlightedSuggestion();
    } else if (event.key === 'Escape') {
      hideSuggestions();
    }
  });

  // Enter: hap sugjerimin e theksuar ose të parin
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (!query) return;
    if (visibleResults.length > 0) {
      openSearchResult(visibleResults[Math.max(highlightedIndex, 0)]);
    } else {
      showToast(`Nuk u gjet asnjë rezultat për "${query}".`);
    }
  });

  suggestionsList.addEventListener('mousedown', (event) => {
    const suggestion = event.target.closest('.suggestion-item');
    if (!suggestion) return;
    event.preventDefault();
    openSearchResult(visibleResults[Number(suggestion.dataset.resultIndex)]);
  });

  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    clearButton.hidden = true;
    hideSuggestions();
    searchInput.focus();
  });

  document.addEventListener('mousedown', (event) => {
    if (!searchBox.contains(event.target)) hideSuggestions();
  });
}

/* Lëviz te një seksion dhe e thekson për një moment */
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const highlightTarget = section.querySelector('.announcements-panel, .info-panel:not([hidden]), .news-grid, .quick-access-grid') || section;
  highlightTarget.classList.remove('is-search-target');
  void highlightTarget.offsetWidth; // rinis animacionin
  highlightTarget.classList.add('is-search-target');
}

/* ---------------------------------------------------------
   Slider-i i fotografive (hero)
   --------------------------------------------------------- */
function initHeroSlider() {
  const slider = document.getElementById('heroSlider');
  if (!slider) return; // slider-i ekziston vetëm në ballinë
  const slides = slider.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('sliderDots');
  const autoplayDelay = 5000;
  let activeSlideIndex = 0;
  let autoplayTimer = null;

  const dots = Array.from(slides, (slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider-dot';
    dot.setAttribute('aria-label', `Shko te fotografia ${index + 1}`);
    dot.addEventListener('click', () => {
      showSlide(index);
      restartAutoplay();
    });
    dotsContainer.appendChild(dot);
    return dot;
  });

  function showSlide(index) {
    activeSlideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeSlideIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === activeSlideIndex);
      dot.setAttribute('aria-current', String(dotIndex === activeSlideIndex));
    });
  }

  const showNextSlide = () => showSlide(activeSlideIndex + 1);
  const showPreviousSlide = () => showSlide(activeSlideIndex - 1);

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(showNextSlide, autoplayDelay);
  }
  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }
  function restartAutoplay() {
    startAutoplay();
  }

  document.getElementById('slideNext').addEventListener('click', () => { showNextSlide(); restartAutoplay(); });
  document.getElementById('slidePrev').addEventListener('click', () => { showPreviousSlide(); restartAutoplay(); });

  // Ndalet kur miu është mbi slider
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  // Shigjetat e tastierës kur slider-i ka fokusin
  slider.tabIndex = 0;
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { showNextSlide(); restartAutoplay(); }
    if (event.key === 'ArrowLeft') { showPreviousSlide(); restartAutoplay(); }
  });

  // Rrëshqitja me gisht në telefon
  let touchStartX = 0;
  slider.addEventListener('touchstart', (event) => {
    touchStartX = event.touches[0].clientX;
    stopAutoplay();
  }, { passive: true });
  slider.addEventListener('touchend', (event) => {
    const swipeDistance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(swipeDistance) > 50) {
      swipeDistance < 0 ? showNextSlide() : showPreviousSlide();
    }
    startAutoplay();
  });

  // Ndalet kur skeda e shfletuesit nuk shihet
  document.addEventListener('visibilitychange', () => {
    document.hidden ? stopAutoplay() : startAutoplay();
  });

  showSlide(0);
  startAutoplay();
}

/* ---------------------------------------------------------
   Skedat (tabs): Studentët / Mësimdhënia / Ndërkombëtare
   --------------------------------------------------------- */
function activateInfoTab(tabId) {
  const tabs = document.querySelectorAll('.info-tab');
  const dots = document.querySelectorAll('.info-dot');

  tabs.forEach((tab, index) => {
    const isActive = tab.id === tabId;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !isActive;
    dots[index].classList.toggle('is-active', isActive);
  });
}

function initInfoTabs() {
  const tabs = Array.from(document.querySelectorAll('.info-tab'));
  const dots = document.querySelectorAll('.info-dot');

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateInfoTab(tab.id));

    // Navigim me shigjeta mes skedave
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (nextIndex === null) return;
      event.preventDefault();
      activateInfoTab(tabs[nextIndex].id);
      tabs[nextIndex].focus();
    });
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => activateInfoTab(tabs[index].id));
  });
}

/* ---------------------------------------------------------
   Modalet (dritaret që hapen sipër faqes)
   --------------------------------------------------------- */
let elementFocusedBeforeModal = null;

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  elementFocusedBeforeModal = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  const firstFocusable = modal.querySelector('input, button:not(.modal-close)') || modal.querySelector('button');
  if (firstFocusable) firstFocusable.focus();
}

function closeModal(modal) {
  modal.hidden = true;
  if (!document.querySelector('.modal:not([hidden])')) {
    document.body.classList.remove('no-scroll');
  }
  if (elementFocusedBeforeModal) elementFocusedBeforeModal.focus();
}

function initModals() {
  document.querySelectorAll('[data-open-modal]').forEach((button) => {
    button.addEventListener('click', () => {
      closeMobileMenu();
      openModal(button.dataset.openModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((element) => {
    element.addEventListener('click', () => closeModal(element.closest('.modal')));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openedModal = document.querySelector('.modal:not([hidden])');
    if (openedModal) closeModal(openedModal);
    closeAllDropdowns();
  });
}

/* ---------------------------------------------------------
   Detajet e lajmeve dhe njoftimeve
   --------------------------------------------------------- */
const newsArticles = {
  academicSchedule: {
    title: 'Orar i ri akademik për vitin 2026/2027',
    date: '3 Maj 2026',
    isoDate: '2026-05-03',
    category: 'academic',
    author: 'Administrata Akademike',
    image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Është publikuar orari i ri akademik për vitin 2026/2027. Orari është i disponueshëm në platformën SMU dhe mund të aksesohet nga të gjithë studentët e regjistruar.',
      'Ndryshimet kryesore përfshijnë:',
      ['Fillimi i leksioneve më 15 Shtator 2026', 'Sesioni i parë i provimeve: 20 Janar - 10 Shkurt 2027', 'Pushimi dimëror: 20 Dhjetor 2026 - 10 Janar 2027', 'Sesioni i dytë i provimeve: 15 Qershor - 30 Qershor 2027'],
      'Ju lutemi të kontrolloni orarin tuaj personal në SMU dhe të raportoni çdo mospërputhje tek Zyra e Orëve.'
    ]
  },
  scienceConference: {
    title: 'Konferenca ndërkombëtare e shkencës - aplikoni tani',
    date: '1 Maj 2026',
    isoDate: '2026-05-01',
    category: 'events',
    author: 'Departamenti i Kërkimit Shkencor',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Universiteti "Isa Boletini" Mitrovicë do të organizojë Konferencën Ndërkombëtare të Shkencës dhe Inovacionit më 22 Maj 2026. Kjo është një mundësi e shkëlqyer për studentët dhe stafin akademik të paraqesin hulumtimet e tyre.',
      'Fushat e përfshira:',
      ['Shkenca kompjuterike dhe IT', 'Inxhinieri dhe teknologji', 'Shkencat sociale', 'Mjekësi dhe shëndetësi', 'Ekonomi dhe menaxhment'],
      'Afati i fundit për dorëzimin e abstrakt-eve është 10 Maj 2026. Abstrakt-et duhet të dërgohen në adresën konferenca@umib.net.',
      'Pjesëmarrja është falas për studentët dhe stafin e UMIB-it. Regjistrohu sot!'
    ]
  },
  scholarships: {
    title: 'Thirrje për aplikime - Bursa për studentë të shkëlqyer',
    date: '8 Maj 2026',
    isoDate: '2026-05-08',
    category: 'scholarships',
    author: 'Zyra e Bursave',
    image: 'https://images.unsplash.com/photo-1648301033733-44554c74ec50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Universiteti "Isa Boletini" Mitrovicë ka hapur aplikimin për bursat e vitit akademik 2026/2027. Këto bursa janë të dedikuara për studentët që kanë rezultate të shkëlqyera akademike.',
      'Kriteret për aplikim:',
      ['Mesatarja minimale 9.0', 'Të gjithë provimet të kaluara në kohë', 'Aktivitet në komunitete studentore (opsionale)'],
      'Aplikimi duhet të bëhet online deri më 30 Qershor 2026. Dokumentet e nevojshme përfshijnë transkriptin e notave dhe një ese motivuese.',
      'Për më shumë detaje, vizitoni Zyrën e Bursave ose kontaktoni në bursa@umib.net.'
    ]
  },
  registration: {
    title: 'Regjistrimi për semestrin e pranverës fillon më 1 Mars 2026',
    date: '10 Maj 2026',
    isoDate: '2026-05-10',
    category: 'academic',
    author: 'Administrata Akademike',
    image: 'https://images.unsplash.com/photo-1501503069356-3c6b82a17d89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Regjistrimi për semestrin e pranverës fillon më 1 Mars 2026. Të gjithë studentët duhet të regjistrohen përmes platformës SMU.',
      'Për çdo paqartësi, kontaktoni administratën e fakultetit tuaj ose shkruani në info@umib.net.'
    ]
  },
  careerSeminar: {
    title: 'Seminari mbi karrierën - 15 Maj 2026',
    date: '5 Maj 2026',
    isoDate: '2026-05-05',
    category: 'events',
    author: 'Zyra për Karrierë',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Më 15 Maj 2026 universiteti organizon seminarin mbi karrierën për studentët e të gjitha fakulteteve.',
      'Në seminar do të flitet për:',
      ['Përgatitjen e CV-së dhe letrës motivuese', 'Intervistat e punës', 'Praktikat profesionale dhe mundësitë e punësimit'],
      'Pjesëmarrja është falas. Ju mirëpresim!'
    ]
  },
  newSemesterRegistration: {
    title: 'Regjistrimi për Semestrin e Ri',
    date: '18 Maj 2026',
    isoDate: '2026-05-18',
    category: 'academic',
    author: 'Administrata Akademike',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Regjistrimi për semestrin e ri do të fillojë më 1 Qershor 2026. Të gjithë studentët duhet të regjistrohen përmes platformës SMU.',
      'Për regjistrim nevojiten:',
      ['Kyçja në SMU me kredencialet e studentit', 'Zgjedhja e lëndëve për semestrin e ri', 'Pagesa e tarifës së semestrit'],
      'Afati i fundit për regjistrim është 15 Qershor 2026.'
    ]
  },
  examScheduleChange: {
    title: 'Ndryshim në Orarin e Provimeve',
    date: '17 Maj 2026',
    isoDate: '2026-05-17',
    category: 'exams',
    author: 'Zyra e Provimeve',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Provimi i Matematikës së Përparuar është zhvendosur nga data 25 Maj në datën 28 Maj 2026.',
      'Provimi mbahet në të njëjtën sallë dhe në të njëjtën orë. Studentët që janë paraqitur për provim nuk kanë nevojë të paraqiten përsëri.'
    ]
  }
};

/* Kategoritë e njoftimeve (filtrat në faqen news.html) */
const newsCategories = {
  all: 'Të gjitha',
  academic: 'Akademike',
  exams: 'Provimet',
  scholarships: 'Bursat',
  events: 'Ngjarje'
};

/* Çdo njoftim hapet në faqen e vet: news.html?id=... */
function getNewsUrl(newsId) {
  return `news.html?id=${encodeURIComponent(newsId)}`;
}

function openNewsDetails(newsId) {
  if (!newsArticles[newsId]) return;
  window.location.href = getNewsUrl(newsId);
}

function initNewsDetails() {
  document.querySelectorAll('[data-news-id]').forEach((element) => {
    element.addEventListener('click', () => openNewsDetails(element.dataset.newsId));
    // Kartat e lajmeve hapen edhe me Enter ose Space
    if (element.tagName === 'ARTICLE') {
      element.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openNewsDetails(element.dataset.newsId);
        }
      });
    }
  });
}

/* ---------------------------------------------------------
   Llogaria e përdoruesit: butoni "Kyçu" në header
   Pas kyçjes butoni zëvendësohet me emrin e përdoruesit
   dhe një menu me opsionin "Dil nga llogaria".
   "Më mbaj në mend" e ruan kyçjen edhe pas mbylljes së shfletuesit
   (localStorage); përndryshe vetëm për këtë skedë (sessionStorage).
   --------------------------------------------------------- */
const signedInUserKey = 'umibSignedInUser';
let signedInUsername = null;

/* Nga email-i merret pjesa para @, nga numri del "Studenti 123456" */
function getDisplayName(username) {
  if (username.includes('@')) return username.split('@')[0];
  return `Studenti ${username}`;
}

function updateHeaderAccountState() {
  const signInItem = document.getElementById('signInItem');
  const accountMenu = document.getElementById('accountMenu');
  const isSignedIn = Boolean(signedInUsername);

  signInItem.hidden = isSignedIn;
  accountMenu.hidden = !isSignedIn;
  if (!isSignedIn) {
    accountMenu.classList.remove('is-open');
    return;
  }

  const displayName = getDisplayName(signedInUsername);
  document.getElementById('accountName').textContent = displayName;
  document.getElementById('accountUsername').textContent = signedInUsername;
  document.getElementById('accountAvatar').textContent = signedInUsername.includes('@') ? displayName.charAt(0) : 'S';
  document.getElementById('accountToggle').setAttribute('aria-label', `Menuja e llogarisë: ${displayName}`);
}

function signInUser(username, keepSignedIn) {
  signedInUsername = username;
  localStorage.removeItem(signedInUserKey);
  sessionStorage.removeItem(signedInUserKey);
  (keepSignedIn ? localStorage : sessionStorage).setItem(signedInUserKey, username);
  updateHeaderAccountState();
}

function signOutUser() {
  signedInUsername = null;
  localStorage.removeItem(signedInUserKey);
  sessionStorage.removeItem(signedInUserKey);
  closeAllDropdowns();
  closeMobileMenu();
  updateHeaderAccountState();
  document.getElementById('signInButton').focus();
  showToast('Dolët nga llogaria me sukses.');
}

function initUserAccount() {
  signedInUsername = localStorage.getItem(signedInUserKey) || sessionStorage.getItem(signedInUserKey);
  updateHeaderAccountState();
  document.getElementById('signOutButton').addEventListener('click', signOutUser);
}

/* ---------------------------------------------------------
   Forma e kyçjes me validim
   --------------------------------------------------------- */
function initSignInForm() {
  const form = document.getElementById('signInForm');
  const usernameInput = document.getElementById('signInUsername');
  const passwordInput = document.getElementById('signInPassword');
  const usernameError = document.getElementById('usernameError');
  const passwordError = document.getElementById('passwordError');
  const rememberMeCheckbox = document.getElementById('rememberMe');
  const successMessage = document.getElementById('signInSuccess');
  const togglePasswordButton = document.getElementById('togglePassword');
  const rememberedUserKey = 'umibRememberedUser';

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const studentIdPattern = /^\d{4,10}$/;

  // Plotëson emrin e ruajtur nga hera e kaluar
  const rememberedUser = localStorage.getItem(rememberedUserKey);
  if (rememberedUser) {
    usernameInput.value = rememberedUser;
    rememberMeCheckbox.checked = true;
  }

  function setFieldError(input, errorElement, message) {
    errorElement.textContent = message;
    input.closest('.input-with-icon').classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
  }

  function validateUsername() {
    const value = usernameInput.value.trim();
    if (!value) return 'Ju lutemi shkruani email-in ose numrin e studentit.';
    if (!emailPattern.test(value) && !studentIdPattern.test(value)) {
      return 'Shkruani një email të vlefshëm ose numër studenti (vetëm shifra).';
    }
    return '';
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (!value) return 'Ju lutemi shkruani fjalëkalimin.';
    if (value.length < 6) return 'Fjalëkalimi duhet të ketë të paktën 6 karaktere.';
    return '';
  }

  usernameInput.addEventListener('input', () => setFieldError(usernameInput, usernameError, ''));
  passwordInput.addEventListener('input', () => setFieldError(passwordInput, passwordError, ''));

  togglePasswordButton.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePasswordButton.textContent = isHidden ? 'Fshih' : 'Shfaq';
    togglePasswordButton.setAttribute('aria-label', isHidden ? 'Fshih fjalëkalimin' : 'Shfaq fjalëkalimin');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    successMessage.hidden = true;
    successMessage.classList.remove('is-error');

    const usernameMessage = validateUsername();
    const passwordMessage = validatePassword();
    setFieldError(usernameInput, usernameError, usernameMessage);
    setFieldError(passwordInput, passwordError, passwordMessage);

    if (usernameMessage) { usernameInput.focus(); return; }
    if (passwordMessage) { passwordInput.focus(); return; }

    if (rememberMeCheckbox.checked) {
      localStorage.setItem(rememberedUserKey, usernameInput.value.trim());
    } else {
      localStorage.removeItem(rememberedUserKey);
    }

    // Kyçja nuk është zhvilluar ende: askush nuk mund të hyjë në llogari
    passwordInput.value = '';
    successMessage.textContent = 'Nuk jeni regjistruar. Funksioni i kyçjes nuk është zhvilluar ende.';
    successMessage.classList.add('is-error');
    successMessage.hidden = false;
  });
}

/* ---------------------------------------------------------
   Rreth Nesh: numëruesit e shifrave dhe "Lexo më shumë"
   --------------------------------------------------------- */
function formatStatNumber(value, suffix) {
  return value.toLocaleString('en-US') + suffix;
}

function animateStatNumber(numberElement) {
  const targetValue = Number(numberElement.dataset.countTarget);
  const suffix = numberElement.dataset.countSuffix || '';
  const animationDuration = 1500;
  const startTime = performance.now();

  function updateFrame(currentTime) {
    const progress = Math.min((currentTime - startTime) / animationDuration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    numberElement.textContent = formatStatNumber(Math.round(targetValue * easedProgress), suffix);
    if (progress < 1) requestAnimationFrame(updateFrame);
  }
  requestAnimationFrame(updateFrame);
}

function initAboutSection() {
  if (!document.getElementById('about')) return; // vetëm në about.html
  // Numëruesit fillojnë kur seksioni "Në Shifra" shfaqet në ekran
  const statNumbers = document.querySelectorAll('.about-stat-number[data-count-target]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    statNumbers.forEach((numberElement) => {
      numberElement.textContent = formatStatNumber(0, numberElement.dataset.countSuffix || '');
    });
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateStatNumber(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    statNumbers.forEach((numberElement) => statsObserver.observe(numberElement));
  }

  // "Lexo më shumë" hap dhe mbyll pjesën tjetër të historisë
  const readMoreButton = document.getElementById('aboutReadMoreButton');
  const historyMoreText = document.getElementById('aboutHistoryMore');
  readMoreButton.addEventListener('click', () => {
    const isExpanded = historyMoreText.hidden;
    historyMoreText.hidden = !isExpanded;
    readMoreButton.setAttribute('aria-expanded', String(isExpanded));
    readMoreButton.firstChild.textContent = isExpanded ? 'Lexo më pak ' : 'Lexo më shumë ';
  });
}

/* ---------------------------------------------------------
   Na Kontaktoni: statusi i zyrës dhe forma e mesazhit
   Nuk ka server ende, prandaj mesazhet ruhen në localStorage.
   --------------------------------------------------------- */
const sentContactMessagesKey = 'umibContactMessages';
const contactMessageMaxLength = 1000;
const contactMessageMinLength = 10;

/* Zyra është e hapur E Hënë - E Premte, 08:00 - 16:00 */
function updateOfficeStatus() {
  const officeStatus = document.getElementById('officeStatus');
  if (!officeStatus) return;
  const now = new Date();
  const currentDay = now.getDay();
  const currentHour = now.getHours() + now.getMinutes() / 60;
  const isOfficeOpen = currentDay >= 1 && currentDay <= 5 && currentHour >= 8 && currentHour < 16;
  officeStatus.textContent = isOfficeOpen ? 'Tani: e hapur' : 'Tani: e mbyllur';
  officeStatus.classList.toggle('is-open', isOfficeOpen);
  officeStatus.classList.toggle('is-closed', !isOfficeOpen);
}

function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return; // forma ekziston vetëm në about.html

  updateOfficeStatus();

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const phoneInput = document.getElementById('contactPhone');
  const subjectSelect = document.getElementById('contactSubject');
  const messageTextarea = document.getElementById('contactMessage');
  const characterCount = document.getElementById('contactCharacterCount');
  const submitButton = document.getElementById('contactSubmitButton');
  const successMessage = document.getElementById('contactSuccess');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\+?[\d\s-]{6,20}$/;

  // Çdo fushë ka rregullin e vet të validimit dhe elementin e gabimit
  const contactFields = [
    {
      input: nameInput,
      errorElement: document.getElementById('contactNameError'),
      validate: (value) => {
        if (!value) return 'Ju lutemi shkruani emrin dhe mbiemrin.';
        if (value.length < 3) return 'Emri duhet të ketë të paktën 3 shkronja.';
        if (value.split(/\s+/).length < 2) return 'Shkruani edhe mbiemrin, p.sh. Arta Krasniqi.';
        return '';
      }
    },
    {
      input: emailInput,
      errorElement: document.getElementById('contactEmailError'),
      validate: (value) => {
        if (!value) return 'Ju lutemi shkruani email-in, kjo fushë është e detyrueshme.';
        if (!emailPattern.test(value)) return 'Shkruani një email të vlefshëm, p.sh. emri@email.com.';
        return '';
      }
    },
    {
      input: phoneInput,
      errorElement: document.getElementById('contactPhoneError'),
      validate: (value) => (value && !phonePattern.test(value) ? 'Numri i telefonit duhet të ketë vetëm shifra, hapësira ose +.' : '')
    },
    {
      input: subjectSelect,
      errorElement: document.getElementById('contactSubjectError'),
      validate: (value) => (value ? '' : 'Ju lutemi zgjidhni temën e mesazhit, kjo fushë është e detyrueshme.')
    },
    {
      input: messageTextarea,
      errorElement: document.getElementById('contactMessageError'),
      validate: (value) => {
        if (!value) return 'Ju lutemi shkruani mesazhin.';
        if (value.length < contactMessageMinLength) return `Mesazhi duhet të ketë të paktën ${contactMessageMinLength} karaktere.`;
        return '';
      }
    }
  ];

  function setContactFieldError(field, message) {
    field.errorElement.textContent = message;
    const fieldWrapper = field.input.closest('.input-with-icon') || field.input;
    fieldWrapper.classList.toggle('has-error', Boolean(message));
    field.input.setAttribute('aria-invalid', String(Boolean(message)));
  }

  function updateCharacterCount() {
    characterCount.textContent = `${messageTextarea.value.length} / ${contactMessageMaxLength}`;
  }

  // Nëse përdoruesi është i kyçur me email, e plotësojmë fushën e email-it
  if (signedInUsername && emailPattern.test(signedInUsername)) {
    emailInput.value = signedInUsername;
  }

  contactFields.forEach((field) => {
    const eventName = field.input.tagName === 'SELECT' ? 'change' : 'input';
    field.input.addEventListener(eventName, () => setContactFieldError(field, ''));
    field.input.addEventListener('blur', () => {
      const value = field.input.value.trim();
      if (value) setContactFieldError(field, field.validate(value));
    });
  });
  messageTextarea.addEventListener('input', updateCharacterCount);

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    successMessage.hidden = true;

    let firstInvalidField = null;
    contactFields.forEach((field) => {
      const errorMessage = field.validate(field.input.value.trim());
      setContactFieldError(field, errorMessage);
      if (errorMessage && !firstInvalidField) firstInvalidField = field;
    });
    if (firstInvalidField) {
      firstInvalidField.input.focus();
      return;
    }

    const contactMessage = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      subject: subjectSelect.value,
      message: messageTextarea.value.trim(),
      sentAt: new Date().toISOString()
    };

    submitButton.disabled = true;
    submitButton.lastChild.textContent = ' Duke dërguar...';

    // Simulojmë dërgimin te serveri
    setTimeout(() => {
      const sentMessages = JSON.parse(localStorage.getItem(sentContactMessagesKey) || '[]');
      sentMessages.push(contactMessage);
      localStorage.setItem(sentContactMessagesKey, JSON.stringify(sentMessages));

      contactForm.reset();
      if (signedInUsername && emailPattern.test(signedInUsername)) emailInput.value = signedInUsername;
      updateCharacterCount();
      submitButton.disabled = false;
      submitButton.lastChild.textContent = ' Dërgo Mesazhin';

      successMessage.textContent = `Faleminderit, ${contactMessage.name}! Ky funksion përdoret vetëm për demonstrim: mesazhi juaj për "${contactMessage.subject}" nuk është dërguar realisht.`;
      successMessage.hidden = false;
      showToast('Ky funksion përdoret vetëm për demonstrim.');
    }, 800);
  });
}

/* ---------------------------------------------------------
   Footer: viti aktual, kopjimi i email-it, butoni "lart"
   --------------------------------------------------------- */
function initFooter() {
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  const copyEmailButton = document.getElementById('copyEmailButton');
  copyEmailButton.addEventListener('click', async () => {
    const email = copyEmailButton.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Email-i ${email} u kopjua.`);
    } catch {
      showToast(`Email-i: ${email}`);
    }
  });

  const backToTopButton = document.getElementById('backToTopFloating');
  const toggleBackToTop = () => backToTopButton.classList.toggle('is-visible', window.scrollY > 400);
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();
}

/* =========================================================
   Faqet Fakultetet (faculties.html) dhe E-Shërbime (e-services.html)
   Përmbajtja ndërtohet këtu sipas data-page të <body>.
   Lista: faculties.html  | Detajet: faculties.html?id=inxhinieri
   Lista: e-services.html | Detajet: e-services.html?service=smu
   Emrat e faqeve dhe titujt e skedës (<title>) janë në anglisht, teksti brenda faqeve në shqip.
   ========================================================= */
const unsplashImage = (photoId) => `https://images.unsplash.com/${photoId}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200`;

const faculties = {
  inxhinieri: {
    name: 'Fakulteti i Inxhinierisë',
    titleEn: 'Faculty of Engineering',
    shortDescription: 'Programet studimore në inxhinieri elektrike, mekanike, kompjuterike dhe ndërtimore.',
    description: 'Fakulteti i Inxhinierisë ofron programe të akredituara në fusha të ndryshme të inxhinierisë, duke përgatitur studentët për karriera të suksesshme në industri dhe hulumtim.',
    image: unsplashImage('photo-1581092160562-40aa08e78837'),
    stats: { students: 850, staff: 45, research: 12 },
    programs: [
      ['Inxhinieri Elektrike', 4, 'Bachelor'], ['Inxhinieri Mekanike', 4, 'Bachelor'],
      ['Inxhinieri Kompjuterike', 4, 'Bachelor'], ['Inxhinieri Ndërtimore', 4, 'Bachelor'],
      ['Inxhinieri Elektronike', 2, 'Master'], ['Teknologji të Avancuara', 2, 'Master']
    ]
  },
  ekonomi: {
    name: 'Fakulteti i Ekonomisë',
    titleEn: 'Faculty of Economics',
    shortDescription: 'Studimet në ekonomi, biznes, menaxhment dhe financa.',
    description: 'Programet tona në ekonomi dhe biznes përgatitin liderë të biznesit dhe ekspertë financiarë për tregun global.',
    image: unsplashImage('photo-1454165804606-c3d57bc86b40'),
    stats: { students: 720, staff: 38, research: 8 },
    programs: [
      ['Ekonomi', 3, 'Bachelor'], ['Menaxhim Biznesi', 3, 'Bachelor'],
      ['Financa dhe Kontabilitet', 3, 'Bachelor'], ['Marketing', 3, 'Bachelor'],
      ['MBA', 2, 'Master']
    ]
  },
  mjekesi: {
    name: 'Fakulteti i Mjekësisë',
    titleEn: 'Faculty of Medicine',
    shortDescription: 'Programet për përgatitjen e profesionistëve të kujdesit shëndetësor.',
    description: 'Programet mjekësore ofrojnë arsimim të nivelit të lartë për përgatitjen e profesionistëve të kujdesit shëndetësor.',
    image: unsplashImage('photo-1576091160399-112ba8d25d1d'),
    stats: { students: 650, staff: 52, research: 15 },
    programs: [
      ['Mjekësi e Përgjithshme', 6, 'Bachelor'], ['Infermieri', 3, 'Bachelor'],
      ['Farmaci', 5, 'Bachelor'], ['Specializime Mjekësore', '3-5', 'Specializim']
    ]
  },
  juridik: {
    name: 'Fakulteti Juridik',
    titleEn: 'Faculty of Law',
    shortDescription: 'Studimet për të drejtat, jurisprudencë dhe drejtësi.',
    description: 'Përgatitja e juristëve dhe profesionistëve të drejtësisë me njohuri të thella në sistemin juridik.',
    image: unsplashImage('photo-1589829545856-d10d557cf95f'),
    stats: { students: 580, staff: 32, research: 6 },
    programs: [['Drejtësi', 4, 'Bachelor'], ['Të Drejtat e Njeriut', 2, 'Master'], ['E Drejta Ndërkombëtare', 2, 'Master']]
  },
  filologji: {
    name: 'Fakulteti i Filologjisë',
    titleEn: 'Faculty of Philology',
    shortDescription: 'Gjuhësi, letërsi dhe studime kulturore.',
    description: 'Studimet gjuhësore dhe letrare për zhvillimin e ekspertëve të gjuhës dhe kulturës.',
    image: unsplashImage('photo-1481627834876-b7833e8f5570'),
    stats: { students: 420, staff: 28, research: 5 },
    programs: [
      ['Gjuhë Shqipe', 3, 'Bachelor'], ['Gjuhë Angleze', 3, 'Bachelor'],
      ['Gjuhë Gjermane', 3, 'Bachelor'], ['Letërsi e Krahasuar', 2, 'Master'],
      ['Përkthim dhe Interpretim', 2, 'Master']
    ]
  },
  shkenca: {
    name: 'Fakulteti i Shkencave Natyrore',
    titleEn: 'Faculty of Natural Sciences',
    shortDescription: 'Matematikë, fizikë, kimi, biologji dhe shkencat e mjedisit.',
    description: 'Programe në shkencat ekzakte dhe natyrore për formimin e shkencëtarëve të së ardhmes.',
    image: unsplashImage('photo-1532094349884-543bc11b234d'),
    stats: { students: 390, staff: 35, research: 10 },
    programs: [
      ['Matematikë', 3, 'Bachelor'], ['Fizikë', 3, 'Bachelor'],
      ['Kimi', 3, 'Bachelor'], ['Biologji', 3, 'Bachelor'],
      ['Shkenca Mjedisore', 2, 'Master'], ['Matematikë e Aplikuar', 2, 'Master']
    ]
  }
};

/* Ikonat (SVG nga Lucide, të njëjtat si te projekti React) */
const lucideIcons = {
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />',
  'monitor': '<rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" />',
  'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" />',
  'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" />',
  'award': '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" /><circle cx="12" cy="8" r="6" />',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />',
  'circle-check-big': '<path d="M21.801 10A10 10 0 1 1 17 3.335" /><path d="m9 11 3 3L22 4" />',
  'file-check': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m9 15 2 2 4-4" />',
  'search': '<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />',
  'book-open': '<path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />',
  'chart-no-axes-column-increasing': '<line x1="12" x2="12" y1="20" y2="10" /><line x1="18" x2="18" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="16" />',
  'clock': '<circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  'star': '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />',
  'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />'
};

function lucideIcon(name, extraClass = '') {
  return `<svg class="icon icon-${name} ${extraClass}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lucideIcons[name] || ''}</svg>`;
}

const eServices = {
  'programet-studimit': { name: 'Programet e Studimit', titleEn: 'Study Programs', icon: 'file-text', description: 'Informacion i detajuar për të gjitha programet studimore që ofron universiteti.' },
  smu: { name: 'SMU - Sistemi i Menaxhimit të Universitetit', titleEn: 'UMS - University Management System', icon: 'monitor', description: 'Platforma online për menaxhimin e aktiviteteve akademike, notave dhe orëve.' },
  fleteaplikacioni: { name: 'Fletëaplikacioni', titleEn: 'Application Form', icon: 'upload', description: 'Apliko online për regjistrim në programet tona studimore.' },
  fletepagesa: { name: 'Fletëpagesa', titleEn: 'Payment Slip', icon: 'credit-card', description: 'Menaxho pagesat e shkollimit dhe shiko historikun e pagesave.' },
  diploma: { name: 'Diploma', titleEn: 'Diploma', icon: 'award', description: 'Kërko dhe merr kopje të diplomës së studimeve.' },
  transfer: { name: 'Aplikim për Transfer', titleEn: 'Transfer Application', icon: 'users', description: 'Apliko për transferim nga universitete të tjera.' },
  verifikimi: { name: 'Verifikimi i Dokumenteve', titleEn: 'Document Verification', icon: 'circle-check-big', description: 'Verifiko vërtetësinë e dokumenteve të lëshuara nga universiteti.' },
  punesimi: { name: 'Aplikacion Punësimi', titleEn: 'Employment Application', icon: 'file-check', description: 'Apliko për pozicione të hapura akademike dhe administrative.' },
  plagjiature: { name: 'Vegla për Plagjiaturë', titleEn: 'Plagiarism Tool', icon: 'search', description: 'Kontrollo dokumentet për plagjiaturë dhe origjinalitet.' },
  'e-biblioteka': { name: 'E-Biblioteka', titleEn: 'E-Library', icon: 'book-open', description: 'Qasje në resurset digjitale, libra elektronikë dhe revista shkencore.' },
  statistika: { name: 'Statistika', titleEn: 'Statistics', icon: 'chart-no-axes-column-increasing', description: 'Statistika dhe të dhëna për universitetin, studentët dhe programet.' },
  gazeta: { name: 'Gazeta Zyrtare', titleEn: 'Official Gazette', icon: 'file-text', description: 'Shfleto publikimet zyrtare dhe njoftimet e universitetit.' }
};

/* Titulli i skedës (anglisht) */
function setTabTitle(tabTitle) {
  document.title = `${tabTitle} | Universiteti "Isa Boletini" Mitrovicë`;
}

function renderNotFound(container, message, backHref, backLabel, tabTitle) {
  setTabTitle(tabTitle);
  container.innerHTML = `
    <div class="subpage-not-found">
      <h1>${escapeHtml(message)}</h1>
      <a class="button button-primary" href="${backHref}">${escapeHtml(backLabel)}</a>
    </div>`;
}

/* ---------------------------------------------------------
   Fakultetet e preferuara (favoritet)
   ID-të e fakulteteve të preferuara ruhen në localStorage,
   që të mbeten edhe pasi faqja rifreskohet.
   --------------------------------------------------------- */
const favoriteFacultiesKey = 'umibFavoriteFaculties';

function getFavoriteFacultyIds() {
  try {
    const savedIds = JSON.parse(localStorage.getItem(favoriteFacultiesKey) || '[]');
    // Mbajmë vetëm ID-të që ekzistojnë ende te objekti faculties
    return Array.isArray(savedIds) ? savedIds.filter((facultyId) => faculties[facultyId]) : [];
  } catch {
    return [];
  }
}

function isFavoriteFaculty(facultyId) {
  return getFavoriteFacultyIds().includes(facultyId);
}

/* Shton fakultetin te favoritet nëse nuk është, ose e heq nëse është; kthen gjendjen e re */
function toggleFavoriteFaculty(facultyId) {
  const favoriteIds = getFavoriteFacultyIds();
  const isNowFavorite = !favoriteIds.includes(facultyId);
  const updatedIds = isNowFavorite ? [...favoriteIds, facultyId] : favoriteIds.filter((savedId) => savedId !== facultyId);
  localStorage.setItem(favoriteFacultiesKey, JSON.stringify(updatedIds));
  return isNowFavorite;
}

/* HTML-ja e butonit me yll (përdoret te lista dhe te detajet e fakultetit) */
function favoriteButtonHtml(facultyId, extraClass = '') {
  const isFavorite = isFavoriteFaculty(facultyId);
  const buttonLabel = isFavorite ? 'Hiqe nga favoritet' : 'Shto te favoritet';
  return `<button type="button" class="favorite-button ${extraClass} ${isFavorite ? 'is-favorite' : ''}" data-favorite-faculty="${facultyId}" aria-pressed="${isFavorite}" aria-label="${buttonLabel}" title="${buttonLabel}">${lucideIcon('star')}</button>`;
}

/* Përditëson pamjen e të gjithë butonave me yll të një fakulteti */
function updateFavoriteButtons(facultyId) {
  const isFavorite = isFavoriteFaculty(facultyId);
  const buttonLabel = isFavorite ? 'Hiqe nga favoritet' : 'Shto te favoritet';
  document.querySelectorAll(`[data-favorite-faculty="${facultyId}"]`).forEach((favoriteButton) => {
    favoriteButton.classList.toggle('is-favorite', isFavorite);
    favoriteButton.setAttribute('aria-pressed', String(isFavorite));
    favoriteButton.setAttribute('aria-label', buttonLabel);
    favoriteButton.title = buttonLabel;
  });
}

/* Mbush panelin "Fakultetet e preferuara" dhe numrin te butoni */
function renderFavoriteFacultiesPanel() {
  const favoritesList = document.getElementById('favoriteFacultiesList');
  const favoritesCount = document.getElementById('favoriteFacultiesCount');
  if (!favoritesList || !favoritesCount) return;

  const favoriteIds = getFavoriteFacultyIds();
  favoritesCount.textContent = favoriteIds.length;

  if (favoriteIds.length === 0) {
    favoritesList.innerHTML = '<li class="favorite-faculties-empty">Nuk keni ende fakultete të preferuara. Klikoni yllin te një fakultet për ta shtuar këtu.</li>';
    return;
  }

  favoritesList.innerHTML = favoriteIds.map((facultyId) => `
    <li class="favorite-faculty-item">
      <a href="faculties.html?id=${encodeURIComponent(facultyId)}">${lucideIcon('star')} ${escapeHtml(faculties[facultyId].name)}</a>
      <button type="button" class="favorite-remove-button" data-remove-favorite="${facultyId}" aria-label="Hiqe ${escapeHtml(faculties[facultyId].name)} nga favoritet" title="Hiqe nga favoritet">${lucideIcon('x')}</button>
    </li>`).join('');
}

/* Një klikim te ylli ose te butoni "x" i panelit ndryshon favoritet */
function initFavoriteFaculties(container) {
  const favoritesToggle = document.getElementById('favoriteFacultiesToggle');
  const favoritesPanel = document.getElementById('favoriteFacultiesPanel');

  if (favoritesToggle && favoritesPanel) {
    favoritesToggle.addEventListener('click', () => {
      const isPanelOpen = favoritesPanel.hidden;
      favoritesPanel.hidden = !isPanelOpen;
      favoritesToggle.setAttribute('aria-expanded', String(isPanelOpen));
    });
  }

  container.addEventListener('click', (event) => {
    const favoriteButton = event.target.closest('[data-favorite-faculty]');
    const removeButton = event.target.closest('[data-remove-favorite]');
    if (!favoriteButton && !removeButton) return;

    const facultyId = favoriteButton ? favoriteButton.dataset.favoriteFaculty : removeButton.dataset.removeFavorite;
    const isNowFavorite = toggleFavoriteFaculty(facultyId);
    updateFavoriteButtons(facultyId);
    renderFavoriteFacultiesPanel();
    showToast(isNowFavorite ? `${faculties[facultyId].name} u shtua te favoritet.` : `${faculties[facultyId].name} u hoq nga favoritet.`);
  });

  renderFavoriteFacultiesPanel();
}

function renderFacultyList(container) {
  setTabTitle('Faculties');
  container.innerHTML = `
    <div class="subpage-heading faculty-list-heading">
      <div>
        <h1>Fakultetet</h1>
        <p>Zbulo programet studimore dhe mundësitë që ofrojnë fakultetet tona.</p>
      </div>
      <button type="button" class="favorite-faculties-toggle" id="favoriteFacultiesToggle" aria-expanded="false" aria-controls="favoriteFacultiesPanel">${lucideIcon('star')} Favoritet <span class="favorite-faculties-count" id="favoriteFacultiesCount">0</span></button>
    </div>
    <div class="subpage-card favorite-faculties-panel" id="favoriteFacultiesPanel" hidden>
      <h3>Fakultetet e preferuara</h3>
      <ul class="favorite-faculties-list" id="favoriteFacultiesList"></ul>
    </div>
    <div class="faculty-list">${Object.entries(faculties).map(([facultyId, faculty]) => `
      <div class="faculty-card-item">
        <a class="faculty-card" href="faculties.html?id=${encodeURIComponent(facultyId)}">
          <div class="faculty-card-cover" style="background-image: linear-gradient(rgba(0,0,0,.3), rgba(0,0,0,.5)), url('${faculty.image}')">
            <h3>${escapeHtml(faculty.name)}</h3>
          </div>
          <div class="faculty-card-body">
            <div>
              <p>${escapeHtml(faculty.shortDescription)}</p>
              <div class="faculty-card-meta">
                <span>${lucideIcon('users')} ${faculty.stats.students} studentë</span>
                <span>${lucideIcon('book-open')} ${faculty.programs.length} programe</span>
              </div>
            </div>
            <span class="button-outline">Shiko detajet ${lucideIcon('arrow-right')}</span>
          </div>
        </a>
        ${favoriteButtonHtml(facultyId, 'faculty-card-favorite')}
      </div>`).join('')}
    </div>`;
  initFavoriteFaculties(container);
}

function renderFacultyDetails(container, facultyId) {
  const faculty = faculties[facultyId];
  if (!faculty) {
    renderNotFound(container, 'Fakulteti nuk u gjet', 'faculties.html', 'Kthehu te Fakultetet', 'Faculty not found');
    return;
  }

  setTabTitle(faculty.titleEn);
  const programRows = faculty.programs.map(([programName, years, level]) => `
    <li class="program-row">
      <div>
        <h4>${escapeHtml(programName)}</h4>
        <span class="program-years">${lucideIcon('clock')} ${years} vite</span>
      </div>
      <span class="program-level">${escapeHtml(level)}</span>
    </li>`).join('');

  container.innerHTML = `
    <a class="subpage-back" href="faculties.html">${lucideIcon('arrow-left')} Kthehu te Fakultetet</a>
    <div class="faculty-hero" style="background-image: linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.6)), url('${faculty.image}')">
      <h1>${escapeHtml(faculty.name)}</h1>
      ${favoriteButtonHtml(facultyId, 'faculty-hero-favorite')}
    </div>
    <div class="subpage-layout">
      <div>
        <div class="subpage-card">
          <h2>Rreth Fakultetit</h2>
          <p class="subpage-lead">${escapeHtml(faculty.description)}</p>
        </div>
        <div class="subpage-card">
          <h2>Programet e Studimit</h2>
          <ul class="program-list">${programRows}</ul>
        </div>
      </div>
      <aside>
        <div class="subpage-card">
          <h3>Statistika</h3>
          <div class="stat-list">
            <div class="stat-box"><span class="stat-box-label">${lucideIcon('users')} Studentë</span><strong>${faculty.stats.students}</strong></div>
            <div class="stat-box"><span class="stat-box-label">${lucideIcon('graduation-cap')} Stafi akademik</span><strong>${faculty.stats.staff}</strong></div>
            <div class="stat-box"><span class="stat-box-label">${lucideIcon('award')} Projekte hulumtuese</span><strong>${faculty.stats.research}</strong></div>
          </div>
        </div>
        <div class="subpage-card">
          <h3>Apliko Tani</h3>
          <p class="subpage-small">Të interesuar për të studiuar në këtë fakultet? Fillo aplikimin online.</p>
          <a class="button button-primary subpage-button-block" href="e-services.html?service=fleteaplikacioni">Apliko Online</a>
        </div>
      </aside>
    </div>`;
  initFavoriteFaculties(container);
}

function renderEServiceList(container) {
  setTabTitle('E-Services');
  container.innerHTML = `
    <div class="subpage-heading">
      <h1>E-Shërbimet</h1>
      <p>Të gjitha shërbimet elektronike të universitetit në një vend.</p>
    </div>
    <div class="service-grid">${Object.entries(eServices).map(([serviceId, service]) => `
      <a class="service-card" href="e-services.html?service=${encodeURIComponent(serviceId)}">
        <span class="service-icon">${lucideIcon(service.icon)}</span>
        <h3>${escapeHtml(service.name)}</h3>
        <p>${escapeHtml(service.description)}</p>
      </a>`).join('')}
    </div>`;
}

function renderEServiceDetails(container, serviceId) {
  const service = eServices[serviceId];
  if (!service) {
    renderNotFound(container, 'Shërbimi nuk u gjet', 'e-services.html', 'Kthehu te E-Shërbimet', 'Service not found');
    return;
  }

  setTabTitle(service.titleEn);
  container.innerHTML = `
    <a class="subpage-back" href="e-services.html">${lucideIcon('arrow-left')} Kthehu te E-Shërbimet</a>
    <div class="service-hero">
      ${lucideIcon(service.icon, 'service-hero-icon')}
      <div>
        <h1>${escapeHtml(service.name)}</h1>
        <p>${escapeHtml(service.description)}</p>
      </div>
    </div>
    <div class="subpage-card service-details">
      <div>
        <h2>Informacion</h2>
        <p class="subpage-lead">Ky shërbim është aktualisht në zhvillim. Ju lutemi kontaktoni administratën për më shumë informacion.</p>
        <div class="service-steps-box">
          <h3>Si ta përdorni këtë shërbim</h3>
          <ol class="service-steps">
            <li>Kyçuni në platformë me kredencialet tuaja</li>
            <li>Zgjidhni opsionin përkatës nga menuja</li>
            <li>Plotësoni formularin e kërkuar</li>
            <li>Prisni konfirmimin nga stafi akademik</li>
          </ol>
        </div>
      </div>
      <div>
        <h3>Orari i Punës</h3>
        <ul class="working-hours">
          <li>${lucideIcon('clock')} <span><strong>E Hënë - E Premte</strong> 08:00 - 16:00</span></li>
          <li>${lucideIcon('clock')} <span><strong>E Shtunë</strong> 09:00 - 13:00</span></li>
          <li>${lucideIcon('clock')} <span><strong>E Dielë</strong> Mbyllur</span></li>
        </ul>
      </div>
    </div>`;
}

/* ---------------------------------------------------------
   Faqja "Njoftime" (news.html)
   Njoftimet merren nga objekti newsArticles, renditen sipas datës
   (më i riu i pari) dhe filtrohen sipas kategorisë. Klikimi mbi një
   njoftim hap detajet në dritaren (modal) e njëjtë si në ballinë.
   --------------------------------------------------------- */
function getNewsSummary(article) {
  return article.content.find((block) => typeof block === 'string');
}

function renderNewsPage(container) {
  setTabTitle('News');
  const sortedNews = Object.entries(newsArticles)
    .sort(([, firstArticle], [, secondArticle]) => secondArticle.isoDate.localeCompare(firstArticle.isoDate));

  container.innerHTML = `
    <div class="subpage-heading">
      <h1>Njoftime</h1>
      <p>Të gjitha njoftimet dhe lajmërimet e rëndësishme për studentët dhe stafin akademik.</p>
    </div>
    <div class="news-filters" role="group" aria-label="Filtro njoftimet sipas kategorisë">${Object.entries(newsCategories).map(([categoryId, categoryName]) => `
      <button type="button" class="news-filter-button${categoryId === 'all' ? ' is-active' : ''}" data-news-filter="${categoryId}" aria-pressed="${categoryId === 'all'}">${escapeHtml(categoryName)}</button>`).join('')}
    </div>
    <p class="news-count" id="newsCount" aria-live="polite"></p>
    <div class="news-grid news-page-grid">${sortedNews.map(([newsId, article]) => `
      <a class="news-card" href="${getNewsUrl(newsId)}" data-news-category="${article.category}">
        <img src="${article.image.replace('w=1200', 'w=600')}" alt="${escapeHtml(article.title)}" class="news-image" loading="lazy">
        <div class="news-body">
          <div class="news-meta">
            <time class="news-date" datetime="${article.isoDate}">${escapeHtml(article.date)}</time>
            <span class="news-category-badge">${escapeHtml(newsCategories[article.category])}</span>
          </div>
          <h4 class="news-title">${escapeHtml(article.title)}</h4>
          <p class="news-summary">${escapeHtml(getNewsSummary(article))}</p>
          <span class="read-more">Lexo më shumë →</span>
        </div>
      </a>`).join('')}
    </div>
    <p class="news-empty" id="newsEmpty" hidden>Nuk ka njoftime në këtë kategori.</p>`;

  const filterButtons = container.querySelectorAll('[data-news-filter]');
  const newsCards = container.querySelectorAll('.news-card');

  function showNewsCategory(categoryId) {
    let visibleCount = 0;
    newsCards.forEach((card) => {
      const isVisible = categoryId === 'all' || card.dataset.newsCategory === categoryId;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    filterButtons.forEach((button) => {
      const isActive = button.dataset.newsFilter === categoryId;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
    document.getElementById('newsCount').textContent = visibleCount === 1 ? '1 njoftim' : `${visibleCount} njoftime`;
    document.getElementById('newsEmpty').hidden = visibleCount > 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => showNewsCategory(button.dataset.newsFilter));
  });
  showNewsCategory('all');
}

/* Detajet e një njoftimi: news.html?id=... */
function renderNewsDetails(container, newsId) {
  const article = newsArticles[newsId];
  if (!article) {
    renderNotFound(container, 'Njoftimi nuk u gjet', 'news.html', 'Kthehu te Njoftimet', 'News not found');
    return;
  }

  setTabTitle('News');
  // Paragrafët janë tekst, listat janë vargje (array)
  const contentHtml = article.content.map((block) => (Array.isArray(block)
    ? `<ul class="news-details-list">${block.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul>`
    : `<p>${escapeHtml(block)}</p>`)).join('');

  const otherNews = Object.entries(newsArticles)
    .filter(([otherId]) => otherId !== newsId)
    .sort(([, firstArticle], [, secondArticle]) => secondArticle.isoDate.localeCompare(firstArticle.isoDate))
    .slice(0, 3);

  container.innerHTML = `
    <a class="subpage-back" href="news.html">${lucideIcon('arrow-left')} Kthehu te Njoftimet</a>
    <div class="faculty-hero news-hero" style="background-image: linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.6)), url('${article.image}')">
      <h1>${escapeHtml(article.title)}</h1>
    </div>
    <div class="subpage-layout">
      <article class="subpage-card news-details">
        <div class="news-meta">
          <time class="news-date" datetime="${article.isoDate}">${escapeHtml(article.date)}</time>
          <span class="news-category-badge">${escapeHtml(newsCategories[article.category])}</span>
        </div>
        <p class="news-details-author">${escapeHtml(article.author)}</p>
        <div class="news-details-content">${contentHtml}</div>
      </article>
      <aside class="subpage-card">
        <h3>Njoftime të tjera</h3>
        <ul class="news-other-list">${otherNews.map(([otherId, otherArticle]) => `
          <li>
            <a href="${getNewsUrl(otherId)}">${escapeHtml(otherArticle.title)}</a>
            <time datetime="${otherArticle.isoDate}">${escapeHtml(otherArticle.date)}</time>
          </li>`).join('')}
        </ul>
        <a class="button button-primary subpage-button-block" href="news.html">Të gjitha njoftimet</a>
      </aside>
    </div>`;
}

function initSubPages() {
  const container = document.getElementById('subPageContent');
  if (!container) return;
  const params = new URLSearchParams(window.location.search);

  if (currentPageName === 'news') {
    const newsId = params.get('id');
    if (newsId) renderNewsDetails(container, newsId);
    else renderNewsPage(container);
  } else if (currentPageName === 'faculties') {
    const facultyId = params.get('id');
    if (facultyId) renderFacultyDetails(container, facultyId);
    else renderFacultyList(container);
  } else if (currentPageName === 'eservices') {
    const serviceId = params.get('service');
    if (serviceId) renderEServiceDetails(container, serviceId);
    else renderEServiceList(container);
  }
}

/* ---------------------------------------------------------
   Dark Mode: butoni me ikonën e hënës në header
   Tema vendoset me atributin data-theme="dark" te <html>;
   ngjyrat e errëta janë te css/style.css (seksioni "DARK MODE").
   Zgjedhja ruhet në localStorage, që të mbetet edhe në faqet e tjera
   dhe pas rifreskimit (skripti i vogël në <head> e lexon menjëherë).
   --------------------------------------------------------- */
const themeStorageKey = 'umibTheme';

function isDarkModeActive() {
  return document.documentElement.dataset.theme === 'dark';
}

function updateThemeToggleButton() {
  const themeToggleButton = document.getElementById('themeToggle');
  if (!themeToggleButton) return;
  const darkModeActive = isDarkModeActive();
  themeToggleButton.setAttribute('aria-pressed', String(darkModeActive));
  themeToggleButton.setAttribute('aria-label', darkModeActive ? 'Kalo në Light Mode' : 'Kalo në Dark Mode');
  themeToggleButton.setAttribute('title', darkModeActive ? 'Light Mode' : 'Dark Mode');
}

function setDarkMode(enableDarkMode) {
  if (enableDarkMode) document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem(themeStorageKey, enableDarkMode ? 'dark' : 'light');
  } catch (error) {
    // Nëse shfletuesi nuk lejon localStorage, tema ndryshon vetëm për këtë faqe
  }
  updateThemeToggleButton();
}

function initDarkMode() {
  const themeToggleButton = document.getElementById('themeToggle');
  if (!themeToggleButton) return;
  updateThemeToggleButton();
  themeToggleButton.addEventListener('click', () => setDarkMode(!isDarkModeActive()));
}

/* ---------------------------------------------------------
   Gjuha (AL / EN): butoni "AL" në header
   Tekstet e faqes janë shkruar në shqip. Kur zgjidhet anglishtja,
   çdo tekst kërkohet në fjalorin englishTranslations (js/translations.js)
   dhe zëvendësohet me përkthimin. Teksti origjinal ruhet, që kthimi
   në shqip të jetë i saktë. MutationObserver përkthen edhe tekstet që
   JavaScript i shton më vonë (njoftimet, mesazhet, fakultetet etj.).
   --------------------------------------------------------- */
const languageStorageKey = 'umibLanguage';
const supportedLanguages = ['sq', 'en'];
const translatableAttributes = ['placeholder', 'aria-label', 'title', 'alt'];
const savedTextTranslations = new WeakMap();
const savedAttributeTranslations = new WeakMap();
let currentLanguage = 'sq';
let originalDocumentTitle = '';

function getSavedLanguage() {
  try {
    const savedLanguage = localStorage.getItem(languageStorageKey);
    return supportedLanguages.includes(savedLanguage) ? savedLanguage : 'sq';
  } catch (error) {
    return 'sq';
  }
}

/* Kthen përkthimin anglisht të një teksti shqip (nëse gjuha është EN) */
function translateText(text) {
  if (currentLanguage !== 'en' || !text) return text;
  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (!cleanText) return text;

  let translatedText = englishTranslations[cleanText];
  if (!translatedText) {
    const matchingPattern = englishTranslationPatterns.find(([pattern]) => pattern.test(cleanText));
    if (matchingPattern) translatedText = cleanText.replace(matchingPattern[0], matchingPattern[1]);
  }
  if (!translatedText) return text;

  // Ruajmë hapësirat para dhe pas tekstit, që të mos prishet pamja
  const leadingSpace = text.match(/^\s*/)[0];
  const trailingSpace = text.match(/\s*$/)[0];
  return leadingSpace + translatedText + trailingSpace;
}

function translateTextNode(textNode) {
  const saved = savedTextTranslations.get(textNode);
  const originalText = saved && textNode.nodeValue === saved.translated ? saved.original : textNode.nodeValue;
  const translatedText = translateText(originalText);
  if (textNode.nodeValue !== translatedText) textNode.nodeValue = translatedText;
  if (translatedText !== originalText) savedTextTranslations.set(textNode, { original: originalText, translated: translatedText });
  else savedTextTranslations.delete(textNode);
}

function translateAttribute(element, attributeName) {
  const currentValue = element.getAttribute(attributeName);
  if (currentValue === null) return;
  const savedAttributes = savedAttributeTranslations.get(element) || {};
  const saved = savedAttributes[attributeName];
  const originalValue = saved && currentValue === saved.translated ? saved.original : currentValue;
  const translatedValue = translateText(originalValue);
  if (currentValue !== translatedValue) element.setAttribute(attributeName, translatedValue);
  savedAttributes[attributeName] = { original: originalValue, translated: translatedValue };
  savedAttributeTranslations.set(element, savedAttributes);
}

function shouldSkipTranslation(node) {
  const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
  return !element || Boolean(element.closest('script, style, [data-no-translate]'));
}

/* Përkthen një element bashkë me gjithçka që ka brenda */
function translateNode(node) {
  if (shouldSkipTranslation(node)) return;
  if (node.nodeType === Node.TEXT_NODE) {
    translateTextNode(node);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;

  const textWalker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    if (!shouldSkipTranslation(textWalker.currentNode)) translateTextNode(textWalker.currentNode);
  }
  [node, ...node.querySelectorAll('*')].forEach((element) => {
    if (element.closest('[data-no-translate]')) return;
    translatableAttributes.forEach((attributeName) => {
      if (element.hasAttribute(attributeName)) translateAttribute(element, attributeName);
    });
  });
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  translateNode(document.body);
  document.title = translateText(originalDocumentTitle);

  document.getElementById('languageCurrent').textContent = language === 'en' ? 'EN' : 'AL';
  document.querySelectorAll('.language-option').forEach((option) => {
    const isSelected = option.dataset.language === language;
    option.classList.toggle('is-selected', isSelected);
    option.setAttribute('aria-pressed', String(isSelected));
  });
}

function initLanguageSwitcher() {
  const languageSwitcher = document.getElementById('languageSwitcher');
  if (!languageSwitcher) return;
  const languageButton = document.getElementById('languageButton');
  const languageMenu = document.getElementById('languageMenu');

  function closeLanguageMenu() {
    languageMenu.hidden = true;
    languageButton.setAttribute('aria-expanded', 'false');
  }

  languageButton.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = languageMenu.hidden;
    languageMenu.hidden = !isOpen;
    languageButton.setAttribute('aria-expanded', String(isOpen));
  });

  languageMenu.addEventListener('click', (event) => {
    const option = event.target.closest('.language-option');
    if (!option) return;
    const selectedLanguage = option.dataset.language;
    try {
      localStorage.setItem(languageStorageKey, selectedLanguage);
    } catch (error) {
      // Pa localStorage gjuha ndryshon vetëm për këtë faqe
    }
    applyLanguage(selectedLanguage);
    closeLanguageMenu();
    languageButton.focus();
  });

  document.addEventListener('click', (event) => {
    if (!languageSwitcher.contains(event.target)) closeLanguageMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !languageMenu.hidden) {
      closeLanguageMenu();
      languageButton.focus();
    }
  });

  // Tekstet që shtohen ose ndryshohen më vonë nga JavaScript përkthehen automatikisht
  const pageTranslationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'characterData') {
        if (!shouldSkipTranslation(mutation.target)) translateTextNode(mutation.target);
      } else if (mutation.type === 'attributes') {
        if (!shouldSkipTranslation(mutation.target)) translateAttribute(mutation.target, mutation.attributeName);
      } else {
        mutation.addedNodes.forEach(translateNode);
      }
    });
  });
  pageTranslationObserver.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: translatableAttributes
  });

  // Titulli i skedës ndryshon nga JavaScript te nënfaqet, prandaj e ruajmë pak më vonë
  originalDocumentTitle = document.title;
  const titleObserver = new MutationObserver(() => {
    if (document.title !== translateText(originalDocumentTitle)) {
      originalDocumentTitle = document.title;
      document.title = translateText(originalDocumentTitle);
    }
  });
  titleObserver.observe(document.querySelector('title'), { childList: true });

  applyLanguage(getSavedLanguage());
}
