import type { ImageMetadata } from 'astro';
import apotek from '../assets/projects/apotek-desktop.jpg';
import eduwgo from '../assets/projects/eduwgo-desktop.png';
import eduwgoPhone from '../assets/projects/eduwgo-mobile.png';
import aspiraku from '../assets/projects/aspiraku-desktop.jpg';

export const site = {
  name: 'Mario Valentino Ardhana',
  shortName: 'Mario Valentino',
  title: 'Mario Valentino Ardhana, full-stack developer',
  description:
    'Full-stack developer and Informatics student at Universitas Sebelas Maret, building web apps from interface to database.',
  email: 'mario.valenardhana@gmail.com',
  github: 'https://github.com/Marnyot',
  linkedin: 'https://www.linkedin.com/in/mario-valentino-ardhana/',
};

export interface Project {
  slug: string;
  name: string;
  kind: string;
  year: string;
  role: string;
  info: string;
  did: string[];
  stack: string[];
  image?: ImageMetadata;
  alt?: string;
  phone?: { image: ImageMetadata; alt: string };
  live?: string;
}

// To add a screenshot: drop it in src/assets/projects/, import it above, set `image` and `alt`.
export const projects: Project[] = [
  {
    slug: 'apotek-asasi',
    name: 'Apotek Asasi',
    kind: 'Company website and attendance',
    year: '2026',
    role: 'Full-stack developer',
    info: 'Company website, employee attendance and admin dashboard for a pharmacy in Surakarta.',
    did: [
      'Built the company profile and the attendance system, frontend and backend.',
      'Check-in and check-out, live monitoring and attendance recaps.',
      'Admin dashboard with validation and calculation rules, schema migrations and multi-criteria filters.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Go', 'PostgreSQL'],
    image: apotek,
    alt: 'Home page of the Apotek Asasi website with photos of the pharmacy',
    live: 'https://apotekasasi.com/',
  },
  {
    slug: 'eduwgo',
    name: 'EduwGo',
    kind: 'Motorbike rental',
    year: '2026',
    role: 'Full-stack developer, team project',
    info: 'A motorbike rental website for several branches, built during the Eduwork bootcamp.',
    did: [
      'Booking flow with online payment through Xendit invoices, webhooks and automatic expiry.',
      'Account verification by email OTP.',
      'Admin panels for the super admin and each branch, fleet schedules and refunds.',
      'Security review (XSS, rate limiting, race conditions) and performance work before deploy.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Docker', 'Xendit API'],
    image: eduwgo,
    alt: 'EduwGo booking page with a search form and available motorbikes',
    phone: { image: eduwgoPhone, alt: 'EduwGo booking page on a phone' },
  },
  {
    slug: 'aspiraku',
    name: 'Aspiraku',
    kind: 'City report queue',
    year: '2026',
    role: 'Full-stack developer, web design competition',
    info: 'Residents report damaged city infrastructure and see an open priority queue, so they know why one report is handled first.',
    did: [
      'Priority score for every report, visible to residents in real time.',
      'Residents can support reports made by others.',
      'An AI assistant answers why one report ranks above another.',
    ],
    stack: ['React', 'Vite', 'NestJS'],
    image: aspiraku,
    alt: 'Aspiraku landing page with a globe and a headline about a transparent repair queue',
  },
  {
    slug: 'monvora',
    name: 'Monvora',
    kind: 'Personal finance app',
    year: '2026',
    role: 'Full-stack developer, personal project',
    info: 'An installable web app that records spending by reading bank notification emails.',
    did: [
      'Reads transaction notices through the Gmail API.',
      'A custom rule-based parser, with an AI fallback for formats it does not know.',
      'Spending insights as new data arrives.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Gmail API', 'LLM'],
  },
];

export const organisations = [
  {
    role: 'Minister of Sports, Interests and Talents',
    place: 'BEM FATISDA UNS',
    when: '2025',
    note: 'Led 10 staff and ran 8 student development programs.',
  },
  {
    role: 'Facilitator Coordinator',
    place: 'PKKMB FATISDA UNS',
    when: '2025',
    note: 'Coordinated the senior mentors so every new student had company during orientation.',
  },
  {
    role: 'Event Staff',
    place: 'P!NGFEST',
    when: '2025',
    note: 'Designed the competition concepts, mechanics and delivery.',
  },
  {
    role: 'General Affairs Staff',
    place: 'PKKMB FATISDA UNS',
    when: '2024',
    note: 'Handled equipment and logistics for 230 participants.',
  },
];

export const stack = ['TypeScript', 'JavaScript', 'PHP', 'Go', 'React', 'Next.js', 'Laravel', 'Tailwind CSS'];
