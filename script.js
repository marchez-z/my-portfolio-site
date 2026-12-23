// ============================================
// TRANSLATIONS
// English lives in the HTML; only Italian is defined here.
// ============================================
const IT = {
    'meta.description': 'Leonardo Marchesini — AI Developer & Data Analyst in formazione presso ITS Digital Academy, a Verona.',
    'skip': 'Vai al contenuto',
    'theme': 'Cambia tema chiaro/scuro',
    'menu': 'Apri il menu',

    'nav.about': 'Chi sono',
    'nav.education': 'Formazione',
    'nav.experience': 'Esperienza',
    'nav.skills': 'Competenze',
    'nav.contact': 'Contatti',

    'hero.eyebrow': 'Verona, Italia · In cerca di uno stage',
    'hero.title': 'Imparo a costruire <em>sistemi intelligenti</em> — e i dati che li alimentano.',
    'hero.lede': 'Sono Leonardo, AI Developer & Data Analyst in formazione presso l’ITS Digital Academy di Verona. Porto con me una base in sistemi informativi aziendali, esperienza diretta nella gestione dei miei negozi e-commerce e una curiosità di sempre per come funziona la tecnologia.',
    'hero.cta': 'Contattami',

    'about.p1': 'La tecnologia mi affascina da quando ero bambino: smontavo computer e smanettavo con i programmi molto prima di capire come funzionassero.',
    'about.p2': 'Quella curiosità è diventata un percorso di studi tecnico. Oggi studio sviluppo AI e analisi dei dati all’ITS Digital Academy, lavorando a progetti che uniscono teoria e pratica.',
    'about.p3': 'Parallelamente, gestire le mie attività e-commerce mi ha insegnato come la tecnologia crea valore concreto per un business — dai funnel di marketing ai dati di conversione. Cerco di portare entrambe le prospettive in tutto ciò che costruisco.',

    'facts.based': 'Base',
    'facts.focus': 'Focus',
    'facts.focusVal': 'AI & Analisi dati',
    'facts.born': 'Nato nel',
    'facts.off': 'Lontano dalla tastiera',
    'facts.offVal': 'Oltre 15 anni di basket',

    'edu.current': 'In corso',
    'edu.its': 'Specializzazione biennale in AI development e data analysis, con approccio project-based: sviluppo di applicazioni reali su casi studio industriali.',
    'edu.c1': 'Python avanzato',
    'edu.c3': 'Statistica',
    'edu.course.title': 'Corso E-commerce & Dropshipping',
    'edu.course.org': 'Formazione specialistica privata',
    'edu.course': 'Marketing digitale, gestione di piattaforme e-commerce e relazioni con fornitori internazionali.',
    'edu.sia.title': 'Diploma in Sistemi Informativi Aziendali',
    'edu.sia': 'Informatica applicata, economia aziendale, reti e gestione di basi di dati. Diplomato con 77/100.',

    'exp.ecom.title': 'Imprenditore E-commerce & Dropshipping',
    'exp.ecom.org': 'Attività in proprio',
    'exp.ecom': 'Ho avviato e gestito in autonomia negozi online su piattaforme internazionali: selezione prodotti, negoziazione con i fornitori e ottimizzazione della supply chain, oltre alla pianificazione di campagne di marketing digitale con monitoraggio dei KPI e analisi delle conversioni.',
    'exp.cs.title': 'Commesso / Customer Service',
    'exp.cs.org': 'Vari settori',
    'exp.cs': 'Ruoli a contatto con il pubblico in ambienti dinamici e ad alto ritmo. Comunicazione efficace, gestione operativa e lavoro in team multifunzionali.',
    'exp.staff.title': 'Animatore sportivo — Stage',
    'exp.staff.org': 'Università degli Studi di Verona — Scienze Motorie',
    'exp.staff': 'Ho organizzato attività ludico-educative per bambini in ambiente universitario, coordinandomi con il team e guidando la pianificazione del programma.',

    'skills.tech': 'Tecniche',
    'skills.tools': 'VS Code, Linux (base)',
    'skills.ecom': 'Store online, Ads, Analytics',
    'skills.soft': 'Come lavoro',
    'skills.s1': 'Teamwork e leadership sportiva',
    'skills.s2': 'Problem solving analitico',
    'skills.s3': 'Comunicazione e customer care',
    'skills.s4': 'Proattività e spirito imprenditoriale',
    'skills.s5': 'Adattabilità e pensiero critico',
    'skills.lang': 'Lingue',
    'skills.it': 'Italiano — madrelingua',
    'skills.en': 'Inglese — avanzato',
    'skills.interests': 'Interessi',
    'skills.i1': 'Basket agonistico (15+ anni)',
    'skills.i2': 'Intelligenza artificiale e tecnologia',
    'skills.i3': 'Volontariato',
    'skills.i4': 'Hardware e gaming',

    'contact.eyebrow': 'Contatti',
    'contact.title': 'Costruiamo qualcosa <em>insieme.</em>',
    'contact.lede': 'Cerco uno stage o una collaborazione in ambito AI, data analysis o sviluppo software, per mettere in pratica ciò che sto imparando all’ITS su progetti reali. Il modo più rapido per raggiungermi è l’email.',

    'footer': 'Progettato e realizzato a Verona.'
};

