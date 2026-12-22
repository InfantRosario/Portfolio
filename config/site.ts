/**
 * Single source of truth for all portfolio content.
 * Anything set to PLACEHOLDER renders as a visible placeholder until you supply the real value.
 * Never put API keys or secrets here: this file ships to the browser.
 */
export const PLACEHOLDER = "PLACEHOLDER" as const;
export type Maybe<T> = T | typeof PLACEHOLDER;
/** Use for a repository that exists but is not public. Shown as "private", never as a missing link. */
export const PRIVATE = "PRIVATE" as const;

export const site = {
  name: "Infant Rosario",
  handle: "IR.dev",
  nickname: "RIO",
  role: "Python Full Stack Developer",
  status: "Open to Opportunities",
  tagline: "Building practical applications with Python, backend technologies, and AI.",
  intro:
    "I'm Infant Rosario, a Computer Science graduate and aspiring Python Full Stack Developer. I enjoy building backend applications, working with databases, exploring AI technologies, and turning ideas into functional software solutions.",
  url: PLACEHOLDER as Maybe<string>,
  resumeUrl: "/Infant_Rosario_Python_Developer_Resume.pdf" as Maybe<string>,
  profileImage: "/project/riopic.png"
};

export const links = {
  email: "infantrosariyo@gmail.com",
  linkedin: "https://www.linkedin.com/in/infant-rosario",
  github: "https://github.com/InfantRosario",
} as const;

export type Section = {
  id: string;
  file: string;
  label: string;
  nav: boolean;
  parent?: string;
};

/** Order = page order. `nav: false` sections highlight their `parent` tab. */
export const sections: Section[] = [
  { id: "home", file: "home.tsx", label: "Home", nav: true },
  { id: "about", file: "about.md", label: "About", nav: true },
  { id: "skills", file: "skills.json", label: "Skills", nav: true },
  { id: "projects", file: "projects/", label: "Projects", nav: true },
  { id: "github", file: "github/", label: "GitHub", nav: false, parent: "projects" },
  { id: "experience", file: "experience.log", label: "Experience", nav: true },
  { id: "education", file: "education.json", label: "Education", nav: false, parent: "experience" },
  { id: "certifications", file: "certs/", label: "Certifications", nav: false, parent: "experience" },
  { id: "contact", file: "connect.sh", label: "Contact", nav: true },
];

export const about = {
  education: "B.Sc Computer Science",
  college: "Loyola College, Chennai",
  interests: [
    "Backend Development",
    "Artificial Intelligence",
    "Full Stack Development",
    "Software Engineering"
  ],
  mindset: "Learn. Build. Improve. Repeat.",
} as const;

export const skills = {
  programming: ["Python", "Java (Basics)", "C++ (Basics)", "PHP"],
  frontend: ["HTML", "CSS"],
  backend: ["Flask", "Django", "FastAPI", "REST APIs"],
  database: ["MySQL", "SQLite"],
  "ai / ml": ["LLMs", "RAG", "NLP", "FAISS", "Ollama"],
  tools: ["Git", "GitHub", "Postman", "VS Code", "XAMPP"],
} as const;

export type Project = {
  id: string;
  name: string;
  file: string;
  description: string;
  stack: string[];
  features: Maybe<string[]>;
  github: Maybe<string> | typeof PRIVATE;
  demo: Maybe<string>;
  preview: Maybe<string>;
};

