export type SkillCategory =
  | "Core"
  | "UI & Styling"
  | "State & Data"
  | "Motion"
  | "Testing"
  | "Build & Tooling";

export interface FrontendSkill {
  id: string;
  name: string;
  shortName?: string;
  category: SkillCategory;
  logo: string;
  accentColor: string;
  featured?: boolean;
}

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export const FRONTEND_SKILLS: FrontendSkill[] = [
  {
    id: "react",
    name: "React.js",
    shortName: "React",
    category: "Core",
    logo: `${CDN}/react/react-original.svg`,
    accentColor: "#61DAFB",
    featured: true,
  },
  {
    id: "typescript",
    name: "TypeScript",
    shortName: "TS",
    category: "Core",
    logo: `${CDN}/typescript/typescript-original.svg`,
    accentColor: "#3178C6",
    featured: true,
  },
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    shortName: "JS",
    category: "Core",
    logo: `${CDN}/javascript/javascript-original.svg`,
    accentColor: "#F7DF1E",
    featured: true,
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Core",
    logo: `${CDN}/html5/html5-original.svg`,
    accentColor: "#E34F26",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Core",
    logo: `${CDN}/css3/css3-original.svg`,
    accentColor: "#1572B6",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    shortName: "Tailwind",
    category: "UI & Styling",
    logo: `${CDN}/tailwindcss/tailwindcss-original.svg`,
    accentColor: "#06B6D4",
    featured: true,
  },
  {
    id: "shadcn-ui",
    name: "shadcn/ui",
    shortName: "shadcn",
    category: "UI & Styling",
    logo: "https://ui.shadcn.com/apple-touch-icon.png",
    accentColor: "#FFFFFF",
    featured: true,
  },
  {
    id: "motion",
    name: "Motion",
    shortName: "Motion",
    category: "Motion",
    logo: "https://cdn.simpleicons.org/framer/FFF000",
    accentColor: "#FFF000",
    featured: true,
  },
  {
    id: "redux",
    name: "Redux",
    category: "State & Data",
    logo: `${CDN}/redux/redux-original.svg`,
    accentColor: "#764ABC",
  },
  {
    id: "rtk-query",
    name: "Redux Toolkit & RTK Query",
    shortName: "RTK Query",
    category: "State & Data",
    logo: `${CDN}/redux/redux-original.svg`,
    accentColor: "#764ABC",
    featured: true,
  },
  {
    id: "axios",
    name: "Axios",
    category: "State & Data",
    logo: "https://cdn.simpleicons.org/axios/5A29E4",
    accentColor: "#5A29E4",
  },
  {
    id: "jquery",
    name: "jQuery",
    category: "Core",
    logo: `${CDN}/jquery/jquery-original.svg`,
    accentColor: "#0769AD",
  },
  {
    id: "jest",
    name: "Jest",
    category: "Testing",
    logo: `${CDN}/jest/jest-plain.svg`,
    accentColor: "#C21325",
    featured: true,
  },
  {
    id: "vite",
    name: "Vite",
    category: "Build & Tooling",
    logo: `${CDN}/vitejs/vitejs-original.svg`,
    accentColor: "#646CFF",
    featured: true,
  },
];
export type BackendSkillCategory =
  | "Runtime & Framework"
  | "Database"
  | "API & Validation"
  | "Security";

export interface BackendSkill {
  id: string;
  name: string;
  shortName?: string;
  category: BackendSkillCategory;
  logo: string;
  accentColor: string;
  featured?: boolean;
}

const DEVICON_CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SIMPLE_ICONS_CDN = "https://cdn.simpleicons.org";

export const BACKEND_SKILLS: BackendSkill[] = [
  {
    id: "nodejs",
    name: "Node.js",
    shortName: "Node",
    category: "Runtime & Framework",
    logo: `${DEVICON_CDN}/nodejs/nodejs-original.svg`,
    accentColor: "#5FA04E",
    featured: true,
  },
  {
    id: "express",
    name: "Express.js",
    shortName: "Express",
    category: "Runtime & Framework",
    logo: `${DEVICON_CDN}/express/express-original.svg`,
    accentColor: "#FFFFFF",
    featured: true,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    logo: `${DEVICON_CDN}/mongodb/mongodb-original.svg`,
    accentColor: "#47A248",
    featured: true,
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    shortName: "REST",
    category: "API & Validation",
    logo: `${DEVICON_CDN}/openapi/openapi-original.svg`,
    accentColor: "#85EA2D",
  },
  {
    id: "zod",
    name: "Zod",
    category: "API & Validation",
    logo: `${SIMPLE_ICONS_CDN}/zod/3E67B1`,
    accentColor: "#3E67B1",
    featured: true,
  },
  {
    id: "bcrypt",
    name: "bcrypt",
    category: "Security",
    logo: `${SIMPLE_ICONS_CDN}/letsencrypt/003A70`,
    accentColor: "#003A70",
  },
];

