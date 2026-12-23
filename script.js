// ============================================
// TRANSLATIONS
// English lives in the HTML; only Italian is defined here.
// ============================================
const IT = {
    'meta.description': 'Leonardo Marchesini studia sviluppo AI e analisi dei dati all’ITS Digital Academy di Verona. Progetti, percorso e contatti.',
    'skip': 'Vai al contenuto',
    'theme': 'Cambia tema chiaro/scuro',
    'menu': 'Apri il menu',

    'nav.projects': 'Progetti',
    'nav.about': 'Chi sono',
    'nav.path': 'Percorso',
    'nav.skills': 'Competenze',
    'nav.contact': 'Contatti',

    'hero.title': 'Dai negozi online ai progetti con l’AI.',
    'hero.lede': 'Sono Leonardo. Studio sviluppo AI e analisi dei dati all’ITS Digital Academy di Verona e costruisco progetti con Python e JavaScript.',
    'hero.projects': 'Guarda i progetti',
    'hero.contact': 'Scrivimi',

    'shot.alt': 'Un tiro a canestro: la parabola passa dal 2019, informatica aziendale a scuola, e dal 2023, i miei negozi online. La palla ora è al 2025, AI e dati all’ITS, diretta a canestro: il prossimo passo.',
    'shot.diploma': 'Informatica aziendale',
    'shot.shops': 'I miei negozi online',
    'shot.its': 'AI e dati all’ITS',
    'shot.next': 'Prossimo passo',

    'projects.title': 'Cose che ho costruito',
    'projects.code': 'Guarda il codice',

    'chrono.kind': 'Progetto di squadra per un hackathon',
    'chrono.desc': 'Fotografi un monumento di Roma, scegli un’epoca e lo vedi ricostruito dalla stessa angolazione. Claude riconosce il monumento e spiega cosa è cambiato usando solo schede storiche verificate; un modello generativo ridisegna la scena dalla mappa di profondità della foto.',
    'chrono.result': 'foto di test riconosciute correttamente, su cinque monumenti',
    'chrono.today': 'Oggi',
    'chrono.then': 'Roma imperiale',
    'chrono.slider': 'Confronta oggi con la Roma imperiale',

    'roulette.kind': 'Gioco e simulatore nel browser, senza soldi veri',
    'roulette.desc': 'Un tavolo da roulette giocabile con un laboratorio di strategie. Prova sistemi di puntata come Martingala e Fibonacci su molte sessioni simulate, con la stessa sequenza di giri, e mostra con i grafici perché nessuno batte il banco.',
    'roulette.figure': '2,70%',
    'roulette.result': 'vantaggio del banco sulla ruota europea, qualunque sistema tu usi',
    'roulette.sim': 'Simulazione',
    'roulette.play': 'Gioca',

    'about.title': 'Mi piace capire come funzionano le cose',
    'about.p1': 'Da bambino smontavo computer molto prima di capirli. Da lì sono arrivati un diploma in sistemi informativi aziendali e, oggi, l’AI e l’analisi dei dati.',
    'about.p2': 'Nel mezzo ho gestito i miei negozi online. Scegliere i prodotti, trattare con i fornitori e pagare di tasca mia le pubblicità mi ha insegnato a guardare i numeri prima di fidarmi dell’istinto. È così che mi sono avvicinato ai dati.',
    'about.p3': 'Lontano dalla tastiera: più di 15 anni di basket, volontariato, hardware e gaming.',

    'path.title': 'Come sono arrivato qui',
    'path.education': 'Formazione',
    'path.experience': 'Lavoro',

    'edu.its': 'Corso biennale basato su progetti: applicazioni sviluppate su casi studio industriali. Python, machine learning, statistica, SQL, data visualization e AI engineering.',
    'edu.course.title': 'Corso E-commerce & Dropshipping',
    'edu.course.org': 'Formazione specialistica privata',
    'edu.course': 'Marketing digitale, piattaforme e-commerce e rapporti con fornitori internazionali.',
    'edu.sia.title': 'Diploma in Sistemi Informativi Aziendali',
    'edu.sia': 'Informatica applicata, economia aziendale, reti e basi di dati.',

    'exp.ecom.title': 'Fondatore, negozi online',
    'exp.ecom.org': 'Attività in proprio',
    'exp.ecom': 'Ho avviato e gestito da solo negozi e-commerce: scelta dei prodotti, trattativa con i fornitori, supply chain, campagne pubblicitarie, monitoraggio di KPI e conversioni.',
    'exp.cs.title': 'Commesso / Customer Service',
    'exp.cs.org': 'Vari settori',
    'exp.cs': 'Lavoro a contatto con il pubblico in team dai ritmi veloci, compresa la gestione operativa quotidiana.',
    'exp.staff.title': 'Animatore sportivo, stage',
    'exp.staff.org': 'Università degli Studi di Verona, Scienze Motorie',
    'exp.staff': 'Ho pianificato e guidato attività educative e ricreative per bambini.',

    'skills.title': 'Cosa uso, e dove l’ho usato',
    'skills.python': 'Chrono-Lens, il simulatore di roulette, i corsi ITS',
    'skills.ai': 'Modelli AI',
    'skills.aiVal': 'Riconoscimento di immagini con output strutturato, generazione guidata dalla profondità',
    'skills.data': 'Dati',
    'skills.dataVal': 'SQL, statistica, machine learning e visualizzazione, in corso di studio all’ITS',
    'skills.web': 'HTML, CSS e JavaScript: il tavolo da roulette e questo sito, senza framework',
    'skills.business': 'Business',
    'skills.businessVal': 'Negozi online, pubblicità, analytics e assistenza clienti',
    'skills.tools': 'Strumenti',
    'skills.toolsVal': 'Git e GitHub, VS Code, Linux (base), MS Office, Google Workspace',
    'skills.lang': 'Lingue',
    'skills.langVal': 'Italiano (madrelingua), inglese (avanzato)',

    'contact.title': 'Vuoi parlarne? Passami la palla.',
    'contact.lede': 'Mi interessano AI, analisi dei dati e sviluppo software, in italiano o in inglese. L’email è il modo più rapido per raggiungermi.',
    'contact.copy': 'Copia indirizzo',
    'contact.copied': 'Copiato'
};

