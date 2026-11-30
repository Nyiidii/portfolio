import sapCampusVisit from '../assets/seminars/sap-campus-visit.jpg';
import seminarDiscussion from '../assets/seminars/seminar-discussion.jpg';
import seminarSpeaking from '../assets/seminars/seminar-speaking.jpg';
import workshopRoundtable from '../assets/seminars/workshop-roundtable.jpg';
import industryPortrait from '../assets/seminars/industry-portrait.jpg';

export const PROFILE = {
  name: 'Nidhi Sharma',
  shortMark: 'NS',
  roleHeadline: 'A full-stack MERN engineer shipping resilient, scalable web products',
  roleSubheadline:
    'I architect production React interfaces, Node.js & Express APIs, MongoDB & PostgreSQL schemas, and real-time Socket.IO systems for startups and freelance clients.',
  location: 'Vadodara, Gujarat, India',
  availability: 'Available for freelance & contract engineering',
  email: 'nidhisharmaa195@gmail.com',
  phone: '+91 8794622384',
  socials: [
    { label: 'GitHub', href: 'https://github.com/', note: 'Update with your GitHub profile URL' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', note: 'Update with your LinkedIn profile URL' },
    { label: 'LeetCode', href: 'https://leetcode.com/', note: 'Update with your LeetCode profile URL' },
  ],
};

export const SEMINAR_PHOTOS = [
  {
    id: 'sap-campus',
    src: sapCampusVisit,
    title: 'SAP Labs Industry Visit',
    tag: 'INDUSTRY SEMINAR',
    aspect: 'portrait',
    objectPosition: 'object-top',
    caption:
      'On-site engineering seminar and enterprise architecture walkthrough at SAP, exploring production-grade software workflows and cloud scalability.',
  },
  {
    id: 'seminar-speaking',
    src: seminarSpeaking,
    title: 'Interactive Technical Seminar',
    tag: 'TECHNICAL DIALOGUE',
    aspect: 'landscape',
    objectPosition: 'object-center',
    caption:
      'Presenting architectural trade-offs around API modularity, asynchronous error boundaries, and database indexing during a peer seminar session.',
  },
  {
    id: 'seminar-discussion',
    src: seminarDiscussion,
    title: 'Engineering Roundtable',
    tag: 'PEER COLLABORATION',
    aspect: 'landscape',
    objectPosition: 'object-center',
    caption:
      'Engaging with fellow engineers and mentors on full-stack delivery pipelines, frontend state resilience, and real-world system bottlenecks.',
  },
  {
    id: 'workshop-roundtable',
    src: workshopRoundtable,
    title: 'Product & Systems Workshop',
    tag: 'WORKSHOP PITCH',
    aspect: 'landscape',
    objectPosition: 'object-center',
    caption:
      'Discussing user-first product thinking and rapid MVP iteration during a collaborative technical workshop.',
  },
  {
    id: 'industry-portrait',
    src: industryPortrait,
    title: 'Industry Forum & Leadership',
    tag: 'PROFESSIONAL FORUM',
    aspect: 'landscape',
    objectPosition: 'object-top',
    caption:
      'Representing engineering initiatives at an industry leadership forum focused on applied AI, web systems, and developer tooling.',
  },
];

export const PROJECTS = [
  {
    slug: 'ai-debug-workspace',
    shortCode: 'AD',
    category: 'FEATURED · MERN + REAL-TIME',
    brand: 'CODEPULSE AI',
    title: 'Real-Time AI-Assisted Debugging Platform',
    tagline: 'Collaborative MERN workspace pairing live Socket.IO rooms with LLM trace analysis',
    glow: 'radial-gradient(circle at 28% 50%, rgba(0, 148, 255, 0.22), transparent 60%)',
    accent: '#00d4ff',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'JWT'],
    year: '2026',
    role: 'Full-Stack MERN Architect',
    summary:
      'Engineered an interactive debugging and code-review platform enabling distributed teams to stream runtime stack traces in real time over Socket.IO and receive structured root-cause diagnostics.',
    metrics: [
      { label: 'SYNC LATENCY', value: '<45ms' },
      { label: 'AUTH MODEL', value: 'JWT + RBAC' },
      { label: 'CORE STACK', value: 'MERN + WS' },
    ],
    highlights: [
      'Designed RESTful Express APIs with JWT rotation, rate-limiting middleware, and schema-validated MongoDB persistence.',
      'Built low-latency Socket.IO room orchestration for synchronized cursor state, live log streaming, and shared breakpoints.',
      'Structured modular React components with memoized log virtualization to sustain 60fps rendering across 10k+ trace lines.',
    ],
    mockupType: 'debugger',
  },
  {
    slug: 'realtime-saas-engine',
    shortCode: 'RT',
    category: 'RELATED · FULL-STACK SAAS',
    brand: 'FLOWGRID',
    title: 'Multi-Tenant Real-Time Operations Suite',
    tagline: 'Production React + Node.js control plane backed by PostgreSQL & MongoDB',
    glow: 'radial-gradient(circle at 70% 45%, rgba(16, 185, 129, 0.2), transparent 60%)',
    accent: '#34d399',
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Tailwind CSS'],
    year: '2026',
    role: 'Lead MERN & API Engineer',
    summary:
      'Architected a high-throughput client operations dashboard combining relational integrity in PostgreSQL with flexible event logs in MongoDB and live WebSocket status feeds.',
    metrics: [
      { label: 'QUERY SPEEDUP', value: '3.4x' },
      { label: 'UPTIME DESIGN', value: 'CI/CD' },
      { label: 'RESPONSIVE', value: '100%' },
    ],
    highlights: [
      'Optimized relational indexes and aggregated reporting queries, eliminating N+1 bottlenecks across core endpoints.',
      'Implemented granular error boundaries, structured JSON logging, and automated Postman/unit test suites.',
      'Delivered responsive desktop-to-mobile interfaces with zero layout shift and accessible keyboard navigation.',
    ],
    mockupType: 'saas',
  },
  {
    slug: 'security-os',
    shortCode: 'SO',
    category: 'SYSTEMS · KERNEL SECURITY',
    brand: 'SECURITY OS',
    title: 'Lightweight Policy-Based Application Security Layer',
    tagline: 'eBPF & OpenSSL system-level monitoring beyond traditional firewalls',
    glow: 'radial-gradient(circle at 30% 50%, rgba(245, 158, 11, 0.18), transparent 60%)',
    accent: '#f59e0b',
    stack: ['Linux', 'eBPF', 'OpenSSL', 'C++'],
    year: '2025',
    role: 'Systems Security Developer',
    summary:
      'Designed a lightweight security layer for custom software applications that enforces policy-based access control and real-time behavioral anomaly detection at the OS boundary.',
    metrics: [
      { label: 'LAYER', value: 'Kernel / eBPF' },
      { label: 'CRYPTO', value: 'OpenSSL' },
      { label: 'ISOLATION', value: 'Policy RBAC' },
    ],
    highlights: [
      'Implemented system-level telemetry hooks to monitor application syscalls and restrict unauthorized file or socket operations.',
      'Built threat-detection rules that flag suspicious execution patterns and strengthen workload isolation.',
      'Kept runtime overhead minimal so production services retain deterministic latency under security inspection.',
    ],
    mockupType: 'security',
  },
  {
    slug: 'voxos-voice-assistant',
    shortCode: 'VX',
    category: 'APPLIED AI · LOCAL LLM',
    brand: 'VOXOS',
    title: 'Local AI-Powered Multilingual Voice Assistant',
    tagline: 'Private offline voice orchestration across four languages via Ollama & Whisper',
    glow: 'radial-gradient(circle at 65% 50%, rgba(139, 92, 246, 0.22), transparent 60%)',
    accent: '#a78bfa',
    stack: ['Python', 'C++', 'Ollama', 'Whisper', 'PyAutoGUI'],
    year: '2025',
    role: 'AI & Automation Engineer',
    summary:
      'Built a locally hosted voice-controlled AI assistant powered by open-weight LLMs to interpret natural language commands across four languages and automate desktop OS workflows.',
    metrics: [
      { label: 'LANGUAGES', value: '4 Supported' },
      { label: 'PRIVACY', value: '100% Local' },
      { label: 'EXECUTION', value: 'OS Native' },
    ],
    highlights: [
      'Integrated Whisper multilingual speech recognition with local Ollama LLM intent parsing—zero external cloud dependency.',
      'Engineered deterministic OS automation pipelines via PyAutoGUI and C++ bindings to launch apps and execute repetitive PC tasks.',
      'Added voice command validation safeguards before triggering system-level desktop actions.',
    ],
    mockupType: 'voxos',
  },
];

