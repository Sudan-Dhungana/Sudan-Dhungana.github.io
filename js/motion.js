import { $, $$, prefersReducedMotion } from './utils.js';

function initReveals() {
  const reveals = $$('[data-reveal]');
  if (!reveals.length) return;

  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    reveals.forEach((item) => item.classList.add('is-in'));
    return;
  }

  const counters = new Map();
  for (const item of reveals) {
    const parent = item.parentElement;
    const index = counters.get(parent) || 0;
    item.style.setProperty('--reveal-index', String(Math.min(index, 4)));
    counters.set(parent, index + 1);
  }

  document.documentElement.classList.add('reveal-ready');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
  );

  reveals.forEach((item) => observer.observe(item));
}

function initScrollspy() {
  const links = $$('[data-nav-link]');
  if (!links.length || !('IntersectionObserver' in window)) return;

  const linkFor = new Map();
  const targets = [];
  for (const link of links) {
    const id = link.getAttribute('href')?.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (section) {
      linkFor.set(section, link);
      targets.push(section);
    }
  }
  if (!targets.length) return;

  let active = null;
  const setActive = (section) => {
    if (active === section) return;
    active = section;
    for (const [target, link] of linkFor) {
      const on = target === section;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target);
      }
    },
    { rootMargin: '-38% 0px -58% 0px', threshold: 0 }
  );

  targets.forEach((section) => observer.observe(section));

  const hero = $('#top');
  if (hero) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          active = null;
          for (const link of links) {
            link.classList.remove('is-active');
            link.removeAttribute('aria-current');
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    heroObserver.observe(hero);
  }
}

function initPointerGlow() {
  const hero = $('.hero');
  if (!hero) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer || prefersReducedMotion()) return;

  let frame = 0;
  let nextX = 62;
  let nextY = 22;

  const paint = () => {
    frame = 0;
    hero.style.setProperty('--pointer-x', `${nextX}%`);
    hero.style.setProperty('--pointer-y', `${nextY}%`);
  };

  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    nextX = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    nextY = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    if (!frame) frame = window.requestAnimationFrame(paint);
  });

  hero.addEventListener('pointerleave', () => {
    nextX = 62;
    nextY = 22;
    if (!frame) frame = window.requestAnimationFrame(paint);
  });
}

export function initMotion() {
  initReveals();
  initScrollspy();
  initPointerGlow();
}
