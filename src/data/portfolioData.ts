/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  LOGXSH-PORTFOLIO — PERSONAL DATA                            ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'LOGESHWARAN R', // shown in navbar, footer, hero, about (ALL CAPS, no trailing dot)
  pageTitle: 'LOGESHWARAN R — AI & ML Developer', // browser tab title
  role: 'AI & ML Developer · Pre-Final Year B.E. CSE (AI & ML)', // footer subtitle
  email: 'logeshwaran0096@gmail.com',
  // digits only, with country code, no + or spaces
  phone: '918248474951',
  phoneDisplay: '+91 82484 74951',
  location: 'Chengalpattu, Tamil Nadu · 603002',
  resumeUrl: '/Logeshwaran_R_Resume.pdf',
  whatsappMessage: 'Hi Logeshwaran, I visited your portfolio and would like to connect.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'AI & ML DEVELOPER • PRE-FINAL YEAR B.E. CSE (AI & ML)',
  headline: 'LOGESHWARAN R', // big text, ALL CAPS, no dot
  roles: ['AI & ML DEVELOPER', 'GEN AI & FULL STACK'] as [string, string],
  tagline: 'Turning Ideas into Real-World Solutions.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  resumeButton: 'Download CV',
  image: '/assets/hero-red-bg-real.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of LOGESHWARAN R',
  imagePosition: '73% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'TURNING IDEAS INTO REAL-WORLD INTELLIGENT SOLUTIONS',
  redWords: ['IDEAS', 'INTELLIGENT', 'SOLUTIONS'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Pre-Final Year · B.E. CSE (AI & ML) · Melmaruvathur',
  portrait: '/media/profile-real.jpg', // exact uploaded portrait photo
  portraitAlt: 'Portrait of LOGESHWARAN R',
  portraitCaption: 'AI & ML Developer', // small red text under the name on the photo
  paragraphs: [
    "I'm a Pre-Final Year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I'm passionate about building practical software solutions using Artificial Intelligence, Machine Learning, Generative AI, and Full Stack Development.",
    "My technical interests include Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), LangChain, FAISS, Python, and modern web technologies. I enjoy transforming ideas into functional applications, exploring emerging technologies, participating in hackathons, and developing solutions that address real-world problems. I'm continuously improving my technical skills through hands-on projects, internships, and collaborative development.",
  ],
  technologies: ['Python', 'LangChain', 'FAISS', 'RAG', 'React', 'TypeScript'],
  focus: [
    'Artificial Intelligence & ML',
    'Generative AI & LLMs',
    'Full Stack Development',
  ],
};

/* ───────────── 4b. EDUCATION ───────────── */
export interface EducationItem {
  tag: string;
  degree: string;
  institution: string;
  detail: string;
}

export const EDUCATION: EducationItem[] = [
  {
    tag: 'PRE-FINAL YEAR',
    degree: 'B.E. – Computer Science and Engineering (AI & ML)',
    institution: 'Adhiparasakthi Engineering College, Melmaruvathur',
    detail: '2024 – 2028 (Expected) · Currently Pursuing – Pre-Final Year · CGPA 8.50',
  },
  {
    tag: 'HSC (12TH)',
    degree: 'Higher Secondary (12th)',
    institution: 'Ramakrishna Mission Vidhyalaya Matric. Hr. Sec. School, Chengalpattu',
    detail: '2023 – 2024 · Percentage: 71.25%',
  },
  {
    tag: 'SSLC (10TH)',
    degree: 'Secondary (10th)',
    institution: 'St. Joseph Matric. Hr. Sec. School, Chengalpattu',
    detail: '2021 – 2022 · Percentage: 60%',
  },
];

