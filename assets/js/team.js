// JustFastTeam : partage en-tête, paramètres, cookies et langues avec script.js
(() => {
// ===== À CONFIGURER =====
const CONFIG = {
  logo: 'https://yt3.ggpht.com/M47-KVDquCPG1njfSw09DPrj9oL4TKnZ5ntVo7V_iIovXnTHO1fTAZ3GiqUElkrlTUzkH0Si=s48-c-k-c0x00ffffff-no-rj',
  members: [{ name: 'echo_rouge' }], // { name, role: { fr, en } }
  projects: [], // { name, description: { fr, en }, url }
  technologies: ['HTML', 'CSS', 'JavaScript'],
  links: [] // { label, url }
};
const DURATION = 3000, SWAP = 1400;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const trigger = $('#copyright-switch');
if (!trigger) return;

const root = document.documentElement;
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
// Élément traduit par setLanguage() de script.js
const tx = (tag, fr, en, attrs = '') => `<${tag} data-en="${esc(en)}" ${attrs}>${esc(fr)}</${tag}>`;
const logo = (cls = '') => `<span class="jft-logo ${cls}"><b aria-hidden="true">JFT</b><img data-src="${CONFIG.logo}" alt="" referrerpolicy="no-referrer"></span>`;
const NAV = [['home','Accueil','Home'],['team','Équipe','Team'],['projects','Projets','Projects'],['tech','Technologies','Technologies'],['contact','Contact','Contact']];

$$('#menu > li').forEach((li) => li.classList.add('p-only'));
$('#menu').insertAdjacentHTML('beforeend', NAV.map(([id, fr, en]) => `<li class="jft-only">${tx('a', fr, en, `href="#jft-${id}"`)}</li>`).join(''));
$('header nav').insertAdjacentHTML('afterbegin', `<div class="jft-brand jft-only">${logo()}<button type="button" id="jft-back"><span aria-hidden="true">← </span>${tx('span', 'Portfolio personnel', 'Personal portfolio')}</button></div>`);
$('footer .footer-grid > p:last-child')?.classList.add('p-only');

const members = CONFIG.members.length > 2 ? CONFIG.members : [...CONFIG.members, {}, {}];
const projects = CONFIG.projects.length ? CONFIG.projects : [{}, {}, {}];
const head = (fr, en) => tx('h2', fr, en, 'class="jft-title"');

$('main').insertAdjacentHTML('afterend', `<main id="jft-main" class="container jft-only">
<section id="jft-home" class="jft-hero">
  <div>
    <h1 tabindex="-1"><span>Just</span><span>Fast</span><span>Team</span></h1>
    ${tx('p', 'Une équipe de développement qui transforme ses idées en code.', 'A development team turning ideas into code.', 'class="jft-tagline"')}
    ${tx('a', 'Découvrir les projets', 'See the projects', 'class="jft-cta" href="#jft-projects"')}
  </div>
  <div class="jft-stack" aria-hidden="true"><i></i><i></i><i></i>${logo('jft-hero-logo')}</div>
</section>
<div class="jft-ticker" aria-hidden="true"><div>${'<span>JustFastTeam</span><span>&lt;/&gt;</span>'.repeat(8)}</div></div>
<section id="jft-team">${head('Les personnes derrière le code', 'The people behind the code')}
  <ul class="jft-roster">${members.map((m) => `<li class="jft-card">
    <span class="jft-avatar" aria-hidden="true">${esc(m.name?.[0].toUpperCase() ?? '+')}</span>
    ${m.name ? `<h3>${esc(m.name)}</h3>` : tx('h3', 'Membre à ajouter', 'Member to be added')}
    ${tx('p', m.role?.fr ?? 'Rôle à renseigner', m.role?.en ?? 'Role to be filled in')}</li>`).join('')}</ul></section>
<section id="jft-projects">${head('Ce que nous construisons', 'What we build')}
  <div class="jft-bento">${projects.map((p) => `<article class="jft-card">
    <div class="jft-code" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    ${p.name ? `<h3>${esc(p.name)}</h3>` : tx('h3', 'Projet à ajouter', 'Project to be added')}
    ${tx('p', p.description?.fr ?? 'Emplacement réservé à un projet de l’équipe.', p.description?.en ?? 'Placeholder for a team project.')}
    ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)} ↗</a>` : ''}</article>`).join('')}</div></section>
<section id="jft-tech">${head('Nos outils', 'Our tools')}
  <ul class="jft-tech">${CONFIG.technologies.map((n) => `<li class="jft-card">${esc(n)}</li>`).join('')}</ul></section>
<section id="jft-contact" class="jft-band">${head('Parlons-en', 'Let’s talk')}
  ${CONFIG.links.length ? CONFIG.links.map((l) => `<a class="jft-cta" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(' ')
    : tx('p', 'Les liens de contact de l’équipe arrivent bientôt.', 'Team contact links are coming soon.')}</section>
</main>`);
setLanguage(language);

const loadLogos = () => $$('img[data-src]').forEach((img) => {
  img.onload = () => img.parentElement.classList.add('loaded');
  img.onerror = () => img.remove();
  img.src = img.dataset.src;
  delete img.dataset.src;
});

const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
}), { threshold: .2 });
$$('.jft-card, .jft-title').forEach((el, i) => { el.style.setProperty('--d', `${(i % 3) * 90}ms`); observer.observe(el); });

