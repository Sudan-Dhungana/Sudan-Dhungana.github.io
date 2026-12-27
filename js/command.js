import { PROJECTS, SITE } from './data.js';
import { $, escapeHtml, prefersReducedMotion } from './utils.js';

const GROUP_LABELS = {
  go: 'Jump to',
  projects: 'Projects',
  actions: 'Actions',
  elsewhere: 'Elsewhere',
};

const SECTIONS = [
  { hash: '#about', title: 'About', hint: 'The short version, and how I work' },
  { hash: '#work', title: 'Selected work', hint: 'Two spotlights and eight archive builds' },
  { hash: '#experience', title: 'Experience, logged', hint: 'Timeline, 2021 to 2026' },
  { hash: '#toolkit', title: 'Toolkit', hint: 'Languages, frameworks and extras', keywords: 'react next.js nextjs typescript node nodejs tools stack' },
  { hash: '#contact', title: 'Contact', hint: 'Email and social links' },
];

const ELSEWHERE = [
  { title: 'GitHub', hint: 'github.com/Sudan-Dhungana', icon: 'github', url: SITE.github, keywords: 'code repos repositories source' },
  { title: 'LinkedIn', hint: 'linkedin.com/in/sudan-dhungana', icon: 'linkedin', url: SITE.linkedin, keywords: 'work network profile' },
  { title: 'YouTube', hint: '@DConnectZone · theConnectZone', icon: 'youtube', url: SITE.youtube, keywords: 'video videos channel games blender unreal' },
  { title: 'itch.io', hint: 'Fire Escape From Cockroach', icon: 'gamepad', url: 'https://sudan-dhungana.itch.io/fire-escape-from-cockroach', keywords: 'game itch scratch cockroach fire escape' },
];