/* ───────────── 4c. EXPERIENCE / INTERNSHIPS ───────────── */
export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  employmentType: string;
  duration: string;
  programme?: string;
  highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-tvk',
    title: 'Angular UI Development Intern',
    organization: 'TVK',
    employmentType: 'Internship',
    duration: '15 Days',
    highlights: [
      'Completed a 15-day internship focused on Angular UI Development.',
      'Gained practical exposure to the Angular framework and responsive frontend development.',
      'Worked with HTML, CSS, TypeScript, and Angular fundamentals.',
      'Improved understanding of component-based architecture and frontend development practices.',
    ],
  },
  {
    id: 'exp-dscet',
    title: 'Summer Intern – Next-Generation Technologies',
    organization: 'Dhanalakshmi Srinivasan College of Engineering and Technology',
    employmentType: 'Internship',
    duration: '05 June 2026 – 18 June 2026',
    programme: 'Smart Engineering for Global Changes using Next-Generation Technologies',
    highlights: [
      'Completed the Free Summer Internship Programme organized by the Research and Development (R&D) Cell.',
      'Gained exposure to Artificial Intelligence, Data Analytics, Embedded Systems, and Internet of Things (IoT).',
      'Explored Signal and Image Processing, Innovation & Entrepreneurship, and Research Methodology.',
    ],
  },
];

