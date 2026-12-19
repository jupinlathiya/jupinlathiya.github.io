// =============================================================================
//  user_info.js  —  Single source of truth for all portfolio content
//  Edit any section below to instantly update your portfolio.
// =============================================================================

// ---------------------------------------------------------------------------
// 1. MAIN / HERO DETAILS
//    Update name, role, bio, contact info, and social URLs here.
// ---------------------------------------------------------------------------
const main = {
  name: "Jupin Lathiya",

  /** Primary job title shown in the hero section */
  role: "Software Development Engineer (SDE I)",

  /** Rotating roles shown in animated text (order matters) */
  roles: [
    "Software Development Engineer (SDE I)",
    "Full-Stack Engineer",
  ],

  /** One-paragraph professional bio */
  description:
    "Passionate SDE with 3.5+ years of experience in building cloud-native microservices, " +
    "high-performance full-stack web applications, and AI-driven interfaces. Experienced in " +
    "NestJS, Vue.js, TypeScript, PostgreSQL latency optimization, event-driven architectures, " +
    "and modern cloud ERP stacks.",

  /** Relative path to profile photo (from /public or equivalent) */
  photo: "../photo.png",

  // ── Contact ───────────────────────────────────────────────────────────────
  email:        "jupinlathiya008@gmail.com",
  phone:        "+91 7048848233",
  location:     "Gujarat, India",
  availability: "Available for Full-Time Opportunities",

  // ── Profile URLs (plain https — used by icon buttons, etc.) ──────────────
  github:   "https://github.com/jupinlathiya",
  linkedin: "https://linkedin.com/in/jupin-lathiya-4b07061bb",
  leetcode: "https://leetcode.com/u/jupin005/",
  codechef: "https://www.codechef.com/users/jupin008",
  resume:   "https://drive.google.com/file/d/1pFAiyeTUCENtOOn43ozugeejOTNTPRdD/view?usp=sharing",
};

// ---------------------------------------------------------------------------
// 2. STATS / METRICS
//    Key numbers shown on the hero or about section.
//    Add / remove / reorder objects freely.
// ---------------------------------------------------------------------------
const stats = [
  { label: "LeetCode Solved", value: "250+",     sub: "Data Structures & Algorithms" },
  { label: "CodeChef Rating", value: "1554",     sub: "Competitive Programming"      },
  { label: "Latency Reduced", value: "35%",      sub: "PostgreSQL & Microservices"   },
  { label: "Contest Rank",    value: "1st Rank", sub: "Code Yodha 2.0 Winner"        },
];

// ---------------------------------------------------------------------------
// 3. SOCIAL LINKS
//    Used by footer / contact icons.
//    email and phone use protocol prefixes so they open the right app.
// ---------------------------------------------------------------------------
const socials = {
  github:   "https://github.com/jupinlathiya",
  linkedin: "https://linkedin.com/in/jupin-lathiya-4b07061bb",
  email:    "mailto:jupinlathiya008@gmail.com",
  phone:    "tel:+917048848233",
  leetcode: "https://leetcode.com/u/jupin005/",
  codechef: "https://www.codechef.com/users/jupin008",
};

