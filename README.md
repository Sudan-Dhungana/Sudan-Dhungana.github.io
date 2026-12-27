# Sudan Dhungana — Portfolio

A hand-built personal portfolio for **Sudan Dhungana** (`Sudan-Dhungana`): an operator's ledger for useful software. Pure static **HTML, CSS and vanilla JavaScript** — no framework, no bundler, no build step and no runtime dependencies.

---

## Run it locally

ES modules are used for the interactive layer, so serve the folder over HTTP rather than opening `index.html` directly from disk:

```bash
python -m http.server 4173
# then open http://localhost:4173
```

Any static server works (`npx serve`, `php -S localhost:4173`, nginx, etc.). To publish, upload the whole folder as-is to GitHub Pages, Netlify, Cloudflare Pages, or any static host.

> **Before pointing a custom domain at it:** replace the relative `og:image` / `twitter:image` paths (and add `og:url`) in `index.html` with absolute URLs, otherwise social scrapers cannot resolve the preview image.

---

## What's inside

- **Editorial-technical art direction** — numbered sections, ledger rules, mono margin notes and an asymmetric specimen-plate hero with the real portrait in its natural colour (no filters, duotone or overlays).
- **Signature identity** — a script *Sudan Dhungana* wordmark and matching script **SD** monogram (Mr Dafoe) shared by the header, `favicon.svg`, `apple-touch-icon.png` and `og-cover.jpg`.
- **19 switchable palettes** in an "Ink library" drawer (11 core + 8 seasonal), with `All / Core / Seasonal` filters and a shuffle button. The choice is saved in `localStorage` (`sd-palette`) and applied before first paint so there is no flash.
- **Radial View Transition** when switching themes (falls back to an instant swap when unsupported or when reduced motion is requested).
- **Command menu** — `Ctrl + K` (`⌘ K` on Apple platforms). A keyboard-first launcher for sections, all ten projects, palette actions and external links, with a proper ARIA combobox/listbox.
- **Case studies** — NotificationReader and Win Commands Efficient GUI, with real screenshots, release links and (for NotificationReader) a working **voice sample** built on the browser's `speechSynthesis` API. The control is removed if the browser has no voices.
- **Archive ledger** — eight earlier builds, each opening native `<dialog>` field notes. Screenshot-backed projects show their real cover; the rest use small decorative CSS illustrations.
- **Experience timeline** — 2026 → 2021, logging only original builds that can be verified from public repos/releases.
- **Toolkit manifest** — three balanced columns of honestly labelled tools, including React, Next.js, TypeScript, Node.js and Tailwind CSS alongside the C#/WinUI and Android stacks; no skill bars or invented percentages.
- **Live details** — Nepal clock (`Asia/Kathmandu`, UTC+05:45), copy-email with toast feedback, scroll progress and scrollspy.
- **Accessible by default** — semantic landmarks, skip link, visible focus rings, focus restoration when dialogs close, `prefers-reduced-motion` support, and checked WCAG AA contrast across every theme. The page content stays fully readable if JavaScript or the modules fail to load.

---

## Project structure

```
.
├── index.html                 # The whole page, content, dialogs and inline icon sprite
├── favicon.svg
├── README.md
├── assets/
│   ├── fonts/                 # Five self-hosted woff2 files + licence notes
│   └── images/                # Optimised WebP screenshots/portrait, OG image, touch icon
├── css/
│   ├── tokens.css             # Layer order, @font-face, typed props, layout + derived colour tokens
│   ├── themes.css             # 19 [data-theme] palettes
│   ├── base.css               # Reset, document defaults, focus, skip link, .sr-only, icon sizing
│   ├── layout.css             # Header, navigation, triggers, section shell, footer
│   ├── components.css         # Buttons, screenshot plates, TTS strip, ledger, dialogs, CSS art, toast
│   ├── sections.css           # Hero, About, Work cases and archive header
│   ├── experience.css         # Timeline
│   ├── toolkit.css            # Manifest columns
│   ├── contact.css            # Accent contact panel
│   ├── motion.css             # Scroll progress, entrance, reveals, View Transition rules
│   └── utilities.css          # Print styles
└── js/
    ├── main.js                # Boots each module
    ├── data.js                # Site links, theme metadata, project content
    ├── theme.js               # Apply/persist themes, View Transition wipe
    ├── palette.js             # Ink library drawer
    ├── projects.js            # Field-notes dialog + CSS illustration templates
    ├── command.js             # Ctrl/Cmd+K command menu
    ├── motion.js              # Reveals, scrollspy, hero pointer spotlight
    ├── extras.js              # Clock, shortcut labels, copy-email, TTS sample
    └── utils.js               # Tiny shared helpers
```

### How the CSS is organised

Every stylesheet contributes to the same cascade layer order, declared once in `css/tokens.css`:

```
@layer reset, tokens, themes, base, layout, components, sections, motion, utilities;
```

