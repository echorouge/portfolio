const translations = {
  "Privacy": ["Gizlilik", "Datenschutz"],
  "Accept": ["Kabul et", "Akzeptieren"],
  "Refuse": ["Reddet", "Ablehnen"],
  "If you accept, your IP address is sent to country.is to pick the language, and your choice is remembered.": ["Kabul ederseniz, dili seçmek için IP adresiniz country.is’e gönderilir ve seçiminiz hatırlanır.", "Wenn du zustimmst, wird deine IP-Adresse zur Sprachwahl an country.is gesendet und deine Wahl gespeichert."],
  "Age: 14": ["Yaş: 14", "Alter: 14"],
  "Home": [
    "Ana sayfa",
    "Start"
  ],
  "Projects": [
    "Projeler",
    "Projekte"
  ],
  "Skills": [
    "Yetenekler",
    "Kenntnisse"
  ],
  "Contact": [
    "İletişim",
    "Kontakt"
  ],
  "echo_rouge, independent developer": [
    "echo_rouge, bağımsız geliştirici",
    "echo_rouge, unabhängiger Entwickler"
  ],
  "Skip to content": [
    "İçeriğe geç",
    "Zum Inhalt springen"
  ],
  "Close": [
    "Kapat",
    "Schließen"
  ],
  "Independent developer. Minecraft, hosting and code.": [
    "Bağımsız geliştirici. Minecraft, hosting ve kod.",
    "Unabhängiger Entwickler. Minecraft, Hosting und Code."
  ],
  "my projects": [
    "projelerim",
    "meine Projekte"
  ],
  "contact me": [
    "bana ulaşın",
    "Kontakt aufnehmen"
  ],
  "All": [
    "Tümü",
    "Alle"
  ],
  "View on GitHub": [
    "GitHub’da gör",
    "Auf GitHub ansehen"
  ],
  "GitHub soon": [
    "GitHub yakında",
    "GitHub folgt bald"
  ],
  "No project listed for this language.": [
    "Bu dil için proje belirtilmemiş.",
    "Kein Projekt für diese Sprache angegeben."
  ],
  "Want to talk about a project? Email me.": [
    "Bir proje hakkında konuşmak ister misiniz? Bana yazın.",
    "Möchtest du über ein Projekt sprechen? Schreib mir."
  ],
  "soon": [
    "yakında",
    "bald"
  ],
  "Minecraft plugin focused on detecting and preventing cheating.": [
    "Hile tespiti ve önlenmesine odaklanan Minecraft eklentisi.",
    "Minecraft-Plugin zur Erkennung und Verhinderung von Cheats."
  ],
  "A project about hosting and development.": [
    "Hosting ve geliştirme üzerine bir proje.",
    "Ein Projekt rund um Hosting und Entwicklung."
  ],
  "An old Minecraft project.": [
    "Eski bir Minecraft projesi.",
    "Ein früheres Minecraft-Projekt."
  ],
  "A Discord bot built in Python.": ["Python ile geliştirilmiş bir Discord botu.", "Ein mit Python entwickelter Discord-Bot."],
  "A Discord bot built in JavaScript.": ["JavaScript ile geliştirilmiş bir Discord botu.", "Ein mit JavaScript entwickelter Discord-Bot."]
};
const icons = {"Java":"M11.915 0 11.7.215C9.515 2.4 7.47 6.39 6.046 10.483c-1.064 1.024-3.633 2.81-3.711 3.551-.093.87 1.746 2.611 1.55 3.235-.198.625-1.304 1.408-1.014 1.939.1.188.823.011 1.277-.491a13.389 13.389 0 0 0-.017 2.14c.076.906.27 1.668.643 2.232.372.563.956.911 1.667.911.397 0 .727-.114 1.024-.264.298-.149.571-.33.91-.5.68-.34 1.634-.666 3.53-.604 1.903.062 2.872.39 3.559.704.687.314 1.15.664 1.925.664.767 0 1.395-.336 1.807-.9.412-.563.631-1.33.72-2.24.06-.623.055-1.32 0-2.066.454.45 1.117.604 1.213.424.29-.53-.816-1.314-1.013-1.937-.198-.624 1.642-2.366 1.549-3.236-.08-.748-2.707-2.568-3.748-3.586C16.428 6.374 14.308 2.394 12.13.215zm.175 6.038a2.95 2.95 0 0 1 2.943 2.942 2.95 2.95 0 0 1-2.943 2.943A2.95 2.95 0 0 1 9.148 8.98a2.95 2.95 0 0 1 2.942-2.942zM8.685 7.983a3.515 3.515 0 0 0-.145.997c0 1.951 1.6 3.55 3.55 3.55 1.95 0 3.55-1.598 3.55-3.55 0-.329-.046-.648-.132-.951.334.095.64.208.915.336a42.699 42.699 0 0 1 2.042 5.829c.678 2.545 1.01 4.92.846 6.607-.082.844-.29 1.51-.606 1.94-.315.431-.713.651-1.315.651-.593 0-.932-.27-1.673-.61-.741-.338-1.825-.694-3.792-.758-1.974-.064-3.073.293-3.821.669-.375.188-.659.373-.911.5s-.466.2-.752.2c-.53 0-.876-.209-1.16-.64-.285-.43-.474-1.101-.545-1.948-.141-1.693.176-4.069.823-6.614a43.155 43.155 0 0 1 1.934-5.783c.348-.167.749-.31 1.192-.425zm-3.382 4.362a.216.216 0 0 1 .13.031c-.166.56-.323 1.116-.463 1.665a33.849 33.849 0 0 0-.547 2.555 3.9 3.9 0 0 0-.2-.39c-.58-1.012-.914-1.642-1.16-2.08.315-.24 1.679-1.755 2.24-1.781zm13.394.01c.562.027 1.926 1.543 2.24 1.783-.246.438-.58 1.068-1.16 2.08a4.428 4.428 0 0 0-.163.309 32.354 32.354 0 0 0-.562-2.49 40.579 40.579 0 0 0-.482-1.652.216.216 0 0 1 .127-.03z","JavaScript":"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z","TypeScript":"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z","Python":"M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088","C++":"M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z","HTML":"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z","CSS":"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63","Svelte":"M10.354 21.125a4.44 4.44 0 0 1-4.765-1.767 4.109 4.109 0 0 1-.703-3.107 3.898 3.898 0 0 1 .134-.522l.105-.321.287.21a7.21 7.21 0 0 0 2.186 1.092l.208.063-.02.208a1.253 1.253 0 0 0 .226.83 1.337 1.337 0 0 0 1.435.533 1.231 1.231 0 0 0 .343-.15l5.59-3.562a1.164 1.164 0 0 0 .524-.778 1.242 1.242 0 0 0-.211-.937 1.338 1.338 0 0 0-1.435-.533 1.23 1.23 0 0 0-.343.15l-2.133 1.36a4.078 4.078 0 0 1-1.135.499 4.44 4.44 0 0 1-4.765-1.766 4.108 4.108 0 0 1-.702-3.108 3.855 3.855 0 0 1 1.742-2.582l5.589-3.563a4.072 4.072 0 0 1 1.135-.499 4.44 4.44 0 0 1 4.765 1.767 4.109 4.109 0 0 1 .703 3.107 3.943 3.943 0 0 1-.134.522l-.105.321-.286-.21a7.204 7.204 0 0 0-2.187-1.093l-.208-.063.02-.207a1.255 1.255 0 0 0-.226-.831 1.337 1.337 0 0 0-1.435-.532 1.231 1.231 0 0 0-.343.15L8.62 9.368a1.162 1.162 0 0 0-.524.778 1.24 1.24 0 0 0 .211.937 1.338 1.338 0 0 0 1.435.533 1.235 1.235 0 0 0 .344-.151l2.132-1.36a4.067 4.067 0 0 1 1.135-.498 4.44 4.44 0 0 1 4.765 1.766 4.108 4.108 0 0 1 .702 3.108 3.857 3.857 0 0 1-1.742 2.583l-5.589 3.562a4.072 4.072 0 0 1-1.135.499m10.358-17.95C18.484-.015 14.082-.96 10.9 1.068L5.31 4.63a6.412 6.412 0 0 0-2.896 4.295 6.753 6.753 0 0 0 .666 4.336 6.43 6.43 0 0 0-.96 2.396 6.833 6.833 0 0 0 1.168 5.167c2.229 3.19 6.63 4.135 9.812 2.108l5.59-3.562a6.41 6.41 0 0 0 2.896-4.295 6.756 6.756 0 0 0-.665-4.336 6.429 6.429 0 0 0 .958-2.396 6.831 6.831 0 0 0-1.167-5.168Z","SQL":"M12 2c5 0 9 1.3 9 3s-4 3-9 3-9-1.3-9-3 4-3 9-3zM3 8c2 1.5 5.500 2 9 2s7-.500 9-2v4c0 1.700-4 3-9 3s-9-1.300-9-3zM3 15c2 1.500 5.500 2 9 2s7-.500 9-2v4c0 1.700-4 3-9 3s-9-1.300-9-3z"};
const languages = ['fr', 'en', 'tr', 'de'];
const skills = ['Java', 'JavaScript', 'TypeScript', 'Python', 'C++', 'C#', 'HTML', 'CSS', 'Svelte', 'SQL'];
const projects = [
  { name: 'Bloodline AntiCheat', fr: 'Plugin Minecraft orienté vers la détection et la prévention de la triche.', en: 'Minecraft plugin focused on detecting and preventing cheating.', uses: ['Java', 'JavaScript', 'TypeScript'] },
  { name: 'Echo-Rouge', fr: 'Projet autour de l’hébergement et du développement.', en: 'A project about hosting and development.', uses: [] },
  { name: 'SkullSMP', fr: 'Un ancien projet Minecraft.', en: 'An old Minecraft project.', uses: [] },
  { name: 'Bot Discord Python', fr: 'Un bot Discord développé en Python.', en: 'A Discord bot built in Python.', uses: ['Python'] },
  { name: 'Bot Discord JavaScript', fr: 'Un bot Discord développé en JavaScript.', en: 'A Discord bot built in JavaScript.', uses: ['JavaScript'] }
];
let language = 'fr';
let filter = null;
let hasChosen = false;

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
const $ = (selector) => document.querySelector(selector);

