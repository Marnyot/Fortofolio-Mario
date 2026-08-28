export const SITE_META = {
  name: "Mario Valentino Ardhana",
  title: "Mario Ardhana, Fullstack Developer",
  description: "I build web apps and data-driven tools for businesses.",
  url: "https://mario-portfolio.vercel.app",
  email: "marioardhana37@gmail.com",
  github: "https://github.com/Marnyot",
  linkedin: "https://www.linkedin.com/in/mariovalentino010",
}

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skill", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

export const HERO = {
  heading: ["FULLSTACK", "DEVELOPER."],
  accentWord: "DEVELOPER.",
  tagline: "I build web apps and data-driven tools for businesses.",
  subTagline: "Informatics student at Universitas Sebelas Maret.",
  image: "/assets/images/mario-profile.jpg",
  cta: { label: "Let's Talk ↗", href: "mailto:marioardhana37@gmail.com" },
  secondaryCta: { label: "View Work", href: "#work" },
}

export const ABOUT = {
  heading: "ABOUT ME",
  bio: "I'm Mario, an Informatics student at Universitas Sebelas Maret with a passion for building useful, well-designed web applications. I focus on fullstack development and data science, from crafting clean user interfaces to designing databases that actually scale. I enjoy turning real problems into working digital solutions.",
  focus: ["Fullstack Web Development", "Data Science & Analytics"],
  closing: "Currently open for freelance projects.",
}

export const SKILLS = {
  heading: "SKILLS",
  categories: [
    {
      title: "Frontend",
      skills: [
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5 & CSS3",
      ],
    },
    {
      title: "Backend",
      skills: ["Node.js", "REST API", "Express.js"],
    },
    {
      title: "Database",
      skills: ["MySQL", "PostgreSQL"],
    },
    {
      title: "Tools",
      skills: ["Git & GitHub"],
    },
  ],
}

export const PROJECTS = {
  heading: "PROJECTS",
  items: [
    {
      name: "Web-Based Attendance System",
      tagline: "A team-built web app for managing attendance digitally.",
      problemSolved:
        "Replaced manual attendance with a real-time digital system.",
      role: "Fullstack Developer, Attendance Module",
      stack: ["React", "Node.js", "MySQL"],
      screenshot: "/assets/projects/attendance/screenshot-1.png",
      screenshots: [
        "/assets/projects/attendance/screenshot-1.png",
        "/assets/projects/attendance/screenshot-2.png",
        "/assets/projects/attendance/screenshot-3.png",
      ],
      github: "",
      demo: "",
      status: "University Grant Project",
    },
  ],
}

export const EXPERIENCE = {
  heading: "EXPERIENCE",
  items: [
    {
      title: "Web-Based Attendance System",
      type: "University-Funded Grant Project",
      role: "Fullstack Developer, Attendance Module",
      year: "2026",
      description:
        "Developed the attendance section of a web-based attendance management system as part of a university-funded team project. Responsible for complete frontend UI, backend API, and database layer for the attendance feature.",
    },
  ],
}

export const CONTACT = {
  heading: "CONTACT",
  subtext: "Open for freelance projects, collaborations, or just a chat.",
  email: "marioardhana37@gmail.com",
  socials: [
    {
      label: "Email",
      value: "marioardhana37@gmail.com",
      href: "mailto:marioardhana37@gmail.com",
      icon: "Mail",
    },
    {
      label: "GitHub",
      value: "github.com/Marnyot",
      href: "https://github.com/Marnyot",
      icon: "Github",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/mariovalentino010",
      href: "https://www.linkedin.com/in/mariovalentino010",
      icon: "Linkedin",
    },
  ],
}