// ---------------------------------------------------------------------------
// 4. PROJECTS
//    Each project object supports:
//      id           – unique slug (used as anchor / React key)
//      title        – display name
//      category     – label shown on the project card
//      featured     – set false to hide from "Featured" filter
//      description  – one-sentence summary
//      technologies – array of tech tags
//      highlights   – bullet-point achievements (array of strings)
//      link         – live URL          (optional — professional projects)
//      github       – GitHub repo URL   (optional — personal projects)
// ---------------------------------------------------------------------------
const projects = [

  // ── Professional / Client Projects ──────────────────────────────────────
  {
    id:          "ankpal-cloud-erp",
    title:       "Ankpal Cloud ERP",
    category:    "Full-Stack",
    featured:    true,
    description:
      "Enterprise-grade cloud ERP platform engineered with Vue.js, NestJS, and PostgreSQL, " +
      "focusing on system requirement analysis, feature design, and high-performance accounting " +
      "& inventory modules.",
    technologies: ["Cloud ERP", "Vue.js", "NestJS", "PostgreSQL", "Feature Design", "System Requirement", "TypeScript", "Redis"],
    highlights: [
      "Architected modular backend microservices using NestJS and PostgreSQL to handle " +
        "multi-tenant financial transactions, inventory synchronization, and automated enterprise workflows.",
      "Built dynamic, responsive user interface portals using Vue.js for an end-to-end claim panel module, " +
        "real-time reporting dashboards, and administrative controls.",
      "Led end-to-end system requirement gathering and feature design specifications, translating " +
        "complex accounting requirements into scalable database models and clean API contracts.",
    ],
    link: "https://ankpal.com/",
  },

  {
    id:          "evitalrx",
    title:       "eVitalRx – Cloud Pharmacy ERP",
    category:    "Full-Stack",
    featured:    true,
    description:
      "Engineered a decoupled, high-performance cloud pharmacy ERP system supporting multi-tenant " +
      "operations, automated inventory synchronization, and high-volume notifications.",
    technologies: ["Cloud Pharmacy ERP", "Node.js", "TypeScript", "Microservices", "PostgreSQL", "BullMQ", "Redis"],
    highlights: [
      "Engineered a decoupled Notification Microservice utilizing event-driven patterns and message " +
        "brokers to handle high-volume Email/SMS/Push events with built-in retry logic.",
      "Architected distributed backend services for multi-store inventory synchronization, ensuring " +
        "strict data consistency across independent microservices modules.",
      "Implemented role-based access control and optimized indexing for multi-tenant database schemas " +
        "to ensure secure and performant pharmacy operations at scale.",
    ],
    link: "https://www.evitalrx.in/",
  },

  {
    id:          "somnoware",
    title:       "Somnoware Healthcare Platform",
    category:    "Full-Stack",
    featured:    true,
    description:
      "Developed healthcare integration layers to ingest medical device telemetry and automate " +
      "patient diagnostic workflows for respiratory care management.",
    technologies: ["React.js", "Node.js", "Loopback", "TypeScript", "MySQL", "AntDesign"],
    highlights: [
      "Developed a healthcare integration layer to ingest medical device data and automate patient " +
        "diagnostic workflows for respiratory care management.",
      "Optimized MySQL service layers and automated patient engagement pipelines, delivering secure " +
        "and performant full-stack features for durable medical equipment tracking.",
    ],
    link: "https://www.somnoware.com/",
  },

  {
    id:          "robotesta",
    title:       "Robotesta – AI Test Suite System",
    category:    "AI & Real-Time Systems",
    featured:    true,
    description:
      "Built a real-time test execution monitoring dashboard and AI-driven conversational interface " +
      "for dynamic test case generation and enterprise tool integration.",
    technologies: ["React.js", "Ant Design", "Redux", "Socket.io", "AI / LLMs", "Webhooks"],
    highlights: [
      "Built a real-time execution monitoring system using WebSockets (Socket.io) to provide live " +
        "telemetry and dynamic status updates for automated test suites.",
      "Designed an AI-driven interface for conversational test case generation and integrated " +
        "enterprise RBAC with third-party webhooks for Jira and Slack.",
    ],
    link: "https://robotesta.ai/",
  },

  // ── Personal / Open-Source Projects ─────────────────────────────────────
  {
    id:          "portfolio-template",
    title:       "Customizable Portfolio Builder & Admin Panel",
    category:    "Frontend Application",
    featured:    true,
    description:
      "Full-featured portfolio creation platform with an integrated admin CMS panel enabling " +
      "business professionals to dynamically update work experiences, hero sections, project " +
      "showcases, media assets, and contact details.",
    technologies: ["React.js", "Ant Design", "Headless UI", "Redux", "Firebase"],
    highlights: [
      "Architected an intuitive administrative CMS panel enabling non-technical business users to " +
        "update work history, hero banner images, and project details in real time.",
      "Leveraged Firebase for cloud data persistence and dynamic asset storage with Redux state " +
        "management for instant UI updates.",
      "Utilized React.js, Ant Design, and Headless UI to build smooth, accessible, and highly " +
        "customizable presentation layout components.",
    ],
    github: "https://github.com/jupinlathiya/Portfolio-template",
  },

  {
    id:          "spotify-clone",
    title:       "Spotify Web Player Clone",
    category:    "Frontend Application",
    featured:    true,
    description:
      "Feature-rich Spotify web player user interface built with React.js and Material UI, " +
      "incorporating interactive audio playback state management, playlist navigation, responsive " +
      "UI components, and unit testing via Jest.",
    technologies: ["React.js", "Material UI", "Jest", "JavaScript", "Audio Web APIs"],
    highlights: [
      "Built responsive music player interface with track playback state management, volume controls, " +
        "and progress scrubbing.",
      "Designed clean component hierarchy using Material UI for playlist organization, track listing, " +
        "and dark mode UI aesthetics.",
      "Implemented automated unit test suites using Jest to verify robust component rendering and " +
        "state synchronization.",
    ],
    github: "https://github.com/jupinlathiya/Spotify-clone",
  },

  {
    id:          "food-delivery-app",
    title:       "Multi-Role Food Delivery Platform",
    category:    "Frontend Application",
    featured:    true,
    description:
      "Full-stack food ordering platform supporting role-based access for Restaurant Managers to " +
      "register restaurants and dish menus, alongside Consumers to browse establishments, view " +
      "menus, and place customized orders.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Materialize CSS"],
    highlights: [
      "Implemented role-based authentication using JWT to separate Consumer and Restaurant Manager workflows.",
      "Built administrative portals for Restaurant Managers to register restaurants, update information, " +
        "and manage dish catalogs.",
      "Developed consumer features for browsing restaurants, exploring dish descriptions, and placing " +
        "orders by specifying item quantities.",
    ],
    github: "https://github.com/jupinlathiya/Food-Delivery",
  },

  {
    id:          "project-expo",
    title:       "Project Expo – Showcase & Management Platform",
    category:    "Frontend Application",
    featured:    true,
    description:
      "Comprehensive project management web application enabling users to seamlessly showcase, " +
      "discover, rate, and manage projects with secure Firebase authentication, interactive " +
      "dashboards, and GitHub repository integration.",
    technologies: [
      "React.js", "TypeScript", "Firebase",
      "Redux Toolkit", "React Router", "HTML5 / CSS3", "Netlify",
    ],
    highlights: [
      "Integrated Firebase authentication for secure login and personalized user dashboard controls.",
      "Built dynamic submission workflows allowing users to upload project details, keywords, photos, " +
        "GitHub repos, and hosted links.",
      "Engineered interactive project discovery with public listings, searchability by keywords, and " +
        "a user rating/like system.",
      "Designed a responsive and user-friendly interface with Redux Toolkit state management and " +
        "Toast notifications.",
    ],
    github: "https://github.com/jupinlathiya/Project-Expo",
  },

  {
    id:          "hospital-management",
    title:       "Hospital Management Software",
    category:    "Full-Stack",
    featured:    true,
    description:
      "Full-stack healthcare management system engineered with Node.js, Express.js, and MongoDB to " +
      "streamline patient administration, doctor scheduling, secure session-based authentication, " +
      "and medical record tracking.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Passport.js", "Handlebars", "JavaScript"],
    highlights: [
      "Implemented secure authentication and session control using Passport.js strategies with " +
        "role-based route protection.",
      "Designed MongoDB schemas and query layers to manage patient records, doctor directory " +
        "databases, and appointment logs.",
      "Built responsive server-side rendered UI templates using Handlebars and Express.js controllers " +
        "for seamless administrative operations.",
    ],
    github: "https://github.com/jupinlathiya/Hospital-Management",
  },
];

