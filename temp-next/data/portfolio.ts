export interface ProjectItem {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: "Flagship" | "Business Project" | "Experimental / In Development" | "Implemented";
  featured?: boolean;
  overview: string;
  problem: string;
  approach: string;
  implementation: string[];
  challenges: string[];
  stack: string[];
  github?: string;
  liveDemo?: string;
  accent: "emerald" | "amber" | "sky" | "indigo";
}

export interface SkillNode {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Creative & AI";
  level: "Working Proficiency" | "Exploring";
  detail: string;
  key: string;
}

export interface JourneyStage {
  index: string;
  phase: string;
  title: string;
  context: string;
  description: string;
  focus: string[];
}

export interface ExperimentItem {
  index: string;
  title: string;
  tag: string;
  status: "Active Workflow" | "Experimenting" | "Prototyping";
  summary: string;
  tools: string[];
}

export const PROFILE = {
  name: "Pawan Suthar",
  positioning: "Creative Developer | Full-Stack Developer | AI Builder",
  role: "Creative & Full-Stack Developer",
  tagline: "Full-Stack Products · AI-Assisted Workflows · 3D Web",
  manifesto:
    "I don't just learn technologies. I use them to build things, experiment with ideas and solve real problems.",
  headline:
    "Building practical digital products, AI-assisted workflows, and immersive web experiences.",
  intro:
    "I am a developer pursuing my Master of Computer Applications (MCA) at GLS University, focused on turning practical ideas and traditional business problems into clean, functional software.",
  introExtended:
    "My work sits at the intersection of full-stack web engineering, AI-assisted development workflows, and interactive 3D interfaces—combining MERN and PHP/MySQL fundamentals with modern tools like Claude Code, Google Antigravity, OCR pipelines, and Three.js.",
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "GLS University",
      location: "Ahmedabad, Gujarat",
      status: "Current",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "JG University",
      location: "Ahmedabad, Gujarat",
      status: "Completed",
    },
  ],
  location: "Ahmedabad, Gujarat, India",
  address: "Sola, Ahmedabad, Gujarat - 380061",
  coordinates: "23.0225° N, 72.5714° E",
  email: "pawansuthar310@gmail.com",
  phone: "+91 8000996247",
  website: "https://PawanSuthar.dev",
  resumePath: "/resume.pdf",
  socials: {
    github: "https://github.com/code-addicts",
    githubPersonal: "https://github.com/pxwan-builds",
    linkedin: "https://www.linkedin.com/in/pawan-suthar-19569b410/",
    instagram: "https://www.instagram.com/pxwan_2005/",
  },
} as const;