- `tokens.css` defines the four palette inks as raw custom properties plus derived tokens built with `color-mix(in oklab, …)` (`--ink-2`, `--ink-3`, `--line`, `--surface-soft`, `--accent-soft`, …).
- `themes.css` only overrides raw colours per `[data-theme]`: `--bg`, `--surface`, `--accent`, `--text`, plus two accessible companions — `--accent-ink` (accent used as text on backgrounds) and `--on-accent` (text placed on top of `--accent`).
- Native modern CSS is used throughout: custom properties, `color-mix()`, `:has()`, `@starting-style`, `allow-discrete`, `@property`, `text-wrap: balance`, `clamp()`, container-free fluid grids, View Transitions and an optional scroll-driven progress bar (`animation-timeline: scroll()`).

### How the JS is organised

`js/main.js` imports the modules; each one owns one concern and degrades on its own. Content is kept out of the logic wherever possible:

- Section text, cases, timeline and toolkit live directly in `index.html`.
- Archive rows in `index.html` carry `data-project="<key>"`; the matching dialog content lives in `PROJECTS` in `js/data.js`.
- Palette cards are generated from `THEMES` in `js/data.js`.

---

## Editing guide

### Add or edit a build

1. Add / update its entry in `PROJECTS` in `js/data.js` (`meta`, `title`, `desc`, `points`, `stack`, `link`, `linkLabel`, `art`, optional `image`).
2. For an archive build, add a `.ledger__row` button in `index.html` with the same `data-project` key. For a featured case, edit the markup directly in `index.html`.
3. Art keys: `image` (uses `project.image`), `news`, `python`, `notes`, `auth`, `crud`, `counter`, `gallery` (decorative CSS illustrations defined in `css/components.css` and rendered by `js/projects.js`).

### Add or edit a palette

A theme has four inks — **background, surface, accent, text** — taken from the supplied palette series. Each one needs three places kept in sync:

1. `THEMES` in `js/data.js` (id, number, name, note, mood, collection, colours).
2. `[data-theme="<id>"]` in `css/themes.css` with `--bg`, `--surface`, `--accent`, `--text`, `--accent-ink`, `--on-accent` and `color-scheme`.
3. The pre-paint `ids` and `bg` lookup in the inline script in `index.html` (prevents a flash of the wrong theme).

Contrast targets used for every theme: body/secondary text ≥ 4.5:1 on `--bg` and its surfaces, `--accent-ink` ≥ 4.5:1 on `--bg`, `--surface-soft` and `--accent-soft`, and `--on-accent` ≥ 4.5:1 on `--accent`. The seasonal themes use deepened `--accent-ink` values so accent text still passes on their saturated pastel surfaces.

### Fonts and images

- Fonts are latin subsets of **Bricolage Grotesque**, **Instrument Serif** (roman + italic), **Geist Mono** and **Mr Dafoe** (the signature wordmark and monogram), self-hosted with `font-display: swap`. See `assets/fonts/README.md` for sources and licences.
- Images live in `assets/images/`: `portrait.webp`, `notification-reader-{listening,voice,profile}.webp`, `win-commands{,-search}.webp`, `fire-escape-cover.webp`, `og-cover.jpg` (1200×630) and `apple-touch-icon.png` (180×180).
- No third-party requests are made at runtime.

---

## Keyboard & interaction notes

| Where | Keys / behaviour |
| --- | --- |
| Anywhere | `Ctrl + K` / `⌘ K` toggles the command menu |
| Command menu | Type to filter; `↑` `↓` move, `Home` / `End` jump, `Enter` run, first `Esc` clears the query, second `Esc` closes |
| Dialogs | Native `<dialog>`: `Esc` or backdrop click closes; focus returns to the opener |
| Header | `Jump to…` becomes `Menu` on smaller screens and opens the same command menu |
| Palette drawer | Cards are toggle buttons (`aria-pressed`); filters are a pressed-button group |

---

## Browser support

Built for current evergreen browsers (Chrome / Edge, Firefox, Safari). Progressive enhancements that are not required for the page to work:

- **View Transitions** — without them, theme switching is instant.
- **CSS scroll-driven animations** — without them, the top progress bar simply isn't drawn.
- **`speechSynthesis`** — without it, the sample voice control is removed.
- **`color-mix()` / `:has()` / `@starting-style`** — present in all current evergreen browsers; no legacy fallback is shipped.

Reduced-motion users get the same content with animations and smooth scrolling disabled.

---

## Credits

- **Palette studies 01–19** — series by `@tamina_queen_s` (credited on the page and in the palette drawer).
- **Typefaces** — Bricolage Grotesque, Instrument Serif, Geist Mono and Mr Dafoe, all under the SIL Open Font License 1.1 (details in `assets/fonts/README.md`).
- **Content & screenshots** — Sudan Dhungana's own projects, screenshots and portrait.
- **Build** — hand-written HTML, CSS and JavaScript. No generators, frameworks or trackers.

---

## Before going live — quick checklist

- [ ] Set absolute `og:image` / `og:url` values once the final domain is known.
- [ ] Confirm the email address (`kathmandusudan@gmail.com`) receives mail.
- [ ] Confirm the LinkedIn URL and itch.io profile link are the ones you want public.
- [ ] Re-check the release links/versions in `js/data.js` and `index.html` when a new release ships.
- [ ] If you add or change a palette, keep the three theme locations in sync and re-check contrast.
- [ ] If you edit toolkit entries, keep the three columns roughly balanced (currently 9 / 10 / 10) so the manifest grid stays even.