// ---------------------------------------------------------------------------
// 5. TECHNICAL SKILLS
//    Organised into named categories.
//    Each skill has:
//      name     – display label
//      level    – proficiency 0–100 (drives progress bars / charts)
//      category – internal tag (can be used for filtering)
// ---------------------------------------------------------------------------
const skillCategories = [
  {
    name:        "Core Development",
    description: "Languages, Backend Frameworks & Core APIs",
    skills: [
      { name: "JavaScript (ES6+)",           level: 95, category: "Core" },
      { name: "TypeScript",                  level: 92, category: "Core" },
      { name: "Node.js",                     level: 90, category: "Core" },
      { name: "NestJS",                      level: 88, category: "Core" },
      { name: "FastAPI",                     level: 82, category: "Core" },
      { name: "LoopBack.js",                 level: 86, category: "Core" },
      { name: "Python",                      level: 85, category: "Core" },
      { name: "C++",                         level: 82, category: "Core" },
      { name: "PHP",                         level: 60, category: "Core" },
      { name: "RESTful APIs",                level: 95, category: "Core" },
      { name: "Third-Party API Integration", level: 92, category: "Core" },
    ],
  },
  {
    name:        "Frontend Engineering",
    description: "Modern Web UIs, Frameworks & Styling",
    skills: [
      { name: "React.js",             level: 95, category: "Frontend" },
      { name: "Next.js",              level: 88, category: "Frontend" },
      { name: "Vue.js",               level: 88, category: "Frontend" },
      { name: "HTML5 & CSS3",         level: 95, category: "Frontend" },
      { name: "Tailwind CSS",         level: 95, category: "Frontend" },
      { name: "Redux, Redux Toolkit & RTK Query", level: 92, category: "Frontend" },
      { name: "shadcn/ui",            level: 90, category: "Frontend" },
      { name: "Ant Design",           level: 90, category: "Frontend" },
      { name: "Material UI",          level: 90, category: "Frontend" },
      { name: "SCSS / SASS",          level: 90, category: "Frontend" },
      { name: "Headless UI",          level: 88, category: "Frontend" },
      { name: "Bootstrap",            level: 88, category: "Frontend" },
    ],
  },
  {
    name:        "System Architecture",
    description: "Distributed Systems & Scalable Design",
    skills: [
      { name: "System Design (HLD & LLD)",    level: 88, category: "Architecture" },
      { name: "Microservices",                level: 90, category: "Architecture" },
      { name: "Event-Driven Design",          level: 88, category: "Architecture" },
      { name: "Multi-Tenant Architecture",    level: 88, category: "Architecture" },
      { name: "WebSockets (Socket.io)",       level: 92, category: "Architecture" },
      { name: "Cloud ERP Systems",            level: 92, category: "Architecture" },
      { name: "Feature Requirement Analysis", level: 90, category: "Architecture" },
    ],
  },
  {
    name:        "AI & LLM Integration",
    description: "Practical AI Workflows, Streaming UIs & Retrieval",
    skills: [
      { name: "LLM API Integration (OpenAI / Gemini)",   level: 82, category: "AI" },
      { name: "Prompt Engineering & Structured Outputs", level: 84, category: "AI" },
      { name: "Streaming AI Interfaces (SSE)",              level: 85, category: "AI" },
      { name: "Function / Tool Calling",                 level: 78, category: "AI" },
      { name: "RAG Fundamentals & Embeddings",           level: 76, category: "AI" },
    ],
  },
  {
    name:        "Data & Databases",
    description: "Databases, BaaS, Caching & Task Queues",
    skills: [
      { name: "PostgreSQL",                 level: 90, category: "Data" },
      { name: "MongoDB",                    level: 90, category: "Data" },
      { name: "MySQL",                      level: 86, category: "Data" },
      { name: "SQL",                         level: 88, category: "Data" },
      { name: "Firebase",                   level: 88, category: "Data" },
      { name: "Redis (Caching)",            level: 85, category: "Data" },
      { name: "Database Query Optimization",level: 90, category: "Data" },
      { name: "BullMQ (Task Queues)",       level: 84, category: "Data" },
    ],
  },
  {
    name:        "DevOps & Engineering",
    description: "Containers, Version Control, CI/CD, Agile & Bundlers",
    skills: [
      { name: "Docker",                level: 85, category: "DevOps" },
      { name: "CI/CD Pipelines",       level: 82, category: "DevOps" },
      { name: "Git",                   level: 95, category: "DevOps" },
      { name: "GitHub",                level: 95, category: "DevOps" },
      { name: "GitLab",                level: 88, category: "DevOps" },
      { name: "Bitbucket",             level: 85, category: "DevOps" },
      { name: "Vite",                  level: 92, category: "Tools"  },
      { name: "Webpack",               level: 88, category: "Tools"  },
      { name: "Babel",                 level: 88, category: "Tools"  },
      { name: "Jira",                  level: 90, category: "Tools"  },
    ],
  },
  {
    name:        "Testing & Quality",
    description: "Automated Testing Suites & API Validation",
    skills: [
      { name: "Jest",                  level: 88, category: "Quality" },
      { name: "Mocha & Chai",          level: 86, category: "Quality" },
      { name: "React Testing Library", level: 86, category: "Quality" },
      { name: "Apache JMeter",         level: 85, category: "Quality" },
      { name: "Postman",               level: 90, category: "Quality" },
    ],
  },
];