export const EXPERIENCE = [
  {
    company: 'Algorion Research and Analysis Pvt. Ltd',
    role: 'Software Developer Intern',
    period: 'Oct 2026 – Present',
    stack: ['JavaScript', 'React.js', 'Node.js', 'REST APIs'],
    points: [
      'Developed and integrated production application features using JavaScript, React.js, Node.js, and REST APIs, delivering scalable and maintainable software.',
      'Implemented backend services, third-party API integrations, and database operations with modular error handling and clean architecture.',
    ],
  },
  {
    company: 'Growtrixx',
    role: 'Software Developer Intern',
    period: 'Jul 2026 – Sept 2026',
    stack: ['React.js', 'Responsive UI', 'SQL / NoSQL', 'Query Optimization'],
    points: [
      'Designed and implemented responsive web interfaces engineered for seamless performance across desktop, tablet, and mobile viewports.',
      'Contributed to database schema design and query optimization for fast, predictable data retrieval.',
    ],
  },
];

export const FREELANCE_CAPABILITIES = [
  {
    title: 'MERN Architecture',
    tag: '01 / FULL-STACK',
    description:
      'End-to-end MongoDB, Express, React, and Node.js applications engineered with clean folder boundaries, reusable hooks, and zero-bloat bundles ready for scale.',
  },
  {
    title: 'APIs & Real-Time',
    tag: '02 / BACKEND',
    description:
      'Hardened REST APIs, JWT authentication, RBAC permissions, and Socket.IO WebSocket streams with PostgreSQL or MongoDB query optimization.',
  },
  {
    title: 'Responsive UI Systems',
    tag: '03 / FRONTEND',
    description:
      'Pixel-accurate React & Tailwind interfaces crafted for mobile through ultrawide displays, honoring Core Web Vitals, accessibility, and fluid motion.',
  },
  {
    title: 'AI & DevOps Delivery',
    tag: '04 / AUTOMATION',
    description:
      'LLM workflow integrations, Docker containerization, GitHub Actions CI/CD pipelines, and thorough Postman/unit testing from kickoff to launch.',
  },
];

