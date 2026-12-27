# Sudan Dhungana — Portfolio

A hand-built personal portfolio for **Sudan Dhungana** (`Sudan-Dhungana`): an operator's ledger for useful software. Pure static **HTML, CSS and vanilla JavaScript** — no framework, no bundler, no build step and no runtime dependencies.

---

## Structure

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
---

## Credits
- **Typefaces** — Bricolage Grotesque, Instrument Serif, Geist Mono and Mr Dafoe, all under the SIL Open Font License 1.1.
- **Content & screenshots** — My own projects, screenshots and portrait.
- **Build** — Simple-written HTML, CSS and JavaScript.

---