/* ───────────── 5. SOCIAL LINKS (footer & contact) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/logxsh-9568' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/logxsh/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/duke_lover_68/?hl=en',
  },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (clean categories, no percentages) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Programming', category: 'Python · Java · C · SQL', level: 'Languages' },
  {
    name: 'Artificial Intelligence',
    category: 'AI · Machine Learning · Generative AI',
    level: 'AI & ML',
  },
  {
    name: 'LLM Technologies',
    category: 'LLMs · RAG · LangChain · FAISS',
    level: 'Gen AI',
  },
  {
    name: 'Frontend',
    category: 'HTML · CSS · JavaScript · TypeScript · Angular · React',
    level: 'Web Dev',
  },
  {
    name: 'Development Tools',
    category: 'Git · GitHub · VS Code',
    level: 'Workflow',
  },
  {
    name: 'Professional Skills',
    category:
      'Problem Solving · Team Collaboration · Technical Presentation · Communication · Continuous Learning',
    level: 'Core',
  },
];

/* ───────────── 6b. CATEGORIZED TECH STACK (with official logos) ───────────── */
export const TECH_STACK_CATEGORIES: { category: string; items: string[] }[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'C', 'SQL'],
  },
  {
    category: 'AI & Machine Learning',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
    ],
  },
  {
    category: 'Generative AI Tools & Frameworks',
    items: ['LangChain', 'FAISS'],
  },
  {
    category: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'React'],
  },
  {
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

/* ───────────── 6c. BEYOND ACADEMICS ───────────── */
export const EXTRACURRICULAR: string[] = [
  'Technical Hackathons',
  'Project Development',
  'Exploring Emerging Technologies',
  'Problem Solving',
  'Chess and Carrom',
  'English Poetry and Creative Writing',
];

/* ───────────── 7. PROJECTS ───────────── */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'expenseai',
    kind: 'software',
    title: 'ExpenseAI',
    subtitle: 'AI-Powered Smart Expense Management',
    category: 'React · TypeScript · ONNX & Gemini',
    poster: '/assets/thumbnails/expenseai.jpg',
    description:
      'A smart expense management application combining an interactive financial dashboard with conversational AI functionality, expense tracking, user authentication, and visual spending analytics powered by React, TypeScript, ONNX Runtime, and Gemini API.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'ONNX Runtime', 'Gemini API', 'Express'],
    liveUrl: 'https://smart-expense-ai-chatbot.vercel.app/',
    repoUrl: 'https://github.com/logxsh-9568/Expense-ai',
  },
  {
    id: 'medibook',
    kind: 'software',
    title: 'MediBook',
    subtitle: 'Smart Healthcare Appointment Management Platform',
    category: 'React · Vite · MongoDB Atlas',
    poster: '/assets/thumbnails/medibook.jpg',
    description:
      'A centralized healthcare management application simplifying patient and doctor interactions through patient registration/login, doctor discovery, appointment booking, and role-based Patient, Doctor, and Admin dashboards.',
    tags: ['React', 'Vite', 'MongoDB Atlas', 'Backend APIs'],
    repoUrl: 'https://github.com/logxsh-9568/MediBook-X',
  },
  {
    id: 'sentinel-sih',
    kind: 'software',
    title: 'Sentinel',
    subtitle: 'Degraded Communication Resilience Trainer (SIH Concept)',
    category: 'Hackathon Prototype · SIH',
    poster: '/assets/thumbnails/sentinel.jpg',
    description:
      'Hackathon prototype and concept developed for a Smart India Hackathon problem statement, focused on improving decision-making and communication resilience in degraded environments via Reality Lens, Decision Receipts, Communication Trace, Intent Card, and Resilience Score.',
    tags: ['Hackathon Prototype', 'Smart India Hackathon', 'Decision Trace', 'Resilience Score'],
  },
  {
    id: 'campusmind-rag-chatbot',
    kind: 'software',
    title: 'CampusMind — RAG Chatbot',
    subtitle: 'Specification-Driven AI Platform for College Document Intelligence',
    category: 'Python · RAG · FastAPI',
    poster: '/assets/thumbnails/campusmind-1.jpg',
    description:
      'Retrieval-Augmented Generation (RAG) college assistant indexing official PDF, DOCX, and TXT circulars to answer student queries with verifiable document citations, page numbers, similarity scores, zero-hallucination fallback, and SSE token streaming.',
    tags: ['Python', 'FastAPI', 'ChromaDB', 'MongoDB', 'React'],
    repoUrl: 'https://github.com/logxsh-9568/rag-college-chatbot',
  },
  {
    id: 'pqc-cloud-storage',
    kind: 'software',
    title: 'PQC Cloud Storage',
    subtitle: 'Quantum-Resistant Zero-Knowledge File Sharing System',
    category: 'TypeScript · Post-Quantum Security',
    poster: '/assets/thumbnails/pqc.png',
    description:
      'Zero-knowledge secure cloud storage platform featuring browser-side encryption using NIST FIPS 203 ML-KEM-768 post-quantum key encapsulation, AES-256-GCM authenticated encryption, Argon2id key derivation, and Cloudflare R2 storage.',
    tags: ['TypeScript', 'ML-KEM-768', 'AES-256-GCM', 'Argon2id'],
    repoUrl: 'https://github.com/logxsh-9568/Quantum-Resistant-Secure-File-Sharing-System',
  },
  {
    id: 'honey-chain',
    kind: 'software',
    title: 'Honey-Chain (Hive2Home)',
    subtitle: 'Blockchain Honey Traceability & Smart Beekeeping System',
    category: 'AI · IoT · Blockchain',
    poster: '/assets/thumbnails/honeychain-1.jpg',
    description:
      'Blockchain-based honey traceability and smart beekeeping management system combining AI, IoT hive monitoring, QR provenance tracking, and voice verification from hive to home.',
    tags: ['JavaScript', 'AI & IoT', 'Blockchain', 'QR Verification'],
    liveUrl: 'https://hive2home.vercel.app',
    repoUrl: 'https://github.com/logxsh-9568/Honey-Chain',
  },
  {
    id: 'sentinelarc-drone-simulation',
    kind: 'software',
    title: 'SentinelArc — 3D Drone Sim',
    subtitle: 'Synthetic Training & Multi-Domain Drone Reconnaissance',
    category: 'TypeScript · 3D Simulation',
    poster: '/assets/thumbnails/sentinelarc.jpg',
    description:
      'Interactive synthetic training and 3D drone reconnaissance simulation platform for multi-domain decision-making workflows.',
    tags: ['TypeScript', 'React', '3D Simulation'],
    liveUrl: 'https://sentinelarc-drone-simulation.vercel.app',
    repoUrl: 'https://github.com/logxsh-9568/sentinelarc-drone-simulation',
  },
  {
    id: 'yaam-arintha-ai',
    kind: 'software',
    title: 'Yaam Arintha AI',
    subtitle: 'AI Historical Learning & Bharathi Timeline Experience',
    category: 'React · Vite · AI',
    poster: '/assets/thumbnails/yaam-arintha.jpg',
    description:
      "Interactive AI-powered historical learning experience connecting Mahakavi Bharathiyar's ideas with modern technology through a 4-stage timeline simulation and milestone tracking.",
    tags: ['React', 'Vite', 'AI Storytelling', 'CSS'],
    liveUrl: 'https://yaam-arintha-ai.vercel.app',
    repoUrl: 'https://github.com/logxsh-9568/yaam-arintha-ai',
  },
  {
    id: 'aegiscampus',
    kind: 'software',
    title: 'AegisCampus',
    subtitle: 'Confidential Campus Safety & Escalation Portal',
    category: 'TypeScript · React',
    poster: '/assets/thumbnails/aegiscampus.jpg',
    description:
      'Confidential campus safety and anti-harassment reporting platform with deterministic multi-level escalation workflows from HOD to Dean to Higher Authority.',
    tags: ['TypeScript', 'React', 'Vite'],
    liveUrl: 'https://campus-safety-portal.vercel.app',
    repoUrl: 'https://github.com/logxsh-9568/campus-safety-portal',
  },
];

