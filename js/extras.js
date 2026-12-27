import { $, $$, copyText, isApplePlatform, toast } from './utils.js';

export function initClock() {
  const clocks = $$('[data-np-clock]');
  if (!clocks.length) return;

  let formatter = null;
  try {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
  } catch {
    formatter = null;
  }

  const readTime = () => {
    const now = new Date();
    if (formatter) {
      try {
        return { text: formatter.format(now), iso: now.toISOString() };
      } catch {}
    }
    const shifted = new Date(now.getTime() + (5 * 60 + 45) * 60_000);
    return { text: shifted.toISOString().slice(11, 16), iso: now.toISOString() };
  };

  const tick = () => {
    const { text, iso } = readTime();
    for (const clock of clocks) {
      clock.textContent = text;
      clock.setAttribute('datetime', iso);
      clock.setAttribute('aria-label', `${text} Nepal time`);
    }
  };

  tick();
  window.setInterval(tick, 15_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tick();
  });
}

export function initShortcutLabels() {
  const apple = isApplePlatform();
  for (const key of $$('[data-shortcut]')) {
    key.textContent = apple ? '⌘ K' : 'Ctrl K';
  }
  for (const modifier of $$('[data-shortcut-mod]')) {
    modifier.textContent = apple ? '⌘' : 'ctrl';
  }
}

export function initCopyEmail() {
  const buttons = $$('[data-copy-email]');
  if (!buttons.length) return;

  for (const button of buttons) {
    const email = button.dataset.email || '';
    const label = $('[data-copy-label]', button);
    const use = $('use', button);
    const original = label?.textContent || 'Copy email';
    let resetTimer = 0;

    button.addEventListener('click', async () => {
      const ok = await copyText(email);
      window.clearTimeout(resetTimer);

      if (ok) {
        button.classList.add('is-copied');
        button.dataset.state = 'copied';
        if (label) label.textContent = 'Copied to clipboard';
        use?.setAttribute('href', '#i-check');
        toast(`Email copied — ${email}`);
        resetTimer = window.setTimeout(() => {
          button.classList.remove('is-copied');
          delete button.dataset.state;
          if (label) label.textContent = original;
          use?.setAttribute('href', '#i-copy');
        }, 2600);
      } else {
        toast(`Couldn’t copy automatically — the address is ${email}`);
      }
    });
  }
}

const SAMPLE_TEXT = 'Notification from Sudan. The new build is ready to test.';
const RESTING_CAPTION = '“Notification from Sudan. The new build is ready to test.” — spoken with your browser’s system voice.';

export function initTts() {
  const demo = $('[data-tts-demo]');
  if (!demo) return;

  const supported =
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function';

  if (!supported) {
    demo.remove();
    return;
  }

  const button = $('[data-tts-play]', demo);
  const label = $('[data-tts-label]', demo);
  const caption = $('[data-tts-caption]', demo);
  if (!button || !label || !caption) return;

  const synth = window.speechSynthesis;
  let speaking = false;
  let utterance = null;

  const paint = (on) => {
    speaking = on;
    demo.classList.toggle('is-speaking', on);
    button.setAttribute('aria-pressed', String(on));
    label.textContent = on ? 'Stop sample' : 'Hear a sample';
    caption.textContent = on ? 'Speaking aloud with your system voice…' : RESTING_CAPTION;
  };

  button.addEventListener('click', () => {
    if (speaking) {
      synth.cancel();
      paint(false);
      return;
    }

    synth.cancel();
    utterance = new window.SpeechSynthesisUtterance(SAMPLE_TEXT);
    utterance.lang = 'en-US';
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onstart = () => paint(true);
    utterance.onend = () => paint(false);
    utterance.onerror = () => paint(false);

    paint(true);
    synth.speak(utterance);
  });

  window.addEventListener('pagehide', () => {
    if (speaking) synth.cancel();
  });
}
