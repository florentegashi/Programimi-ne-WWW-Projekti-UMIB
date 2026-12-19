/* =========================================================
   Universiteti "Isa Boletini" - Ballina
   Logjika e faqes me JavaScript të pastër (pa framework)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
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

/* Faqja aktuale: "home" (index.html) ose "about" (about.html) */
const currentPageName = document.body.dataset.page || 'home';
const pageFiles = { home: 'index.html', about: 'about.html' };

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
  { label: 'Fakulteti i Inxhinierisë', category: 'Fakultetet', comingSoon: true },
  { label: 'Fakulteti i Ekonomisë', category: 'Fakultetet', comingSoon: true },
  { label: 'Fakulteti i Mjekësisë', category: 'Fakultetet', comingSoon: true },
  { label: 'Fakulteti Juridik', category: 'Fakultetet', comingSoon: true },
  { label: 'Fakulteti i Filologjisë', category: 'Fakultetet', comingSoon: true },
  { label: 'Fakulteti i Shkencave Natyrore', category: 'Fakultetet', comingSoon: true },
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
  if (item.newsId || item.tabId || item.targetId) return 'home';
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

/* Renditja: së pari titujt që fillojnë me fjalën e kërkuar,
   pastaj ata ku një fjalë fillon me të, në fund të tjerët */
function getSearchRank(item, normalizedQuery) {
  const normalizedLabel = normalizeText(item.label);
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
        normalizeText(item.label).includes(normalizedQuery) ||
        normalizeText(item.category).includes(normalizedQuery)
      ))
      .sort((firstItem, secondItem) => getSearchRank(firstItem, normalizedQuery) - getSearchRank(secondItem, normalizedQuery));
    highlightedIndex = -1;

    if (visibleResults.length === 0) {
      suggestionsList.innerHTML = '<li class="suggestion-empty">Nuk u gjet asnjë rezultat për "' + escapeHtml(query) + '"</li>';
    } else {
      suggestionsList.innerHTML = visibleResults.map((item, index) => `
        <li class="suggestion-item" role="option" data-result-index="${index}">
          ${searchIconSvg}
          <span>${highlightMatch(item.label, query)}</span>
          <span class="suggestion-category">${escapeHtml(item.category)}</span>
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
    searchInput.value = item.label;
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
    author: 'Zyra për Karrierë',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    content: [
      'Më 15 Maj 2026 universiteti organizon seminarin mbi karrierën për studentët e të gjitha fakulteteve.',
      'Në seminar do të flitet për:',
      ['Përgatitjen e CV-së dhe letrës motivuese', 'Intervistat e punës', 'Praktikat profesionale dhe mundësitë e punësimit'],
      'Pjesëmarrja është falas. Ju mirëpresim!'
    ]
  }
};

function openNewsDetails(newsId) {
  const article = newsArticles[newsId];
  if (!article) return;

  const image = document.getElementById('newsModalImage');
  image.src = article.image;
  image.alt = article.title;
  document.getElementById('newsModalTitle').textContent = article.title;
  document.getElementById('newsModalDate').textContent = article.date;
  document.getElementById('newsModalAuthor').textContent = article.author;

  // Paragrafët janë tekst, listat janë vargje (array)
  const contentContainer = document.getElementById('newsModalContent');
  contentContainer.replaceChildren(...article.content.map((block) => {
    if (Array.isArray(block)) {
      const list = document.createElement('ul');
      block.forEach((point) => {
        const listItem = document.createElement('li');
        listItem.textContent = point;
        list.appendChild(listItem);
      });
      return list;
    }
    const paragraph = document.createElement('p');
    paragraph.textContent = block;
    return paragraph;
  }));

  openModal('newsModal');
  document.querySelector('#newsModal .modal-dialog').scrollTop = 0;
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

    // Nuk ka server ende: tregojmë vetëm që të dhënat janë në rregull
    const username = usernameInput.value.trim();
    successMessage.textContent = 'Të dhënat janë në rregull. Po ju kyçim...';
    successMessage.hidden = false;
    passwordInput.value = '';

    setTimeout(() => {
      closeModal(document.getElementById('signInModal'));
      successMessage.hidden = true;
      signInUser(username, rememberMeCheckbox.checked);
      showToast(`Mirë se vini, ${getDisplayName(username)}! Kyçja u krye me sukses.`);
    }, 1500);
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
        if (!value) return 'Ju lutemi shkruani emrin tuaj.';
        if (value.length < 3) return 'Emri duhet të ketë të paktën 3 shkronja.';
        return '';
      }
    },
    {
      input: emailInput,
      errorElement: document.getElementById('contactEmailError'),
      validate: (value) => {
        if (!value) return 'Ju lutemi shkruani email-in.';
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
      validate: (value) => (value ? '' : 'Ju lutemi zgjidhni temën e mesazhit.')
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

      successMessage.textContent = `Faleminderit, ${contactMessage.name}! Mesazhi juaj për "${contactMessage.subject}" u dërgua. Do t'ju përgjigjemi në ${contactMessage.email}.`;
      successMessage.hidden = false;
      showToast('Mesazhi u dërgua me sukses.');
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
