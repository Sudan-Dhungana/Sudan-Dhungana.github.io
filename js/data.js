export const SITE = {
  name: 'Sudan Dhungana',
  email: 'sudandhungana.tech@gmail.com',
  github: 'https://github.com/Sudan-Dhungana',
  linkedin: 'https://www.linkedin.com/in/sudan-dhungana/',
  youtube: 'https://www.youtube.com/@DConnectZone',
};

export const THEMES = [
  {
    id: 'glacier-slate',
    num: '01',
    name: 'Glacier Slate',
    collection: 'core',
    mood: 'Light',
    note: 'Docs & analytics dashboards',
    colors: ['#F2F6F9', '#E1EAF0', '#1F6F8B', '#142A36'],
  },
  {
    id: 'midnight-pine',
    num: '02',
    name: 'Midnight Pine',
    collection: 'core',
    mood: 'Dark',
    note: 'Developer tools & terminals',
    colors: ['#0E1714', '#172420', '#5FC79A', '#E3EEE8'],
  },
  {
    id: 'monsoon-moss',
    num: '03',
    name: 'Monsoon Moss',
    collection: 'core',
    mood: 'Light',
    note: 'Calm productivity & notes',
    colors: ['#F3F6EE', '#E4EBDA', '#386C2E', '#1C2B1A'],
  },
  {
    id: 'volcanic-basalt',
    num: '04',
    name: 'Volcanic Basalt',
    collection: 'core',
    mood: 'Dark',
    note: 'Monitoring & observability',
    colors: ['#15171A', '#1F2328', '#F0915A', '#E8EAED'],
  },
  {
    id: 'sahara-dune',
    num: '05',
    name: 'Sahara Dune',
    collection: 'core',
    mood: 'Light',
    note: 'Warm editorial & blogs',
    colors: ['#FBF5EC', '#F2E6D3', '#A34A18', '#2E2118'],
  },
  {
    id: 'deep-tide',
    num: '06',
    name: 'Deep Tide',
    collection: 'core',
    mood: 'Dark',
    note: 'Fintech & data-heavy tables',
    colors: ['#0B1622', '#132434', '#4FB3D9', '#E2EDF4'],
  },
  {
    id: 'birch-paper',
    num: '07',
    name: 'Birch Paper',
    collection: 'core',
    mood: 'Light',
    note: 'Reading apps & long-form content',
    colors: ['#FAF8F2', '#EFEADC', '#7A5D0F', '#23211B'],
  },
  {
    id: 'aurora-night',
    num: '08',
    name: 'Aurora Night',
    collection: 'core',
    mood: 'Dark',
    note: 'AI chat & creative tools',
    colors: ['#0D1020', '#171B31', '#A78BFA', '#E8E9F5'],
  },
  {
    id: 'lavender-meadow',
    num: '09',
    name: 'Lavender Meadow',
    collection: 'core',
    mood: 'Light',
    note: 'Wellness & onboarding flows',
    colors: ['#F8F6FC', '#ECE7F6', '#6D4FC2', '#241E33'],
  },
  {
    id: 'fern-hollow',
    num: '10',
    name: 'Fern Hollow',
    collection: 'core',
    mood: 'Dark',
    note: 'Gaming & media dashboards',
    colors: ['#10160F', '#1A2317', '#A9D15E', '#E6EDDF'],
  },
  {
    id: 'coral-lagoon',
    num: '11',
    name: 'Coral Lagoon',
    collection: 'core',
    mood: 'Light',
    note: 'E-commerce & social feeds',
    colors: ['#FDF6F3', '#F6E6E0', '#B23A34', '#2F1D1B'],
  },
  {
    id: 'peony-blush',
    num: '12',
    name: 'Peony Blush',
    collection: 'seasonal',
    mood: 'Spring',
    note: 'May · soft blossom pink',
    colors: ['#FFF9F3', '#F9B0CB', '#C9587E', '#5C1426'],
  },
  {
    id: 'garden-mint',
    num: '13',
    name: 'Garden Mint',
    collection: 'seasonal',
    mood: 'Summer',
    note: 'June · fresh mint green',
    colors: ['#EEFBF3', '#A8E6C1', '#3BAE73', '#0E2F21'],
  },
  {
    id: 'summer-peach',
    num: '14',
    name: 'Summer Peach',
    collection: 'seasonal',
    mood: 'Summer',
    note: 'July · warm peach glow',
    colors: ['#FFF3E8', '#FFC79E', '#F08A4B', '#6A2A10'],
  },
  {
    id: 'sunflower-gold',
    num: '15',
    name: 'Sunflower Gold',
    collection: 'seasonal',
    mood: 'Summer',
    note: 'August · bright sunflower yellow',
    colors: ['#FFF7D6', '#FFD95A', '#E9AA08', '#4F3303'],
  },
  {
    id: 'harvest-grape',
    num: '16',
    name: 'Harvest Grape',
    collection: 'seasonal',
    mood: 'Autumn',
    note: 'September · dusky vineyard purple',
    colors: ['#F3E9F7', '#C6A5D6', '#6E3F8C', '#2A1430'],
  },
  {
    id: 'copper-oak',
    num: '17',
    name: 'Copper Oak',
    collection: 'seasonal',
    mood: 'Autumn',
    note: 'October · burnished autumn copper',
    colors: ['#FFF1E2', '#F5B27A', '#B5541E', '#3E1A06'],
  },
  {
    id: 'misty-wheat',
    num: '18',
    name: 'Misty Wheat',
    collection: 'seasonal',
    mood: 'Autumn',
    note: 'November · soft harvest neutrals',
    colors: ['#F7F1E6', '#E8DCA8', '#C9B158', '#4A3C1A'],
  },
  {
    id: 'twilight-snow',
    num: '19',
    name: 'Twilight Snow',
    collection: 'seasonal',
    mood: 'Winter',
    note: 'December · cool winter blue',
    colors: ['#EEF1FF', '#B7C2F2', '#4B58B8', '#19163F'],
  },
];