export const PRINCIPLES = [
  {
    index: "01",
    title: "Practical Product Thinking",
    body: "Every project starts with a real operational bottleneck—whether it is vehicle document renewals, heritage furniture enquiries, or clinic appointment scheduling.",
  },
  {
    index: "02",
    title: "AI-Assisted Craft",
    body: "Using tools like Claude Code and Google Antigravity to accelerate prototyping, explore 3D/CAD ideas, and iterate faster without losing code ownership.",
  },
  {
    index: "03",
    title: "Tactile & Spatial UI",
    body: "Pairing solid backend data models with thoughtful typography, subtle motion, and interactive 3D environments that make software memorable.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "autoflow",
    id: "01",
    title: "AutoFlow",
    subtitle: "Automotive Digital & Document Automation Platform",
    category: "Full-Stack MERN + OCR",
    status: "Flagship",
    featured: true,
    overview:
      "An automotive digital platform built to centralize vehicle document management and automate compliance workflows for RC, PUC, and insurance records.",
    problem:
      "Managing vehicle compliance across multiple drivers and documents relies heavily on manual date tracking and paper records, making missed RC, PUC, or insurance renewals common.",
    approach:
      "Built a role-aware MERN application integrating Tesseract OCR directly into the document upload flow so key expiry dates are extracted automatically and surfaced in a unified dashboard.",
    implementation: [
      "Tesseract OCR document processing for RC, PUC, and insurance expiry extraction",
      "Role-based access control separating Admin, Manager, and Driver workflows",
      "Dynamic compliance dashboard with maintenance tracking and status visibility",
      "PDF and Excel report exports using jsPDF and ExcelJS",
    ],
    challenges: [
      "Handling inconsistent lighting, angles, and text formatting on real-world vehicle document photos during OCR parsing.",
      "Designing clean role boundaries so drivers, managers, and admins see only relevant vehicle actions.",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Tesseract OCR", "jsPDF"],
    github: "https://github.com/code-addicts/AutoFlow",
    liveDemo: "https://autoflow-teal.vercel.app/login",
    accent: "emerald",
  },
  {
    slug: "laxmi-carving",
    id: "02",
    title: "Laxmi Carving & Furniture",
    subtitle: "Digital Showcase for Heritage Woodworking & Craftsmanship",
    category: "Business Digital Brand",
    status: "Business Project",
    featured: true,
    overview:
      "A modern digital showcase and brand identity for a heritage woodworking and furniture business specializing in handcrafted wooden Mandirs and traditional swings.",
    problem:
      "Traditional woodworking businesses often rely solely on word-of-mouth or cluttered photo folders, failing to communicate the detail, heritage, and quality of handcrafted pieces online.",
    approach:
      "Crafted an editorial, story-driven digital presentation that pairs warm traditional craftsmanship with modern web aesthetics and a frictionless WhatsApp enquiry flow.",
    implementation: [
      "Dedicated Mandir and traditional swing collection showcases with visual storytelling",
      "Modern digital brand identity respecting traditional Indian woodworking heritage",
      "Direct WhatsApp enquiry experience for effortless customer conversations",
      "Responsive layout tailored for customers browsing catalogues on mobile devices",
    ],
    challenges: [
      "Balancing a contemporary, minimal digital layout with the warmth and intricate character of traditional carved wood.",
      "Keeping the enquiry path immediate and natural for real-world buyers who prefer WhatsApp over long web forms.",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Responsive UI", "WhatsApp Workflow"],
    accent: "amber",
  },
  {
    slug: "3d-real-estate",
    id: "03",
    title: "3D Real Estate Visualisation",
    subtitle: "Experimental AI-Assisted Architectural Visualisation",
    category: "3D Web & AI Experiment",
    status: "Experimental / In Development",
    featured: true,
    overview:
      "An experimental project exploring how AI-assisted workflows and interactive 3D web environments can turn flat floor plans into navigable architectural previews.",
    problem:
      "Static 2D floor plans and disconnected renders make it difficult for buyers and clients to understand spatial flow, proportions, and interior/exterior atmosphere.",
    approach:
      "Exploring pipelines that interpret floor plans and translate them into interactive 3D interior and exterior scenes viewable directly in the browser.",
    implementation: [
      "Floor-plan interpretation experiments for spatial layout generation",
      "Interactive 3D architectural environment prototypes in the browser",
      "Interior and exterior lighting and material visualisation studies",
      "Camera navigation and spatial perspective exploration",
    ],
    challenges: [
      "Maintaining visual realism in web-based 3D scenes while keeping geometry and textures lightweight.",
      "Bridging AI-generated layout interpretations with clean, accurate architectural proportions.",
    ],
    stack: ["Three.js", "WebGL", "AI-Assisted Workflows", "Spatial UI"],
    accent: "sky",
  },
  {
    slug: "hospital-appointment",
    id: "04",
    title: "Hospital Appointment Management System",
    subtitle: "Clinic Scheduling & Patient Workflow Platform",
    category: "Backend Web Application",
    status: "Implemented",
    overview:
      "A structured web application built with PHP and MySQL on MAMP to streamline hospital appointment booking and administrative scheduling.",
    problem:
      "Manual appointment registers create scheduling conflicts, long wait times, and fragmented patient-doctor availability tracking.",
    approach:
      "Designed a relational MySQL database and PHP server-rendered workflow to organize doctor schedules, patient bookings, and appointment statuses.",
    implementation: [
      "Patient appointment booking and slot selection workflow",
      "Relational MySQL schema for patients, doctors, and schedules",
      "Administrative management views for reviewing and updating bookings",
      "Local server deployment and testing via MAMP",
    ],
    challenges: [
      "Structuring database relations to prevent overlapping time slots cleanly.",
      "Validating form inputs and session state across server-rendered PHP pages.",
    ],
    stack: ["PHP", "MySQL", "MAMP", "HTML", "CSS"],
    accent: "indigo",
  },
  {
    slug: "home-service-portal",
    id: "05",
    title: "Home Service Portal",
    subtitle: "Local Service Discovery & Booking Platform",
    category: "Full-Stack Web Application",
    status: "Implemented",
    overview:
      "A PHP and MySQL web portal designed to connect homeowners with local service providers through categorized listings and service requests.",
    problem:
      "Finding dependable local technicians and tracking service requests is fragmented when handled purely through phone calls.",
    approach:
      "Built a dual-sided portal allowing customers to browse service categories and submit requests while providers manage incoming bookings.",
    implementation: [
      "Service category browsing and provider listing pages",
      "Customer booking request submission backed by MySQL",
      "Provider and admin workflow management in PHP",
      "Structured relational data storage for users, services, and requests",
    ],
    challenges: [
      "Designing clear status transitions from request submission to service completion.",
      "Keeping the booking interface straightforward for non-technical users.",
    ],
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    accent: "sky",
  },
  {
    slug: "visitor-photo-slideshow",
    id: "06",
    title: "Visitor Photo Slideshow",
    subtitle: "Ubuntu-Based Local Display & Slideshow Experience",
    category: "Linux / Local System Utility",
    status: "Implemented",
    overview:
      "An Ubuntu-based local photo slideshow experience built to run reliably on a dedicated display without depending on cloud services.",
    problem:
      "Displaying curated visitor photos continuously on a local Ubuntu screen required a lightweight, dependable setup that runs smoothly offline.",
    approach:
      "Configured a local Ubuntu slideshow workflow focused on reliable fullscreen playback, local directory reading, and minimal maintenance.",
    implementation: [
      "Ubuntu Linux local environment configuration for continuous display",
      "Automated local folder photo playback and transitions",
      "Offline-first execution with zero external network dependency",
    ],
    challenges: [
      "Ensuring unattended stability and clean display behavior on local Ubuntu hardware.",
    ],
    stack: ["Ubuntu Linux", "Local Display Automation", "Shell Scripting"],
    accent: "emerald",
  },
  {
    slug: "snapReminder",
    id: "07",
    title: "snapReminder",
    subtitle: "OCR-Assisted Timetable & Team Reminder System",
    category: "MERN + OCR Collaboration",
    status: "Implemented",
    overview:
      "A collaborative MERN application that uses Tesseract.js OCR to convert timetable images into priority-based tasks with automated email alerts.",
    problem:
      "Manually transcribing schedules from timetable images into task lists is tedious and causes missed team deadlines.",
    approach:
      "Integrated Tesseract.js OCR with JWT-protected REST APIs, circle/group feeds, and Nodemailer notifications.",
    implementation: [
      "Tesseract.js OCR engine parsing timetable images into actionable tasks",
      "JWT-secured endpoints and Nodemailer email alert triggers",
      "Modular circle/group management and invitation workflows",
    ],
    challenges: [
      "Extracting clean structured dates from varied timetable image layouts.",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Tesseract.js", "JWT", "Nodemailer"],
    github: "https://github.com/code-addicts/snapReminder",
    liveDemo: "https://snapreminder.netlify.app/",
    accent: "sky",
  },
];

export const EXPERIMENTS: ExperimentItem[] = [
  {
    index: "01",
    title: "AI-Assisted Software Development",
    tag: "Workflow",
    status: "Active Workflow",
    summary:
      "Using Claude Code and Google Antigravity as daily engineering collaborators—scaffolding architectures, refactoring components, and accelerating full-stack iteration.",
    tools: ["Claude Code", "Google Antigravity", "Prompt Engineering"],
  },
  {
    index: "02",
    title: "AI-Powered Website Development",
    tag: "Web Craft",
    status: "Active Workflow",
    summary:
      "Combining editorial art direction with AI-assisted prototyping to build bespoke, interactive websites and digital brand showcases faster.",
    tools: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    index: "03",
    title: "Text-to-CAD & FreeCAD Furniture Workflows",
    tag: "CAD / Craft",
    status: "Experimenting",
    summary:
      "Exploring how text prompts and parametric FreeCAD scripts can assist traditional furniture and Mandir design workflows before physical woodworking begins.",
    tools: ["FreeCAD", "Text-to-CAD", "Parametric Modeling"],
  },
  {
    index: "04",
    title: "3D Web Experiences & Digitalization",
    tag: "Spatial Web",
    status: "Prototyping",
    summary:
      "Experimenting with Three.js scenes, architectural floor-plan visualisation, and turning offline traditional business processes into clean digital workflows.",
    tools: ["Three.js", "WebGL", "OCR Pipelines"],
  },
];

export const SKILLS: SkillNode[] = [
  // Frontend
  {
    name: "React",
    category: "Frontend",
    level: "Working Proficiency",
    detail: "Component architecture, hooks, dashboards, and state-driven UIs.",
    key: "react",
  },
  {
    name: "Next.js",
    category: "Frontend",
    level: "Working Proficiency",
    detail: "App Router, static exports, dynamic routes, and SEO metadata.",
    key: "next",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: "Working Proficiency",
    detail: "Type-safe props, data models, and maintainable frontend logic.",
    key: "ts",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    level: "Working Proficiency",
    detail: "ES6+ async workflows, DOM APIs, and client-side interactivity.",
    key: "js",
  },
  {
    name: "HTML & CSS",
    category: "Frontend",
    level: "Working Proficiency",
    detail: "Semantic markup, responsive layouts, custom properties, and accessibility.",
    key: "html",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Working Proficiency",
    detail: "Design tokens, responsive grids, and rapid editorial UI styling.",
    key: "tailwind",
  },

  // Backend
  {
    name: "Node.js",
    category: "Backend",
    level: "Working Proficiency",
    detail: "Server-side JavaScript, REST APIs, and automated notification jobs.",
    key: "node",
  },
  {
    name: "Express.js",
    category: "Backend",
    level: "Working Proficiency",
    detail: "Routing, JWT auth middleware, and role-based backend workflows.",
    key: "express",
  },
  {
    name: "PHP",
    category: "Backend",
    level: "Working Proficiency",
    detail: "Server-rendered web apps including hospital and service portals.",
    key: "php",
  },

  // Database
  {
    name: "MongoDB",
    category: "Database",
    level: "Working Proficiency",
    detail: "Document modeling and persistence for MERN applications.",
    key: "mongo",
  },
  {
    name: "MySQL",
    category: "Database",
    level: "Working Proficiency",
    detail: "Relational schemas, queries, and booking workflows with MAMP.",
    key: "mysql",
  },

  // Creative & AI
  {
    name: "Framer Motion",
    category: "Creative & AI",
    level: "Working Proficiency",
    detail: "Spring physics, layout transitions, and interactive micro-animations.",
    key: "motion",
  },
  {
    name: "AI-Assisted Development",
    category: "Creative & AI",
    level: "Working Proficiency",
    detail: "Building and iterating real products with AI coding workflows.",
    key: "ai",
  },
  {
    name: "Claude Code",
    category: "Creative & AI",
    level: "Working Proficiency",
    detail: "Agentic code generation, debugging, and rapid prototyping.",
    key: "claude",
  },
  {
    name: "Google Antigravity",
    category: "Creative & AI",
    level: "Working Proficiency",
    detail: "Multi-step AI engineering, visual redesigns, and workflow automation.",
    key: "antigravity",
  },
  {
    name: "Tesseract OCR",
    category: "Creative & AI",
    level: "Working Proficiency",
    detail: "Image-to-text extraction for RC/PUC/insurance docs and timetables.",
    key: "ocr",
  },
  {
    name: "3D Web & CAD Experimentation",
    category: "Creative & AI",
    level: "Exploring",
    detail: "Three.js spatial scenes, 3D real estate, and FreeCAD text-to-CAD.",
    key: "cad",
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    index: "01",
    phase: "Foundation",
    title: "Academic Development",
    context: "BCA (JG University) → MCA (GLS University)",
    description:
      "Built core programming, database, and software engineering fundamentals during my BCA, now advancing into postgraduate computer applications at GLS University.",
    focus: ["Computer Applications", "Relational Databases", "Software Architecture"],
  },
  {
    index: "02",
    phase: "Web Systems",
    title: "Building Web Applications",
    context: "PHP · MySQL · Ubuntu Linux",
    description:
      "Moved beyond theory by building practical systems—a Hospital Appointment Management System, a Home Service Portal, and an Ubuntu-based Visitor Photo Slideshow.",
    focus: ["PHP", "MySQL", "MAMP", "Ubuntu Linux"],
  },
  {
    index: "03",
    phase: "MERN & Automation",
    title: "Exploring Full-Stack Development",
    context: "React · Node.js · Express · MongoDB · OCR",
    description:
      "Transitioned into modern JavaScript full-stack engineering with AutoFlow and snapReminder, pairing role-based APIs with Tesseract OCR document automation.",
    focus: ["MERN Stack", "Tesseract OCR", "JWT Auth", "REST APIs"],
  },
  {
    index: "04",
    phase: "Commerce & Brand",
    title: "Real-World Business Projects",
    context: "Laxmi Carving & Furniture",
    description:
      "Applied web design and product storytelling to a heritage woodworking business—bringing traditional Mandir and swing collections online with a direct WhatsApp enquiry flow.",
    focus: ["Digital Brand Identity", "Product Storytelling", "WhatsApp Enquiries"],
  },
  {
    index: "05",
    phase: "AI Workflows",
    title: "Experimenting with AI-Assisted Workflows",
    context: "Claude Code · Google Antigravity · FreeCAD",
    description:
      "Integrated AI coding agents into how I prototype and ship software, while exploring text-to-CAD and FreeCAD workflows for furniture design.",
    focus: ["Claude Code", "Google Antigravity", "Text-to-CAD", "FreeCAD"],
  },
  {
    index: "06",
    phase: "Spatial Web",
    title: "Exploring 3D & Immersive Experiences",
    context: "Three.js · 3D Real Estate Visualisation",
    description:
      "Pushing into interactive 3D web experiences, architectural floor-plan visualisation, and spatial interfaces that make digital products feel alive.",
    focus: ["Three.js", "WebGL", "3D Real Estate", "Creative UI/UX"],
  },
];
