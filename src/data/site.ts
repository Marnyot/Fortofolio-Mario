import type { ImageMetadata } from 'astro';
import apotek from '../assets/projects/apotek-attendance.jpg';
import apotekRecap from '../assets/projects/apotek-recap.jpg';
import apotekSite from '../assets/projects/apotek-desktop.jpg';
import eduwgo from '../assets/projects/eduwgo-desktop.png';
import eduwgoOtp from '../assets/projects/eduwgo-otp.jpg';
import eduwgoPhone from '../assets/projects/eduwgo-mobile.png';
import eduwgoSchedule from '../assets/projects/eduwgo-schedule.jpg';
import aspiraku from '../assets/projects/aspiraku-desktop.jpg';
import aspirakuMap from '../assets/projects/aspiraku-map.jpg';
import aspirakuScore from '../assets/projects/aspiraku-score.jpg';

export const site = {
  name: 'Mario Valentino Ardhana',
  shortName: 'Mario Valentino',
  title: 'Mario Valentino Ardhana, full-stack developer',
  description:
    'Full-stack developer and Informatics student at Universitas Sebelas Maret, building web apps from interface to database.',
  email: 'mario.valenardhana@gmail.com',
  github: 'https://github.com/Marnyot',
  linkedin: 'https://www.linkedin.com/in/mario-valentino-ardhana/',
  cv: '/mario-valentino-ardhana-cv.pdf',
};

export interface Shot {
  image: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  when: string;
  role: string;
  info: string;
  problem: string;
  how: string[];
  did: string[];
  decision: { title: string; text: string };
  result: string;
  stack: string[];
  /** Lead picture, also used on the index. */
  image: ImageMetadata;
  alt: string;
  /** Smaller pictures, each beside the part of the story it shows. */
  shots: { how?: Shot; did?: Shot; decision?: Shot; result?: Shot };
  live?: string;
  source?: string;
}

// To add a screenshot: drop it in src/assets/projects/, import it above, use it in `image` or `shots`.
export const projects: Project[] = [
  {
    slug: 'apotek-asasi',
    name: 'Apotek Asasi',
    kind: 'Employee attendance',
    when: 'Feb to Jun 2026',
    role: 'Full-stack developer, team project',
    info: 'Employee attendance and an admin dashboard for a pharmacy with several branches around Surakarta.',
    problem:
      'Staff work at different branches. The office needs to know who is in today, how long each person worked and who stayed late, without collecting that from every branch by hand.',
    how: [
      'Employees check in from their phone with a photo, at the branch they are working from.',
      'The office follows arrivals and departures on a monitoring page that filters by name, branch and status.',
      'Each month becomes a recap per employee: hours worked, days present, sick days and leave.',
    ],
    did: [
      'Built most of the attendance dashboard: monitoring, recaps, attendance details and manual check-out.',
      'Worked on the Go API behind it, including filters, overtime and work-hour totals.',
      'Made the attendance tables usable on a phone.',
    ],
    decision: {
      title: 'Retire old statuses without deleting them',
      text: 'The list of attendance statuses got shorter during the project. New records can only use present, sick, leave and overtime. Older records keep the status they were saved with, so past reports still say what they said before.',
    },
    result: 'The public website is live at apotekasasi.com. My part is the attendance system behind it, which only staff can open.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Go', 'PostgreSQL'],
    image: apotek,
    alt: 'Attendance monitoring table with check-in, check-out, duration, branch and status for each employee',
    shots: {
      how: { image: apotekRecap, alt: 'Monthly recap table with total hours and days per employee', caption: 'Monthly recap. All names are sample data.' },
      result: { image: apotekSite, alt: 'Home page of the Apotek Asasi website with photos of the pharmacy', caption: 'The public website, built mainly by my teammates.' },
    },
    live: 'https://apotekasasi.com/',
  },
  {
    slug: 'eduwgo',
    name: 'EduwGo',
    kind: 'Motorbike rental',
    when: 'Sep to Oct 2026',
    role: 'Full-stack developer, team of three',
    info: 'A motorbike rental website for several branches, built during the Eduwork bootcamp.',
    problem:
      'A rental shop can promise the same motorbike to two people. With several branches it also has to keep stock, staff and orders apart, while the owner still sees everything.',
    how: [
      'A renter picks a branch, a start time and one to five days. Only motorbikes free in that window can be booked, with an hour kept between rentals.',
      'Payment goes through Xendit. An unpaid booking expires after 60 minutes and the motorbike is released.',
      'Each branch admin manages their own fleet and orders. The super admin sees every branch.',
    ],
    did: [
      'Set up the project, the design system and the public pages: home, catalogue and motorbike details.',
      'Built registration with an emailed code, and the split between branches and admin roles.',
      'Ran a security review before release, then fixed what it found, including an XSS hole and a race between booking statuses.',
    ],
    decision: {
      title: 'No account until the code is right',
      text: 'A new registration waits in its own table and becomes an account only after the emailed code is entered correctly. Mistyped or borrowed email addresses never end up as real users.',
    },
    result: 'Finished as our bootcamp project in October 2026. At the security review the test suite had 494 passing tests.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Docker', 'Xendit API'],
    image: eduwgo,
    alt: 'EduwGo home page with a search form and available motorbikes',
    shots: {
      how: { image: eduwgoSchedule, alt: 'Fleet schedule with one row per motorbike and coloured blocks for bookings', caption: 'Fleet schedule for the admins, with sample bookings.' },
      did: { image: eduwgoPhone, alt: 'EduwGo home page on a phone', caption: 'The home page on a phone.' },
      decision: { image: eduwgoOtp, alt: 'Page asking for the six-digit code sent by email', caption: 'The account is created after this step.' },
    },
  },
  {
    slug: 'aspiraku',
    name: 'Aspiraku',
    kind: 'City report queue',
    when: 'Aug 2026',
    role: 'Full-stack developer, team of three',
    info: 'Residents report damaged city infrastructure and see an open priority queue, so they know why one report is handled first.',
    problem:
      'People who report a broken road rarely hear why another repair went first. Aspiraku puts the order, and the reasons for it, where everyone can read them.',
    how: [
      'A resident marks the spot on a map, describes the damage and can add a photo. Similar reports are suggested first to avoid duplicates.',
      'Every report gets a score from 0 to 100: danger 35%, people affected 25%, waiting time 20% and vital routes 20%.',
      'Other residents can support a report, and an assistant answers questions about the order.',
    ],
    did: [
      'Built the report list, the score breakdown and the status history.',
      'Built much of the landing page and the interactive map.',
      'Added the check for vital routes, and the API basics: rate limits, validation, logging and security headers.',
    ],
    decision: {
      title: 'A report never waits for the map service',
      text: 'The vital route check asks Mapbox whether a main road, school or hospital is nearby. If Mapbox does not answer, the report is saved without that bonus. A slightly low score is better than a resident who cannot send a report.',
    },
    result: 'Built for a web design competition in August 2026.',
    stack: ['React', 'TypeScript', 'Vite', 'NestJS', 'PostgreSQL', 'Mapbox'],
    image: aspiraku,
    alt: 'Aspiraku landing page with a globe and a headline about a transparent repair queue',
    shots: {
      how: { image: aspirakuScore, alt: 'Report page with the four parts of its priority score and its place on the map', caption: 'Each part of the score is shown on the report. Sample data.' },
      did: { image: aspirakuMap, alt: 'Map of Indonesia with a pin for each report', caption: 'The queue as a map, with sample reports.' },
    },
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
