import profilePicture from './assets/images/pfp/resized_pfp.jpeg';
import { apps } from './apps';
import { hobbies } from './hobbies';
import { projects } from './projects';
import type { Route } from './router';
import { getTagEntries, tagItemCount } from './tagRegistry';
import type { BreadcrumbItem, Hobby, Project } from './types';

export const SITE_URL = 'https://axyl-casc.github.io';
export const SITE_NAME = 'Axyl Carefoot-Schulz';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';

const HOME_TITLE = `${SITE_NAME} | Software Developer | Full-Stack & Applied AI`;
const DEFAULT_OG_ALT =
  'Axyl Carefoot-Schulz, software developer in Calgary specializing in full-stack development and applied AI.';
const HOME_DESCRIPTION =
  'Calgary software developer building full-stack web apps and applied AI tools. Explore Companion Baduk, the Infinite Mind Pictures wiki and GoGuesser.';
const INDEX_ROBOTS = 'index, follow, max-image-preview:large';
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PROJECT_DESCRIPTION_OVERRIDES: Record<string, string> = {
  'beginner-go-ai-game':
    'See how Companion Baduk compares a KataGo recommendation with a move a beginner can explain. Explore the Python engine behind this offline Go tutor on Steam.',
  goguesser:
    'Watch GoGuesser players vote on the next move in real time. Try the Node.js and Socket.IO demo with a display name. No account required.',
  'anscombes-quartet-research':
    "Presented research replicating Anscombe's Quartet with vectorized regression, statistical visualization, and exploratory data analysis in Python.",
  'infinite-mind-games-wiki-docs':
    'An accessibility-focused internal wiki and knowledge platform built with Quartz 4, React, and TypeScript for Infinite Mind Pictures.',
  'assembly-board-game':
    'Compiled is a commercial iOS and Android strategy game on the App Store and Google Play that teaches assembly through a shared CPU simulator. React Native, offline, 8 languages.',
  'defender-remake-atari-st':
    'An Atari ST remake of Defender in C and 68000 assembly with VBL-synced double buffering, custom IKBD interrupts, and YM2149 sound synthesis.',
  'fancy-pants-outfitters-react-demo':
    'A React 18 storefront demo with cart management, simulated role-based authentication, and interactive Plotly sales analytics.',
  'linux-shell-development':
    'A custom Linux shell in C with fork/exec process management, pipes, I/O redirection, background jobs, and signal handling.',
  'cpu-scheduler':
    'An interactive operating systems visualizer for FCFS, SJF, SRTF, priority, and round-robin CPU scheduling with Gantt charts and metrics.',
  'daily-training-game':
    'A gamified daily habit tracker with rotating 7-day schedules, streak tracking, and a rolling three-day planning view.',
  'dice-simulator':
    'An interactive probability calculator for custom dice pools with exact combinatorial distributions and Plotly.js visualizations.',
  'axyl-casc-portfolio-website':
    'The open-source source code for this portfolio: React 18, TypeScript, Vite, Tailwind CSS, and a cross-referenced tag engine.',
  'go-library':
    'An offline-first desktop bookshelf for Go literature and game records built with React, Node.js, Express, and SQLite.',
  'the-warring-varini':
    'The Warring Varini is a full-scale turn-based VB.NET WinForms tribe simulation set from 50 BC, with procedurally generated people, tribal AI, combat, negotiation, and a tile-based world map.',
  'custom-pc-builds-operating-systems':
    'Hands-on custom PC builds covering Windows and Linux installation, dual boot, BIOS/UEFI configuration, CLI-only setups, and headless administration.',
  'raspberry-pi-handheld-computer':
    'A custom Raspberry Pi handheld computer with a 3D-printed enclosure, Linux configuration, and embedded hardware integration.',
  'debian-home-lab-self-hosted-server':
    'A dedicated Debian home lab for web hosting, multiplayer game servers, application deployment, SSH administration, and networking experiments.',
  'egyptian-glyphs':
    'A Java console program that generates random Egyptian hieroglyphs by hand-building UTF-16 surrogate pairs from Unicode code points.'
};

const PROJECT_TITLE_OVERRIDES: Record<string, string> = {
  'assembly-board-game': 'Compiled — Mobile Strategy Game',
  'custom-pc-builds-operating-systems': 'Custom PC Builds & OS Configuration'
};

