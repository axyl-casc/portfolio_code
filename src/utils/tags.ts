const TAG_ALIASES: Record<string, string> = {
  nodejs: 'Node.js',
  'node.js': 'Node.js',
  'node js': 'Node.js',
  javascript: 'JavaScript',
  quartz: 'Quartz 4',
  'quartz 4': 'Quartz 4',
  'c/c++': 'C / C++',
  'c / c++': 'C / C++',
  'c++': 'C / C++',
  'c#': 'C#',
  'c sharp': 'C#',
  'backend development': 'Backend',
  'frontend development': 'Frontend',
  'web hosting': 'Hosting',
  'full stack': 'Full-Stack',
  fullstack: 'Full-Stack',
  'game dev': 'Game Development',
  uiux: 'UI/UX',
  'ui/ux': 'UI/UX',
  'rest api': 'Web App',
  'rest apis': 'Web App',
  websocket: 'Real-time Web',
  websockets: 'Real-time Web',
  'react 18': 'React',
  'html5 / css3': 'Web Development',
  'html5/css3': 'Web Development',
  tsx: 'TypeScript',
  daisyui: 'Tailwind CSS',
  'supabase (postgres)': 'PostgreSQL',
  supabase: 'PostgreSQL',
  'relational modeling': 'Database',
  'github pages': 'Hosting',
  'linux / posix': 'Linux',
  'linux/posix': 'Linux',
  'vs code': 'Software Development',
  vscode: 'Software Development',
  'shell scripting': 'Automation',
  'node.js test runner': 'Automated Testing',
  'node test runner': 'Automated Testing'
};

const TAG_SLUG_OVERRIDES: Record<string, string> = {
  'C / C++': 'c-cpp',
  'C#': 'c-sharp',
  'Node.js': 'node-js',
  'Express.js': 'express-js',
  'Socket.IO': 'socket-io',
  'Plotly.js': 'plotly-js',
  'WGo.js': 'wgo-js',
  'Quartz 4': 'quartz-4',
  'Tailwind CSS': 'tailwind-css',
  'On-device LLM': 'on-device-llm',
  'Offline-first': 'offline-first',
  'UI/UX': 'ui-ux',
  'BIOS / UEFI': 'bios-uefi',
  '3D Printing': '3d-printing',
  '68000 Assembly': '68000-assembly',
  'Track & Field': 'track-and-field',
  'E-commerce': 'e-commerce',
  'Full-Stack': 'full-stack',
  'IT Support': 'it-support',
  'Real-time Web': 'real-time-web'
};

export function normalizeTag(tag: string) {
  const normalizedTag = tag.trim().toLowerCase();

  return TAG_ALIASES[normalizedTag] ?? tag.trim();
}

export function tagSlug(tag: string) {
  const label = normalizeTag(tag);

  return (
    TAG_SLUG_OVERRIDES[label] ??
    label
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/\+/g, '-plus')
      .replace(/#/g, '-sharp')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
  );
}

export function tagPath(tag: string) {
  return `/tags/${tagSlug(tag)}`;
}

export function tagsMatch(input: string, tag: string) {
  return normalizeTag(input).toLowerCase() === normalizeTag(tag).toLowerCase();
}