function t(fr, en) {
  if (language === 'fr') return fr;
  if (language === 'en') return en;
  return translations[en]?.[language === 'tr' ? 0 : 1] ?? en;
}

function makeButton(label, isPressed, onClick) {
  const button = document.createElement('button');
  button.textContent = label;
  button.setAttribute('aria-pressed', isPressed);
  button.addEventListener('click', onClick);
  return button;
}

function renderProjects() {
  $('#filters').replaceChildren(...[null, ...skills.slice(0, 6)].map((name) =>
    makeButton(name ?? t('Tout', 'All'), filter === name, () => { filter = name; renderProjects(); })));
  const visible = projects.filter((project) => !filter || project.uses.includes(filter));
  $('#project-list').innerHTML = visible.map((project) =>
    `<article><h3>${project.name}</h3><p>${t(project.fr, project.en)}</p><small>${t('GitHub bientôt', 'GitHub soon')}</small></article>`
  ).join('') || `<p>${t('Aucun projet indiqué pour ce langage.', 'No project listed for this language.')}</p>`;
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll('[data-en]').forEach((element) => {
    element.dataset.fr ??= element.textContent;
    element.textContent = t(element.dataset.fr, element.dataset.en);
  });
  $('#languages').replaceChildren(...languages.map((code) =>
    makeButton('/' + code, code === language, () => choose(code))));
  renderProjects();
}