const PROJECT_DATE_PUBLISHED: Record<string, string> = {
  'beginner-go-ai-game': '2026-10-23'
};

export type SeoData = {
  title: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article' | 'profile';
  image: string;
  imageAlt: string;
  imageType?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string;
  priority: number;
  jsonLd?: Record<string, unknown>;
};

export function absoluteUrl(pathname: string) {
  if (/^https?:\/\//i.test(pathname)) {
    return pathname;
  }

  return `${SITE_URL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

function truncate(text: string, maxLength = 158) {
  const clean = text.replace(/\s+/g, ' ').trim();

  if (clean.length <= maxLength) {
    return clean;
  }

  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');

  return `${cut.slice(0, lastSpace > maxLength * 0.6 ? lastSpace : maxLength - 1).trimEnd()}…`;
}

function imageMimeType(url: string) {
  if (/\.png$/i.test(url)) return 'image/png';
  if (/\.jpe?g$/i.test(url)) return 'image/jpeg';
  if (/\.webp$/i.test(url)) return 'image/webp';
  if (/\.avif$/i.test(url)) return 'image/avif';
  if (/\.gif$/i.test(url)) return 'image/gif';
  return undefined;
}

function projectImages(project: Project) {
  const images = [project.thumbnail, ...(project.gallery?.map((image) => image.src) ?? [])]
    .filter((image): image is string => Boolean(image))
    .map(absoluteUrl);

  return [...new Set(images)].slice(0, 6);
}

function projectSameAs(project: Project) {
  const urls = [
    project.githubUrl,
    project.demoUrl,
    project.appStoreUrl,
    project.playStoreUrl,
    project.downloadUrl,
    project.projectUrl
  ].filter((url): url is string => Boolean(url));

  return [...new Set(urls)];
}

function projectOperatingSystem(project: Project) {
  const systems = ['Windows', 'Android', 'iOS', 'Linux', 'macOS'].filter((system) =>
    project.tags.includes(system)
  );

  if (systems.length > 0) {
    return systems.join(', ');
  }

  if (project.tags.includes('Web App') || project.tags.includes('Real-time Web') || project.tags.includes('E-commerce')) {
    return 'Web';
  }

  if (project.tags.includes('Desktop App')) {
    return 'Windows';
  }

  return undefined;
}

function projectSchemaType(project: Project) {
  if (project.slug === 'goguesser') {
    return ['VideoGame', 'WebApplication'];
  }

  if (
    project.slug === 'beginner-go-ai-game' ||
    project.slug === 'assembly-board-game' ||
    project.tags.includes('Game Development')
  ) {
    return ['VideoGame', 'SoftwareApplication'];
  }

  if (
    project.tags.includes('Web App') ||
    project.tags.includes('Real-time Web') ||
    project.tags.includes('E-commerce')
  ) {
    return 'WebApplication';
  }

  if (project.tags.includes('Desktop App')) {
    return 'SoftwareApplication';
  }

  return 'CreativeWork';
}

function projectApplicationCategory(project: Project) {
  if (
    project.slug === 'beginner-go-ai-game' ||
    project.slug === 'assembly-board-game' ||
    project.slug === 'goguesser' ||
    project.tags.includes('Game Development')
  ) {
    return 'GameApplication';
  }

  if (
    project.tags.includes('Web App') ||
    project.tags.includes('Real-time Web') ||
    project.tags.includes('E-commerce')
  ) {
    return 'WebApplication';
  }

  return undefined;
}

function graph(...nodes: Array<Record<string, unknown> | undefined>) {
  return nodes.filter((node): node is Record<string, unknown> => Boolean(node));
}

function personJsonLd(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_NAME,
    jobTitle: 'Software Developer',
    description:
      'Software developer in Calgary, Alberta, building full-stack web applications, explainable AI systems and on-device language tools.',
    url: `${SITE_URL}/`,
    email: 'mailto:axylschulz0@gmail.com',
    image: absoluteUrl(profilePicture),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Calgary',
      addressRegion: 'AB',
      addressCountry: 'CA'
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Mount Royal University',
      url: 'https://www.mtroyal.ca/'
    },
    knowsAbout: [
      'Applied AI',
      'Explainable AI',
      'On-device LLMs',
      'TypeScript',
      'React',
      'Python',
      'Node.js',
      'Electron',
      'SQLite',
      'Monte Carlo Tree Search',
      'Game Development',
      'Go (Baduk)'
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Software Developer',
      occupationalCategory: 'Software Development'
    },
    knowsLanguage: ['English'],
    sameAs: [
      'https://github.com/axyl-casc',
      'https://www.linkedin.com/in/axyl-carefoot-schulz-7b3024200/'
    ]
  };
}

function websiteJsonLd(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID }
  };
}

function profilePageJsonLd(): Record<string, unknown> {
  return {
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profile`,
    url: `${SITE_URL}/`,
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: { '@id': PERSON_ID },
    inLanguage: 'en'
  };
}

