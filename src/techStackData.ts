export type TechCategory = 'frontend' | 'backend' | 'database' | 'server';

export type EvidenceTier = 'shipped' | 'coursework' | 'familiar';

export const TIER_LABELS: Record<EvidenceTier, string> = {
  shipped: 'Shipped with',
  coursework: 'Coursework',
  familiar: 'Familiar'
};

export const TIER_ORDER: Record<EvidenceTier, number> = {
  shipped: 0,
  coursework: 1,
  familiar: 2
};

export interface TechProjectRef {
  name: string;
  slug?: string;
  url?: string;
  role?: string;
}

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  badge: string;
  tier: EvidenceTier;
  description: string;
  highlights: string[];
  projects: TechProjectRef[];
  tags: string[];
  featured?: boolean;
}

export interface CategoryInfo {
  id: TechCategory;
  name: string;
  shortDesc: string;
  iconSvg: string;
  colorClass: string;
  accentBorder: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    shortDesc: 'User interfaces, single-page web applications, accessible design systems, and interactive graphics.',
    iconSvg: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    colorClass: 'text-sky-500 bg-sky-500/10 border-sky-500/30',
    accentBorder: 'hover:border-sky-500/50'
  },
  {
    id: 'backend',
    name: 'Backend & Systems',
    shortDesc: 'Server runtimes, application frameworks, AI runtimes, systems programming, and verification.',
    iconSvg: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    colorClass: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/30',
    accentBorder: 'hover:border-indigo-500/50'
  },
  {
    id: 'database',
    name: 'Database & Storage',
    shortDesc: 'Relational databases, SQL queries, schemas, cloud data layers, and offline client persistence.',
    iconSvg: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4',
    colorClass: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
    accentBorder: 'hover:border-emerald-500/50'
  },
  {
    id: 'server',
    name: 'Server & DevOps',
    shortDesc: 'Cloud hosting, store distribution, self-hosted infrastructure, and POSIX Linux environments.',
    iconSvg: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01',
    colorClass: 'text-amber-500 bg-amber-500/10 border-amber-500/30',
    accentBorder: 'hover:border-amber-500/50'
  }
];

