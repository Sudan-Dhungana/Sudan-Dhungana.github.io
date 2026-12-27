import { SITE } from './data.js';
import { copyText, toast } from './utils.js';
import { syncThemeColor } from './theme.js';
import { initPalette } from './palette.js';
import { initProjects } from './projects.js';
import { initCommand } from './command.js';
import { initMotion } from './motion.js';
import { initClock, initCopyEmail, initShortcutLabels, initTts } from './extras.js';

function boot() {
  syncThemeColor();
  initShortcutLabels();

  const projects = initProjects();
  const palette = initPalette();

  const copyEmail = async () => {
    const ok = await copyText(SITE.email);
    toast(ok ? `Email copied — ${SITE.email}` : `Couldn’t copy automatically — the address is ${SITE.email}`);
  };

  initCommand({
    onProject: (key, opener) => projects.open(key, opener),
    onPalette: () => palette.open(),
    onShuffle: () => palette.shuffle(),
    onCopyEmail: copyEmail,
  });

  initMotion();
  initClock();
  initCopyEmail();
  initTts();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
