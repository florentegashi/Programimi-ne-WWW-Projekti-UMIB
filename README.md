# Programimi-ne-WWW-Projekti-UMIB

Ballina e Universitetit "Isa Boletini" Mitrovicë, e ndërtuar vetëm me **HTML, CSS dhe JavaScript** (pa React), sipas dizajnit nga Figma.

## Struktura

```
index.html              Faqja kryesore (ballina)
about.html              Faqja "Rreth Nesh" me pjesën "Na Kontaktoni"
faculties.html          Fakultetet (lista dhe detajet: faculties.html?id=...)
e-services.html         E-Shërbimet (lista dhe detajet: e-services.html?service=...)
css/style.css           Të gjitha stilet, me variabla CSS në :root
js/main.js              Logjika: kërkimi, slider-i, tabs, modalet, footer-i, faqet Fakultetet dhe E-Shërbime
assets/images/          Logoja e universitetit
```

## Si ta hapni

Hapni `index.html` në shfletues (ose përdorni "Live Server" në VS Code).
Fotot e slider-it/lajmeve dhe harta ngarkohen nga interneti.

## Çfarë funksionon

- Kërkimi në header me sugjerime (shigjetat, Enter, Esc); çdo rezultat të çon te seksioni përkatës ose hap lajmin
- Menutë rënëse Fakultetet / E-Shërbime dhe menuja për telefon
- Slider-i (automatik, shigjetat, pikat, tastiera, rrëshqitja me gisht)
- Njoftimet dhe lajmet hapin detajet në dritare (modal)
- Skedat Studentët / Mësimdhënia / Bashkëpunimi Ndërkombëtar
- Kërkimi gjen edhe seksionin "Rreth Nesh" (misioni, vizioni, shifrat, historia, vlerat) dhe rendit rezultatet sipas përputhjes
- Faqja "Rreth Nesh" (about.html): misioni, vizioni, numëruesit e animuar "Në Shifra", historia me "Lexo më shumë" dhe vlerat
- "Na Kontaktoni" në about.html: të dhënat e kontaktit, statusi i zyrës (e hapur/e mbyllur), forma e mesazhit me validim dhe harta
- Kërkimi funksionon në të dyja faqet; nëse rezultati është në faqen tjetër, hapet ajo faqe dhe pastaj rezultati
- Butoni "Kyçu": forma me validim dhe "Më mbaj në mend"; pas kyçjes header-i tregon emrin e përdoruesit me menunë "Dil nga llogaria"
- Footer: rrjetet sociale, telefoni, email-i (edhe kopjimi), harta, viti aktual, kthimi lart

Butoni Dark Mode (hëna) ndërron temën e errët/të çelët në të gjitha faqet; butoni AL ndërron gjuhën shqip/anglisht (përkthimet janë te `js/translations.js`). Faqja `njoftime.html` shfaq njoftimet me tituj, përshkrime, data dhe filtër sipas kategorisë (NJOFTIME në menunë kryesore). Lidhjet drejt faqeve që ende nuk ekzistojnë tregojnë mesazhin "në zhvillim".