export const techItems: TechItem[] = [
  // ================= FRONTEND =================
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    badge: 'Component Library',
    tier: 'shipped',
    description: 'Component-driven UIs for the portfolio, the Go Library client, the Fancy Pants storefront, and the Infinite Mind wiki: hooks, typed props, and Vite-based builds.',
    highlights: [
      'React 18 hooks and modular component architectures across four shipped interfaces',
      'TypeScript-typed props and state structures with Vite HMR development loops',
      'Interactive dashboards, carts, and documentation graph views'
    ],
    projects: [
      { name: 'Fancy Pants Outfitters', slug: 'fancy-pants-outfitters-react-demo', url: 'https://acare3.github.io/4513_2_website/' },
      { name: 'Go Library', slug: 'go-library', url: 'https://github.com/axyl-casc/GoLibrary' },
      { name: 'Infinite Mind Pictures Wiki', slug: 'infinite-mind-games-wiki-docs', url: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/' },
      { name: 'Portfolio Website', slug: 'axyl-casc-portfolio-website', url: 'https://github.com/axyl-casc/portfolio_code' }
    ],
    tags: ['React', 'TypeScript', 'Web Development', 'Frontend', 'UI/UX'],
    featured: true
  },
  {
    id: 'vanilla-web',
    name: 'Vanilla HTML5 / CSS3 / JavaScript',
    category: 'frontend',
    badge: 'Web Core Standards',
    tier: 'shipped',
    description: 'Zero-dependency interfaces where a framework would add weight: Canvas game boards, scheduling visualizers, and probability tools built on semantic HTML and modular ES6+.',
    highlights: [
      'DOM manipulation, custom events, and animation loops without framework dependencies',
      'Semantic structure, accessible landmarks, and keyboard navigation',
      'Responsive layouts with small bundle sizes on static hosting'
    ],
    projects: [
      { name: 'Assembly Board Game (Compiled)', slug: 'assembly-board-game', url: 'https://axyl-casc.github.io/CompiledWebsite/' },
      { name: 'Companion Baduk (Beginner GO AI Game)', slug: 'beginner-go-ai-game', url: '/projects/beginner-go-ai-game' },
      { name: 'CPU Scheduler (Scheduler Designer)', slug: 'cpu-scheduler', url: 'https://axyl-casc.github.io/Scheduler-Designer/' },
      { name: 'Daily Training Game', slug: 'daily-training-game', url: 'https://axyl-casc.github.io/TrainingGame/' },
      { name: 'Dice Simulator', slug: 'dice-simulator', url: 'https://axyl-casc.github.io/Dice-Simulator/' }
    ],
    tags: ['JavaScript', 'Web App', 'Algorithms', 'Visualization', 'Education'],
    featured: true
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    badge: 'Typed Language',
    tier: 'shipped',
    description: 'Static typing across frontend and backend code: typed component props, API payloads, and game state, with tsc -b type-checking gating every portfolio build.',
    highlights: [
      'Strict typing for state structures, component props, and API payloads',
      'TSX components, generics, and discriminated unions for game state',
      'Type-check gate (tsc -b) in the portfolio build pipeline'
    ],
    projects: [
      { name: 'Fancy Pants Outfitters', slug: 'fancy-pants-outfitters-react-demo', url: 'https://acare3.github.io/4513_2_website/' },
      { name: 'Infinite Mind Pictures Wiki', slug: 'infinite-mind-games-wiki-docs', url: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/' },
      { name: 'Go Library', slug: 'go-library', url: 'https://github.com/axyl-casc/GoLibrary' },
      { name: 'Portfolio Website', slug: 'axyl-casc-portfolio-website', url: 'https://github.com/axyl-casc/portfolio_code' }
    ],
    tags: ['TypeScript', 'React', 'Web Development'],
    featured: false
  },
  {
    id: 'tailwind-daisyui',
    name: 'Tailwind CSS & DaisyUI',
    category: 'frontend',
    badge: 'Utility CSS & UI Components',
    tier: 'shipped',
    description: 'Utility-first styling with themed DaisyUI components: runtime light/dark switching, responsive layouts, and accessible focus states across the portfolio and demos.',
    highlights: [
      'Custom themes with persisted runtime light/dark switching',
      'Purged CSS bundles via PostCSS for small static deployments',
      'Responsive containers, micro-animations, and focus-visible styling'
    ],
    projects: [
      { name: 'Portfolio Website', slug: 'axyl-casc-portfolio-website', url: 'https://github.com/axyl-casc/portfolio_code' },
      { name: 'Fancy Pants Outfitters', slug: 'fancy-pants-outfitters-react-demo', url: 'https://acare3.github.io/4513_2_website/' }
    ],
    tags: ['Tailwind CSS', 'UI/UX', 'Frontend'],
    featured: false
  },
  {
    id: 'electron',
    name: 'Electron',
    category: 'frontend',
    badge: 'Desktop Web App Runtime',
    tier: 'shipped',
    description: 'Desktop packaging for Companion Baduk: main/renderer process split, IPC to a Python AI child process, local file access, and offline execution on low-power Windows devices.',
    highlights: [
      'Main vs. renderer process architecture with structured IPC',
      'Child-process orchestration for the Python AI engine over JSON streams',
      'Standalone packaging distributed through Steam'
    ],
    projects: [
      { name: 'Beginner GO AI Game (Companion Baduk)', slug: 'beginner-go-ai-game', url: '/projects/beginner-go-ai-game' }
    ],
    tags: ['Electron', 'Node.js', 'Game Development', 'Offline-first'],
    featured: false
  },
  {
    id: 'quartz',
    name: 'Quartz 4',
    category: 'frontend',
    badge: 'Digital Garden & Static Site',
    tier: 'shipped',
    description: 'Markdown-to-site publishing framework used for the Infinite Mind internal wiki: custom TSX components, backlink graphs, and client-side full-text search.',
    highlights: [
      'Custom TSX component overrides, breadcrumbs, and tag exploration widgets',
      'Bidirectional link resolution and interactive graph views',
      'Build pipelines converting Markdown repositories into static sites'
    ],
    projects: [
      { name: 'Infinite Mind Pictures Wiki', slug: 'infinite-mind-games-wiki-docs', url: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/' }
    ],
    tags: ['Web Development', 'TypeScript', 'Productivity', 'Documentation'],
    featured: false
  },
  {
    id: 'data-viz-boards',
    name: 'Data Viz & Board Interfaces (Canvas / WGo.js)',
    category: 'frontend',
    badge: 'Interactive Canvas & Graphics',
    tier: 'shipped',
    description: 'Custom interactive graphics: 9x9 to 19x19 Go boards with coordinate overlays, Gantt-chart scheduler timelines, and Plotly distribution charts.',
    highlights: [
      'Interactive Go boards with move markers and coordinate overlays',
      'Gantt chart canvas rendering for CPU scheduling timelines',
      'Efficient redraw cycles with touch and mouse event handling'
    ],
    projects: [
      { name: 'GoGuesser', slug: 'goguesser', url: 'https://goguesser.onrender.com/' },
      { name: 'Companion Baduk', slug: 'beginner-go-ai-game', url: '/projects/beginner-go-ai-game' },
      { name: 'CPU Scheduler (Scheduler Designer)', slug: 'cpu-scheduler', url: 'https://axyl-casc.github.io/Scheduler-Designer/' }
    ],
    tags: ['Visualization', 'Game Development', 'Algorithms'],
    featured: false
  },

  // ================= BACKEND =================
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    badge: 'Asynchronous JavaScript Runtime',
    tier: 'shipped',
    description: 'Server runtime for GoGuesser (Express + Socket.IO), the Go Library backend, and desktop process orchestration in Companion Baduk.',
    highlights: [
      'Non-blocking I/O handling concurrent HTTP and WebSocket clients',
      'Child-process orchestration and JSON stream IPC in the desktop app',
      'npm workspace monorepo tooling in Go Library'
    ],
    projects: [
      { name: 'GoGuesser', slug: 'goguesser', url: 'https://goguesser.onrender.com/' },
      { name: 'Companion Baduk', slug: 'beginner-go-ai-game', url: '/projects/beginner-go-ai-game' },
      { name: 'Go Library', slug: 'go-library', url: 'https://github.com/axyl-casc/GoLibrary' }
    ],
    tags: ['Node.js', 'Express.js', 'Backend', 'Web App'],
    featured: true
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    badge: 'RESTful Server Framework',
    tier: 'shipped',
    description: 'HTTP layer for GoGuesser and Go Library: routing, session middleware, CORS, body parsing, and static asset serving alongside API controllers.',
    highlights: [
      'RESTful routing for game state, scoring, and library endpoints',
      'express-session authentication and CORS/security middleware',
      'Static file hosting paired with dynamic API controllers'
    ],
    projects: [
      { name: 'GoGuesser', slug: 'goguesser', url: 'https://goguesser.onrender.com/' },
      { name: 'Go Library', slug: 'go-library', url: 'https://github.com/axyl-casc/GoLibrary' }
    ],
    tags: ['Express.js', 'Node.js', 'Backend', 'Web App'],
    featured: true
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    badge: 'AI Engines & Scientific Computing',
    tier: 'shipped',
    description: 'Language of the Companion Baduk AI engine (SGF parsing, liberty counts, Monte Carlo rollouts), the Anscombe research suite (NumPy/SymPy/Matplotlib), and build-time image automation.',
    highlights: [
      'Go rule engine: liberties, eye shapes, ladders, and SGF tree parsing',
      'Scientific computing with NumPy, SymPy, and Matplotlib for presented research',
      'Pillow image-optimization scripts wired into wiki build pipelines'
    ],
    projects: [
      { name: 'Go AI Game Logic (Companion Baduk)', slug: 'beginner-go-ai-game', url: '/projects/beginner-go-ai-game' },
      { name: "Anscombe's Quartet Research", slug: 'anscombes-quartet-research', url: 'https://github.com/axyl-casc/Anscombes_Research' },
      { name: 'Infinite Mind Wiki Image Pipeline', slug: 'infinite-mind-games-wiki-docs', url: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/' }
    ],
    tags: ['Python', 'Algorithms', 'Applied AI', 'Data Science'],
    featured: true
  },
  {
    id: 'on-device-llm',
    name: 'On-Device Language Model',
    category: 'backend',
    badge: 'Local AI Runtime',
    tier: 'shipped',
    description: 'Companion Baduk ships with a local language model, used with neural network engines to explain Go moves in plain language. The bundled model is refreshed regularly; inference stays offline with no cloud API, and generative AI use is disclosed on the Steam store page.',
    highlights: [
      'Local language model packaged with the desktop application',
      'Move explanations generated with neural network engines, fully offline',
      'Bundled model refreshed as better small models release',
      'AI-generated content disclosure published per Steam requirements'
    ],
    projects: [
      { name: 'Companion Baduk', slug: 'beginner-go-ai-game', url: 'https://axyl-casc.github.io/CompanionBadukWebsite/' }
    ],
    tags: ['Applied AI', 'On-device LLM', 'Offline-first'],
    featured: true
  },
  {
    id: 'node-test',
    name: 'Node.js Test Runner (node --test)',
    category: 'backend',
    badge: 'Automated Testing',
    tier: 'shipped',
    description: 'Automated server tests for GoGuesser using the built-in Node test runner; portfolio builds are gated by tsc -b type-checking before publishing.',
    highlights: [
      'node --test suite covering GoGuesser server logic',
      'Type-check gate (tsc -b) on every portfolio build',
      'Tests live in the public repository alongside the server code'
    ],
    projects: [
      { name: 'GoGuesser test suite', slug: 'goguesser', url: 'https://github.com/axyl-casc/GoGuesser/tree/main/test' }
    ],
    tags: ['Automated Testing', 'Node.js', 'Verification'],
    featured: true
  },
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    badge: 'Teaching & Coursework Language',
    tier: 'coursework',
    description: 'Teaching and coursework language: designed the Robocode Java course for kids at Infinite Mind Pictures and taught Java fundamentals at Launch Pad Learning; also used for a small hands-on Unicode encoding experiment. Not used in shipped products.',
    highlights: [
      'Designed interactive Robocode lessons teaching OOP fundamentals',
      'Taught Java coding sessions to students aged 10-30',
      'Coursework in data structures, algorithms, and OOP design',
      'Hand-encoded supplementary Unicode code points as UTF-16 surrogate pairs'
    ],
    projects: [
      { name: 'Egyptian Glyphs', slug: 'egyptian-glyphs', url: 'https://github.com/axyl-casc/EgyptianGlyphs' }
    ],
    tags: ['Java', 'Software Engineering', 'Algorithms', 'OOP', 'Education'],
    featured: false
  },
  {
    id: 'c-cpp',
    name: 'C & C++',
    category: 'backend',
    badge: 'Systems & High-Performance Language',
    tier: 'shipped',
    description: 'Systems language for the Defender remake on Atari ST (C + 68000 assembly, interrupt-driven rendering) and the custom POSIX Linux shell (fork/exec, pipes, signals).',
    highlights: [
      'Manual memory management and cycle-budgeted rendering on 8 MHz hardware',
      'POSIX process management: fork(), execvp(), pipe(), dup2(), signal handlers',
      'Interrupt service routines for VBL graphics and IKBD input'
    ],
    projects: [
      { name: 'Defender Remake on Atari ST', slug: 'defender-remake-atari-st', url: 'https://github.com/axyl-casc/DefenderRemake' },
      { name: 'Linux Custom Shell', slug: 'linux-shell-development', url: 'https://github.com/axyl-casc/linux-shell' }
    ],
    tags: ['C / C++', 'Game Development', 'Systems Programming', 'Concurrency'],
    featured: false
  },
  {
    id: 'haskell',
    name: 'Haskell',
    category: 'backend',
    badge: 'Purely Functional Language',
    tier: 'shipped',
    description: 'Pure functional implementation of the TEMOO cargo routing simulator, written alongside a JavaScript version to compare paradigms on the same constraint problem.',
    highlights: [
      'Immutable data structures and pattern matching over graph routes',
      'Backtracking search expressed as pure function transformations',
      'Side-by-side paradigm comparison with the Node.js implementation'
    ],
    projects: [
      { name: 'TEMOO Cargo (Airplane Package Scheduler)', slug: 'airplane-package-scheduler', url: 'https://github.com/axyl-casc/AirplaneGraphProject' }
    ],
    tags: ['Haskell', 'Algorithms', 'Optimization', 'Software Development'],
    featured: false
  },
  {
    id: 'assembly',
    name: 'Assembly',
    category: 'backend',
    badge: 'Low-Level Machine Architecture',
    tier: 'shipped',
    description: 'Motorola 68000 assembly in the Defender remake (ISRs, bitplane blitting) and the virtual 4-bit CPU model behind Compiled, including two\'s complement flag semantics.',
    highlights: [
      '68000 interrupt service routines and word-aligned bitplane blits',
      'Register/flag semantics (Z, N, C, V) modeled in the Compiled CPU engine',
      'Calling conventions and stack frames exercised in coursework'
    ],
    projects: [
      { name: 'Defender Remake on Atari ST', slug: 'defender-remake-atari-st', url: 'https://github.com/axyl-casc/DefenderRemake' },
      { name: 'Compiled (iOS & Android Strategy Game)', slug: 'assembly-board-game', url: 'https://axyl-casc.github.io/CompiledWebsite/' }
    ],
    tags: ['Assembly', 'Systems Programming', 'Game Development'],
    featured: false
  },
  {
    id: 'bash-shell',
    name: 'Bash & Shell Scripting',
    category: 'backend',
    badge: 'Command-line Automation & OS',
    tier: 'shipped',
    description: 'Linux automation for builds and server administration: pipelines with grep/sed/awk, asset generation scripts, and SSH-based maintenance of the Debian home lab.',
    highlights: [
      'Shell pipelines for repository maintenance and asset generation',
      'Remote administration of a self-hosted Debian server over SSH',
      'Built a POSIX shell from scratch handling job control and redirects'
    ],
    projects: [
      { name: 'Linux Shell Development', slug: 'linux-shell-development', url: 'https://github.com/axyl-casc/linux-shell' },
      { name: 'Debian Home Lab', slug: 'debian-home-lab-self-hosted-server' }
    ],
    tags: ['Systems Programming', 'Linux', 'Automation'],
    featured: false
  },
  {
    id: 'google-apps-script',
    name: 'Google Apps Script',
    category: 'backend',
    badge: 'Workspace Automation',
    tier: 'shipped',
    description: 'JavaScript-based automation for Google Sheets and Docs workflows during the Infinite Mind Pictures internship, covering recurring reporting, data entry, and document updates.',
    highlights: [
      'Automated Google Sheets and Docs workflows with reusable Apps Script functions',
      'JavaScript-based tooling for recurring internal reporting and content maintenance',
      'Worked alongside the Quartz/React internal documentation platform'
    ],
    projects: [
      { name: 'Infinite Mind Pictures Wiki', slug: 'infinite-mind-games-wiki-docs', url: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/' }
    ],
    tags: ['Google Apps Script', 'Automation', 'Backend'],
    featured: false
  },

  // ================= DATABASE =================
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'database',
    badge: 'Embedded Serverless SQL',
    tier: 'shipped',
    description: 'Embedded persistence in shipped desktop apps: player stats and unlockables in Companion Baduk, and the document index in Go Library (better-sqlite3).',
    highlights: [
      'Embedded SQL without a separate database daemon',
      'Schema design for game saves, puzzles, and library indexes',
      'Local-first persistence keeping apps fully offline'
    ],
    projects: [
      { name: 'Go Library Local Archive', slug: 'go-library', url: 'https://github.com/axyl-casc/GoLibrary' },
      { name: 'Companion Baduk', slug: 'beginner-go-ai-game', url: '/projects/beginner-go-ai-game' }
    ],
    tags: ['Database', 'SQL', 'Offline-first'],
    featured: true
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    badge: 'Relational Database Engine',
    tier: 'coursework',
    description: 'Database coursework and tutoring: normalized schema design, multi-table joins, aggregation, and stored procedures; taught SQL fundamentals to students at Launch Pad Learning.',
    highlights: [
      'Schema design with primary/foreign keys and constraints',
      'JOINs, GROUP BY aggregations, and subqueries in coursework',
      'Taught SQL querying and debugging to beginner students'
    ],
    projects: [],
    tags: ['MySQL', 'SQL', 'Database', 'Education'],
    featured: false
  },
  {
    id: 'supabase',
    name: 'Supabase (PostgreSQL)',
    category: 'database',
    badge: 'Cloud Postgres BaaS',
    tier: 'familiar',
    description: 'Managed PostgreSQL backend-as-a-service explored outside shipped projects: schema setup, Row-Level Security policies, and auto-generated REST APIs. Postgres fundamentals from database coursework.',
    highlights: [
      'PostgreSQL schema configuration with typed client bindings',
      'Row-Level Security (RLS) policy exploration',
      'Realtime subscriptions and auto-generated REST endpoints'
    ],
    projects: [],
    tags: ['PostgreSQL', 'SQL', 'Database', 'Cloud'],
    featured: false
  },
  {
    id: 'browser-storage',
    name: 'Browser LocalStorage & Offline Cache',
    category: 'database',
    badge: 'Client Persistence',
    tier: 'shipped',
    description: 'Client-side persistence for theme preferences, shopping cart state, and habit streaks, keeping demos functional without a backend.',
    highlights: [
      'Theme preference persistence across portfolio visits',
      'Cart state persistence in Fancy Pants Outfitters',
      'Streak counters and schedule state in Daily Training Game'
    ],
    projects: [
      { name: 'Daily Training Game (Streaks & Tasks)', slug: 'daily-training-game', url: 'https://axyl-casc.github.io/TrainingGame/' },
      { name: 'Fancy Pants Outfitters (Cart State)', slug: 'fancy-pants-outfitters-react-demo', url: 'https://acare3.github.io/4513_2_website/' },
      { name: 'Portfolio Website (Theme Storage)', slug: 'axyl-casc-portfolio-website', url: 'https://github.com/axyl-casc/portfolio_code' }
    ],
    tags: ['Web App', 'Productivity', 'Offline-first'],
    featured: false
  },

  // ================= SERVER & DEVOPS =================
  {
    id: 'render',
    name: 'Render (onrender.com)',
    category: 'server',
    badge: 'Cloud Hosting Platform',
    tier: 'shipped',
    description: 'Cloud host for the GoGuesser production service: Git push-to-deploy, environment variable management, and automatic HTTPS on a free-tier instance.',
    highlights: [
      'Hosts the live GoGuesser realtime service',
      'Git push-to-deploy with environment variable configuration',
      'Automatic TLS on the public onrender.com endpoint'
    ],
    projects: [
      { name: 'GoGuesser (Production Web Service)', slug: 'goguesser', url: 'https://goguesser.onrender.com/' }
    ],
    tags: ['Server', 'Cloud', 'Node.js', 'Web App'],
    featured: true
  },
  {
    id: 'github-pages',
    name: 'GitHub Pages (Static Hosting)',
    category: 'server',
    badge: 'Static Hosting & Publishing',
    tier: 'shipped',
    description: 'Static hosting for the portfolio, game sites, and the Infinite Mind wiki, published from Git repositories with automatic HTTPS on github.io domains.',
    highlights: [
      'Repository-driven publishing of static builds',
      'Continuous deployment of the Infinite Mind wiki from its repository',
      'Automatic HTTPS across seven published project sites'
    ],
    projects: [
      { name: 'Portfolio Website', slug: 'axyl-casc-portfolio-website', url: 'https://github.com/axyl-casc/portfolio_code' },
      { name: 'Fancy Pants Outfitters Demo', slug: 'fancy-pants-outfitters-react-demo', url: 'https://acare3.github.io/4513_2_website/' },
      { name: 'Infinite Mind Pictures Wiki', slug: 'infinite-mind-games-wiki-docs', url: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/' },
      { name: 'Compiled (iOS & Android Strategy Game)', slug: 'assembly-board-game', url: 'https://axyl-casc.github.io/CompiledWebsite/' },
      { name: 'CPU Scheduler', slug: 'cpu-scheduler', url: 'https://axyl-casc.github.io/Scheduler-Designer/' },
      { name: 'Daily Training Game', slug: 'daily-training-game', url: 'https://axyl-casc.github.io/TrainingGame/' },
      { name: 'Dice Simulator', slug: 'dice-simulator', url: 'https://axyl-casc.github.io/Dice-Simulator/' }
    ],
    tags: ['Web Development', 'GitHub', 'Hosting'],
    featured: false
  },
  {
    id: 'steam',
    name: 'Steam (Desktop Distribution)',
    category: 'server',
    badge: 'Commercial Desktop Release',
    tier: 'shipped',
    description: 'Published Companion Baduk as a paid Early Access title: store page, pricing, AI-content disclosure, and a Steam community forum for player feedback.',
    highlights: [
      'Store listing and pricing live since Oct 2026',
      'AI-generated content disclosure per Steam requirements',
      'Steam community forum for player reports and suggestions'
    ],
    projects: [
      { name: 'Companion Baduk', slug: 'beginner-go-ai-game', url: 'https://axyl-casc.github.io/CompanionBadukWebsite/' }
    ],
    tags: ['Distribution', 'Commercial Product', 'Game Development'],
    featured: true
  },
  {
    id: 'google-play',
    name: 'App Store & Google Play (Mobile Distribution)',
    category: 'server',
    badge: 'Commercial Mobile Release',
    tier: 'shipped',
    description: 'Published Compiled as a paid, ad-free iOS and Android title on the App Store and Google Play with a no-data-collection declaration, eight-language localization, and update notes driven by player feedback.',
    highlights: [
      'Paid release on both stores with no ads and no data collection declared',
      'Localization in English, Korean, Simplified Chinese, Traditional Chinese, French, Spanish, Russian, and Japanese',
      'Peaked at #5 on Canada\'s Education Top Paid chart and #78 on Canada\'s All Apps Top Paid chart',
      'Balance updates and tester credits published in release notes'
    ],
    projects: [
      { name: 'Compiled', slug: 'assembly-board-game', url: 'https://axyl-casc.github.io/CompiledWebsite/' }
    ],
    tags: ['Distribution', 'Commercial Product', 'Mobile App'],
    featured: true
  },
  {
    id: 'vite',
    name: 'Vite Dev Server & Toolchain',
    category: 'server',
    badge: 'Modern Frontend Toolchain',
    tier: 'shipped',
    description: 'Build toolchain for the portfolio, Fancy Pants, and Go Library client: ES-module dev server with HMR and Rollup production bundling.',
    highlights: [
      'Fast dev server startup and hot module replacement',
      'PostCSS and Tailwind processing in the build pipeline',
      'Strict TypeScript type-checking (tsc -b) before bundling'
    ],
    projects: [
      { name: 'Portfolio Website', slug: 'axyl-casc-portfolio-website', url: 'https://github.com/axyl-casc/portfolio_code' },
      { name: 'Fancy Pants Outfitters', slug: 'fancy-pants-outfitters-react-demo', url: 'https://acare3.github.io/4513_2_website/' },
      { name: 'Go Library', slug: 'go-library', url: 'https://github.com/axyl-casc/GoLibrary' }
    ],
    tags: ['React', 'TypeScript', 'Web Development'],
    featured: false
  },
  {
    id: 'linux-posix',
    name: 'Linux / POSIX Environments',
    category: 'server',
    badge: 'OS & Execution Environment',
    tier: 'shipped',
    description: 'POSIX systems programming in the custom shell (process hierarchies, pipes, signals) and day-to-day administration of the Debian home lab.',
    highlights: [
      'Process orchestration via fork(), execvp(), and waitpid()',
      'IPC via anonymous pipes and dup2 file descriptor redirection',
      'Signal handling protecting shell and server reliability'
    ],
    projects: [
      { name: 'Linux Shell Development', slug: 'linux-shell-development', url: 'https://github.com/axyl-casc/linux-shell' },
      { name: 'Debian Home Lab', slug: 'debian-home-lab-self-hosted-server' }
    ],
    tags: ['Systems Programming', 'Concurrency', 'C / C++'],
    featured: false
  },
  {
    id: 'debian-home-lab',
    name: 'Debian Server Administration',
    category: 'server',
    badge: 'Self-Hosted Infrastructure',
    tier: 'shipped',
    description: 'Maintain a physical Debian server hosting web services, multiplayer game servers, and deployed personal projects, administered remotely over SSH.',
    highlights: [
      'Service configuration, deployment, and troubleshooting on bare metal',
      'Remote administration over SSH with CLI-only workflows',
      'Networking and persistent service maintenance for game and web servers'
    ],
    projects: [
      { name: 'Debian Home Lab & Self-Hosted Server', slug: 'debian-home-lab-self-hosted-server' }
    ],
    tags: ['Linux', 'System Administration', 'Self-Hosting', 'Networking'],
    featured: false
  },
  {
    id: 'rest-websocket-apis',
    name: 'REST & WebSocket Protocol APIs',
    category: 'server',
    badge: 'Network Protocols & Realtime',
    tier: 'shipped',
    description: 'Client-server communication in GoGuesser (Socket.IO broadcasts at 100 ms) and Go Library (REST endpoints), with structured JSON payloads and CORS handling.',
    highlights: [
      '100 ms community vote synchronization broadcasts in GoGuesser',
      'Structured JSON payload schemas and HTTP status handling',
      'Decoupled frontend/backend architectures in Go Library'
    ],
    projects: [
      { name: 'GoGuesser (Real-time Broadcasts)', slug: 'goguesser', url: 'https://goguesser.onrender.com/' },
      { name: 'Go Library (REST Endpoints)', slug: 'go-library', url: 'https://github.com/axyl-casc/GoLibrary' }
    ],
    tags: ['Node.js', 'Express.js', 'Web App'],
    featured: false
  },
  {
    id: 'apache',
    name: 'Apache HTTP Server',
    category: 'server',
    badge: 'Web Server',
    tier: 'familiar',
    description: 'Basic Apache installation and configuration for serving static and dynamic sites in lab environments; not used in shipped products.',
    highlights: [
      'Web server installation, configuration, and service management',
      'Document roots and site configuration files',
      'Directory permissions for served content'
    ],
    projects: [],
    tags: ['Server', 'Web Development'],
    featured: false
  }
];

export interface ProjectStackProfile {
  projectName: string;
  projectSlug?: string;
  liveUrl?: string;
  liveLabel?: string;
  storeUrl?: string;
  repoUrl?: string;
  role: string;
  summary: string;
  frontend: string[];
  backend: string[];
  database: string[];
  server: string[];
}

export const PROJECT_STACK_PROFILES: ProjectStackProfile[] = [
  {
    projectName: 'GoGuesser (Real-Time Multi-User Web Service)',
    projectSlug: 'goguesser',
    liveUrl: 'https://goguesser.onrender.com/',
    repoUrl: 'https://github.com/axyl-casc/GoGuesser',
    role: 'Full-Stack Developer & Real-time Architect',
    summary: 'Players join with a display name and vote on Go moves. Socket.IO broadcasts the totals on every change and every 100 ms. The Node.js server also handles sessions and rate-limited chat.',
    frontend: ['Vanilla HTML5 / CSS3 / JavaScript', 'Data Viz & Board Interfaces (Canvas / WGo.js)'],
    backend: ['Node.js', 'Express.js', 'Node.js Test Runner (node --test)'],
    database: ['Browser LocalStorage & Offline Cache'],
    server: ['Render (onrender.com)', 'REST & WebSocket Protocol APIs']
  },
  {
    projectName: 'Go Library (Offline-First Library & SGF Parser)',
    projectSlug: 'go-library',
    repoUrl: 'https://github.com/axyl-casc/GoLibrary',
    role: 'Full-Stack & Systems Developer',
    summary: 'Desktop and web-compatible SGF library manager with filesystem indexing, background thumbnail rendering, and local SQLite persistence.',
    frontend: ['React', 'TypeScript'],
    backend: ['Node.js', 'Express.js'],
    database: ['SQLite'],
    server: ['Vite Dev Server & Toolchain', 'REST & WebSocket Protocol APIs']
  },
  {
    projectName: 'Companion Baduk (Commercial Go Learning App)',
    projectSlug: 'beginner-go-ai-game',
    liveUrl: 'https://axyl-casc.github.io/CompanionBadukWebsite/',
    liveLabel: 'Project Website',
    role: 'AI Logic Developer & UI Integrator',
    summary: 'Paid Early Access Steam title with an explainable heuristic/Monte Carlo Go engine and a bundled language model for move explanations.',
    frontend: ['Data Viz & Board Interfaces (Canvas / WGo.js)', 'Vanilla HTML5 / CSS3 / JavaScript', 'Electron'],
    backend: ['Node.js', 'Python', 'On-Device Language Model'],
    database: ['SQLite', 'Browser LocalStorage & Offline Cache'],
    server: ['Steam (Desktop Distribution)']
  },
  {
    projectName: 'Fancy Pants Outfitters (E-Commerce Web Demo)',
    projectSlug: 'fancy-pants-outfitters-react-demo',
    liveUrl: 'https://acare3.github.io/4513_2_website/',
    role: 'Frontend Architect',
    summary: 'React storefront demo with cart management, simulated role-based auth, and Plotly sales analytics, published as a static site.',
    frontend: ['React', 'TypeScript', 'Tailwind CSS & DaisyUI'],
    backend: [],
    database: ['Browser LocalStorage & Offline Cache'],
    server: ['GitHub Pages (Static Hosting)', 'Vite Dev Server & Toolchain']
  },
  {
    projectName: 'Defender Remake on Atari ST (C + 68000 Assembly)',
    projectSlug: 'defender-remake-atari-st',
    repoUrl: 'https://github.com/axyl-casc/DefenderRemake',
    role: 'Engine & Gameplay Programmer',
    summary: 'Bare-metal arcade remake with 70 Hz VBL-synchronized double buffering, direct YM2149 sound synthesis, and custom IKBD interrupt handling.',
    frontend: [],
    backend: ['C & C++', 'Assembly'],
    database: [],
    server: []
  },
  {
    projectName: 'Infinite Mind Pictures Wiki (Company-Internal Platform)',
    projectSlug: 'infinite-mind-games-wiki-docs',
    liveUrl: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/',
    role: 'Documentation Architect & Tooling Developer',
    summary: 'Internal knowledge base for a game studio: graph-based navigation, full-text search, TSX component overrides, and an automated Python image pipeline.',
    frontend: ['Quartz 4', 'React', 'TypeScript'],
    backend: ['Python', 'Google Apps Script'],
    database: [],
    server: ['GitHub Pages (Static Hosting)']
  },
  {
    projectName: 'Linux Shell & Systems Interpreter',
    projectSlug: 'linux-shell-development',
    repoUrl: 'https://github.com/axyl-casc/linux-shell',
    role: 'Systems Programmer',
    summary: 'POSIX shell in C supporting piped commands, file redirection, background job execution, and custom signal management.',
    frontend: [],
    backend: ['C & C++', 'Bash & Shell Scripting'],
    database: [],
    server: ['Linux / POSIX Environments']
  },
  {
    projectName: 'CPU Scheduler (Scheduler Designer)',
    projectSlug: 'cpu-scheduler',
    liveUrl: 'https://axyl-casc.github.io/Scheduler-Designer/',
    role: 'Algorithm & Frontend Developer',
    summary: 'Interactive operating system simulation tool visualizing FCFS, SJF, SRTF, Priority, and Round-Robin scheduling with dynamic Gantt charts.',
    frontend: ['Vanilla HTML5 / CSS3 / JavaScript', 'Data Viz & Board Interfaces (Canvas / WGo.js)'],
    backend: [],
    database: [],
    server: ['GitHub Pages (Static Hosting)']
  },
  {
    projectName: 'TEMOO Cargo (Airplane Package Scheduler)',
    projectSlug: 'airplane-package-scheduler',
    repoUrl: 'https://github.com/axyl-casc/AirplaneGraphProject',
    role: 'Algorithm Developer (JavaScript + Haskell)',
    summary: 'Dual-paradigm cargo routing simulator comparing imperative JavaScript and pure Haskell implementations of graph search and constraint optimization.',
    frontend: [],
    backend: ['Haskell', 'Node.js'],
    database: [],
    server: []
  },
  {
    projectName: 'Compiled (Commercial Mobile Strategy Game)',
    projectSlug: 'assembly-board-game',
    liveUrl: 'https://axyl-casc.github.io/CompiledWebsite/',
    liveLabel: 'Project Website',
    role: 'Mobile & Game Logic Developer',
    summary: 'Paid App Store and Google Play title (~40 MAU, 8 languages) where players manipulate a shared 4-bit CPU; React Native + TypeScript, fully offline.',
    frontend: ['React Native / TypeScript'],
    backend: ['Virtual 4-Bit CPU Engine'],
    database: ['AsyncStorage (Local Persistence)'],
    server: ['App Store & Google Play (Mobile Distribution)', 'GitHub Pages (Static Hosting)']
  }
];
