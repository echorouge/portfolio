// Portfolio JustFastTeam (dépend de script.js : choose)
(() => {
// ===== À CONFIGURER =====
const CONFIG = {
  logo: 'https://yt3.ggpht.com/M47-KVDquCPG1njfSw09DPrj9oL4TKnZ5ntVo7V_iIovXnTHO1fTAZ3GiqUElkrlTUzkH0Si=s48-c-k-c0x00ffffff-no-rj',
  // { name, role: { fr, en } }
  members: [{ name: 'echo_rouge' }],
  // { name, description: { fr, en }, url }
  projects: [],
  // Technologies de ce site ; ajoutez celles de l'équipe
  technologies: ['HTML', 'CSS', 'JavaScript'],
  // { label: 'GitHub', url: 'https://…' }
  links: []
};

const TEXT = {
  fr: { home: 'Accueil', team: 'Équipe', projects: 'Projets', tech: 'Technologies', contact: 'Contact',
    back: '← Portfolio personnel', tagline: 'Une équipe de développement qui transforme ses idées en code.',
    intro: 'JustFastTeam (JFT) est une équipe de développement et de programmation.', discover: 'Découvrir les projets',
    member: 'Membre à ajouter', role: 'Rôle à renseigner', project: 'Projet à ajouter',
    projectText: 'Emplacement réservé à un projet de l’équipe.', see: 'Voir le projet',
    soon: 'Les liens de contact de l’équipe arrivent bientôt.', open: 'Ouvrir le portfolio JustFastTeam',
    close: 'Revenir au portfolio echo_rouge' },
  en: { home: 'Home', team: 'Team', projects: 'Projects', tech: 'Technologies', contact: 'Contact',
    back: '← Personal portfolio', tagline: 'A development team turning ideas into code.',
    intro: 'JustFastTeam (JFT) is a development and programming team.', discover: 'See the projects',
    member: 'Member to be added', role: 'Role to be filled in', project: 'Project to be added',
    projectText: 'Placeholder for a team project.', see: 'View project',
    soon: 'Team contact links are coming soon.', open: 'Open the JustFastTeam portfolio',
    close: 'Back to the echo_rouge portfolio' }
};

const trigger = document.querySelector('#copyright-switch');
if (!trigger) return;

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const lang = () => (root.lang === 'en' ? 'en' : 'fr');
const esc = (value) => String(value).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const logo = () => `<span class="jft-logo"><b aria-hidden="true">JFT</b><img data-src="${CONFIG.logo}" alt="" referrerpolicy="no-referrer"></span>`;

const team = document.createElement('div');
team.className = 'jft';
team.hidden = true;
document.body.append(team);

// Le logo n'est demandé qu'à l'ouverture ; en cas d'échec, « JFT » reste visible.
function loadLogos(scope) {
  scope.querySelectorAll('img[data-src]').forEach((img) => {
    img.onload = () => img.parentElement.classList.add('loaded');
    img.onerror = () => img.remove();
    img.src = img.dataset.src;
    delete img.dataset.src;
  });
}

function render() {
  const l = lang();
  const t = TEXT[l];
  const members = CONFIG.members.length > 1 ? CONFIG.members : [...CONFIG.members, {}, {}];
  const projects = CONFIG.projects.length ? CONFIG.projects : [{}, {}, {}];
  const nav = [['home', t.home], ['team', t.team], ['projects', t.projects], ['tech', t.tech], ['contact', t.contact]];

  team.innerHTML = `
  <header><nav class="container jft-nav" aria-label="JustFastTeam">
    <a class="jft-brand" href="#jft-home">${logo()}JustFastTeam</a>
    <div class="jft-links">${nav.map(([id, label]) => `<a href="#jft-${id}">${label}</a>`).join('')}</div>
    <div class="jft-actions">
      <button type="button" data-lang>${l === 'fr' ? 'EN' : 'FR'}</button>
      <button type="button" data-back>${t.back}</button>
    </div>
  </nav></header>
  <main class="container">
    <section id="jft-home" class="jft-hero">
      ${logo()}
      <h1 tabindex="-1"><span>Just</span> <span>Fast</span> <span>Team</span></h1>
      <p class="jft-tagline">${t.tagline}</p>
      <p class="muted">${t.intro}</p>
      <a class="jft-cta" href="#jft-projects">${t.discover}</a>
    </section>
    <section id="jft-team"><h2>${t.team}</h2><div class="jft-grid">
      ${members.map((m) => `<article class="${m.name ? '' : 'jft-empty'}">
        <h3>${esc(m.name || t.member)}</h3><p>${esc(m.role?.[l] || t.role)}</p></article>`).join('')}
    </div></section>
    <section id="jft-projects"><h2>${t.projects}</h2><div class="jft-grid">
      ${projects.map((p) => `<article class="${p.name ? '' : 'jft-empty'}">
        <h3>${esc(p.name || t.project)}</h3><p>${esc(p.description?.[l] || t.projectText)}</p>
        ${p.url ? `<a href="${esc(p.url)}" rel="noopener" target="_blank">${t.see}</a>` : ''}</article>`).join('')}
    </div></section>
    <section id="jft-tech"><h2>${t.tech}</h2>
      <ul class="jft-tech">${CONFIG.technologies.map((name) => `<li>${esc(name)}</li>`).join('')}</ul></section>
    <section id="jft-contact"><h2>${t.contact}</h2>
      ${CONFIG.links.length
        ? `<ul>${CONFIG.links.map((x) => `<li><a href="${esc(x.url)}" rel="noopener" target="_blank">${esc(x.label)}</a></li>`).join('')}</ul>`
        : `<p class="muted">${t.soon}</p>`}
    </section>
  </main>
  <footer><div class="container jft-foot">
    <button class="copyright-switch" type="button" data-back aria-label="${t.close}">© ${new Date().getFullYear()} JustFastTeam</button>
  </div></footer>`;

  trigger.setAttribute('aria-label', t.open);
  if (!team.hidden) loadLogos(team);
}

let busy = false;
let personalScroll = 0;
const personalTitle = document.title;

function swap(toTeam) {
  if (toTeam) personalScroll = scrollY;
  team.hidden = !toTeam;
  document.body.classList.toggle('jft-on', toTeam);
  document.title = toTeam ? 'JustFastTeam' : personalTitle;
  if (toTeam) loadLogos(team);
  scrollTo({ top: toTeam ? 0 : personalScroll, behavior: 'instant' });
}

async function go(toTeam) {
  if (busy || toTeam === !team.hidden) return;
  busy = true;
  const focus = () => (toTeam ? team.querySelector('h1') : trigger).focus({ preventScroll: true });

  if (reduced.matches || !root.animate) {
    swap(toTeam);
  } else {
    // Ajouté à <html> : l'animation de <body> fausserait position: fixed.
    const curtain = document.createElement('div');
    curtain.className = 'jft-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML = toTeam ? logo() : '<strong>echo_rouge</strong>';
    root.append(curtain);
    loadLogos(curtain);
    const shift = toTeam ? '40px' : '-40px';
    try {
      await curtain.animate([{ opacity: 0, transform: `translateY(${shift})` }, { opacity: 1, transform: 'none' }],
        { duration: 380, easing: 'ease-out', fill: 'forwards' }).finished;
      swap(toTeam);
      await new Promise((done) => setTimeout(done, 380));
      await curtain.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }).finished;
    } finally {
      curtain.remove();
    }
  }
  focus();
  busy = false;
}

trigger.addEventListener('click', () => go(true));

team.addEventListener('click', (event) => {
  if (event.target.closest('[data-back]')) return go(false);
  if (event.target.closest('[data-lang]')) {
    choose(lang() === 'fr' ? 'en' : 'fr');
    return;
  }
  const link = event.target.closest('a[href^="#jft-"]');
  if (link) {
    event.preventDefault();
    team.querySelector(link.getAttribute('href')).scrollIntoView();
  }
});

new MutationObserver(render).observe(root, { attributeFilter: ['lang'] });
render();
})();