export type CloudToolsSkillCategory =
  | "Cloud & DevOps"
  | "Database & Auth"
  | "Testing & Tools"
  | "AI Tools & APIs";

export interface CloudToolsSkill {
  id: string;
  name: string;
  shortName?: string;
  category: CloudToolsSkillCategory;
  logo: string;
  accentColor: string;
}

export const CLOUD_AND_TOOLS_SKILLS: CloudToolsSkill[] = [
  {
    id: "aws",
    name: "AWS (EC2, Lambda, S3, CloudFront)",
    shortName: "AWS",
    category: "Cloud & DevOps",
    logo: `${DEVICON_CDN}/amazonwebservices/amazonwebservices-plain-wordmark.svg`,
    accentColor: "#FF9900",
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "Database & Auth",
    logo: `${DEVICON_CDN}/firebase/firebase-original.svg`,
    accentColor: "#FFCA28",
  },
  {
    id: "rtl",
    name: "React Testing Library",
    shortName: "RTL",
    category: "Testing & Tools",
    logo: `${SIMPLE_ICONS_CDN}/testinglibrary/E33332`,
    accentColor: "#E33332",
  },
  {
    id: "git",
    name: "Git & GitHub",
    shortName: "Git",
    category: "Testing & Tools",
    logo: `${DEVICON_CDN}/git/git-original.svg`,
    accentColor: "#F05032",
  },
  {
    id: "webpack",
    name: "Webpack & Parcel",
    shortName: "Webpack",
    category: "Testing & Tools",
    logo: `${DEVICON_CDN}/webpack/webpack-original.svg`,
    accentColor: "#8DD6F9",
  },
  {
    id: "postman",
    name: "Postman",
    category: "Testing & Tools",
    logo: `${DEVICON_CDN}/postman/postman-original.svg`,
    accentColor: "#FF6C37",
  },
  {
    id: "gemini",
    name: "Gemini API",
    category: "AI Tools & APIs",
    logo: `${SIMPLE_ICONS_CDN}/googlegemini/8E75B2`,
    accentColor: "#8E75B2",
  },
  {
    id: "claude",
    name: "Claude",
    category: "AI Tools & APIs",
    logo: `${SIMPLE_ICONS_CDN}/anthropic/191919`,
    accentColor: "#191919",
  },
  {
    id: "openai",
    name: "GPT / OpenAI API",
    shortName: "OpenAI",
    category: "AI Tools & APIs",
    logo: `${SIMPLE_ICONS_CDN}/openai/412991`,
    accentColor: "#412991",
  },
];
export interface ProjectLink {
  label: string;
  href?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "polyphemus",
    title: "Polyphemus",
    subtitle: "AI-Powered Hiring Management Platform",
    tag: "Full-Stack AI",
    highlights: [
      "Building an AI-native hiring platform covering job posting, applicant tracking, resume screening, interview workflows, and hiring analytics.",
      "Integrating multiple job boards through a unified dashboard with AI-powered candidate ranking and intelligent resume matching.",
      "Designed recruiter dashboards featuring hiring funnel insights and performance metrics.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
    ],
    links: [
      { label: "GitHub: Frontend", href: "https://github.com/surya98901/polyphemus-fe" },
      { label: "GitHub: Backend", href: "https://github.com/surya98901/polyphemus-be" },
    ],
  },
  {
    id: "grubexpress",
    title: "GrubExpress",
    subtitle: "Full-Stack Food Delivery & Restaurant Management Platform",
    tag: "Full-Stack",
    highlights: [
      "Built a full-stack food delivery platform enabling users to browse restaurants and place orders seamlessly.",
      "Developed a restaurant admin dashboard to manage incoming orders and table reservations.",
      "Implemented Firebase authentication for user access and structured data/API boundaries for restaurant-scoped operations.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Auth",
    ],
    links: [
      { label: "GitHub: Frontend", href: "https://github.com/surya98901/grubexpress-fe" },
      { label: "GitHub: Backend", href: "https://github.com/surya98901/Grubexpress-be" },
    ],
  },
  {
    id: "bingecat",
    title: "BingeCat",
    subtitle: "AI Movie Recommendation Platform",
    tag: "AI & Media",
    highlights: [
      "Built AI-powered personalized movie recommendations with live TMDB data integration and Firebase authentication.",
    ],
    stack: ["React", "Firebase", "MongoDB", "TMDB API", "Gemini API"],
    links: [
      { label: "Live Demo", href: "https://binge-cat.vercel.app/" },
      { label: "GitHub", href: "https://github.com/surya98901/BingeCat" },
    ],
  },
  {
    id: "streamly",
    title: "Streamly",
    subtitle: "AI Video Platform",
    tag: "Frontend & AI",
    highlights: [
      "Built a YouTube-inspired video platform featuring AI-powered recommendations and mood analysis.",
    ],
    stack: ["React", "YouTube API", "OpenAI API", "Firebase"],
    links: [
      { label: "Portfolio Demo", href: "#" },
      { label: "GitHub: Available on request" },
    ],
  },
];