const root = document.documentElement;
const metaDescription = document.querySelector('meta[name="description"]');

// Capture the English originals once so we can switch back.
const textNodes = document.querySelectorAll('[data-i18n]');
const htmlNodes = document.querySelectorAll('[data-i18n-html]');
const ariaNodes = document.querySelectorAll('[data-i18n-aria]');

textNodes.forEach(el => { el.dataset.en = el.textContent.trim(); });
htmlNodes.forEach(el => { el.dataset.en = el.innerHTML.trim(); });
ariaNodes.forEach(el => { el.dataset.en = el.getAttribute('aria-label'); });
const metaEn = metaDescription.content;

// Wrap each word in a span so headings can animate word by word.
function splitWords(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    let index = 0;
    nodes.forEach(node => {
        const parts = node.textContent.split(/(\s+)/).map(part => {
            if (!part.trim()) return part;
            const word = document.createElement('span');
            word.className = 'word';
            word.style.setProperty('--i', index++);
            word.textContent = part;
            return word;
        });
        node.replaceWith(...parts);
    });
}

function setLanguage(lang) {
    const it = lang === 'it';

    textNodes.forEach(el => {
        el.textContent = it ? (IT[el.dataset.i18n] || el.dataset.en) : el.dataset.en;
    });
    htmlNodes.forEach(el => {
        el.innerHTML = it ? (IT[el.dataset.i18nHtml] || el.dataset.en) : el.dataset.en;
        splitWords(el);
    });
    ariaNodes.forEach(el => {
        el.setAttribute('aria-label', it ? (IT[el.dataset.i18nAria] || el.dataset.en) : el.dataset.en);
    });

    metaDescription.content = it ? IT['meta.description'] : metaEn;
    root.lang = lang;

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    try { localStorage.setItem('lang', lang); } catch (e) {}
}

function initialLanguage() {
    try {
        const saved = localStorage.getItem('lang');
        if (saved === 'it' || saved === 'en') return saved;
    } catch (e) {}
    return (navigator.language || '').toLowerCase().startsWith('it') ? 'it' : 'en';
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

setLanguage(initialLanguage());

// ============================================
// THEME TOGGLE
// ============================================
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function currentTheme() {
    return root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light');
}

function toggleTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
}

themeToggle.addEventListener('click', () => {
    if (!document.startViewTransition || reducedMotion.matches) {
        toggleTheme();
        return;
    }

    // The new theme spreads out from the button (see THEME TRANSITION in the CSS).
    const { left, top, width, height } = themeToggle.getBoundingClientRect();
    root.style.setProperty('--toggle-x', `${left + width / 2}px`);
    root.style.setProperty('--toggle-y', `${top + height / 2}px`);
    document.startViewTransition(toggleTheme);
});

// ============================================
// HEADER STATE ON SCROLL
// ============================================
const header = document.getElementById('header');

function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 24);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// ============================================
// MOBILE MENU
// ============================================
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('siteNav');

function setMenu(open) {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false);
});

// ============================================
// ACTIVE NAV LINK
// ============================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = [...navLinks]
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === id);
        });
    });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(section => sectionObserver.observe(section));

// ============================================
// REVEAL ON SCROLL
// ============================================
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.stagger').forEach(list => {
    [...list.children].forEach((child, i) => child.style.setProperty('--i', i));
});

document.querySelectorAll('.reveal, .stagger, .rise-words, .draw-line').forEach(el => {
    revealObserver.observe(el);
});

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();
