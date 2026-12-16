// Contenu HTML initial de chaque page, écrit dans <app-root> au build : les moteurs lisent le vrai
// texte sans exécuter le JavaScript. Angular le remplace au démarrage par le même contenu, interactif.
// Les textes viennent des messages de l'application : aucune copie à tenir à jour.
import { fr } from '../apps/web/src/app/messages/fr.ts';
import { PAGES_FR } from '../apps/web/src/app/pages-fr.ts';
import { esc } from './seo.mjs';

const paragraphs = (list) => list.map((p) => `<p>${esc(p)}</p>`).join('');

function guide() {
  const g = fr.guide;
  return (
    `<p class="note">${esc(fr.direction.polarNote)}</p><h2>${esc(g.title)}</h2><ol class="steps">` +
    `<li>${esc(g.s1Before)} <a href="${esc(g.s1Href)}" target="_blank" rel="noopener noreferrer">${esc(g.s1Link)}</a> ${esc(g.s1After)}</li>` +
    `<li>${esc(g.s2Before)} <strong>${esc(g.s2Strong)}</strong>.</li>` +
    `<li>${esc(g.s3Before)} <strong>${esc(g.s3Strong)}</strong>.</li>` +
    `<li>${esc(g.s4Before)} <code>.zip</code> ${esc(g.s4After)}</li></ol>` +
    `<p class="note">${esc(g.noteBefore)} <strong>${esc(g.noteStrong)}</strong>${esc(g.noteAfter)}</p>`
  );
}

function faq() {
  const items = PAGES_FR.faq.items
    .map(
      ({ q, a }) =>
        `<details class="j6n-accordion__item"><summary class="j6n-accordion__trigger">${esc(q)}</summary><div class="j6n-accordion__panel">${paragraphs(a)}</div></details>`,
    )
    .join('');
  return `<h2>${esc(PAGES_FR.faq.title)}</h2><div class="j6n-accordion">${items}</div>`;
}

function sections({ title, sections: list }) {
  return `<h2>${esc(title)}</h2>${list.map((s) => `<h3>${esc(s.h)}</h3>${paragraphs(s.p)}`).join('')}`;
}

const BODIES = {
  '/': guide,
  '/faq': faq,
  '/privacy': () => sections(PAGES_FR.privacy),
  '/legal': () => sections(PAGES_FR.legal),
};

/** En-tête, contenu et pied de page de la route, avec les classes de l'application. */
export function staticContent(route) {
  const nav = fr.pagesNav;
  return (
    `<header class="header"><div class="header-top"><img class="logo" src="icons/logo-256.png" width="64" height="64" alt="${esc(fr.logoAlt)}"><h1>${esc(fr.titleFor('Garmin', 'COROS'))}</h1></div><p class="j6n-muted">${esc(fr.tagline)}</p></header>` +
    `<main class="j6n-card">${BODIES[route.path]()}</main>` +
    `<footer class="j6n-footer j6n-mt-6 j6n-py-5 app-footer"><nav class="footer-nav" aria-label="${esc(nav.label)}"><a href="/">${esc(nav.backToTool)}</a> <a href="/faq">${esc(nav.faq)}</a> <a href="/privacy">${esc(nav.privacy)}</a> <a href="/legal">${esc(nav.legal)}</a></nav><p>${esc(fr.footer)}</p></footer>`
  );
}