function goToSection(hash) {
  const target = document.querySelector(hash);
  if (!target) return;
  if (hash === '#top') {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  } else {
    const heading = target.querySelector('h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }
  if (window.history?.replaceState) window.history.replaceState(null, '', hash);
}

function openExternal(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function initCommand({ onProject, onPalette, onShuffle, onCopyEmail }) {
  const dialog = $('#cmd-dialog');
  const input = $('#cmd-input');
  const results = $('#cmd-results');
  const trigger = $('#cmd-trigger');
  if (!dialog || !input || !results || !trigger) return;

  const items = [];

  for (const section of SECTIONS) {
    items.push({
      group: 'go',
      title: section.title,
      hint: section.hint,
      icon: 'hash',
      haystack: `jump go section ${section.title} ${section.hint} ${section.keywords || ''}`.toLowerCase(),
      run: () => goToSection(section.hash),
    });
  }

  for (const [key, project] of Object.entries(PROJECTS)) {
    items.push({
      group: 'projects',
      title: project.title,
      hint: project.meta,
      icon: 'file',
      haystack: `project ${key} ${project.title} ${project.meta} ${project.stack.join(' ')} ${project.points.join(' ')}`.toLowerCase(),
      run: (opener) => onProject(key, opener),
    });
  }

  items.push(
    {
      group: 'actions',
      title: 'Open palette library',
      hint: '19 ink palettes, saved on this device',
      icon: 'palette',
      haystack: 'action theme colour color ink palette library switch change',
      run: () => onPalette(),
    },
    {
      group: 'actions',
      title: 'Shuffle palette',
      hint: 'Random ink, instant mood change',
      icon: 'shuffle',
      haystack: 'action random theme colour color shuffle surprise',
      run: () => onShuffle(),
    },
    {
      group: 'actions',
      title: 'Copy email address',
      hint: SITE.email,
      icon: 'copy',
      haystack: `action copy email mail address contact ${SITE.email}`,
      run: () => onCopyEmail(),
    },
    {
      group: 'actions',
      title: 'Email Sudan',
      hint: 'Open your mail app',
      icon: 'mail',
      haystack: `action email mail contact message ${SITE.email}`,
      run: () => {
        window.location.href = `mailto:${SITE.email}`;
      },
    }
  );

  for (const link of ELSEWHERE) {
    items.push({
      group: 'elsewhere',
      title: link.title,
      hint: link.hint,
      icon: link.icon,
      haystack: `elsewhere link social ${link.keywords || ''} ${link.title} ${link.hint}`.toLowerCase(),
      run: () => openExternal(link.url),
    });
  }

  const state = { query: '', active: 0 };
  let visible = items.slice();
  let lastTrigger = trigger;

  function paintActive(scroll = true) {
    const options = results.querySelectorAll('.cmd__option');
    let activeEl = null;
    options.forEach((option) => {
      const on = Number(option.dataset.index) === state.active;
      option.setAttribute('aria-selected', String(on));
      if (on) activeEl = option;
    });
    if (activeEl) {
      input.setAttribute('aria-activedescendant', activeEl.id);
      if (scroll) activeEl.scrollIntoView({ block: 'nearest' });
    } else {
      input.setAttribute('aria-activedescendant', '');
    }
  }

  function render() {
    const query = state.query.trim().toLowerCase();
    const tokens = query.split(/\s+/).filter(Boolean);

    if (tokens.length) {
      const titleScore = (item) => {
        const title = item.title.toLowerCase();
        return title === query ? 0 : title.startsWith(query) ? 1 : title.includes(query) ? 2 : 3;
      };
      visible = [];
      for (const group of Object.keys(GROUP_LABELS)) {
        const matches = items.filter(
          (item) => item.group === group && tokens.every((token) => item.haystack.includes(token))
        );
        matches.sort((a, b) => titleScore(a) - titleScore(b));
        visible.push(...matches);
      }
    } else {
      visible = items.slice();
    }

    if (state.active >= visible.length) state.active = 0;

    if (!visible.length) {
      results.innerHTML = `<p class="cmd__empty">No matches for “${escapeHtml(state.query.trim())}”. Try “palette”, “email” or a project name.</p>`;
      input.setAttribute('aria-activedescendant', '');
      return;
    }

    let html = '';
    let lastGroup = null;
    let optionIndex = 0;

    for (const item of visible) {
      if (item.group !== lastGroup) {
        html += `<div class="cmd__group" role="presentation" id="cmd-g-${item.group}">${escapeHtml(GROUP_LABELS[item.group] || item.group)}</div>`;
        lastGroup = item.group;
      }
      const selected = optionIndex === state.active;
      html += `
        <div class="cmd__option" role="option" id="cmd-opt-${optionIndex}" data-index="${optionIndex}" aria-selected="${selected}">
          <span class="cmd__icon" aria-hidden="true"><svg class="icon icon--sm" viewBox="0 0 24 24"><use href="#i-${item.icon}"/></svg></span>
          <span class="cmd__text">
            <span class="cmd__title">${escapeHtml(item.title)}</span>
            <span class="cmd__hint">${escapeHtml(item.hint)}</span>
          </span>
          <span class="cmd__enter" aria-hidden="true">↵</span>
        </div>`;
      optionIndex += 1;
    }

    results.innerHTML = html;
    paintActive(true);
  }

  function move(delta) {
    if (!visible.length) return;
    state.active = (state.active + delta + visible.length) % visible.length;
    paintActive(true);
  }

  function choose(index) {
    const item = visible[index];
    if (!item) return;
    const opener = lastTrigger;
    close();
    window.requestAnimationFrame(() => item.run(opener));
  }

  function open(triggerEl = trigger) {
    lastTrigger = triggerEl && triggerEl !== document.body ? triggerEl : trigger;
    state.query = '';
    state.active = 0;
    input.value = '';
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    trigger.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-expanded', 'true');
    render();
    window.requestAnimationFrame(() => {
      input.focus({ preventScroll: true });
      input.select();
    });
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  trigger.addEventListener('click', () => {
    if (dialog.open) close();
    else open(trigger);
  });

  input.addEventListener('input', () => {
    state.query = input.value;
    state.active = 0;
    render();
  });

  input.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        move(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        move(-1);
        break;
      case 'Home':
        if (!visible.length) break;
        event.preventDefault();
        state.active = 0;
        paintActive(true);
        break;
      case 'End':
        if (!visible.length) break;
        event.preventDefault();
        state.active = visible.length - 1;
        paintActive(true);
        break;
      case 'Enter':
        event.preventDefault();
        choose(state.active);
        break;
      case 'Tab':
        event.preventDefault();
        break;
      case 'Escape':
        if (input.value) {
          event.preventDefault();
          event.stopPropagation();
          input.value = '';
          state.query = '';
          state.active = 0;
          render();
        }
        break;
      default:
        break;
    }
  });

  results.addEventListener('pointermove', (event) => {
    const option = event.target.closest?.('.cmd__option');
    if (!option) return;
    const index = Number(option.dataset.index);
    if (Number.isInteger(index) && index !== state.active) {
      state.active = index;
      paintActive(false);
    }
  });

  results.addEventListener('click', (event) => {
    const option = event.target.closest?.('.cmd__option');
    if (!option) return;
    choose(Number(option.dataset.index));
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-activedescendant', '');
    state.query = '';
    state.active = 0;
    input.value = '';
  });

  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (!(event.ctrlKey || event.metaKey) || event.altKey || key !== 'k') return;

    if (dialog.open) {
      event.preventDefault();
      close();
      return;
    }
    if (document.querySelector('dialog[open]')) return;

    event.preventDefault();
    open(trigger);
  });

  return { open, close };
}