const root = document.documentElement;
const metaDescription = document.querySelector('meta[name="description"]');

// Capture the English originals once so we can switch back.
const textNodes = document.querySelectorAll('[data-i18n]');
const ariaNodes = document.querySelectorAll('[data-i18n-aria]');

textNodes.forEach(el => { el.dataset.en = el.textContent.trim(); });
ariaNodes.forEach(el => { el.dataset.en = el.getAttribute('aria-label'); });
const metaEn = metaDescription.content;

// Wrap each word in a span so headings can animate word by word.
function splitWords(el) {
    const words = el.textContent.split(' ').map((text, i) => {
        const word = document.createElement('span');
        word.className = 'word';
        word.style.setProperty('--i', i);
        word.textContent = text;
        return word;
    });
    el.replaceChildren(...words.flatMap(word => [word, ' ']));
}

function setLanguage(lang) {
    const it = lang === 'it';

    textNodes.forEach(el => {
        el.textContent = it ? (IT[el.dataset.i18n] || el.dataset.en) : el.dataset.en;
        if (el.classList.contains('rise-words')) splitWords(el);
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
// CHRONO-LENS BEFORE/AFTER SLIDER
// ============================================
const eraRange = document.getElementById('eraRange');
const eraClipRect = document.getElementById('eraClipRect');
const eraHandle = document.getElementById('eraHandle');

eraRange.addEventListener('input', () => {
    const x = eraRange.value * 5.6; // percent of the 560-wide drawing
    eraClipRect.setAttribute('x', x);
    eraHandle.setAttribute('transform', `translate(${x})`);
});

// ============================================
// COPY EMAIL
// ============================================
const copyEmail = document.getElementById('copyEmail');

copyEmail.addEventListener('click', async () => {
    const email = document.querySelector('.contact-email').textContent;
    const label = () => (root.lang === 'it' ? IT['contact.copy'] : copyEmail.dataset.en);
    try {
        await navigator.clipboard.writeText(email);
    } catch (e) {
        return; // clipboard blocked: the address is visible and selectable
    }
    copyEmail.textContent = root.lang === 'it' ? IT['contact.copied'] : 'Copied';
    setTimeout(() => { copyEmail.textContent = label(); }, 2000);
});

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();
