import { THEMES } from './data.js';
import { $, $$ } from './utils.js';
import { applyTheme, getTheme } from './theme.js';

const INK_KEYS = ['bg', 'surface', 'accent', 'text'];

function buildCard(theme) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'theme-card';
  card.dataset.themeId = theme.id;
  card.dataset.collection = theme.collection;
  card.setAttribute('aria-pressed', 'false');

  const swatch = document.createElement('span');
  swatch.className = 'theme-card__swatch';
  swatch.setAttribute('aria-hidden', 'true');
  theme.colors.forEach((hex, index) => {
    const ink = document.createElement('i');
    ink.style.setProperty(`--t-${INK_KEYS[index]}`, hex);
    swatch.appendChild(ink);
  });

  const info = document.createElement('span');
  info.className = 'theme-card__info';

  const num = document.createElement('span');
  num.className = 'theme-card__num';
  num.textContent = theme.num;

  const name = document.createElement('span');
  name.className = 'theme-card__name';
  name.textContent = theme.name;

  const note = document.createElement('span');
  note.className = 'theme-card__note';
  note.textContent = theme.note;

  info.append(num, name, note);

  const meta = document.createElement('span');
  meta.className = 'theme-card__meta';

  const mood = document.createElement('span');
  mood.className = 'theme-card__mood';
  mood.textContent = theme.mood;

  const mark = document.createElement('span');
  mark.className = 'theme-card__mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"/></svg>';

  meta.append(mood, mark);
  card.append(swatch, info, meta);
  return card;
}

function centerOf(element) {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export function initPalette() {
  const dialog = $('#palette-dialog');
  const grid = $('#palette-grid');
  const trigger = $('#palette-trigger');
  const shuffleButton = $('#palette-shuffle');
  const openers = $$('[data-open-palette]');
  if (!dialog || !grid) return { open: () => {}, shuffle: () => {} };

  const filterButtons = $$('[data-filter]', dialog);
  const cards = new Map();

  const fragment = document.createDocumentFragment();
  for (const theme of THEMES) {
    const card = buildCard(theme);
    cards.set(theme.id, card);
    fragment.appendChild(card);
  }
  grid.appendChild(fragment);

  let filter = 'all';

  function syncPressed(selectedId = getTheme().id) {
    for (const [id, card] of cards) {
      card.setAttribute('aria-pressed', String(id === selectedId));
    }
  }

  function setFilter(next) {
    filter = next;
    for (const button of filterButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === next));
    }
    for (const [id, card] of cards) {
      const theme = THEMES.find((item) => item.id === id);
      card.hidden = next !== 'all' && theme?.collection !== next;
    }
  }

  function scrollCardIntoView(id) {
    const card = cards.get(id);
    if (card && !card.hidden) {
      card.scrollIntoView({ block: 'nearest' });
    }
  }

  function open() {
    syncPressed();
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    trigger?.setAttribute('aria-expanded', 'true');
    const currentId = getTheme().id;
    const current = cards.get(currentId);
    if (current?.hidden) setFilter('all');
    window.requestAnimationFrame(() => scrollCardIntoView(currentId));
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  function shuffle(originElement = shuffleButton) {
    const currentId = getTheme().id;
    const pool = THEMES.filter((theme) => theme.id !== currentId);
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (!next) return;
    if (filter !== 'all' && next.collection !== filter) setFilter('all');
    const origin = originElement ? centerOf(originElement) : null;
    syncPressed(next.id);
    scrollCardIntoView(next.id);
    void applyTheme(next.id, { origin }).then(() => syncPressed(next.id));
  }

  grid.addEventListener('click', (event) => {
    const card = event.target.closest('.theme-card');
    if (!card) return;
    const id = card.dataset.themeId;
    const origin = event.detail === 0 ? centerOf(card) : { x: event.clientX, y: event.clientY };
    syncPressed(id);
    void applyTheme(id, { origin }).then(() => syncPressed(id));
  });

  for (const button of filterButtons) {
    button.addEventListener('click', () => setFilter(button.dataset.filter || 'all'));
  }

  shuffleButton?.addEventListener('click', () => shuffle());

  trigger?.addEventListener('click', open);
  for (const opener of openers) {
    opener.addEventListener('click', open);
  }

  dialog.addEventListener('close', () => {
    trigger?.setAttribute('aria-expanded', 'false');
  });

  dialog.addEventListener('cancel', () => {
    trigger?.setAttribute('aria-expanded', 'false');
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  for (const button of $$('[data-close-dialog]', dialog)) {
    button.addEventListener('click', close);
  }

  syncPressed();

  return {
    open: () => open(trigger),
    shuffle: () => shuffle(),
  };
}