function choose(code) {
  hasChosen = true;
  setLanguage(code);
  if (location.protocol.startsWith('http')) history.replaceState(null, '', '/' + code + location.hash);
  if (read('consent') === 'yes') {
    try { localStorage.setItem('language', code); } catch {}
  }
}

async function detectLanguage() {
  const fromAddress = location.pathname.split('/').find((part) => languages.includes(part));
  const saved = read('consent') === 'yes' ? read('language') : null;
  if (fromAddress) return setLanguage(fromAddress);
  if (languages.includes(saved)) return setLanguage(saved);
  const prefix = navigator.language.slice(0, 2);
  setLanguage(languages.includes(prefix) ? prefix : 'en');
  // Aucune adresse IP n’est envoyée sans accord.
  if (read('consent') !== 'yes') return;
  try {
    const response = await fetch('https://api.country.is/', { signal: AbortSignal.timeout(3000) });
    if (!response.ok) return;
    const { country } = await response.json();
    const mixed = ['BE', 'CH', 'CA', 'LU', 'MA', 'DZ', 'TN', 'CM', 'HT'];
    if (!country || mixed.includes(country) || hasChosen) return;
    const byCountry = { FR: 'fr', MC: 'fr', SN: 'fr', CI: 'fr', TR: 'tr', DE: 'de', AT: 'de' };
    setLanguage(byCountry[country] ?? 'en');
  } catch {}
}

$('#skills').innerHTML = skills.map((name) =>
  `<li>${icons[name] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>` : `<b aria-hidden="true">${name}</b>`}${name}</li>`).join('');
$('#year').textContent = new Date().getFullYear();
$('#menu-button').addEventListener('click', () => {
  $('#menu-button').setAttribute('aria-expanded', $('#menu').classList.toggle('open'));
});
$('#menu').addEventListener('click', () => {
  $('#menu').classList.remove('open');
  $('#menu-button').setAttribute('aria-expanded', false);
});
function answerConsent(answer) {
  try {
    localStorage.setItem('consent', answer);
    if (answer === 'no') localStorage.removeItem('language');
    if (answer === 'yes' && hasChosen) localStorage.setItem('language', language);
  } catch {}
  $('#consent').hidden = true;
  if (answer === 'yes' && !hasChosen) detectLanguage();
}

$('#consent').hidden = read('consent') !== null;
$('#accept').addEventListener('click', () => answerConsent('yes'));
$('#refuse').addEventListener('click', () => answerConsent('no'));
detectLanguage();