function collectionPageJsonLd(
  canonicalUrl: string,
  title: string,
  description: string,
  about?: string
): Record<string, unknown> {
  return {
    '@type': 'CollectionPage',
    '@id': `${canonicalUrl}#page`,
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: 'en',
    ...(about ? { about: { '@type': 'Thing', name: about } } : {})
  };
}



function itemListJsonLd(
  canonicalUrl: string,
  name: string,
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  const uniqueItems = new Map<string, { name: string; path: string }>();

  items.forEach((item) => uniqueItems.set(`${item.path}|${item.name}`, item));

  const list = [...uniqueItems.values()];

  return {
    '@type': 'ItemList',
    '@id': `${canonicalUrl}#items`,
    name,
    numberOfItems: list.length,
    itemListElement: list.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path)
    }))
  };
}

function projectJsonLd(project: Project, canonicalUrl: string): Record<string, unknown> {
  const images = projectImages(project);
  const sameAs = projectSameAs(project);
  const operatingSystem = projectOperatingSystem(project);
  const applicationCategory = projectApplicationCategory(project);
  const datePublished = PROJECT_DATE_PUBLISHED[project.slug];

  return {
    '@type': projectSchemaType(project),
    '@id': `${canonicalUrl}#project`,
    url: canonicalUrl,
    name: project.title,
    headline: project.title,
    description: project.shortDescription || project.description || '',
    image: images.length > 0 ? images : [absoluteUrl(DEFAULT_OG_IMAGE)],
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`
    },
    isPartOf: { '@id': WEBSITE_ID },
    mainEntityOfPage: canonicalUrl,
    inLanguage: 'en',
    keywords: project.tags.join(', '),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(operatingSystem ? { operatingSystem } : {}),
    ...(applicationCategory ? { applicationCategory } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(project.pdfUrl
      ? {
          associatedMedia: {
            '@type': 'MediaObject',
            contentUrl: absoluteUrl(project.pdfUrl),
            encodingFormat: 'application/pdf'
          }
        }
      : {})
  };
}

function hobbyJsonLd(hobby: Hobby, canonicalUrl: string): Record<string, unknown> {
  return {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#page`,
    url: canonicalUrl,
    name: hobby.title,
    description: hobby.shortDescription || hobby.description || '',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@type': 'Thing', name: hobby.title },
    author: { '@id': PERSON_ID },
    inLanguage: 'en'
  };
}

function breadcrumbJsonLd(route: Route): Record<string, unknown> | undefined {
  const items = getBreadcrumbs(route);

  if (items.length === 0) {
    return undefined;
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(route.canonicalPath)}#breadcrumbs`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href)
    }))
  };
}

export function getBreadcrumbs(route: Route): BreadcrumbItem[] {
  const home: BreadcrumbItem = { label: 'Home', href: '/' };

  switch (route.kind) {
    case 'home':
      return [];
    case 'apps':
      return [home, { label: 'Apps', href: '/apps', current: true }];
    case 'projects':
      return [home, { label: 'Projects', href: '/other_projects', current: true }];
    case 'project':
      return [
        home,
        {
          label: 'Projects',
          href: route.project.section === 'featured' ? '/#projects' : '/other_projects'
        },
        { label: route.project.title, href: route.canonicalPath, current: true }
      ];
    case 'hobbies':
      return [home, { label: 'Hobbies', href: '/other_hobbies', current: true }];
    case 'hobby':
      return [
        home,
        {
          label: 'Hobbies',
          href: route.hobby.section === 'featured' ? '/#hobbies' : '/other_hobbies'
        },
        { label: route.hobby.title, href: route.canonicalPath, current: true }
      ];
    case 'tech-stack':
      return [home, { label: 'Tech Stack', href: '/tech-stack', current: true }];
    case 'tag':
      return [home, { label: `Tag: ${route.tag}`, href: route.canonicalPath, current: true }];
    case 'not-found':
      return [home, { label: 'Page not found', href: route.canonicalPath, current: true }];
  }
}