export const DEFAULT_THEME = 'midnight-pine';
export const THEME_STORAGE_KEY = 'sd-palette';
export const THEME_MODE = 'random';

export function getRandomThemeId(opts = {}) {
  let pool = THEMES;

  if (opts.collection) {
    const filtered = pool.filter((t) => t.collection === opts.collection);
    if (filtered.length) pool = filtered;
  }

  if (opts.excludeId && pool.length > 1) {
    const withoutCurrent = pool.filter((t) => t.id !== opts.excludeId);
    if (withoutCurrent.length) pool = withoutCurrent;
  }

  const index = Math.floor(Math.random() * pool.length);
  return pool[index]?.id ?? DEFAULT_THEME;
}

export function resolveInitialTheme({ avoidLast = false } = {}) {
  if (THEME_MODE === 'random') {
    let lastId;
    if (avoidLast) {
      try {
        lastId = localStorage.getItem(THEME_STORAGE_KEY) ?? undefined;
      } catch {}
    }

    const nextId = getRandomThemeId({ excludeId: lastId });

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextId);
    } catch {}

    return nextId;
  }

  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {}

  return DEFAULT_THEME;
}

export const PROJECTS = {
  'notification-reader': {
    title: 'NotificationReader',
    meta: 'Desktop app · 2026 · MIT',
    desc: 'A lightweight Windows 10/11 app that catches system notifications as they arrive and reads them aloud. Built with WinUI 3 and the Windows App SDK, it stays out of the way in the tray while keeping you in the loop.',
    points: [
      'Real-time notification capture with native text-to-speech and optional captions',
      'Filters, priority digests, schedules, per-app voices and searchable history',
      'Fluent, tray-first interface — released as v1.0.8 in October 2026',
    ],
    stack: ['WinUI 3', 'C#', 'Windows App SDK', 'Text-to-speech'],
    link: 'https://github.com/Sudan-Dhungana/NotificationReader-WinUIApp',
    linkLabel: 'Open GitHub repo',
    art: 'image',
    image: 'assets/images/notification-reader-profile.webp',
    imageAlt: 'NotificationReader desktop app showing the Profile tab',
  },
  'win-commands': {
    title: 'Win Commands Efficient GUI',
    meta: 'Windows utility · 2025 · GPL-3.0',
    desc: 'Remembering Run commands is a pain. This single-executable launcher puts useful Windows commands in one searchable, categorised window — with plain-English descriptions and one-click runs.',
    points: [
      'Search across categories like System Tools, Networking and Troubleshooting',
      'Clear descriptions for every command, so you know what you are running',
      'Portable 35 MB executable — no installer, released as v3.0.0',
    ],
    stack: ['Windows desktop', 'Search', 'Portable EXE', 'GPL-3.0'],
    link: 'https://github.com/Sudan-Dhungana/Win-Commands-Efficient-GUI',
    linkLabel: 'Open GitHub repo',
    art: 'image',
    image: 'assets/images/win-commands-search.webp',
    imageAlt: 'Win Commands Efficient GUI showing search results for dism',
  },
  'fire-escape': {
    title: 'Fire Escape From Cockroach',
    meta: 'Game · itch.io · In development',
    desc: 'A 2D pixel-art game for Windows, currently in development. Guide a cockroach down a chaotic, burning fire escape — dodge the heat, weave past obstacles and scurry to freedom before time runs out.',
    points: [
      'Adventure and puzzle gameplay across a burning escape route',
      'Atmospheric 2D pixel art with AI-assisted graphics',
      'Available as an in-development Windows build on itch.io — pay $1 or more',
    ],
    stack: ['Pixel art', '2D', 'Windows', 'itch.io'],
    link: 'https://sudan-dhungana.itch.io/fire-escape-from-cockroach',
    linkLabel: 'View on itch.io',
    art: 'image',
    image: 'assets/images/fire-escape-cover.webp',
    imageAlt: 'Pixel-art cover for Fire Escape From Cockroach showing a burning building at night',
  },
  newsapp: {
    title: 'NewsApp',
    meta: 'Android app · PHP backend · 2024',
    desc: 'An Android news app built with Java and Android Studio, backed by PHP, HTML, CSS and JavaScript. Pick a country and browse articles from that region in a user-friendly reading interface.',
    points: [
      'Country-based news feed with a region selector',
      'Java Android client with a PHP-powered backend',
      'Built in Android Studio as a full-stack learning project',
    ],
    stack: ['Java', 'Android Studio', 'PHP', 'HTML / CSS / JS'],
    link: 'https://github.com/Sudan-Dhungana/NewsApp',
    linkLabel: 'Open GitHub repo',
    art: 'news',
  },
  'python-programs': {
    title: 'Python-Programs',
    meta: 'Desktop utility · 2024',
    desc: 'A small Python program that displays a random quote with the time, then lets you convert between number systems with a press of a key.',
    points: [
      'Random quote paired with a live time readout',
      'Number-system conversion from the keyboard',
      'Packaged as a small Windows executable',
    ],
    stack: ['Python', 'Windows'],
    link: 'https://github.com/Sudan-Dhungana/Python-Programs',
    linkLabel: 'Open GitHub repo',
    art: 'python',
  },
  notesapp: {
    title: 'NotesApp',
    meta: 'Web app · Firebase · 2023',
    desc: 'A browser notes app built while learning JavaScript and Firebase — add a note, watch it appear live, and remove it when you are done.',
    points: [
      'Notes stored in Firebase Realtime Database',
      'Live add, list and remove flow with vanilla JavaScript',
      'A first step into backend-as-a-service',
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Firebase'],
    link: 'https://github.com/Sudan-Dhungana/NotesApp',
    linkLabel: 'Open GitHub repo',
    art: 'notes',
  },
  'volleyapi': {
    title: 'VolleyAPI Register / Login',
    meta: 'Android + PHP · 2023',
    desc: 'An Android registration and login flow powered by the Volley API and a PHP backend. Sign in and land on a simple dashboard.',
    points: [
      'Register and log in from an Android client',
      'Volley networking against PHP endpoints',
      'Simple post-login dashboard',
    ],
    stack: ['Java', 'Android', 'Volley', 'PHP'],
    link: 'https://github.com/Sudan-Dhungana/VolleyAPI-PHP-Register-User-Login-Dashboard-',
    linkLabel: 'Open GitHub repo',
    art: 'auth',
  },
  crudapplication: {
    title: 'CrudApplication',
    meta: 'Android app · SQLite · 2023',
    desc: 'An Android app built around SQLite that performs the classic create, read, update and delete operations — a hands-on lesson in local data.',
    points: [
      'Full CRUD flow on a local SQLite database',
      'Written in Java for Android',
      'Focused on getting the data layer right',
    ],
    stack: ['Java', 'Android', 'SQLite'],
    link: 'https://github.com/Sudan-Dhungana/CrudApplication',
    linkLabel: 'Open GitHub repo',
    art: 'crud',
  },
  counterapp: {
    title: 'CounterApp',
    meta: 'Android app · 2023',
    desc: 'A compact counter app written in Java — one of the first Android builds from a run of learning projects.',
    points: [
      'Tap-to-count Android app with a simple native UI',
      'Written in Java as an early Android exercise',
      'Built in Android Studio in 2023',
    ],
    stack: ['Java', 'Android'],
    link: 'https://github.com/Sudan-Dhungana/CounterApp',
    linkLabel: 'Open GitHub repo',
    art: 'counter',
  },
  imagegallery: {
    title: 'ImageGallery',
    meta: 'Web experiment · 2021',
    desc: 'A classic HTML, CSS and JavaScript gallery: click a thumbnail to swap the main image, and toggle a dark overlay with a button. The first project on this GitHub account and the start of learning in public.',
    points: [
      'Thumbnail strip swaps the displayed image',
      'Dark Mode / Light Mode overlay toggle',
      'First project on this GitHub account, July 2021',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/Sudan-Dhungana/ImageGallery',
    linkLabel: 'Open GitHub repo',
    art: 'gallery',
  },
};