$('#jft-main').addEventListener('pointermove', (e) => {
  const card = e.target.closest('.jft-card, .jft-hero');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--x', (e.clientX - r.left) / r.width);
  card.style.setProperty('--y', (e.clientY - r.top) / r.height);
});

const title = document.title;
let busy = false, shown = false, scroll = 0;
function view(team) {
  shown = team;
  document.body.classList.toggle('jft-view', team);
  document.title = team ? 'JustFastTeam' : title;
  trigger.querySelector('.copyright-name').textContent = team ? 'JustFastTeam' : 'echo_rouge';
  trigger.setAttribute('aria-label', team ? 'echo_rouge' : 'JustFastTeam');
  if (team) loadLogos();
}
const theme = (team) => root.classList.toggle('jft-on', team);
const address = (hash) => history.replaceState(null, '', location.pathname + hash);
const parts = () => $$(shown ? '#jft-main > *' : 'main:not(#jft-main) > section').concat($$('header nav > *, footer'))
  .filter((el) => el.getClientRects().length && el.getBoundingClientRect().top < innerHeight);
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

// Transforme le titre visible lettre par lettre pendant la première phase
function morph(el, to) {
  const from = el.textContent, start = performance.now();
  const timer = setInterval(() => {
    const p = Math.min((performance.now() - start) / SWAP, 1);
    const n = Math.floor(p * to.length);
    el.textContent = to.slice(0, n) + [...from.padEnd(to.length).slice(n, to.length)].map((c) => (Math.random() < p ? '/<>_'[n % 4] : c)).join('');
  }, 60);
  return () => { clearInterval(timer); el.textContent = from; };
}

async function go(team) {
  if (busy || team === shown) return;
  busy = true;
  if (team) scroll = scrollY;
  const finish = () => {
    address(team ? '#jft-home' : '');
    (team ? $('#jft-home h1') : trigger).focus({ preventScroll: true });
    busy = false;
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    theme(team); view(team); scrollTo({ top: team ? 0 : scroll, behavior: 'instant' });
    return finish();
  }
  document.body.inert = true;
  root.classList.add('jft-morph');
  theme(team); // couleurs et fond évoluent sur 3 s
  loadLogos();

  const restore = team ? morph($('#accueil h1'), 'JustFastTeam') : () => {};
  const out = parts().map((el, i) => el.animate(
    [{ transform: 'none', filter: 'blur(0)', opacity: 1 },
     { transform: `perspective(900px) translateX(${i % 2 ? 7 : -7}vw) skewX(${i % 2 ? -14 : 14}deg) scaleY(.82)`, filter: 'blur(10px)', opacity: 0 }],
    { delay: Math.min(i, 7) * 70, duration: SWAP - Math.min(i, 7) * 70, easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'both' }));

  // Le logo se matérialise au centre puis rejoint sa place dans le hero
  let flyer;
  if (team) {
    root.insertAdjacentHTML('beforeend', logo('jft-flyer'));
    flyer = root.lastElementChild;
    loadLogos();
    flyer.animate([{ opacity: 0, transform: 'scale(.2) rotate(-90deg)' }, { opacity: 1, transform: 'scale(1.6)' }],
      { delay: 500, duration: SWAP - 500, fill: 'both', easing: 'ease-out' });
  }
  await pause(SWAP);
  restore();
  view(team);
  out.forEach((a) => a.cancel());
  scrollTo({ top: team ? 0 : scroll, behavior: 'instant' });

  const rest = DURATION - SWAP;
  if (flyer) {
    const slot = $('.jft-hero-logo');
    const to = slot.getBoundingClientRect(), from = { x: innerWidth / 2, y: innerHeight / 2 };
    slot.style.visibility = 'hidden';
    flyer.animate([{ opacity: 1, transform: 'scale(1.6)' },
      { opacity: 1, transform: `translate(${to.x + to.width / 2 - from.x}px, ${to.y + to.height / 2 - from.y}px) scale(${to.width / 96})` }],
      { duration: rest, fill: 'both', easing: 'cubic-bezier(.7,0,.2,1)' });
  }
  parts().forEach((el, i) => el.animate(
    [{ transform: `translateY(70px) skewY(${team ? 4 : -4}deg) scale(.94)`, filter: 'blur(8px)', opacity: 0 },
     { transform: 'none', filter: 'blur(0)', opacity: 1 }],
    { delay: Math.min(i, 7) * 90, duration: rest - Math.min(i, 7) * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  await pause(rest);

  flyer?.remove();
  $('.jft-hero-logo').style.visibility = '';
  root.classList.remove('jft-morph');
  document.body.inert = false;
  finish();
}

trigger.addEventListener('click', () => go(!shown));
$('#jft-back').addEventListener('click', () => go(false));
if (location.hash.startsWith('#jft')) {
  theme(true); view(true);
  $(location.hash)?.scrollIntoView();
}
})();
