import { Project, Skill, Experience, NavItem } from "@/types";

export const PERSONAL_INFO = {
  name: "Kannan Ravi",
  firstName: "Kannan",
  lastName: "Ravi",
  role: "Full Stack Developer",
  email: "kannanr140803@gmail.com",
  linkedin: "https://www.linkedin.com/in/kannan-ravi-32a121378",
  github: "https://github.com/kannanr140803",
  location: "India",
  status: "Open to opportunities",
  specialty: "Full Stack + AI Integration",
  initials: "KR",
  stats: [
    { num: "2", label: "Years Exp" },
    { num: "5+", label: "Projects" },
    { num: "15+", label: "Skills" },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Eatso-Kitchen",
    description:
      "A modern kitchen and food delivery application interface featuring interactive menus, cart management, and seamless order workflows.",
    tags: ["React.js", "TypeScript", "Tailwind CSS"],
    year: "2025",
    featured: true,
    image: "/eatso-kitchen.png",
    link: "https://eatso-kitchen.vercel.app/",
  },
  {
    id: 2,
    title: "Blog Website",
    description:
      "A clean, content-focused blogging platform featuring markdown posts rendering, category filtering, and optimized page loads.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2025",
    featured: true,
    image: "/Screenshot 2026-06-06 211928.png",
    link: "https://blog-website-iota-amber.vercel.app/",
  },
  {
    id: 3,
    title: "Bakery Website",
    description:
      "An interactive website for a local bakery showcasing product catalogs, specialty orders, and customer testimonials.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2025",
    featured: true,
    image: "/Screenshot 2026-06-06 212016.png",
    link: "https://shachin-bakery.vercel.app/",
  },
  {
    id: 4,
    title: "Personal Portfolio",
    description:
      "A premium responsive portfolio website showcasing personal software development works, dynamic animations, and contact forms.",
    tags: ["React.js", "Tailwind CSS"],
    year: "2025",
    image: "/Screenshot 2026-06-06 212130.png",
    link: "https://portfolio-mu-two-31.vercel.app/",
  },
  {
    id: 5,
    title: "Amazon Clone Project",
    description:
      "A high-fidelity replica of the Amazon homepage highlighting responsive product grids, search features, and interactive navigation rails.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    year: "2025",
    image: "/Screenshot 2026-06-06 212157.png",
    link: "https://amazon-clone-project-liard.vercel.app/",
  },
  {
    id: 6,
    title: "Animated Portfolio",
    description:
      "An interactive personal website styled with smooth scroll triggers, modern layout effects, and dynamic 3D-like animations.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2025",
    image: "/Screenshot 2026-06-06 212224.png",
    link: "https://animated-portfolio-rho-ten.vercel.app/",
  },
  {
    id: 7,
    title: "Weather App",
    description:
      "A real-time weather checking application retrieving location-based current conditions and multi-day forecasts using external APIs.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    year: "2025",
    image: "/Screenshot 2026-06-06 212251.png",
    link: "https://weather-app-lime-ten-24.vercel.app/",
  },
  {
    id: 8,
    title: "To-do List",
    description:
      "A lightweight task manager supporting custom checklists, sorting, persistent local storage, and completion tracking.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    year: "2025",
    image: "/Screenshot 2026-06-06 212356.png",
    link: "https://todo-list-vert-six.vercel.app/",
  },
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: "React.js / Next.js", level: 92, category: "frontend" },
  { name: "TypeScript", level: 88, category: "frontend" },
  { name: "Tailwind CSS", level: 92, category: "frontend" },
  { name: "JavaScript (ES6+)", level: 90, category: "frontend" },
  { name: "HTML5 / CSS3", level: 95, category: "frontend" },
  { name: "TanStack Query", level: 85, category: "frontend" },
  { name: "Framer Motion & Shadcn UI", level: 86, category: "frontend" },
  // Backend
  { name: "Node.js / Express.js", level: 88, category: "backend" },
  { name: "MongoDB", level: 85, category: "backend" },
  { name: "PostgreSQL", level: 80, category: "backend" },
  // Tools
  { name: "Git / GitHub", level: 90, category: "tools" },
  { name: "Vercel / Render", level: 85, category: "tools" },
  { name: "Gemini API & AI Integration", level: 88, category: "tools" },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "A4 Services",
    period: "11 Months",
    description:
      "Engineered scalable web applications and robust REST APIs utilizing React, Next.js, and Node.js. Integrated artificial intelligence models, specifically the Gemini API, to power smart document analysis applications and interactive chatbot features. Designed schemas and managed databases with PostgreSQL and MongoDB, optimizing query performance. Implemented modern DevOps pipelines for continuous integration and deployment on Vercel and Render.",
  },
  {
    role: "Frontend Developer",
    company: "Nous Infotech",
    period: "1 Year",
    description:
      "Developed high-fidelity, responsive user interfaces using HTML5, CSS3, JavaScript, TypeScript, and React.js. Streamlined server-state management and network request orchestration by incorporating TanStack Query. Designed clean component libraries and dynamic animations using Shadcn UI and Framer Motion, adhering to strict layout standards. Collaborated with cross-functional teams to translate detailed wireframes and prototypes into cross-browser compatible web features.",
  },
];

export const MARQUEE_SKILLS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Gemini API",
  "TanStack Query",
  "Framer Motion",
  "Shadcn UI",
  "Git",
  "GitHub",
  "Vercel",
  "Render",
];