export const projects: Project[] = [
  {
    id: "cognitive-spacx",
    name: "Cognitive SpacX",
    file: "cognitive-spacx/",
    description:
      "An AI-powered project management workspace designed to improve productivity through intelligent agents, document analysis, RAG-based retrieval, task management, and multi-agent orchestration. Contributed to the development of the project as part of a collaborative team.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Supabase",
      "LangGraph",
      "MCP"
    ],
    features: [
      "AI-powered project management workspace",
      "Intelligent AI agent integration",
      "Document processing and RAG-based question answering",
      "Task management and productivity features",
      "Multi-agent orchestration using LangGraph",
      "Backend integration with FastAPI and Supabase"
    ],
    github: PRIVATE,
    demo: PLACEHOLDER,
    preview: "/project/CognitiveSpacx.png",
  },
  {
    id: "agency-website",
    name: "UK Digital Agency Website",
    file: "agency-website/",
    description:
      "A modern website created for a UK-focused digital agency using AI-assisted vibe coding. Designed to showcase digital services, attract potential clients, generate qualified leads, and encourage visitors to book discovery calls.",
    stack: [
      "AI-Assisted Development",
      "Vibe Coding",
      "Web Design",
      "Lead Generation"
    ],
    features: [
      "Modern digital agency website",
      "Digital services showcase",
      "Lead generation and contact capture",
      "Discovery call booking section",
      "Free website and marketing audit offering",
      "Business-focused website presentation"
    ],
    github: PRIVATE,
    demo: "https://agency-sigma-lemon.vercel.app/",
    preview: "/project/agency.png",
  },
  {
    id: "rfid-smart-parking",
    name: "RFID Smart Parking System",
    file: "rfid-smart-parking/",
    description:
      "An RFID-based smart parking management system developed to automate student identification, parking entry and exit tracking, and fee calculation using RFID technology and a PHP-MySQL web application.",
    stack: [
      "ESP32",
      "RC522 RFID",
      "IoT",
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "XAMPP"
    ],
    features: [
      "RFID-based student identification",
      "Automated vehicle entry and exit tracking",
      "Parking fee calculation at ₹3 per entry-exit cycle",
      "RFID card status management",
      "PHP and MySQL backend integration",
      "Web-based parking record management",
      "Local server development using XAMPP"
    ],
    github: "https://github.com/InfantRosario/RFID-Based-SmartParkingSystem",
    demo: PLACEHOLDER,
    preview: "/project/rfid.jpeg",
  },
];

export type Experience = {
  role: string;
  org: string;
  duration: string;
  responsibilities: Maybe<string[]>;
  technologies: Maybe<string[]>;
};

export const experience: Experience[] = [
  {
    role: "Full Stack Web Development Intern",
    org: "8Queens Software Technology Pvt. Ltd.",
    duration: "One Month",
    responsibilities: [
      "Developed an RFID-Based Smart Parking System as part of the internship project.",
      "Designed web pages using HTML and CSS.",
      "Implemented backend functionality using PHP.",
      "Designed and managed MySQL databases for parking and RFID records.",
      "Integrated IoT components using ESP32 and RC522 RFID technology.",
      "Used XAMPP Server for local development, PHP execution, and MySQL database management.",
      "Implemented vehicle entry and exit tracking with automated parking fee calculation."
    ],
    technologies: [
      "HTML",
      "CSS",
      "PHP",
      "MySQL",
      "XAMPP",
      "ESP32",
      "RC522 RFID",
      "IoT"
    ],
  },
];

export const education = {
  degree: "B.Sc Computer Science",
  college: "Loyola College, Chennai",
  cgpa: "8.59",
  cgpaNote: "Final CGPA after completion of all six semesters",
} as const;

/** Titles, issuers, years and links intentionally unset: add only what you can verify. */
export type Certification = {
  id: string;
  category: string;
  title: Maybe<string>;
  issuer: Maybe<string>;
  year: Maybe<string>;
  url: Maybe<string>;
};
const cert = (id: string, category: string, known: Partial<Certification> = {}): Certification => ({
  id, category, title: PLACEHOLDER, issuer: PLACEHOLDER, year: PLACEHOLDER, url: PLACEHOLDER, ...known,
});
export const certifications: Certification[] = [
  cert("training", "Training", { title: "Full Stack Python Development", issuer: "Uniq Technologies", year: "2026"}),
  cert("workshops", "Workshops",{title:"Futuristic Tech Skills", issuer:"FIT Loyola college", year:"2025"}),
  cert("outreach", "Outreach Programme Volunteering",{title:"School of service learning", issuer: "Loyola college", year: "2025"}),
  cert("online certification", "NPTEL Online Certification",{title:"Python for Data Science", issuer:"NPTEL", year:"2025"}),
];

/**
 * About-page journey. Deliberately undated: add real dates only if you want them.
 * The order is a suggestion; reorder or edit freely.
 */
export const journey = [
  {
    id: "study",
    title: education.degree,
    where: education.college,
    note: `${education.cgpaNote}: ${education.cgpa}`
  },
  {
    id: "build",
    title: "Software Development and AI Projects",
    where: projects.map((p) => p.name).join(", "),
    note: "Building backend applications, full-stack solutions, and AI-powered projects"
  },
  {
    id: "intern",
    title: experience[0].role,
    where: experience[0].org,
    note: experience[0].duration
  },
  {
    id: "now",
    title: site.status,
    where: `${site.role}`,
    note: about.mindset
  },
];