/* ───────────── 7b. CERTIFICATIONS & ACHIEVEMENTS ───────────── */
export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export const CERTIFICATIONS_SUMMARY = {
  totalCount: '30+',
  headline: 'Internships & Technical Certifications',
  note: 'Verified internship completions along with 30+ technical course and hackathon participation certificates.',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-tvk',
    title: 'Angular UI Development Internship',
    issuer: 'TVK',
    date: '15 Days · Frontend & Component Architecture',
  },
  {
    id: 'cert-dscet',
    title: 'Free Summer Internship – Next-Generation Technologies',
    issuer: 'Dhanalakshmi Srinivasan College of Engineering and Technology (R&D Cell)',
    date: '05 June 2026 – 18 June 2026',
  },
];

/* ───────────── 8. OPPORTUNITIES & COLLABORATION ───────────── */
export const SERVICES_PRICING = [
  {
    id: 'opp-1',
    title: 'AI & ML Internships',
    priceLabel: 'Availability',
    price: 'Eagerly Seeking',
    featured: true,
  },
  {
    id: 'opp-2',
    title: 'Generative AI & LLM Projects',
    priceLabel: 'Collaboration',
    price: 'Eager to Build',
    featured: false,
  },
  {
    id: 'opp-3',
    title: 'Full Stack Web Applications',
    priceLabel: 'Collaboration',
    price: 'Ready to Build',
    featured: false,
  },
  {
    id: 'opp-4',
    title: 'Hackathons & Innovation Challenges',
    priceLabel: 'Participation',
    price: 'Always Ready',
    featured: false,
  },
  {
    id: 'opp-5',
    title: 'Mentorship & Real-World Learning',
    priceLabel: 'Mindset',
    price: 'Eager to Grow',
    featured: false,
  },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 10, decimals: 0, suffix: '+', label: 'Projects' },
  { id: 'stat-2', value: 30, decimals: 0, suffix: '+', label: 'Certificates' },
  { id: 'stat-3', value: 8.5, decimals: 2, suffix: '', label: 'CGPA' },
] as const;

/* ───────────── 10. CONTACT COPY ───────────── */
export const CONTACT_COPY = {
  heading: "Let's Build Something Meaningful",
  description:
    "Interested in AI/ML projects, software development, technical collaborations, and innovative ideas? Let's connect and create something impactful.",
};

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
