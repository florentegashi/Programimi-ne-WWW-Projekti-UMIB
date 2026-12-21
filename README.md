# ProgramimiNeWWW2026_GrUMIB

Website për Universitetin "Isa Boletini" Mitrovicë (UMIB), i ndërtuar vetëm me **HTML, CSS dhe JavaScript**, pa framework, pa backend dhe pa databazë.

## Tema dhe qëllimi

**Tema:** website informativ për një universitet.

**Qëllimi:** studentët dhe vizitorët gjejnë në një vend njoftimet, fakultetet me programet e studimit, e-shërbimet dhe informatat e kontaktit. Dizajni u bë fillimisht në Figma dhe pastaj u realizua në HTML/CSS/JS.

## Autorët

| Emri | Llogaria në GitHub |
|---|---|
| Florente Gashi | [@florentegashi](https://github.com/florentegashi) |
| Aldrine Feka | [@aaldrinaf](https://github.com/aaldrinaf) |
| Hana Xhemajli | [@hanaxhemajli](https://github.com/hanaxhemajli) |
| Alketa Hajdari | [@alketaah](https://github.com/alketaah) |

## Si ta hapni projektin

1. Klononi repository-n: `git clone https://github.com/florentegashi/ProgramimiNeWWW2026_GrUMIB.git`
2. Hapni `index.html` në shfletues, ose përdorni "Live Server" në VS Code.
3. Fotot dhe harta ngarkohen nga interneti, prandaj duhet lidhje me internet.

## Struktura

```text
ProgramimiNeWWW2026_GrUMIB/
├── index.html          Ballina: slider, njoftime, qasje e shpejtë, lajme
├── news.html           Njoftimet me filtër sipas kategorisë (lista dhe detajet: news.html?id=...)
├── faculties.html      Fakultetet (lista dhe detajet: faculties.html?id=...)
├── e-services.html     E-Shërbimet (lista dhe detajet: e-services.html?service=...)
├── about.html          Rreth Nesh dhe formulari "Na Kontaktoni"
├── css/
│   └── style.css       Të gjitha stilet (variabla CSS, Flexbox, Grid, media queries)
├── js/
│   ├── main.js         E gjithë logjika e faqeve
│   └── translations.js Përkthimet shqip/anglisht
├── assets/images/      Logoja e universitetit
└── README.md
```

## Tri funksionalitetet JavaScript

### A. Kërkimi dhe filtrimi

**Kërkimi në header (në të gjitha faqet)**
- Gjatë shkrimit në fushën "Kërko..." shfaqen sugjerime: njoftime, lajme, fakultete, e-shërbime dhe seksionet e faqes "Rreth Nesh".
- Sugjerimet zgjidhen me shigjeta dhe Enter, ose me klikim. Esc e mbyll listën.
- Nëse nuk ka asnjë rezultat, shfaqet mesazhi **"Nuk u gjet asnjë rezultat për ..."**.
- Me butonin "x" kërkimi pastrohet dhe faqja kthehet si më parë.
- Funksioni: `initHeaderSearch()` te `js/main.js`.

**Filtrimi sipas kategorisë (`news.html`)**
- Te faqja Njoftime ka 7 kartela (titull, datë, kategori, përshkrim) dhe butona filtri: Të gjitha, Akademike, Provimet, Bursat, Ngjarje.
- Me klikim mbi kategori shfaqen vetëm kartelat e asaj kategorie dhe përditësohet numri i njoftimeve.
- Nëse një kategori s'ka asnjë njoftim, shfaqet mesazhi "Nuk ka njoftime në këtë kategori."
- Butoni "Të gjitha" i shfaq përsëri të gjitha kartelat.
- Funksionet: `renderNewsPage()` dhe `showNewsCategory()` te `js/main.js`.

### B. Formulari interaktiv (`about.html`, "Na Kontaktoni")
- Fushat: emri (text), email, telefoni (tel), tema (select) dhe mesazhi (textarea), me `label for/id`, `name` dhe `required`.
- Kontrollet shtesë: emri duhet të ketë të paktën 3 shkronja pas `trim()` dhe edhe mbiemrin, email-i duhet të ketë format të saktë, mesazhi duhet të ketë gjatësinë minimale.
- Për çdo fushë të pavlefshme shfaqet mesazh i qartë poshtë saj.
- Dërgimi real ndalohet me `event.preventDefault()`.
- Për të dhëna të sakta shfaqet konfirmimi që thotë qartë se është **demonstrim** dhe se mesazhi nuk është dërguar realisht.
- Funksioni: `initContactForm()` te `js/main.js`.

### C. Lista e fakulteteve të preferuara (`faculties.html`)
- Çdo fakultet ka butonin me yll për ta shtuar ose hequr nga favoritet, si te lista ashtu edhe te faqja e detajeve.
- Butoni "Favoritet" ka numërues që përditësohet sa herë shtohet ose hiqet një fakultet.
- Paneli i favoriteve i liston fakultetet e zgjedhura dhe ka butonin "x" për t'i hequr. Kur lista është bosh, shfaqet mesazh.
- Funksionet: `toggleFavoriteFaculty()`, `renderFavoriteFacultiesPanel()` dhe `initFavoriteFaculties()` te `js/main.js`.

### Funksionalitete shtesë
- Slider-i në ballinë (automatik, shigjetat, pikat, tastiera, rrëshqitja me gisht)
- Menutë rënëse dhe menuja për telefon
- Dark Mode dhe ndërrimi i gjuhës AL/EN
- Çdo njoftim dhe lajm hapet në faqen e vet (`news.html?id=...`)
- Butoni "Kyçu" tregon që kyçja nuk është zhvilluar ende (projekti s'ka login)

## Ndarja e punës

| Anëtari | Puna |
|---|---|
| Florente Gashi | Ballina (`index.html`), header-i me kërkimin (search) dhe footer-i |
| Alketa Hajdari | Faqja Njoftime (`news.html`), Dark Mode dhe butoni i gjuhëve AL/EN |
| Hana Xhemajli | Faqja Fakultetet (`faculties.html`) bashkë me favoritet, dhe faqja E-Shërbimet (`e-services.html`) |
| Aldrine Feka | Faqja Rreth Nesh (`about.html`) bashkë me formularin "Na Kontaktoni", dhe butoni "Kyçu" |

**Puna e përbashkët:** dizajni në Figma, bashkimi i pjesëve në një projekt, testimi në telefon (360 px) dhe desktop (1000 px).

## Burimet dhe licencat

- **Fotot** e slider-it, lajmeve, njoftimeve dhe fakulteteve: [Unsplash](https://unsplash.com), nën [Unsplash License](https://unsplash.com/license) (përdorim falas, pa nevojë për leje).
- **Logoja** e UMIB: pronë e Universitetit "Isa Boletini" Mitrovicë, përdoret vetëm për qëllime mësimore.
- **Ikonat:** [Lucide](https://lucide.dev) (licenca ISC), të futura si SVG direkt në kod.
- **Harta:** Google Maps embed.
- **Fontet:** fontet e sistemit (Segoe UI, Roboto, Arial), pa burime të jashtme.
- **Dizajni:** prototipi ynë në Figma.

## Deklarimi i përdorimit të AI-së

- **Mjeti:** Claude (Anthropic).
- **Ku është përdorur:** AI-në e kemi përdorur për ndihmë dhe sqarime në pjesët ku nuk dinim si t'i realizonim disa funksione.
