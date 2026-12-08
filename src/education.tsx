import degreePreview from './assets/images/degree/degree_preview.jpeg';
import degreeOriginal from './assets/images/degree/degree_original.jpeg';
import degreePdf from './assets/images/degree/degree_download.pdf?url';

export type EducationItem = {
  title: string;
  meta: string;
  details: string[];
  tags: string[];
  diploma?: {
    preview: { src: string; alt: string; width: number; height: number };
    imageUrl: string;
    pdfUrl: string;
  };
};
export const educationItems: EducationItem[] = [
  {
    title: 'Bachelor of Science – Computer Science',
    meta: 'Mount Royal University · September 2020 – May 2026 · Calgary, AB',
    diploma: {
      preview: {
        src: degreePreview,
        alt: 'Mount Royal University Bachelor of Science in Computer Science diploma',
        width: 419,
        height: 320
      },
      imageUrl: degreeOriginal,
      pdfUrl: degreePdf
    },
    details: [
      'Program GPA: 3.2 / 4.0.',
      'Completed a Computer Science degree with a Mathematics cognate focused on statistics, graph theory, and network science.',
      'Worked on projects involving AI, software development, data visualization, game development, and web technologies.',
      'Presented research and technical projects at MRU Research Days and the Alberta Mathematics Dialogue.',
      'Senior capstone project focused on building a Go (Baduk) AI using search algorithms, machine learning concepts, and game theory.',
      'Experience with Python, TypeScript, Godot, full-stack web development, and modern software tooling.',
      'Interested in practical software systems, problem-solving, and building reliable, understandable technology.'
    ],
    tags: [
      'Computer Science',
      'Mathematics',
      'Artificial Intelligence',
      'Go AI',
      'Research',
      'Software Engineering',
      'Data Analysis'
    ]
  }
];
