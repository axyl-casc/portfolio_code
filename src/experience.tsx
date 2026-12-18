export type ExperienceItem = {
  title: string;
  meta: string;
  details: string[];
  tags: string[];
};

export const experienceItems: ExperienceItem[] = [
  {
    title: 'Web Development Intern',
    meta: 'Infinite Mind Pictures Inc. · June 2025 – September 2025 · Calgary, AB',
    details: [
      'Helped lead the development of an internal documentation and knowledge-sharing platform using Quartz 4, a React-based static site framework, to improve organization, onboarding, communication, and resource accessibility across the company.',
      'Worked extensively with React, TypeScript, TSX components, Markdown content systems, and custom styling to refine visual design, improve navigation, and enhance overall user experience throughout the platform.',
      'Designed and structured technical and support documentation with a strong focus on clarity, maintainability, accessibility, and long-term usability for both technical and non-technical team members.',
      'Automated Google Sheets and Google Docs workflows with Google Apps Script, streamlining recurring data entry, reporting, and document updates across internal teams.',
      'Created a dedicated resource portal for Infinite Mind’s neurodivergent community and partners, emphasizing inclusive UI/UX principles, accessibility-focused layouts, readable information architecture, and supportive digital experiences.',
      'Developed a beginner-friendly Java programming course for children using Robocode, designing interactive lessons, coding exercises, and game-based learning activities that introduced object-oriented programming and problem-solving concepts.',
      'Collaborated with team members on content organization, platform improvements, design feedback, and educational material development within a fast-paced creative and technical environment.'
    ],
    tags: [
      'Quartz 4',
      'React',
      'TypeScript',
      'Google Apps Script',
      'Automation',
      'UI/UX',
      'Accessibility',
      'Documentation',
      'Education'
    ]
  },
  {
    title: 'Programming Tutor',
    meta: 'Launch Pad Learning · May 2023 – January 2025 · Calgary, AB',
    details: [
      'Taught programming fundamentals and computational thinking to 1–5 students per session (ages 10–30), from children to adults, in beginner and intermediate learning environments.',
      'Provided instruction in Python, SQL, Java, and general software development concepts, focusing on practical problem-solving, debugging, and coding best practices.',
      'Designed custom lesson plans, coding exercises, and hands-on projects tailored to individual learning styles, skill levels, and educational goals.',
      'Helped students build confidence in programming by breaking down complex concepts into approachable, interactive, and engaging learning experiences.',
      'Supported students with troubleshooting, assignment guidance, logical reasoning, and project development while encouraging independent learning and technical curiosity.'
    ],
    tags: [
      'Python',
      'SQL',
      'Java',
      'Teaching',
      'Mentoring',
      'Problem Solving',
      'Education'
    ]
  },
  {
    title: 'Mover & IT Support',
    meta: 'Darwin’s Moving & Deliveries Inc. · 2018 – Present · Calgary, AB',
    details: [
      'Provided technical setup, troubleshooting, and IT support for company systems, client devices, computers, printers, and hardware/software issues.',
      'Diagnosed technical problems, configured systems, and resolved connectivity issues to keep day-to-day operations running.',
      'Maintained network infrastructure and local computer systems, reducing device downtime across hardware, software, and local networks.'
    ],
    tags: [
      'IT Support',
      'Troubleshooting',
      'Hardware',
      'Networking',
      'Customer Service',
      'Problem Solving'
    ]
  }
];
