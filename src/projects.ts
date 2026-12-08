import type { Project } from './types';
import { badukAssets, defenderAssets, anscombesAssets, compiledAssets, wikiAssets, variniAssets, egyptianGlyphsAssets } from './projectAssets';

export const projects: Project[] = [
  {
    slug: 'beginner-go-ai-game',
    title: 'Companion Baduk',
    shortDescription:
      'Commercial Go-learning desktop app on Steam (Early Access, 160+ downloads across itch.io and Steam) built around an explainable AI engine: heuristic evaluation, Monte Carlo search, difficulty scaling, and human-readable move explanations, plus a bundled language model that works with neural network engines to explain Go moves.',
    highlight: 'On-device LLM move explanations',
    longDescription: [
      'Companion Baduk is a desktop game and instructional platform designed to introduce new players to Go (Baduk / Weiqi). Designed to run smoothly on Windows PCs (including lightweight devices like the Surface Pro 8), the application bridges the steep learning curve of Go by pairing players with modern, adaptive AI sparring partners and a comprehensive interactive curriculum.',
      'Unlike conventional black-box neural network engines that output opaque win-rate percentages, Companion Baduk uses an explainable AI architecture combining heuristic pattern evaluation, Monte Carlo rollout search, dynamic difficulty calibration, and human-readable natural-language move explanations. Players progress through structured scenario tutorials, solve curated Tsumego life-and-death puzzles, track rank progression from 40 kyu to 9 dan with belt color visualizations, and earn in-game currency without microtransactions to unlock historic pro game replays and custom board themes.'
    ],
    highlights: [
      'Shipped on Steam as a paid Early Access title (23 Oct 2026); 120+ itch.io downloads and 40+ Steam owners as of Dec 2026, with a public community feedback roadmap',
      'Bundled language model used with neural network engines to explain Go moves, fully offline; generative AI use disclosed on the Steam store page',
      'Explainable AI engine with heuristic evaluation, Monte Carlo search, and human-readable move reasoning',
      'Adaptive AI sparring partners calibrated across skill levels from complete beginner (40 kyu) to master (9 dan)',
      'Four core game variations: Normal even-game play, Chinese Opening, Handicap stones, and Korean Sunjang Baduk',
      'Curated Tsumego puzzle library with tactical hints, move explanations, and immediate board state feedback',
      'Zero-microtransaction progression system with unlockable board themes, stone skins, and historic pro match replays',
      'Accessible responsive desktop UI with keyboard zoom controls and detailed player analytics'
    ],
    description:
      'Commercial Go-learning desktop app on Steam with an explainable AI engine (heuristic evaluation, Monte Carlo search, move explanations) and a bundled language model for move explanations.',
    demoUrl: 'https://axyl-casc.github.io/CompanionBadukWebsite/',
    demoLabel: 'Project Website',
    thumbnail: badukAssets.thumbnail,
    gallery: badukAssets.gallery,
    traction: {
      asOf: 'Dec 2026',
      items: [
        { value: '120+', label: 'itch.io downloads' },
        { value: '40+', label: 'Steam owners' },
        { value: '160+', label: 'total downloads' }
      ]
    },
    caseStudy: {
      overview:
        'Companion Baduk is a standalone desktop application and instructional platform designed to make learning the ancient game of Go (Baduk) intuitive, rewarding, and transparent. It combines an accessible Electron interface built with HTML5 Canvas, CSS3, and Vanilla JavaScript with a dedicated Python AI engine capable of evaluating board positions and explaining tactical ideas in plain English.',
      problem:
        'Go is notoriously difficult for novices: the state space exceeds the number of atoms in the universe, and modern superhuman neural networks (KataGo, Leela Zero) act as inscrutable black boxes that provide win percentages without actionable instruction. Beginners need opponents that scale naturally, make human-like mistakes, and explain why a move succeeds or fails.',
      solution:
        'Engineered an explainable Go engine that couples state-space heuristic evaluation with Monte Carlo search. The engine analyzes liberty counts, eye shapes, ladder sequences, and influence gradients, mapping tactical board states to human-readable explanations. Packaged within a desktop app featuring tutorials, Tsumego puzzles, and belt-based progression.',
      architectureDiagram: `┌────────────────────────────────────────────────────────┐
│          Electron / Vanilla HTML5 & Canvas UI          │
│     (Interactive Goban, Tsumego Puzzles, Tutorials)    │
└──────────────────────────┬─────────────────────────────┘
                           │ IPC / Child Process
┌──────────────────────────▼─────────────────────────────┐
│                    Node.js Layer                       │
│    (Process Orchestration, Session State, File I/O)    │
└──────────────────────────┬─────────────────────────────┘
                           │ Standard I/O / JSON Streams
┌──────────────────────────▼─────────────────────────────┐
│                  Python AI Engine                      │
│    (Heuristic Evaluator, Monte Carlo Search, Move Expl)│
└──────────────────────────┬─────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────┐
│               Game Logic / Search / Data               │
│      (Liberty Counting, Territory Scoring, SGF Tree)   │
└──────────────────────────┬─────────────────────────────┘
                           │ Local Persistence
┌──────────────────────────▼─────────────────────────────┐
│               SQLite / Supporting Data                 │
│      (Player Belt Ranks, Puzzles, Game Archives)       │
└────────────────────────────────────────────────────────┘`,
      architectureDescription:
        'The application separates concerns cleanly: the presentation layer in Electron uses HTML5 Canvas, CSS3, and Vanilla JavaScript to handle high-DPI board rendering, move animations, and audio. The Node.js desktop layer orchestrates engine child processes, manages user session files, and relays commands over structured JSON streams to the Python AI core. The Python engine executes heuristic evaluation, Monte Carlo search rollouts, and rule adjudication, persisting player stats and unlockables in an embedded SQLite database.',
      keyDecisions: [
        {
          title: 'Explainable Heuristics over Pure Neural Networks',
          description:
            'Rather than deploying heavy, uninterpretable deep neural weights, the AI engine uses modular heuristics (liberty pressure, stone connection, eye formation, corner dominance) that directly translate into clear tactical explanations for learners.'
        },
        {
          title: 'Local Child Process Architecture',
          description:
            'Communicating with the Python AI subprocess over standard I/O with JSON streaming enabled fast response times, zero cloud API costs, and full offline functionality on low-power devices like the Microsoft Surface Pro 8.'
        },
        {
          title: 'On-Device Language Model for Move Explanations',
          description:
            'The app ships with a local language model, used alongside neural network engines to explain Go moves in plain language. The bundled model is refreshed regularly as better small models release, keeping inference offline and free of cloud API costs. Generative AI use is disclosed on the Steam store page.'
        },
        {
          title: 'Belt-Based Gamified Progression',
          description:
            'Implemented a structured belt system from 40 kyu white belt to 9 dan black belt with zero microtransactions, creating a clear sense of mastery through sparring matches, tutorial completion, and Tsumego mastery.'
        }
      ],
      challenges: [
        {
          title: 'Real-time Natural Language Move Translation',
          description:
            'Converting complex geometric shapes, cutting points, and ladder conditions into concise, helpful sentences required creating a rule-based tactical vocabulary engine that prioritizes the most urgent board feature.'
        },
        {
          title: 'Performance on Lightweight Hardware',
          description:
            'Optimized the Monte Carlo search depth and bitboard-style liberty calculations to guarantee sub-second move generation on integrated laptop processors without draining battery.'
        }
      ],
      results: [
        'Shipped as a commercial Early Access title on Steam (23 Oct 2026); 160+ downloads across itch.io and Steam as of Dec 2026',
        'Custom explainable AI engine delivering real-time, human-readable move feedback and tactical coaching',
        'On-device language model working with neural network engines to explain moves, with no cloud API dependency',
        'Incorporated 4 game modes, comprehensive Tsumego puzzle suite, and multi-resolution zoom controls'
      ],
      limitations: [
        'Early Access: core play is stable, but lessons, puzzles, and analysis tools are still expanding against a published ~1-year roadmap.',
        'The heuristic engine is intentionally weaker than KataGo-class neural engines; it trades raw strength for explainability.',
        'Move explanations depend on the bundled language model and neural network engines; explanation quality varies with the current model version.',
        'Windows-only at present, and first-run model setup takes a few minutes on low-power devices.'
      ]
    },
    section: 'featured',
    tags: ['Python', 'Electron', 'Node.js', 'SQLite', 'Applied AI', 'On-device LLM', 'Monte Carlo Search', 'Heuristic Evaluation', 'Algorithms', 'Desktop App']
  },
  {
    slug: 'goguesser',
    title: 'GoGuesser',
    shortDescription:
      'Real-time multi-user web service: session-authenticated voting and rate-limited, sanitized chat over Socket.IO, 100 ms state broadcasts, automated SGF puzzle rotation, and an automated Node test suite, deployed on Render.',
    highlight: '100 ms live sync',
    demoNote: 'Hosted on a free tier: the first load after idle can take 30–60 seconds to wake.',
    longDescription: [
      'GoGuesser is a deployed full-stack real-time web service (Node.js, Express, Socket.IO, Tailwind CSS) that tests players\' tactical intuition and positional judgment in Go. Players evaluate high-level match scenarios and compete by guessing the next move played, comparing their choices against both top artificial intelligence engines and professional master players.',
      'The platform automatically rotates through Smart Game Format (SGF) files every 30 seconds, presenting three candidate moves: Move A (top AI engine recommendation), Move B (human professional play), and Move C (a common mistake or suboptimal line). Community votes are aggregated and broadcast to clients every 100 milliseconds for fluid live updates. The public chat room is rate-limited per user, sanitized with sanitize-html, and profanity-filtered, and displays each user\'s Go rank. The interactive board is rendered using WGo.js, and the application includes session integration allowing it to be launched directly from companion desktop Go software.'
    ],
    highlights: [
      'Full-stack real-time service deployed on Render with Node.js, Express.js, Socket.IO, and Tailwind CSS',
      'Session-based authentication (express-session), chat sanitization (sanitize-html), profanity filtering, and per-user rate limits',
      'Automated server tests using the Node.js built-in test runner (node --test)',
      'High-frequency (100ms) community vote synchronization across candidate moves',
      'Three-way move analysis contrasting top AI evaluations, professional human moves, and tactical blunders',
      'Automated 30-second SGF puzzle rotation parsing match trees into interactive WGo.js boards',
      'Integrated rate-limited chat system displaying player rank metadata and session authentication'
    ],
    description:
      'Real-time multi-user web service with session auth, sanitized rate-limited chat, 100 ms vote broadcasts, automated SGF puzzle rotation, and a Node test suite, deployed on Render.',
    demoUrl: 'https://goguesser.onrender.com/',
    githubUrl: 'https://github.com/axyl-casc/GoGuesser?tab=readme-ov-file#goguesser',
    caseStudy: {
      overview:
        'GoGuesser is a deployed, full-stack real-time web game that challenges Go players worldwide to predict the next move in real tournament positions, comparing their intuition against superhuman AI engines and human professionals.',
      problem:
        'Traditional Go study is solitary and passive. Players review game records without active prediction pressure or community interaction, making it hard to develop sharp positional judgment.',
      solution:
        'Built a fast-paced multiplayer platform where players vote in real time on 3 candidate moves under a 30-second countdown timer, seeing live consensus shifts and chatting with fellow players categorized by ranking.',
      keyDecisions: [
        {
          title: 'High-Frequency 100ms State Broadcasts',
          description:
            'Aggregated incoming client vote deltas on the server and broadcast updates in 100ms batches to deliver responsive UI animations without overwhelming socket throughput.'
        },
        {
          title: 'Hardened Public Chat',
          description:
            'The public realtime room is sanitized with sanitize-html, profanity-filtered, and rate-limited to one message per second per user (256 characters max), keeping an open community space usable without moderation staff.'
        },
        {
          title: 'WGo.js Vector Board Integration',
          description:
            'Leveraged WGo.js for lightweight, sharp vector stone rendering with customized CSS theme integration to match the modern dark/light site aesthetic.'
        }
      ],
      results: [
        'Shipped and deployed to Render with live continuous rotation',
        'Server logic covered by an automated node --test suite; chat hardened with sanitization, profanity filtering, and rate limits',
        'Built-in rate limiting, session-based authentication, and SGF tree parsing'
      ],
      limitations: [
        'Free-tier Render hosting sleeps when idle, so the first load can take up to a minute.',
        'Single server instance: no horizontal scaling, and state lives in sessions rather than a database.',
        'Session-based identity rather than full user accounts; puzzle sets are curated monthly folders.'
      ]
    },
    section: 'featured',
    tags: ['Node.js', 'Express.js', 'Socket.IO', 'Tailwind CSS', 'WGo.js', 'Real-time Web', 'Full-Stack', 'Automated Testing']
  },
  {
    slug: 'anscombes-quartet-research',
    title: "Anscombe's Quartet Research",
    shortDescription:
      "Exploratory data analysis project demonstrating the critical importance of dataset visualization before calculating statistical models. Replicates Anscombe's Quartet using NumPy vectorized matrix solves, SymPy symbolic math, and Matplotlib.",
    highlight: 'Presented at PIMS / AMD',
    longDescription: [
      "Created an exploratory data analysis program in Python designed to demonstrate the critical importance of visualizing datasets prior to calculating statistical models. Anscombe's Quartet comprises four synthetic datasets that share virtually identical descriptive statistics (including mean, sample variance, linear correlation coefficient, and ordinary least-squares regression lines) yet reveal completely distinct structures when plotted.",
      "The project implements core statistical calculations using NumPy vector operations (including dot product variance formulas and least-squares matrix solves), as well as symbolic equation manipulation with SymPy and regex coefficient extraction. It demonstrates how outliers, non-linear curves, and high-leverage points can deceive purely numerical models. This research and data analysis was presented at Mount Royal University Research Days and the Alberta Mathematics Dialogue (AMD / PIMS event)."
    ],
    highlights: [
      'Vectorized calculation of mean, variance, and standard deviation using NumPy dot products',
      'Linear algebra matrix solver using np.linalg.solve to compute regression lines',
      'Symbolic mathematics and regex-based quadratic solver handling real and complex roots',
      'Presented at Mount Royal University Research Days and the Alberta Mathematics Dialogue (AMD / PIMS)',
      'Interactive Matplotlib data plots highlighting why visual inspection is essential in statistical workflows'
    ],
    description:
      "Created an exploratory data analysis program in Python demonstrating the critical importance of visual data analysis, presented at MRU Research Days and the Alberta Mathematics Dialogue.",
    githubUrl: 'https://github.com/axyl-casc/Anscombes_Research?tab=readme-ov-file#anscombes-quartet-research-project',
    pdfUrl: anscombesAssets.presentationPdf,
    caseStudy: {
      overview:
        "An applied mathematics and data science research project exploring numerical fragility in statistical regression. The project replicates and extends Anscombe's Quartet to prove that summary statistics can obscure radical structural differences.",
      problem:
        'Standard automated data pipelines frequently rely on summary metrics (mean, variance, R² values) to evaluate model quality. However, identical statistical summaries can conceal catastrophic non-linearities, clustering, and leverage outliers.',
      solution:
        'Developed a mathematical computation suite in Python utilizing NumPy matrix algebra, SymPy symbolic solvers, and Matplotlib visualization to compute identical descriptive profiles across radically diverging distributions, paired with visual diagnostic reports.',
      keyDecisions: [
        {
          title: 'NumPy Vectorized Matrix Solvers',
          description:
            'Implemented least-squares regression lines using np.linalg.solve rather than black-box libraries, ensuring numerical transparency and precision.'
        },
        {
          title: 'Conference Presentation & Dissemination',
          description:
            'Presented methodology and findings at both Mount Royal University Research Days and the Alberta Mathematics Dialogue (Pacific Institute for the Mathematical Sciences event).'
        }
      ],
      results: [
        'Presented at MRU Research Days and Alberta Mathematics Dialogue / PIMS',
        'Authored complete academic slide deck and open-source verification scripts'
      ],
      limitations: [
        'Synthetic datasets: the work replicates and extends a known statistical demonstration rather than producing novel statistical theory.',
        'Scope is exploratory analysis and research communication; no production pipeline or deployed model.'
      ]
    },
    section: 'featured',
    tags: ['Python', 'NumPy', 'SymPy', 'Matplotlib', 'Linear Algebra', 'Research']
  },
  {
    slug: 'defender-remake-atari-st',
    title: 'Defender Remake on Atari ST',
    shortDescription:
      'Recreation of the arcade classic Defender for Motorola 68000-based Atari ST hardware. Implements a 70 Hz Vertical Blank (VBL) interrupt service routine for tear-free double-buffered raster graphics, Yamaha YM2149 PSG sound synthesis, and custom IKBD interrupt handling.',
    highlight: '70 FPS on 8 MHz hardware',
    longDescription: [
      'Built for the Motorola 68000-based Atari ST personal computer as part of the COMP 2659 course project, this project recreates the iconic arcade side-scrolling shooter Defender. Operating under the stringent CPU and memory constraints of retro 16-bit hardware, the game delivers fast-paced space combat where players pilot a ship defending humanoids from waves of alien landers, mutants, and bombers.',
      'The technical architecture features a custom game loop driven by a 70 Hz Vertical Blank (VBL) Interrupt Service Routine (ISR) synchronized directly to the monitor\'s raster beam for tear-free double buffering. Game audio is synthesized directly using the Atari ST\'s Yamaha YM2149 Programmable Sound Generator (PSG) chip, while a custom Intelligent Keyboard (IKBD) ISR decodes concurrent keyboard inputs for flight and laser fire alongside mouse packets for the splash screen and menu system.'
    ],
    highlights: [
      'Low-level systems programming in C and Motorola 68000 assembly on the Atari ST architecture',
      'Double-buffered raster graphics running at 70 FPS locked to the hardware Vertical Blank (VBL) interrupt',
      'Hardware sound synthesis leveraging the onboard Yamaha YM2149 PSG sound generator for music and sound effects',
      'Custom IKBD Interrupt Service Routine handling asynchronous keyboard scans and mouse packet parsing',
      'Object pooling, collision detection matrices, and wave-based alien AI behavioral state machines'
    ],
    description:
      'Recreated a classic arcade game using C and assembly, leveraging efficient memory management, hardware interrupts, and custom audio drivers on limited 16-bit hardware.',
    githubUrl: 'https://github.com/axyl-casc/DefenderRemake/tree/main?tab=readme-ov-file#atari-st-game---defender',
    videoUrl: defenderAssets.videoUrl,
    thumbnail: defenderAssets.gameplay,
    gallery: defenderAssets.gallery,
    caseStudy: {
      overview:
        'A bare-metal retro recreation of the arcade classic Defender written in C and Motorola 68000 assembly for the Atari ST, targeting 70 Hz cycle-synchronized raster graphics and direct chip-level sound synthesis.',
      problem:
        'The Atari ST features an 8 MHz Motorola 68000 processor with no hardware sprite scaling or hardware scrolling registers. Rendering multiple concurrent high-speed alien entities, player projectiles, animated terrain, and radar displays without frame drops or screen tearing requires strict microsecond cycle budgeting.',
      solution:
        'Engineered a double-buffered graphics pipeline locked to the 70 Hz Vertical Blank (VBL) interrupt. Replaced OS polling with custom interrupt service routines (ISRs) for asynchronous keyboard and mouse handling (IKBD) and direct register writes to the Yamaha YM2149 PSG sound generator.',
      architectureDiagram: `┌────────────────────────────────────────────────────────┐
│             Motorola 68000 CPU (8 MHz)                 │
│         Game Loop / Physics / Alien State Machine      │
└──────────────┬───────────────────────────┬─────────────┘
               │                           │
  70 Hz Sync   │                           │ Vector Jump
┌──────────────▼─────────────┐   ┌─────────▼─────────────┐
│    VBL Interrupt (ISR)     │   │   IKBD Interrupt (ISR)│
│  Page Flip & Raster Render │   │  Async Scan Codes / Mse│
└──────────────┬─────────────┘   └───────────────────────┘
               │
┌──────────────▼─────────────────────────────────────────┐
│        Hardware Double Buffer (320x200 4-Plane)        │
│   Fast word-aligned bitplane blitting & dirty redraws  │
└──────────────────────────────┬─────────────────────────┘
                               │ Direct Register Writes
┌──────────────────────────────▼─────────────────────────┐
│        Yamaha YM2149 Programmable Sound Generator      │
│     Channel A/B/C square wave & noise pulse synthesis  │
└────────────────────────────────────────────────────────┘`,
      architectureDescription:
        'The architecture bypasses standard operating system overhead. The main game loop updates physics state, collision detection matrices, and alien state machines. Every 1/70th of a second, the hardware triggers the Vertical Blank interrupt, safely swapping frame buffer base addresses to eliminate tearing. Asynchronous inputs are decoded directly via the 6850 ACIA chip servicing IKBD interrupts.',
      keyDecisions: [
        {
          title: 'Cycle-Accurate 70 FPS VBL Synchronization',
          description:
            'Locked the frame presentation to the Atari ST monochrome/color monitor refresh cycle, eliminating tearing and ensuring constant gameplay speed regardless of entity count.'
        },
        {
          title: 'Direct Hardware Register Sound Synthesis',
          description:
            'Programmed the Yamaha YM2149 sound chip directly through 14 hardware registers to synthesize explosions, laser pulses, and engine hums with zero memory allocation.'
        },
        {
          title: 'Word-Aligned Bitplane Blitting & Dirty Clearing',
          description:
            'Used optimized 16-bit word blits and cleared only previously rendered sprite coordinates rather than wiping the full 32KB buffer each frame.'
        }
      ],
      challenges: [
        {
          title: 'CPU Budget Overruns with Multiple Active Aliens',
          description:
            'When 10+ alien landers, mutants, and projectiles were active, naive bounding-box checks caused frame drops. Solved by implementing spatial grid partitioning and dirty rect tracking.'
        },
        {
          title: 'Asynchronous IKBD Packet Desynchronization',
          description:
            'The Atari keyboard sends variable-length mouse and keyboard packets. Handled through an interrupt state machine that decodes raw packet headers without blocking the CPU.'
        }
      ],
      results: [
        'Solid 70 FPS double-buffered arcade gameplay running on authentic hardware / Steem emulator',
        'Complete sound effects suite generated on the Yamaha YM2149 chip',
        'Demonstrated mastery of low-level systems programming, ISRs, and hardware constraints'
      ]
    },
    section: 'other',
    tags: ['C / C++', '68000 Assembly', 'Systems Programming', 'Hardware ISRs', 'Concurrency', 'Game Development']
  },
  {
    slug: 'infinite-mind-games-wiki-docs',
    title: 'Infinite Mind Games – Wiki Docs',
    shortDescription:
      'Internal knowledge platform shipped for Infinite Mind Pictures: Quartz 4 + React + TypeScript with an automated Python image-optimization pipeline, accessible neurodivergent-friendly layouts, and continuous deployment to GitHub Pages.',
    highlight: 'Company-internal platform',
    longDescription: [
      'Developed an interactive digital garden and internal documentation platform for Infinite Mind Pictures using Quartz 4, TypeScript, and React. Built to streamline cross-functional collaboration, the wiki provides structured onboarding guides, game design documents, educational modules, and engineering roadmaps for developers, educators, and community partners.',
      'As a Web Development Intern at Infinite Mind Pictures, I helped lead development with an emphasis on accessibility and neurodivergent-friendly UI/UX design. The platform incorporates automated image optimization via Python (Pillow) scripts, interactive backlinks and local graph visualizations, fast full-text client-side search, and seamless continuous deployment to GitHub Pages.'
    ],
    highlights: [
      'Centralized knowledge base built on Quartz 4 with markdown notes, wiki-links, and interactive graph views',
      'Automated image compression pipeline using Python and Pillow integrated into build scripts',
      'Neurodivergent-friendly, high-contrast accessible layouts designed for clear information hierarchy',
      'Curriculum documentation supporting game design assets and community coding resources'
    ],
    description:
      'An interactive documentation site built with Quartz, featuring guides, learning modules, and development notes for Infinite Mind Games projects.',
    demoUrl: 'https://infinite-mind-pictures-inc.github.io/Infinite-Mind-Wiki/',
    thumbnail: wikiAssets.thumbnail,
    gallery: wikiAssets.gallery,
    section: 'featured',
    tags: ['Quartz 4', 'React', 'TypeScript', 'Documentation', 'Accessibility', 'UI/UX', 'Python', 'Web App']
  },
  {
    slug: 'fancy-pants-outfitters-react-demo',
    title: 'Fancy Pants Outfitters (React Demo)',
    shortDescription:
      'React storefront demo with cart management, simulated role-based auth, and Plotly sales analytics.',
    longDescription: [
      'Fancy Pants Outfitters is a responsive single-page e-commerce storefront and analytics dashboard built with React 18, TypeScript, Vite, Tailwind CSS, and DaisyUI. The application simulates a fashion retailer offering curated men\'s and women\'s apparel collections, trending styles, and accessories.',
      'Beyond product browsing, the application features an authentication simulation using pre-seeded accounts to demo user roles without requiring a backend server. It maintains a persistent shopping cart with interactive quantity adjustments, price calculations, and item removals. It also includes an executive sales dashboard powered by Plotly.js (react-plotly.js) visualizations that breaks down top-performing products, category revenue trends, and gender mix metrics.'
    ],
    highlights: [
      'Modern component-driven storefront built with React 18, TypeScript, Vite, Tailwind CSS, and DaisyUI',
      'Interactive shopping cart with item quantity controls, pricing totals, and local session persistence',
      'Executive sales dashboard with interactive Plotly.js charts for category distributions and product revenue analytics',
      'Simulated multi-role user authentication with seeded JSON account data',
      'Fully responsive layout with product detail modals, catalog pagination, and accessible UI controls'
    ],
    description:
      'React storefront demo with cart management, simulated role-based auth, and Plotly sales analytics.',
    demoUrl: 'https://acare3.github.io/4513_2_website/',
    section: 'other',
    tags: ['React', 'Frontend', 'TypeScript', 'Tailwind CSS', 'Plotly.js', 'E-commerce']
  },
  {
    slug: 'linux-shell-development',
    title: 'Linux Shell Development',
    shortDescription:
      'A custom Linux command-line shell built in C featuring process management, I/O redirection, piping, and signal handling.',
    highlight: 'fork / exec / pipe IPC',
    longDescription: [
      'Built as a comprehensive systems programming project for COMP 3659 (Operating Systems), this project implements a custom POSIX-compliant Linux shell in C. The shell provides an interactive command-line interface that mirrors core functionality of shells like Bash, managing process hierarchies and system resources through low-level Linux system calls.',
      'The implementation parses complex command strings into abstract execution trees, supporting tokenized arguments, path resolution, and execution via fork() and execvp(). The shell implements multi-stage inter-process communication pipelines (cmd1 | cmd2 | cmd3) using Linux pipes and file descriptor duplication (dup2()), handles input/output redirection (<, >, >>), tracks background jobs running with &, and manages OS signals like SIGINT (Ctrl+C) and SIGTSTP to protect parent shell stability.'
    ],
    highlights: [
      'Process lifecycle management implementing fork(), execvp(), waitpid(), and background job tracking',
      'Inter-process communication (IPC) supporting multi-command pipelining via pipe() and dup2()',
      'Robust I/O redirection for standard input, output, and append modes (<, >, >>)',
      'Asynchronous signal handling for SIGINT, SIGTSTP, and SIGCHLD to prevent zombie processes',
      'Built-in shell command implementations including cd, history, help, and exit'
    ],
    description:
      'Built a custom shell in C, handling concurrent commands and inter-process communication for a streamlined command-line experience.',
    githubUrl: 'https://github.com/axyl-casc/linux-shell?tab=readme-ov-file#linux-shell',
    section: 'other',
    tags: ['C / C++', 'Systems Programming', 'Linux', 'Concurrency', 'IPC']
  },
  {
    slug: 'cpu-scheduler',
    title: 'CPU Scheduler (Scheduler Designer)',
    shortDescription:
      'An interactive OS CPU scheduling visualizer featuring dynamic CPU state diagrams, Gantt charts, and statistical performance comparisons.',
    highlight: '5 scheduling algorithms',
    longDescription: [
      'Developed as a capstone project for COMP 3659 (Operating Systems) by Axyl and Kevin, Scheduler Designer is an interactive educational web application that simulates and visualizes how operating system CPU scheduling algorithms allocate processing time across competing tasks.',
      'Users can configure custom process workloads (specifying arrival times, burst durations, priority levels, and I/O interruption intervals) and simulate their execution across algorithms including First-Come First-Served (FCFS), Shortest Job First (SJF), Shortest Remaining Time First (SRTF), Priority Scheduling, and Round Robin (RR) with adjustable time slices. The tool generates dynamic Gantt charts, real-time CPU state transition diagrams (Ready, Running, Waiting), and box-plot distributions illustrating turnaround times, waiting times, and CPU utilization metrics.'
    ],
    highlights: [
      'Interactive simulation of 5 major CPU scheduling algorithms: FCFS, SJF, SRTF, Priority, and Round Robin',
      'Interactive Gantt chart timeline tracking process execution slices and I/O interrupt preemptions',
      'Real-time state machine diagrams illustrating transitions between Ready, Running, and Waiting queues',
      'Comprehensive metric calculation: turnaround time, waiting time, response time, and CPU utilization',
      'Custom workload designer with exportable configurations and comparative benchmarking plots'
    ],
    description: 'Run different CPU scheduling algorithms interactively and view the results afterwards.',
    demoUrl: 'https://axyl-casc.github.io/Scheduler-Designer/',
    section: 'other',
    tags: ['Algorithms', 'Visualization', 'JavaScript', 'Operating Systems', 'Tailwind CSS', 'Web App']
  },
  {
    slug: 'assembly-board-game',
    title: 'Compiled (iOS & Android Strategy Game)',
    shortDescription:
      'Commercial strategy game on the App Store and Google Play (8 languages) where players manipulate CPU registers in a shared cyclic loop, evaluate status flags, and pursue secret objectives. Built with React Native and TypeScript; 100% offline, no ads.',
    highlight: 'App Store & Google Play · 8 languages',
    longDescription: [
      'Compiled is an original strategy board game and native mobile application built for iOS and Android using React Native and TypeScript. The game translates fundamental low-level computer architecture (including 4-bit registers, cyclic instruction queues, status flags, and arithmetic overflow) into an accessible, competitive tabletop experience.',
      'Players stage instruction cards into a shared circular program loop (configured with 8, 12, or 16 memory slots) and step a shared 4-bit CPU through execution. The machine features four shared registers (R0 through R3) and four hardware status flags (Z: Zero, N: Negative, C: Carry, and V: Overflow). Because all players manipulate the exact same machine state, every staged instruction has immediate consequences: a command placed to advance your own agenda might inadvertently hand an opponent their victory condition or trigger arithmetic wraparound that derails the table.',
      'The application provides two core gameplay modes: singleplayer against calibrated CPU rivals (1 to 3 opponents with adjustable difficulty) and same-device pass-and-play multiplayer for 2 to 4 local players. A comprehensive 20-lesson interactive tutorial curriculum introduces players to number bases, two\'s complement, register moves, branching, and overflow traps. Built with a privacy-first architecture, Compiled features 100% offline local gameplay with zero ads, analytics trackers, or cloud accounts.'
    ],
    highlights: [
      'Live on the App Store and Google Play as a paid, ad-free title with about 40 monthly active players; localized in English, Korean, Simplified Chinese, Traditional Chinese, French, Spanish, Russian, and Japanese',
      'Peaked at #5 on Canada\'s Education Top Paid chart and #78 on Canada\'s All Apps Top Paid chart',
      'Native iOS and Android strategy game built with React Native and TypeScript, featuring high-DPI rendering and tactile haptic feedback',
      'Shared cyclic memory architecture (8, 12, or 16 slots) driving a deterministic virtual 4-bit CPU model',
      'Four shared general-purpose registers (R0–R3) and 4 status flags (Z: Zero, N: Negative, C: Carry, V: Overflow)',
      '31 executable instruction cards across 3 unlockable tiers: Basic (9), Intermediate (19), and Advanced (31)',
      'Dual play modes: Adaptive singleplayer against 1–3 CPU AI rivals and same-device Pass-and-Play local multiplayer (2–4 players)',
      'Interactive 20-lesson instructional curriculum teaching binary math, two\'s complement arithmetic, branch jumps, and sabotage',
      'Private objective engine requiring dual simultaneous condition checks at turn completion to secure victory',
      'Privacy-first engineering: 100% local device state persistence with zero ads, analytics SDKs, or cloud accounts'
    ],
    description:
      'Commercial strategy game on the App Store and Google Play (8 languages) where players manipulate CPU registers in a shared cyclic loop. React Native + TypeScript, fully offline.',
    demoUrl: 'https://axyl-casc.github.io/CompiledWebsite/',
    demoLabel: 'Project Website',
    appStoreUrl: 'https://apps.apple.com/us/app/compiled/id6829077065',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.compiled.game',
    traction: {
      asOf: 'Dec 2026',
      items: [
        { value: '#5', label: 'Peak — Canada Education Top Paid' },
        { value: '#78', label: 'Peak — Canada All Apps Top Paid' },
        { value: '~40', label: 'monthly active players' }
      ]
    },
    thumbnail: compiledAssets.playTab2,
    gallery: compiledAssets.gallery,
    storeRankings: compiledAssets.storeRankings,
    caseStudy: {
      overview:
        'Compiled is a mobile strategy game developed for iOS and Android that reimagines low-level assembly programming as a competitive tabletop board game. Players share a single cyclic memory buffer and four 4-bit registers, staging cards to trigger arithmetic, bitwise shifts, and conditional jumps while racing to fulfill secret objectives.',
      problem:
        'Most educational programming games either present dry syntactic quizzes or overwhelm players with complex sandbox environments that feel like work. The challenge was to isolate the genuine thrill of systems programming (the joy of clever bitwise tricks, the surprise of arithmetic overflow, and the puzzle of instruction ordering) and package it into a fast-paced, accessible mobile game that non-programmers and computer scientists alike can enjoy.',
      solution:
        'Designed a shared-state game loop where the "board" is an 8, 12, or 16-slot circular instruction queue and the "game pieces" are four 4-bit registers (R0–R3) with status flags (Z, N, C, V). Players take turns staging an instruction card into an open slot or overwriting existing code, then run the CPU. Because registers and memory are shared, every turn introduces emergent sabotage, tactical misdirection, and tense arithmetic calculations.',
      architectureDiagram: `┌────────────────────────────────────────────────────────┐
│               React Native Mobile UI                   │
│   (Program Board, Command Deck, Carousel, Dialogs)     │
└──────────────────────────┬─────────────────────────────┘
                           │ State Dispatch / Actions
┌──────────────────────────▼─────────────────────────────┐
│             Game Turn & Match Orchestrator             │
│    (Stage -> Review -> Advance -> Execute -> Check)    │
└──────────────────────────┬─────────────────────────────┘
                           │ Instruction Stream
┌──────────────────────────▼─────────────────────────────┐
│               Virtual 4-Bit CPU Engine                 │
│  ┌───────────────────┐  ┌─────────────┐  ┌───────────┐ │
│  │ ALU (Add/Sub/Bit) │  │ Registers   │  │ Flags     │ │
│  │ Signed & Unsigned │  │ (R0, R1,    │  │ (Z, N,    │ │
│  │ 2's Complement    │  │  R2, R3)    │  │  C, V)    │ │
│  └───────────────────┘  └─────────────┘  └───────────┘ │
│  ┌───────────────────────────────────────────────────┐ │
│  │ Cyclic Memory Loop (8 / 12 / 16 Slots, 5 BRA Max) │ │
│  └───────────────────────────────────────────────────┘ │
└──────────────────────────┬─────────────────────────────┘
                           │ State Queries & Evaluation
┌──────────────────────────▼─────────────────────────────┐
│          Heuristic CPU Rival & AI Engine               │
│  (Goal Evaluation, Sabotage Heuristics, Difficulty)    │
└──────────────────────────┬─────────────────────────────┘
                           │ Local Device Storage
┌──────────────────────────▼─────────────────────────────┐
│         AsyncStorage / Local Game State                │
│    (Curriculum Progress, Unlocked Tiers, Settings)     │
└────────────────────────────────────────────────────────┘`,
      architectureDescription:
        'The application uses a unidirectional data flow architecture optimized for 60 FPS mobile rendering. The Virtual CPU Engine implements strict 4-bit two\'s complement arithmetic and flag updates (Zero, Negative, Carry, Overflow), isolating core computer science logic from presentation. The Game Turn Orchestrator manages the 5-phase turn sequence (Stage, Review, Advance, Execute, Check), while the AI engine evaluates candidate card placements by simulating forward register outcomes against secret objective probability matrices.',
      keyDecisions: [
        {
          title: 'Shared-Register Zero-Sum Architecture',
          description:
            'Rather than giving each player an isolated board, all players manipulate the identical 4-bit register bank (R0–R3). This creates high-stakes tactical friction where any optimization for player A directly impacts player B\'s board state.'
        },
        {
          title: 'Cyclic Memory Loop with 5-Instruction Branch Bounds',
          description:
            'To prevent infinite execution loops while preserving the tactical power of branching (BRA -3 to +3), the execution engine limits consecutive branch chains to 5 instructions before advancing the Program Counter.'
        },
        {
          title: 'Strict 4-Bit Limits & Two\'s Complement Overflow',
          description:
            'Restricting values to 4 bits (-8 to +7 signed, 0 to 15 unsigned) makes mental math instant while producing frequent, dramatic arithmetic overflows that turn innocuous moves into game-changing surprises.'
        },
        {
          title: 'Store Operations & Localization',
          description:
            'Shipped as a paid, ad-free iOS and Android title on the App Store and Google Play with a no-data-collection declaration; localized into English, Korean, Simplified Chinese, Traditional Chinese, French, Spanish, Russian, and Japanese, with balance updates and tester credits driven by player feedback.'
        },
        {
          title: 'Zero-Telemetry, 100% Offline Architecture',
          description:
            'In strict adherence to digital minimalism and user privacy, the app contains zero ads, third-party analytics SDKs, or cloud accounts. All match states and tutorial progress are persisted strictly on-device.'
        }
      ],
      challenges: [
        {
          title: 'Accurate Flag Modeling (Carry vs. Overflow)',
          description:
            'Designing a clear distinction between unsigned carry (C) and signed two\'s complement overflow (V) required rigorous test suites to ensure that instructions like ADD #1 vs ADDU #1 set flags identically to real hardware architectures.'
        },
        {
          title: 'Balancing Heuristic AI Rivals under Imperfect Information',
          description:
            'Because players keep their victory objectives secret, CPU rivals evaluate moves using probabilistic heuristics, balancing progress toward their own objectives against disruptive sabotage of suspicious opponent moves.'
        },
        {
          title: 'Mobile-Optimized Cyclic Program Board UX',
          description:
            'Visualizing a cyclic memory track, 4 registers with binary/hex representations, and card hands on compact mobile displays required a responsive layout with smooth sliding transitions.'
        }
      ],
      results: [
        'App Store (iOS) and Google Play (Android) distribution: about 40 monthly active players across eight languages',
        'Peaked at #5 on Canada\'s Education Top Paid chart and #78 on Canada\'s All Apps Top Paid chart (Dec 2026)',
        'Engineered full 31-instruction card suite spanning Basic, Intermediate, and Advanced tiers',
        'Built interactive 20-lesson curriculum and full same-device pass-and-play multiplayer',
        'Official companion project website live at axyl-casc.github.io/CompiledWebsite'
      ],
      limitations: [
        'Pass-and-play local multiplayer only; no online matchmaking.',
        'Heuristic CPU rivals are tuned for enjoyable play, not provably optimal strategy.',
        'Small but real audience (~40 MAU): store discovery and retention are ongoing product work.'
      ]
    },
    section: 'featured',
    tags: ['iOS', 'Android', 'React Native', 'TypeScript', 'Assembly', 'Mobile App', 'Game Development', 'Education']
  },
  {
    slug: 'airplane-package-scheduler',
    title: 'Airplane Package Scheduler (TEMOO Cargo)',
    shortDescription:
      'TEMOO Cargo: A logistics route optimization simulator implemented in JavaScript and Haskell solving multi-constraint cargo scheduling.',
    highlight: 'Dijkstra + branch-and-cut',
    longDescription: [
      'TEMOO Cargo is an expedited air cargo logistics simulator developed to evaluate and compare imperative (JavaScript/Node.js) and functional (Haskell) programming paradigms when solving complex graph routing problems. The system models a commercial shipping network headquartered at a central hub airport with scheduled deliveries across Canadian destination nodes.',
      'The routing engine processes JSON distance matrices and flight constraints, accounting for airplane weight limits, cruise speed, fuel boundaries, package deadlines (strict 24-hour delivery windows), and mandatory round-trip return journeys. It employs shortest-path algorithms (Dijkstra and Floyd–Warshall) to navigate multi-hop trajectories, alongside backtracking and branch-and-cut optimization algorithms to discover schedules that minimize total flight distance and fuel consumption while guaranteeing zero late packages.'
    ],
    highlights: [
      'Dual implementation in JavaScript (Node.js) and pure functional Haskell for comparative paradigm analysis',
      'Graph-based airport network model using 2D distance matrices and multi-hop weighted paths',
      'Multi-constraint optimization: aircraft payload capacity, flight speed/range, and strict 24-hour package delivery deadlines',
      'Branch-and-cut / backtracking route permutation engine exploring global schedule efficiencies',
      'Comprehensive validation verifying zero payload overages and deadline adherence'
    ],
    description: 'Effectively calculates possible routes for airplanes to deliver packages with a version made in Javascript and Haskell.',
    githubUrl: 'https://github.com/axyl-casc/AirplaneGraphProject?tab=readme-ov-file#readme',
    section: 'other',
    tags: ['JavaScript', 'Haskell', 'Graph Algorithms', 'Optimization', 'Node.js']
  },
  {
    slug: 'daily-training-game',
    title: 'Daily Training Game',
    shortDescription:
      'A gamified daily habit tracker and training planner featuring rotating 7-day schedules, streak tracking, and a 3-day perspective.',
    highlight: '7-day rotating schedules',
    longDescription: [
      'Daily Training Game is a personal productivity web application built to support consistent daily habits, focused language acquisition, and technical skill development. Built with modular modern JavaScript and CSS, the application organizes goals into a rolling 3-day workflow: reviewing Yesterday\'s accomplishments, executing Today\'s active tasks, and previewing Tomorrow\'s schedule.',
      'The core system features dynamic 7-day schedule rotation with support for randomized objective pools, ensuring daily routines remain challenging without becoming monotonous. All progress, active daily streaks, and completion states are persisted locally in localStorage. The application also features a real-time countdown timer to midnight resets and interactive task check-offs that provide immediate positive feedback.'
    ],
    highlights: [
      'Rolling 3-day view showing Yesterday\'s completed log, Today\'s active priorities, and Tomorrow\'s preview',
      'Modular 7-day schedule configuration with support for randomized task pools to prevent training plateaus',
      'Persistent streak counter and progress tracking stored in browser localStorage',
      'Live countdown clock calculating time remaining until the next daily training cycle',
      'Clean, responsive distraction-free interface optimized for daily morning and evening reviews'
    ],
    description: 'A daily to-do list app I use for language learning and tracking whatever currently interests me.',
    demoUrl: 'https://axyl-casc.github.io/TrainingGame/',
    section: 'other',
    tags: ['Productivity', 'Habit Tracking', 'JavaScript', 'Tailwind CSS', 'Web App']
  },
  {
    slug: 'dice-simulator',
    title: 'Dice Simulator',
    shortDescription:
      'An interactive probability distribution calculator and dice simulation suite powered by Plotly.js.',
    highlight: 'Exact combinatorial math',
    longDescription: [
      'Dice Simulator is a mathematical analysis and visualization web application designed to compute and display exact probability distributions for arbitrary combinations of polyhedral dice. Built with vanilla JavaScript, modern CSS, and Plotly.js, the tool caters to tabletop game designers, statistical analysts, and gamers seeking precise mathematical insights into dice pool mechanics.',
      'Users can build custom dice bags using standard polyhedral dice (d4, d6, d8, d10, d12, d20, d100) as well as custom-sided dice with specific face values and static modifiers. The simulation engine calculates exact combinatorial frequencies, probability density functions, and cumulative distribution curves. Interactive Plotly charts visualize outcome spreads, expected values, standard deviations, and percentile thresholds alongside structured frequency tables.'
    ],
    highlights: [
      'Custom dice pool builder supporting standard polyhedrals, arbitrary face counts, and flat roll modifiers',
      'Exact combinatorial mathematics calculating probability mass functions and cumulative likelihoods',
      'Interactive Plotly.js visualization rendering distribution curves, variance bands, and outcome histograms',
      'Comprehensive statistical summary tables displaying mean, median, standard deviation, and min/max rolls',
      'Responsive dark-mode UI with fast client-side calculations and zero external server dependencies'
    ],
    description: 'Generate probability distribution tables from custom sets of dice.',
    demoUrl: 'https://axyl-casc.github.io/Dice-Simulator/',
    section: 'other',
    tags: ['Probability', 'Simulation', 'Visualization', 'Plotly.js', 'JavaScript', 'Web App']
  },
  {
    slug: 'axyl-casc-portfolio-website',
    title: 'axyl-casc.github.io (Portfolio Website)',
    shortDescription:
      'The open-source repository for this personal developer portfolio built with React 18, TypeScript, Tailwind CSS, and DaisyUI.',
    highlight: 'HSV tag engine',
    longDescription: [
      'This repository contains the complete source code for my personal developer portfolio website. Built using React 18, TypeScript, Vite, Tailwind CSS, and DaisyUI, the site showcases my software engineering projects, technical skill proficiencies, academic background, and personal hobbies in a modern, responsive single-page application.',
      'Key architectural features include custom animated SVG background waves, an accessible keyboard navigation system with skip links, a persistent light/dark theme toggle backed by localStorage, and an interconnected tagging system. The tag engine dynamically computes harmonic HSV color hues for each technology tag, enabling visitors to filter and explore related projects, work experiences, academic coursework, and hobbies across the entire site with ease.'
    ],
    highlights: [
      'Modern React 18 and TypeScript architecture bundled with Vite for fast HMR and optimized production builds',
      'Custom utility-first styling with Tailwind CSS and DaisyUI themed components',
      'Dynamic HSV tag color generation and bidirectional cross-referenced tag filtering pages',
      'Multi-layer animated background waves with smooth performance across all viewports',
      'Accessible design with ARIA landmark regions, focus styling, and keyboard shortcut support'
    ],
    description: 'The source repository for this portfolio website, built with React, TypeScript, and Tailwind CSS.',
    githubUrl: 'https://github.com/axyl-casc/portfolio_code?tab=readme-ov-file#readme',
    section: 'other',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Git', 'Portfolio', 'Web App']
  },
  {
    slug: 'go-library',
    title: 'Go Library',
    shortDescription:
      'An offline-first desktop bookshelf for Go literature and game records built with React, Node.js, Express, and SQLite.',
    highlight: 'Filesystem indexing + thumbnails',
    longDescription: [
      'Go Library is an offline-first digital bookshelf application built to organize, index, and study Baduk/Go literature and game records. Built with a React + Vite frontend and a Node.js + Express backend (TypeScript, better-sqlite3), the application allows enthusiasts to manage their personal collection of Go books, magazines, and match records.',
      'The backend automatically monitors the local filesystem using chokidar, indexing PDF, SGF, and HTML documents and generating cover thumbnails asynchronously using pdfjs-dist and node-canvas. The rich frontend shelf includes live search, category filtering, reading progress tracking, and custom bookmarks with notes. It features specialized viewers, including a multi-page PDF reader, an SGF game tree board powered by Besogo with autoplay and node favoriting, and multi-user profile isolation for shared family computers.'
    ],
    highlights: [
      'Full-stack offline architecture with React + Vite frontend, Express backend, and SQLite data persistence',
      'Automated filesystem indexing with chokidar and background thumbnail rendering (pdfjs-dist + node-canvas)',
      'Integrated multi-format viewers: interactive SGF game tree board (Besogo), PDF reader with bookmarks, and sanitized HTML viewer',
      'Per-document reading position tracking, user favorites, and recent history caching',
      'Isolated multi-user profile switching without external authentication requirements'
    ],
    description: 'Offline-first bookshelf for Go materials, with search, bookmarks, and resume tracking across PDF/SGF/HTML files.',
    githubUrl: 'https://github.com/axyl-casc/GoLibrary?tab=readme-ov-file#go-library',
    section: 'other',
    tags: ['Node.js', 'React', 'SQLite', 'Offline-first', 'Desktop App', 'Express.js']
  },
  {
    slug: 'the-warring-varini',
    title: 'The Warring Varini',
    shortDescription:
      'Full-scale turn-based tribe simulation built in VB.NET WinForms for a 2019 International Aboriginal Studies final project, set from 50 BC with procedurally generated people, tribal AI, combat, negotiation, building, scouting, and a tile-based world map.',
    highlight: 'Full-scale tribe simulation',
    longDescription: [
      'The Warring Varini is a full-scale turn-based tribe simulation built in VB.NET with Windows Forms for a 2019 International Aboriginal Studies final project. Set from 50 BC, it follows the Varini (Warini), a Germanic tribe of the Suevi confederation in northern Germany, as they migrate, negotiate, fight, and survive against Roman, Saxon, Hun, Semnone, and neighbouring tribes. Each turn moves the calendar toward and into AD, while AI tribes adapt and upgrade over time.',
      'Rather than abstract army counters, the game simulates a living population: every person has a name, gender, age, role, origin, faith, family ties, and personal attributes that shape the tribe as a whole. Players celebrate to maintain morale, construct farms, barracks, and abodes, travel across a tile-based world map parsed from a text file, scout adjacent regions, fight neighbouring tribes, and negotiate for knowledge or recruits. A companion HTML almanac documents the history, gods, and design rationale.'
    ],
    highlights: [
      'Full-scale turn-based simulation spanning 50 BC into AD, with AI tribes that adapt and upgrade over time',
      'Procedurally generated population with names, roles, family ties, faith, and personal attributes',
      'Individual people and relationships shape each tribe rather than abstract army counters',
      'Tile-based world map with terrain collision, scouting reports, and construction',
      'Diplomacy, combat, celebration, building, and travel systems',
      'WinForms action screens for the map, scouting, negotiation, and battle',
      'Object-oriented VB.NET architecture with data-driven world and name files',
      'Companion HTML almanac covering Varini history, gods, and references'
    ],
    description:
      'Full-scale turn-based VB.NET WinForms tribe simulation set from 50 BC, with procedurally generated people, tribal AI, combat, negotiation, and a tile-based world map.',
    demoUrl: 'https://axyl-casc.github.io/Varini/',
    demoLabel: 'Project Website',
    githubUrl: 'https://github.com/axyl-casc/Varini',
    thumbnail: variniAssets.thumbnail,
    gallery: variniAssets.gallery,
    caseStudy: {
      overview:
        'A full-scale turn-based simulation of the Varini, a Germanic tribe of the Suevi, set from 50 BC. The WinForms application models individual people, tribal politics, and a tile-based world, with the goal of showing the Varini perspective rather than presenting history as a static essay.',
      problem:
        "The assignment asked for an International Aboriginal Studies project about a historical people. Text and slides could explain the Varini, but not convey the pressure of migration, the fragility of tribal politics, or how individual lives and relationships shape a group's survival. The challenge was to make those systems tangible in a short student project.",
      solution:
        'Built a full-scale WinForms simulation around an object-oriented model: individuals form tribes, tribes occupy and act on a tile-based map, and the player manages morale, construction, travel, scouting, combat, and negotiation across a multi-era turn loop. A companion HTML site documents the history and references.',
      architectureDiagram: `┌────────────────────────────────────────────────────────┐
│                     WinForms UI                        │
│  (Main Menu, Game, Map, Combat, Negotiation, Scout)    │
└──────────────────────────┬─────────────────────────────┘
                           │ Actions / Refresh
┌──────────────────────────▼─────────────────────────────┐
│                   Game Controller                      │
│      (Turn Loop, Calendar, Random Events, State)       │
└──────────────────────────┬─────────────────────────────┘
                           │ Updates
┌──────────────────────────▼─────────────────────────────┐
│                  Tribe / Person                        │
│   (Population, Roles, Faith, Relationships, AI)        │
└──────────────────────────┬─────────────────────────────┘
                           │ Occupancy
┌──────────────────────────▼─────────────────────────────┐
│                     Map / Tile                         │
│   (Text-Map Parser, Terrain, Movement, Construction)   │
└──────────────────────────┬─────────────────────────────┘
                           │ Loaded Content
┌──────────────────────────▼─────────────────────────────┐
│                     Data Files                         │
│     (map.txt, names/*.txt, data/info/*.html)           │
└────────────────────────────────────────────────────────┘`,
      architectureDescription:
        'The Game form owns the session and drives each turn: it advances the calendar, triggers random events, updates every tribe, and refreshes the map and scout views. Person models the individuals who make up a tribe, while Tribe derives its identity from its members and handles diplomacy and AI behavior. Map parses a text grid into tiles, checks movement, and tracks occupants and buildings. The action screens are WinForms dialogs over those models, and the About window embeds local HTML history pages.',
      keyDecisions: [
        {
          title: 'Simulate Individuals Instead of Army Counters',
          description:
            'Every person is modeled with a name, role, family ties, faith, and personal attributes, so the tribe feels like a living population rather than a single health bar.'
        },
        {
          title: 'Derived Tribe Strength',
          description:
            "A tribe's overall strength comes from the people who make it up, tying recruitment, morale, and losses directly to the simulation instead of a separate abstract score."
        },
        {
          title: 'Data-Driven World Content',
          description:
            'The world map, name pools, and history pages live as editable data files, making the simulation easy to extend without recompiling the core logic.'
        },
        {
          title: 'Modal Action Screens',
          description:
            'Combat, negotiation, scouting, and the map are separate WinForms dialogs, keeping each interaction focused while the main game window tracks the turn and population.'
        },
        {
          title: 'Historical Pressure as a Difficulty Curve',
          description:
            "AI tribes reinforce and upgrade as the calendar advances, turning the Varini's historical decline into the game's late-game pressure."
        }
      ],
      challenges: [
        {
          title: 'Keeping a Living Population Legible',
          description:
            'With many people, roles, and relationships in play, the UI has to surface enough detail for decisions without overwhelming the player.'
        },
        {
          title: 'Balancing Interlocking Systems',
          description:
            'Faith, gold, morale, construction, and tribal strength all affect one another, so tuning one system without undermining another was the central design challenge.'
        },
        {
          title: 'Grounding Mechanics in History',
          description:
            'Celebrations, gods, tribal diplomacy, and migration pressure were tied back to research and references so the simulation reflected the Varini perspective.'
        }
      ],
      results: [
        'Completed and published the full VB.NET solution on GitHub with a companion HTML history site and references',
        'Implemented an end-to-end simulation with procedural people, tribal AI, economy, construction, combat, negotiation, scouting, and travel',
        'Shipped in 2019 as a final project for International Aboriginal Studies'
      ],
      limitations: [
        'Windows-only .NET Framework 4.7.2 WinForms build with no save/load or cross-platform support.',
        'Text-first presentation using an ASCII map, list boxes, and system dialogs; there is no art or audio.',
        "No formal win state: the run ends when the player's tribe is wiped out, and escalating AI pressure is the de facto endgame.",
        'Historical scope is introductory and grounded by the companion HTML references rather than a full scholarly model.'
      ]
    },
    section: 'other',
    tags: ['VB.NET', 'Visual Basic', '.NET Framework', 'WinForms', 'Game Development', 'Simulation', 'Procedural Generation', 'Historical', 'OOP', 'Desktop App', 'Windows']
  },
  {
    slug: 'egyptian-glyphs',
    title: 'Egyptian Glyphs',
    shortDescription:
      'A Java 17 console program that prints random Egyptian hieroglyphs by hand-encoding Unicode code points as UTF-16 surrogate pairs, built as a hands-on exercise in binary and hexadecimal math.',
    highlight: 'UTF-16 surrogate math by hand',
    longDescription: [
      'Egyptian Glyphs is a compact Java console program that prints a 10×20 grid of random hieroglyphs from the Unicode Egyptian Hieroglyphs block (U+13000–U+13110). Each run selects random code points in that range and rebuilds them as printable characters.',
      'Rather than delegating supplementary code-point encoding to the JDK, the program performs the UTF-16 conversion itself: it subtracts the supplementary-plane base (0x10000), converts the result to binary with BigInteger, splits the 20-bit offset into two 10-bit halves, adds the high- and low-surrogate bases (0xD800 and 0xDC00), and concatenates the resulting surrogate pair. The project was built mainly as a learning exercise to work through number-base conversion and character encoding by hand; it has no external dependencies and keeps all of the logic in a single class.'
    ],
    highlights: [
      'Hand-builds UTF-16 surrogate pairs instead of delegating supplementary code-point encoding to the JDK',
      'Converts hexadecimal offsets to binary with BigInteger, then splits the 20-bit value into two 10-bit halves',
      'Adds the 0xD800 and 0xDC00 surrogate bases and reassembles each glyph from its two halves',
      'Prints a fresh 10×20 grid of real Egyptian hieroglyphs (U+13000–U+13110) on every run',
      'Single-class Java 17 Eclipse project with no external dependencies'
    ],
    description:
      'A Java 17 console program that generates random Egyptian hieroglyphs by hand-encoding Unicode code points as UTF-16 surrogate pairs.',
    githubUrl: 'https://github.com/axyl-casc/EgyptianGlyphs',
    thumbnail: egyptianGlyphsAssets.thumbnail,
    gallery: egyptianGlyphsAssets.gallery,
    section: 'other',
    tags: ['Java', 'Unicode', 'Character Encoding', 'Mathematics', 'Console App']
  },
  // Hardware and infrastructure projects follow the existing software entries.
  // Photographs can be added through thumbnail and gallery using projectAssets.ts.
  {
    slug: 'custom-pc-builds-operating-systems',
    title: 'Custom PC Builds & Operating System Configuration',
    shortDescription:
      'I built and configured multiple custom computers with Windows and Linux, exploring dual boot, graphical desktops, CLI-only installations, and headless administration.',
    highlight: 'Dual-boot & headless Linux',
    longDescription: [
      'I have built numerous custom desktop computers from individual components, working through component selection, hardware compatibility, assembly, operating system installation, and troubleshooting. These builds gave me practical experience with processors, motherboards, memory, storage, and peripherals as parts of a complete computing system.',
      'Beyond hardware assembly, I have installed and configured Windows and Linux across different machines. I have also set up dual-boot environments with multiple operating systems on the same computer, selectable during startup, and explored BIOS/UEFI settings, boot configuration, and storage partitioning.',
      'I have worked with graphical desktop environments, CLI-only installations without a graphical desktop, and headless computers operated without locally connected displays or input peripherals. Headless operation and CLI-only installation describe different aspects of a system, and my experience includes both.',
      'Working with minimal installations and command-line interfaces helped me understand operating system behavior beyond the graphical interface. Troubleshooting hardware compatibility, installation failures, and boot problems developed my ability to configure and maintain different computing environments.'
    ],
    highlights: [
      'I selected compatible components and assembled numerous custom desktop computers.',
      'I installed and configured Windows and Linux across multiple machines.',
      'I created dual-boot environments with operating systems selectable at startup.',
      'I explored BIOS/UEFI settings, boot processes, and storage partitioning.',
      'I configured graphical desktop environments and CLI-only installations.',
      'I worked with headless systems without locally connected displays or input devices.',
      'I troubleshot hardware compatibility, operating system installation, and boot problems.'
    ],
    section: 'other',
    tags: ['Hardware', 'Operating Systems', 'Windows', 'Linux', 'System Administration', 'Dual Boot', 'BIOS / UEFI', 'Storage Partitioning', 'CLI', 'Headless Computing', 'Troubleshooting']
  },
  {
    slug: 'raspberry-pi-handheld-computer',
    title: 'Custom Raspberry Pi Handheld Computer',
    shortDescription:
      'I designed and built a Raspberry Pi handheld computer with a custom 3D-printed enclosure, combining Linux configuration, embedded computing, and physical hardware prototyping.',
    highlight: '3D-printed enclosure',
    longDescription: [
      'I designed and built a custom handheld computer around a Raspberry Pi, using a custom 3D-printed enclosure to create a portable computing device. This completed build combined hardware assembly, physical prototyping, and Linux system configuration.',
      'Integrating the computing hardware into a compact enclosure gave me hands-on experience with component placement and the relationship between physical hardware constraints and software configuration. I explored how to bring individual components together into a complete small-form-factor computer.',
      'I developed the device independently, years before the Steam Deck was released. It shares the general concept of a portable handheld computer with later devices, but its design was developed before the Steam Deck existed.',
      'The project helped me connect embedded computing, 3D printing, and operating system configuration through a practical hardware build.'
    ],
    highlights: [
      'I built a portable computer around Raspberry Pi hardware.',
      'I used a custom 3D-printed enclosure to create a handheld form factor.',
      'I experimented with physical component placement and hardware integration in a compact design.',
      'I worked with Linux and Raspberry Pi system configuration.',
      'I combined embedded computing, hardware assembly, and physical prototyping in a completed build.'
    ],
    section: 'other',
    tags: ['Raspberry Pi', 'Linux', '3D Printing', 'Embedded Systems', 'Hardware', 'Hardware Integration', 'Physical Prototyping', 'Portable Computing']
  },
  {
    slug: 'debian-home-lab-self-hosted-server',
    title: 'Debian Home Lab & Self-Hosted Server',
    shortDescription:
      'I built and maintain a dedicated physical Debian server for web hosting, multiplayer game servers, application deployment, and ongoing backend and networking experiments.',
    highlight: 'Self-hosted services & SSH',
    longDescription: [
      'I built and configured a dedicated physical server computer running Debian Linux. It serves as my ongoing personal home lab, self-hosted infrastructure platform, and programming experimentation environment, separate from my primary development computer.',
      'The machine hosts web services and dedicated servers for multiple multiplayer games. I also use it to deploy personal projects, test applications, and experiment with backend services and server-side technologies.',
      'Maintaining this server gives me hands-on experience with the infrastructure underneath software applications. I work with Linux command-line administration, server configuration, networking, and remote management through SSH, and troubleshoot service configuration, deployment, and operating system problems.',
      'I continue to expand the home lab as I explore programming languages, web technologies, and networking configurations. It is a reusable, general-purpose environment for hosting services and running software experiments.'
    ],
    highlights: [
      'I built and configured a dedicated physical server and installed Debian Linux.',
      'I administer the system through Linux command-line tools and remote access with SSH.',
      'I host web services, personal applications, and dedicated servers for multiple multiplayer games.',
      'I use the machine to deploy and test programming projects in a separate Linux environment.',
      'I experiment with backend services, server-side applications, and networking configurations.',
      'I maintain persistent services and troubleshoot configuration, deployment, and operating system problems.',
      'I continue to develop the server as a general-purpose home lab for software experiments.'
    ],
    section: 'other',
    tags: ['Debian Linux', 'Linux', 'System Administration', 'Networking', 'Self-Hosting', 'Server', 'SSH', 'CLI', 'Hosting', 'Game Servers', 'Application Deployment', 'Backend']
  }
];