// ---------------------------------------------------------------------------
// 6. WORK EXPERIENCE
//    Most recent role first (chronological descending).
//    Fields:
//      position     – job title
//      company      – employer name
//      duration     – human-readable date range
//      location     – city / country
//      highlights   – key achievements (array of strings)
//      technologies – tech tags shown on the card
// ---------------------------------------------------------------------------
const experience = [
  {
    position:  "SDE I",
    company:   "Ankpal Technologies",
    duration:  "May 2026 – Present",
    location:  "India",
    highlights: [
      "Building core cloud ERP software features utilizing NestJS for backend microservices and " +
        "Vue.js for responsive frontend portals.",
      "Owned system design (HLD/LLD) and feature engineering, translating requirements into scalable " +
        "TypeScript models, PostgreSQL schemas, and automated accounting workflows.",
      "Built data migrator tools using Python and FastAPI.",
    ],
    technologies: ["NestJS", "Vue.js", "TypeScript", "PostgreSQL", "System Design", "Python", "FastAPI", "Cloud ERP", "Feature Requirement Engineering"],
  },
  {
    position:  "SDE I",
    company:   "Equality Healthcare Pvt. Ltd.",
    duration:  "June 2025 – April 2026",
    location:  "India",
    highlights: [
      "Spearheaded the transition to a cloud-native microservices architecture, establishing coding " +
        "standards and mentoring junior developers to ensure high-quality, production-ready API delivery.",
      "Led system-wide performance initiatives that reduced API latency by 35% through core data " +
        "model refactoring and PostgreSQL query execution optimization.",
    ],
    technologies: ["Node.js", "TypeScript", "Microservices", "PostgreSQL", "Cloud-Native", "Docker"],
  },
  {
    position:  "Software Engineer",
    company:   "Prestious IT Solutions",
    duration:  "Aug 2023 – May 2025",
    location:  "India",
    highlights: [
      "Directed end-to-end development of MERN stack applications for enterprise clients, translating " +
        "complex business requirements into maintainable, scalable software architectures.",
      "Enhanced organizational agility by implementing automated testing suites with Jest and RTL, " +
        "reducing post-release regression issues and improving deployment confidence.",
    ],
    technologies: ["React.js", "Node.js", "Express", "MongoDB", "Jest", "RTL"],
  },
  {
    position:  "Trainee ReactJs Developer",
    company:   "Simform Solution",
    duration:  "Feb 2023 – July 2023",
    location:  "India",
    highlights: [
      "Developed responsive UI components and reusable libraries using React.js, TypeScript, " +
        "SCSS/SASS, Material UI, Bootstrap, and Vite, collaborating with senior staff to deliver " +
        "production-quality frontend features.",
    ],
    technologies: ["React.js", "TypeScript", "SCSS / SASS", "Material UI", "Bootstrap", "Vite", "JavaScript", "Git"],
  },
];