function defaultImageSeo() {
  return {
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    imageAlt: DEFAULT_OG_ALT,
    imageType: 'image/jpeg',
    imageWidth: 1200,
    imageHeight: 630
  };
}

export function getSeo(route: Route): SeoData {
  switch (route.kind) {
    case 'home': {
      return {
        title: HOME_TITLE,
        description: HOME_DESCRIPTION,
        canonicalPath: '/',
        canonicalUrl: `${SITE_URL}/`,
        robots: INDEX_ROBOTS,
        ogType: 'website',
        ...defaultImageSeo(),
        keywords:
          'Axyl Carefoot-Schulz, Software Developer, Full-Stack Developer, Applied AI, TypeScript, React, Python, Node.js, On-device LLM, Calgary',
        priority: 1,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [personJsonLd(), websiteJsonLd(), profilePageJsonLd()]
        }
      };
    }

    case 'apps': {
      const title = `Apps — Compiled & Companion Baduk | ${SITE_NAME}`;
      const description = truncate(
        'Two apps by Axyl Carefoot-Schulz: Compiled, a strategy board game for iOS and Android, and Companion Baduk, a Go-learning game for Windows on Steam.'
      );
      const canonicalUrl = absoluteUrl('/apps');
      const items = apps.map((app) => ({
        name: app.name,
        path: app.links.find((link) => link.kind === 'website')?.href ?? app.links[0].href
      }));

      return {
        title,
        description,
        canonicalPath: '/apps',
        canonicalUrl,
        robots: INDEX_ROBOTS,
        ogType: 'website',
        ...defaultImageSeo(),
        keywords:
          'Compiled, Companion Baduk, Axyl Carefoot-Schulz, iOS strategy game, Android strategy game, Steam Go game, Baduk app',
        priority: 0.9,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph(
            collectionPageJsonLd(canonicalUrl, title, description, 'Independent apps'),
            itemListJsonLd(canonicalUrl, 'Apps by Axyl Carefoot-Schulz', items),
            breadcrumbJsonLd(route)
          )
        }
      };
    }

    case 'projects': {
      const title = `Software Projects & Case Studies | ${SITE_NAME}`;
      const description = truncate(
        'Explore software projects and case studies by Axyl Carefoot-Schulz: systems programming, full-stack web services, mobile games, desktop tools, hardware builds, and self-hosted infrastructure.'
      );
      const canonicalUrl = absoluteUrl('/other_projects');
      const items = projects
        .filter((project) => project.section === 'other')
        .map((project) => ({ name: project.title, path: `/projects/${project.slug}` }));

      return {
        title,
        description,
        canonicalPath: '/other_projects',
        canonicalUrl,
        robots: INDEX_ROBOTS,
        ogType: 'website',
        ...defaultImageSeo(),
        priority: 0.8,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph(
            collectionPageJsonLd(canonicalUrl, title, description, 'Software development'),
            itemListJsonLd(canonicalUrl, 'Software projects', items),
            breadcrumbJsonLd(route)
          )
        }
      };
    }

    case 'hobbies': {
      const title = `Hobbies & Interests | ${SITE_NAME}`;
      const description =
        'Personal interests and hobbies of Axyl Carefoot-Schulz, including Go (Baduk), rock climbing, sports history, and bird watching around Calgary.';
      const canonicalUrl = absoluteUrl('/other_hobbies');
      const items = hobbies
        .filter((hobby) => hobby.section === 'other')
        .map((hobby) => ({ name: hobby.title, path: `/hobbies/${hobby.slug}` }));

      return {
        title,
        description,
        canonicalPath: '/other_hobbies',
        canonicalUrl,
        robots: INDEX_ROBOTS,
        ogType: 'website',
        ...defaultImageSeo(),
        priority: 0.5,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph(
            collectionPageJsonLd(canonicalUrl, title, description, 'Personal interests'),
            itemListJsonLd(canonicalUrl, 'Hobbies and interests', items),
            breadcrumbJsonLd(route)
          )
        }
      };
    }

    case 'tech-stack': {
      const title = `Tech Stack & Engineering Tools | ${SITE_NAME}`;
      const description = truncate(
        'The frontend, backend, database, server, and DevOps technologies Axyl Carefoot-Schulz uses to ship applied AI, full-stack web services, and desktop products.'
      );
      const canonicalUrl = absoluteUrl('/tech-stack');

      return {
        title,
        description,
        canonicalPath: '/tech-stack',
        canonicalUrl,
        robots: INDEX_ROBOTS,
        ogType: 'website',
        ...defaultImageSeo(),
        priority: 0.7,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph(
            collectionPageJsonLd(canonicalUrl, title, description, 'Software engineering technologies'),
            breadcrumbJsonLd(route)
          )
        }
      };
    }

    case 'project': {
      const { project } = route;
      const title = `${PROJECT_TITLE_OVERRIDES[project.slug] ?? project.title} | ${SITE_NAME}`;
      const description = truncate(
        PROJECT_DESCRIPTION_OVERRIDES[project.slug] ||
          project.description ||
          project.shortDescription ||
          ''
      );
      const canonicalUrl = absoluteUrl(route.canonicalPath);
      const [projectImage] = projectImages(project);
      const image = projectImage ?? absoluteUrl(DEFAULT_OG_IMAGE);
      const imageType = imageMimeType(image);

      return {
        title,
        description,
        canonicalPath: route.canonicalPath,
        canonicalUrl,
        robots: INDEX_ROBOTS,
        ogType: 'article',
        image,
        imageAlt: projectImage ? `${project.title} preview` : DEFAULT_OG_ALT,
        ...(imageType ? { imageType } : {}),
        ...(projectImage ? {} : { imageWidth: 1200, imageHeight: 630 }),
        keywords: project.tags.join(', '),
        priority: project.section === 'featured' ? 0.9 : 0.7,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph(projectJsonLd(project, canonicalUrl), breadcrumbJsonLd(route))
        }
      };
    }

    case 'hobby': {
      const { hobby } = route;
      const title = `${hobby.title} | ${SITE_NAME}`;
      const description = truncate(hobby.shortDescription || hobby.description || '');
      const canonicalUrl = absoluteUrl(route.canonicalPath);

      return {
        title,
        description,
        canonicalPath: route.canonicalPath,
        canonicalUrl,
        robots: INDEX_ROBOTS,
        ogType: 'article',
        ...defaultImageSeo(),
        keywords: hobby.tags.join(', '),
        priority: 0.4,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph(hobbyJsonLd(hobby, canonicalUrl), breadcrumbJsonLd(route))
        }
      };
    }

    case 'tag': {
      const count = tagItemCount(route.tag);
      const title = `${route.tag} Projects & Experience | ${SITE_NAME}`;
      const description = truncate(
        `Explore ${count} ${
          count === 1 ? 'project, role, technology, or coursework item' : 'projects, roles, technologies, and coursework items'
        } tagged ${route.tag} by Axyl Carefoot-Schulz, a software developer in Calgary.`
      );
      const canonicalUrl = absoluteUrl(route.canonicalPath);
      const items = getTagEntries(route.tag).map((entry) => ({
        name: entry.title,
        path: entry.href
      }));

      return {
        title,
        description,
        canonicalPath: route.canonicalPath,
        canonicalUrl,
        robots: count >= 2 ? INDEX_ROBOTS : 'noindex, follow',
        ogType: 'website',
        ...defaultImageSeo(),
        keywords: `${route.tag}, ${SITE_NAME}, Calgary software engineer`,
        priority: count >= 5 ? 0.5 : count >= 2 ? 0.4 : 0.2,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph(
            collectionPageJsonLd(canonicalUrl, title, description, route.tag),
            itemListJsonLd(canonicalUrl, `${route.tag} projects and experience`, items),
            breadcrumbJsonLd(route)
          )
        }
      };
    }

    case 'not-found': {
      return {
        title: `Page Not Found | ${SITE_NAME}`,
        description: 'The page you requested could not be found.',
        canonicalPath: route.canonicalPath,
        canonicalUrl: absoluteUrl(route.canonicalPath),
        robots: 'noindex, follow',
        ogType: 'website',
        ...defaultImageSeo(),
        priority: 0
      };
    }
  }
}

