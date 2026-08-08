export const INITIAL_CV_DATA = {
  personalInfo: {
    fullName: "Alex V. Mercer",
    jobTitle: "Senior AI Software Engineer & Systems Architect",
    email: "alex.mercer@spatial-ai.dev",
    phone: "+1 (555) 382-9102",
    location: "San Francisco, CA (Open to Remote)",
    website: "https://alexmercer.dev",
    linkedin: "linkedin.com/in/alex-mercer-ai",
    github: "github.com/alexmercer-dev",
    summary: "Senior Full-Stack & AI Engineer with 6+ years of experience designing high-performance spatial UI web applications, distributed machine learning pipelines, and cloud APIs. Specializes in React/Next.js, Python, LLM orchestration, and modern web graphics."
  },
  experience: [
    {
      id: "exp-1",
      role: "Lead Frontend & Spatial Web Engineer",
      company: "Nexus Labs Inc.",
      location: "San Francisco, CA",
      startDate: "2023 - Present",
      description: "Spearheaded the front-end architecture for spatial web visualization software, boosting client web performance by 42% and serving over 1.2M monthly active users.",
      achievements: [
        "Architected web-based 3D scene engine using Three.js and WebGL, reducing render latencies from 90ms to 18ms.",
        "Led a cross-functional team of 6 engineers to build liquid glass component design system used across 5 core products.",
        "Integrated client-side WebGPU acceleration for real-time document OCR and LLM-assisted resume field parser."
      ]
    },
    {
      id: "exp-2",
      role: "Senior AI & Full Stack Developer",
      company: "Aether AI Solutions",
      location: "San Jose, CA",
      startDate: "2021 - 2023",
      description: "Designed LLM workflow engines and high-throughput microservices using Node.js, Python FastAPI, and React.",
      achievements: [
        "Built automated ATS document analysis pipeline processing over 450,000 resumes with an extraction precision rate of 98.4%.",
        "Optimized Dockerized Kubernetes clusters handling 5,000+ API requests per second with 99.99% uptime."
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.S. in Computer Science & Artificial Intelligence",
      institution: "Stanford University",
      location: "Stanford, CA",
      graduationYear: "2021",
      gpa: "3.92 / 4.0",
      honors: "Magna Cum Laude, Dean's Honors List"
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "CVShare — Spatial AI Resume Builder",
      link: "github.com/alexmercer-dev/cvshare",
      technologies: "React, Three.js, Framer Motion, Tailwind, Node.js",
      description: "Spatial 3D interactive web platform for resume creation, OCR document intelligence extractions, and ATS optimization."
    },
    {
      id: "proj-2",
      name: "AetherVision — Real-time WebGL Engine",
      link: "github.com/alexmercer-dev/aethervision",
      technologies: "TypeScript, Three.js, WebGPU, WebAssembly",
      description: "High-performance browser graphics renderer for spatial computing interfaces and interactive data stories."
    }
  ],
  skills: [
    { category: "Languages & Core", items: ["JavaScript (ES2024)", "TypeScript", "Python", "C++", "HTML5/CSS3", "SQL"] },
    { category: "Frontend & Spatial UI", items: ["React 18", "Next.js", "Three.js / WebGL", "Framer Motion", "TailwindCSS", "GSAP"] },
    { category: "AI & Backend Systems", items: ["Node.js / Express", "FastAPI", "LLM APIs (OpenAI/Anthropic)", "Tesseract OCR", "MongoDB", "PostgreSQL", "Docker", "AWS"] }
  ],
  certifications: [
    { id: "cert-1", name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "2023" },
    { id: "cert-2", name: "Deep Learning Specialization", issuer: "DeepLearning.AI / Coursera", date: "2022" }
  ],
  achievements: [
    "Winner - Stanford Hackathon 2020 (Best Web AI Project)",
    "Published paper on Efficient WebGL Spatial Rendering at IEEE Web3D 2022"
  ],
  hobbies: ["Spatial Computing Design", "Generative Graphics", "Sci-Fi Synthesizer Music"],
  additional: "Languages: English (Native), Spanish (Conversational). Active contributor to open-source spatial web tools."
};

export const TEMPLATES_CATALOG = [
  {
    id: "ats-friendly",
    name: "ATS Pro Standard",
    category: "ATS Friendly",
    description: "Maximum parseability for enterprise Applicant Tracking Systems like Workday, Greenhouse & Lever.",
    atsCompatibility: 99,
    accentColor: "#0284c7",
    badge: "100% ATS Ready",
    recommendedFor: "Corporate, Tech, Finance, Consulting"
  },
  {
    id: "spatial-minimal",
    name: "Spatial Minimalist",
    category: "Minimal",
    description: "Clean, ultra-modern layout with refined typography and spacious visual margins.",
    atsCompatibility: 95,
    accentColor: "#38bdf8",
    badge: "Popular",
    recommendedFor: "Software Engineers, Product Managers, UI Designers"
  },
  {
    id: "futuristic-tech",
    name: "Futuristic Cyber Tech",
    category: "Tech",
    description: "High-impact dark spatial styling with cyan highlights and structured skill matrices.",
    atsCompatibility: 92,
    accentColor: "#06b6d4",
    badge: "High Impact",
    recommendedFor: "AI Researchers, Full-Stack Leads, DevOps"
  },
  {
    id: "executive-suite",
    name: "Executive Leadership",
    category: "Executive",
    description: "Authoritative design tailored for VP, Director, and C-level executive roles.",
    atsCompatibility: 96,
    accentColor: "#a855f7",
    badge: "Executive",
    recommendedFor: "Directors, Founders, VP of Product/Eng"
  },
  {
    id: "creative-glass",
    name: "Liquid Glass Creative",
    category: "Creative",
    description: "Visually captivating layout with subtle background accent fills and custom project banners.",
    atsCompatibility: 88,
    accentColor: "#ec4899",
    badge: "Creative",
    recommendedFor: "UI/UX Designers, Animators, Motion Artists"
  },
  {
    id: "academic-scholar",
    name: "Academic Scholar",
    category: "Academic",
    description: "Structured classic format prioritizing research publications, grants, and teaching experience.",
    atsCompatibility: 98,
    accentColor: "#10b981",
    badge: "Academic",
    recommendedFor: "Professors, Post-docs, Research Scientists"
  }
];

export const INITIAL_ADMIN_CMS = {
  homepageHeading: "Thousands of resumes compete for attention.",
  homepageSubheading: "Make yours impossible to overlook with Spatial AI.",
  announcementText: "🚀 CVShare v2.5 Released: Instant OCR Document Intelligence & Spatial ATS Scoring Engine Live!",
  announcementActive: true,
  faqItems: [
    { q: "How does CVShare ATS Optimization work?", a: "CVShare compares your resume line-by-line with target job requirements using semantic vector matching, giving you actionable recommendations to increase your ATS match score." },
    { q: "Is my personal resume data safe?", a: "Yes. All uploaded certificates and resume files are stored privately in encrypted sessions and are never shared or sold to third parties." },
    { q: "Can I export my CV to PDF and Word DOCX?", a: "Yes, you can generate crisp vector PDFs, raw text ATS formats, or shareable web links instantly." }
  ]
};
