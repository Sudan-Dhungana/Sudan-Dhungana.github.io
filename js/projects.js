import { PROJECTS } from './data.js';
import { $, $$, escapeHtml } from './utils.js';

const ART = {
  news: `
    <div class="art-news">
      <div class="art-news__top"><b>NewsApp</b><span>Briefing</span></div>
      <div class="art-news__tabs"><span>World</span><span>Tech</span><span>Sport</span></div>
      <div class="art-news__hero"></div>
      <p class="art-news__headline">Headlines by <em>country</em>, in one place.</p>
      <div class="art-news__skeleton"><i></i><i></i><i></i></div>
    </div>`,
  python: `
    <div class="art-term">
      <div class="art-term__bar"><i></i><i></i><i></i></div>
      <div class="art-term__body">
        <span class="art-term__dim">$ python programs.py</span>
        <span class="art-term__quote">“Simplicity is prerequisite for reliability.”</span>
        <span class="art-term__dim">20:45 · press [B] binary · [H] hex</span>
        <span class="art-term__out">255 → 11111111</span>
      </div>
    </div>`,
  notes: `
    <div class="art-notes">
      <div class="art-note">Pick up milk on the way home</div>
      <div class="art-note">Read the Firebase docs tonight</div>
      <div class="art-note">Ship the notes app</div>
    </div>`,
  auth: `
    <div class="art-auth">
      <span class="art-auth__title">Create account</span>
      <span class="art-auth__field"><i></i><i></i><i></i><i></i><i></i></span>
      <span class="art-auth__field art-auth__field--focus"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <span class="art-auth__btn">Register</span>
      <span class="art-auth__status">200 OK · dashboard ready</span>
    </div>`,
  crud: `
    <div class="art-crud">
      <span class="art-crud__cell art-crud__cell--hot"><b>C</b><span>Create</span></span>
      <span class="art-crud__cell"><b>R</b><span>Read</span></span>
      <span class="art-crud__cell"><b>U</b><span>Update</span></span>
      <span class="art-crud__cell"><b>D</b><span>Delete</span></span>
      <span class="art-crud__file">notes.db · SQLite</span>
    </div>`,
  counter: `
    <div class="art-counter">
      <span class="art-counter__label">Counter</span>
      <span class="art-counter__num">07</span>
      <div class="art-counter__controls"><span>−</span><span>+</span></div>
    </div>`,
  gallery: `
    <div class="art-gallery">
      <div class="art-gallery__main">
        <span class="art-gallery__sun"></span>
        <span class="art-gallery__hill art-gallery__hill--back"></span>
        <span class="art-gallery__hill art-gallery__hill--front"></span>
        <span class="art-gallery__mode">Dark Mode</span>
      </div>
      <div class="art-gallery__thumbs"><i></i><i></i><i></i><i></i><i></i></div>
    </div>`,
};

function artMarkup(project) {
  if (project.art === 'image' && project.image) {
    return `<div class="p-art p-art--image"><img src="${escapeHtml(project.image)}" alt="" decoding="async"></div>`;
  }
  return `<div class="p-art">${ART[project.art] || ''}</div>`;
}

export function initProjects() {
  const dialog = $('#project-dialog');
  if (!dialog) return { open: () => {} };

  const els = {
    art: $('#project-art'),
    meta: $('#project-meta'),
    title: $('#project-title'),
    desc: $('#project-desc'),
    points: $('#project-points'),
    stack: $('#project-stack'),
    link: $('#project-link'),
    linkLabel: $('#project-link-label'),
    scroller: $('.project-dialog__grid', dialog),
    close: $('.project-dialog__close', dialog),
  };

  let returnFocus = null;

  function fill(key) {
    const project = PROJECTS[key];
    if (!project) return false;

    els.meta.textContent = project.meta;
    els.title.textContent = project.title;
    els.desc.textContent = project.desc;

    els.points.replaceChildren(
      ...project.points.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      })
    );

    els.stack.textContent = project.stack.join(' · ');
    els.link.href = project.link;
    els.linkLabel.textContent = project.linkLabel;
    els.art.innerHTML = artMarkup(project);
    return true;
  }

  function open(key, opener = null) {
    if (!fill(key)) return;
    returnFocus = opener || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    if (els.scroller) els.scroller.scrollTop = 0;
    els.close?.focus({ preventScroll: true });
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  for (const row of $$('.ledger__row')) {
    row.addEventListener('click', () => open(row.dataset.project, row));
  }

  for (const button of $$('[data-close-dialog]', dialog)) {
    button.addEventListener('click', close);
  }

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener('close', () => {
    if (returnFocus && document.contains(returnFocus)) {
      returnFocus.focus({ preventScroll: true });
    }
    returnFocus = null;
  });

  return { open, close };
}