// ---------------------------------------------------------------------------
// 7. EDUCATION
//    Most recent institution first.
//    image — filename resolved from /public (or wherever static assets live).
// ---------------------------------------------------------------------------
const education = [
  {
    school:   "G H Patel College of Engineering and Technology",
    degree:   "Bachelor's in Computer Engineering",
    duration: "2019 – 2023",
    grade:    "8.54 CGPA",
    board:    "Gujarat Technological University (GTU)",
    image:    "gcet.jpg",
  },
  {
    school:   "Ashadeep IIT",
    degree:   "Higher Secondary Certificate (HSC) — 12th Science",
    duration: "2017 – 2019",
    grade:    "87%",
    board:    "GSEB Board",
    image:    "download.png",
  },
  {
    school:   "R. B. Dhami Vidhyalaya",
    degree:   "Secondary School Certificate (SSC) — 10th",
    duration: "2016 – 2017",
    grade:    "93.16%",
    board:    "GSEB Board",
    image:    "download.png",
  },
];

// ---------------------------------------------------------------------------
// 8. ACHIEVEMENTS
//    icon values: "trophy" | "code" | "star"  (map these in your component)
// ---------------------------------------------------------------------------
const achievements = [
  {
    title:       "1st Rank — Code Yodha 2.0",
    description: "Secured 1st Rank in Code Yodha 2.0, a competitive coding contest, as part of a 6-member team.",
    badge:       "1st Place",
    icon:        "trophy",
  },
  {
    title:       "250+ Problems Solved on LeetCode",
    description: "Solved 250+ algorithmic problems focusing on optimized Data Structures and Algorithms.",
    badge:       "LeetCode",
    icon:        "code",
    link:        "https://leetcode.com/u/jupin005/",
  },
  {
    title:       "1554 Rating on CodeChef",
    description: "Achieved a 1554 competitive programming rating through consistent performance in competitive programming.",
    badge:       "1554 Rating",
    icon:        "star",
    link:        "https://www.codechef.com/users/jupin008",
  },
];

// ---------------------------------------------------------------------------
// 9. AI BOT / ASSISTANT
//    Welcome message and quick-reply suggestions shown in the chat widget.
// ---------------------------------------------------------------------------
const aiBot = {
  welcome:
    "Hi! I'm Jupin's AI Assistant. Ask me anything about his SDE experience at " +
    "Ankpal Technologies & Equality Healthcare, microservices architecture, " +
    "technical stack, or achievements!",
  suggestedQuestions: [
    "What is Jupin's current role & stack at Ankpal Technologies?",
    "Tell me about Jupin's microservices projects",
    "What are Jupin's competitive coding achievements?",
    "How can I contact Jupin?",
  ],
};

// ---------------------------------------------------------------------------
// 10. FOOTER
// ---------------------------------------------------------------------------
const footer = "© 2026 Jupin Lathiya. All Rights Reserved.";

// =============================================================================
//  EXPORT  —  Assembled into a single default export so all existing imports
//             (import info from '...') continue to work without any changes.
// =============================================================================
const info = {
  main,
  stats,
  socials,
  projects,
  skillCategories,
  experience,
  education,
  achievements,
  aiBot,
  footer,
};

export default info;