export const TECH_STACK_TILES = [
  { name: 'MongoDB', group: 'Database' },
  { name: 'Express.js', group: 'Backend' },
  { name: 'React.js', group: 'Frontend' },
  { name: 'Node.js', group: 'Runtime' },
  { name: 'PostgreSQL', group: 'Relational' },
  { name: 'Socket.IO', group: 'Real-Time' },
  { name: 'Tailwind CSS', group: 'Styling' },
  { name: 'JWT Auth', group: 'Security' },
  { name: 'C++ (500+ DSA)', group: 'Algorithms' },
  { name: 'Docker', group: 'Containers' },
  { name: 'GitHub Actions', group: 'CI / CD' },
  { name: 'Python / AI', group: 'Automation' },
];

export const ACHIEVEMENTS = [
  {
    title: '500+ DSA Problems Solved',
    detail: 'Strong algorithmic problem-solving foundation in C++, data structures, and time/space complexity optimization.',
  },
  {
    title: 'Google AI Essentials Specialization',
    detail: 'Completed foundational training in applied AI workflows, prompt engineering, and modern AI product concepts.',
  },
  {
    title: 'Modern Frontend Development Certificate',
    detail: 'Verified mastery of responsive architecture, modern ES6+ JavaScript, and component-driven UI engineering.',
  },
  {
    title: 'B.Tech in Computer Science Engineering',
    detail: 'Parul University (Aug 2023 – Jul 2027) — Core coursework in DSA, OOP, DBMS, OS, and Computer Networks.',
  },
];
