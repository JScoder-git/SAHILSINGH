import suryaconImage from './assets/suryacon.png'
import tudoorImage from './assets/tudoor.jpg'
import gexusImage from './assets/gexus.png'
import jsyncImage from './assets/jsync-logo.png'
import tripitImage from './assets/tripit.png'
import codeJettImage from './assets/codejett-logo.png'
import tudoorLogo from './assets/logos/tudoor-white.png'
import acecodeLogo from './assets/logos/acecodelab.png'
import psquareLogo from './assets/logos/psquare.png'
import navoditaLogo from './assets/logos/navodita.png'
import tripitLogo from './assets/logos/tripit-india.png'

export const profile = {
  name: 'Sahil Singh',
  firstName: 'Sahil',
  lastName: 'Singh',
  role: 'Full-Stack Software Engineer',
  tagline: 'Full-stack · Offline-first · Realtime',
  location: 'Chandigarh, India',
  phone: '+91 78891 43859',
  phoneHref: 'tel:+917889143859',
  email: 'sahilserrka058@gmail.com',
  website: 'https://sahilsingh.me',
  linkedin: 'https://www.linkedin.com/in/sahilserrka/',
  github: 'https://github.com/JScoder-git',
  githubAlt: 'https://github.com/Sahil-ps',
  resume: '/Sahil-Singh-Resume.pdf',
  resumeFileName: 'Sahil-Singh-Resume.pdf',
}

export const navLinks = [
  { name: 'About', href: '#about', index: '01' },
  { name: 'Skills', href: '#skills', index: '02' },
  { name: 'Work', href: '#experience', index: '03' },
  { name: 'Projects', href: '#projects', index: '04' },
  { name: 'Contact', href: '#contact', index: '05' },
]

export const heroStats = [
  { value: '1.5+', label: 'Years in production' },
  { value: '20+', label: 'Engineers led' },
  { value: '1,000+', label: 'TUDOOR users' },
  { value: '65ms', label: 'Avg API latency' },
]

export const marqueeItems = [
  'React 19',
  'TypeScript',
  'Electron.js',
  'NestJS',
  'Offline-first',
  'TanStack Query',
  'PostgreSQL',
  'Capacitor',
  'Socket.io',
  'Prisma',
  'GSAP',
  'AWS',
]

export const about = {
  heading: 'Full-stack engineer who ships realtime, offline-first products.',
  paragraphs: [
    'Full-Stack Software Engineer at AceCode Lab (Sept 2026–Present), building fraud detection, match integrity monitoring, and enterprise CRM/ERP modules. Before that at PSquare: led frontend for SB HRMS, built SURYACON with a 20+ engineer team, and shipped TUDOOR solo at tudoor.co.',
    'I work across React 19, TypeScript, Electron, Capacitor, and Node/NestJS. Strongest where UI, sync, and systems meet: offline-first SQLite, CRDTs, RBAC, realtime APIs, and production payments.',
  ],
  tags: [
    { icon: '01', label: 'Full-stack' },
    { icon: '02', label: 'Offline-first' },
    { icon: '03', label: 'Electron ERP' },
    { icon: '04', label: 'Realtime' },
    { icon: '05', label: 'Payments' },
    { icon: '06', label: 'Open source' },
  ],
}

export const skillRows = [
  {
    label: 'Frontend',
    items: ['JavaScript', 'TypeScript', 'React 19', 'Redux Toolkit', 'Zustand', 'TanStack Query', 'Vite', 'Tailwind'],
  },
  {
    label: 'Backend · Desktop · Realtime',
    items: ['Node.js', 'Express', 'NestJS', 'Fastify', 'Socket.io', 'BullMQ', 'Go', 'Electron.js', 'Capacitor'],
  },
  {
    label: 'Data · Sync · Cloud',
    items: ['PostgreSQL', 'Prisma', 'MongoDB', 'Redis', 'SQLite', 'CRDTs', 'AWS', 'Docker', 'Razorpay'],
  },
]

export const experiences = [
  {
    index: '01',
    role: 'Full-Stack Developer Intern',
    company: 'TripIt India',
    client: 'Travel platform',
    location: 'Delhi, India',
    period: 'Aug 2024 — Dec 2024',
    type: 'Internship',
    logo: tripitLogo,
    logoBg: '#b7e4df',
    description: [
      'Developed 25+ REST API endpoints and React UI modules for a travel platform.',
      'Platform processed $50K+ in booking volume on Express, MongoDB, and Docker.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker'],
  },
  {
    index: '02',
    role: 'Full-Stack Developer (MERN)',
    company: 'Navodita Infotech',
    client: 'JS:MEDIA',
    location: 'Pune, India',
    period: 'Dec 2024 — Apr 2025',
    type: 'Full-time',
    logo: navoditaLogo,
    logoBg: '#4a1c24',
    description: [
      'Built Node.js/Express APIs and Socket.io chat serving 500+ accounts and 1,000+ daily messages.',
      'JWT auth with <100ms socket response time.',
    ],
    tech: ['React', 'Redux', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
  },
  {
    index: '03',
    role: 'Software Developer',
    company: 'PSquare · CEPPL',
    client: 'Internal client',
    location: 'Mohali, India',
    period: 'May 2025 — Aug 2025',
    type: 'Full-time',
    logo: psquareLogo,
    logoBg: '#5b2d8e',
    description: [
      'Built an enterprise reporting dashboard in React + Redux Toolkit for 200+ internal users.',
      'Cut document export latency by 65% via jsPDF/XLSX streams.',
    ],
    tech: ['React', 'Redux Toolkit', 'Vite', 'jsPDF', 'XLSX'],
  },
  {
    index: '04',
    role: 'Systems / Data Layer SDE',
    company: 'PSquare · SURYACON',
    client: 'Construction ERP',
    location: 'Mohali, India',
    period: 'Aug 2025 — Jun 2026',
    type: 'Full-time',
    logo: psquareLogo,
    logoBg: '#5b2d8e',
    description: [
      'Built offline-first encrypted SQLite (AES-256 + zlib worker thread) for 10,000+ records across 20+ sites. Sync 30s → 5s, 40% less storage.',
      '59 IPC handlers, 38 Redux slices / 450+ endpoints, and 7-role RBAC with role-isolated DBs.',
      'Cut API network payload size by 85%.',
    ],
    tech: ['Electron', 'React', 'RTK Query', 'better-sqlite3', 'Worker Threads', 'Socket.io'],
  },
  {
    index: '05',
    role: 'Solo Full-Stack Owner',
    company: 'PSquare · TUDOOR',
    client: 'tudoor.co',
    location: 'Mohali, India',
    period: 'Jun 2026 — Aug 2026',
    type: 'Solo',
    logo: tudoorLogo,
    logoBg: '#ffffff',
    logoFit: 'contain',
    description: [
      'Architected and launched TUDOOR solo on Web, Android, and iOS (Capacitor), scaling to 1,000+ users.',
      'Express 5 + Prisma + PostgreSQL API with Redis, Socket.io, and BullMQ-backed Razorpay/RevenueCat webhooks.',
      '~65ms avg API latency under k6 (5,000+ stress requests, 0 5xx).',
    ],
    tech: ['React 19', 'Capacitor', 'Express', 'Prisma', 'Redis', 'Socket.io', 'Razorpay'],
  },
  {
    index: '06',
    role: 'Frontend Team Lead',
    company: 'PSquare · SB HRMS',
    client: 'Sethi Brothers',
    location: 'Mohali, India',
    period: 'Aug 2026 — Sept 2026',
    type: 'Lead',
    logo: psquareLogo,
    logoBg: '#5b2d8e',
    description: [
      'Led frontend architecture and API contracts for a 10+ developer team.',
      'Shipped 12+ HR modules on React 19, TypeScript, TanStack Query, and Zustand.',
    ],
    tech: ['React 19', 'TypeScript', 'TanStack Query', 'Zustand'],
  },
  {
    index: '07',
    role: 'Full-Stack Software Engineer',
    company: 'AceCode Lab',
    client: 'Fraud detection · CRM / ERP',
    location: 'Noida, India',
    period: 'Sept 2026 — Present',
    type: 'Full-time',
    logo: acecodeLogo,
    logoBg: '#0b0f14',
    description: [
      'Engineered real-time Fraud Detection Software and Match Integrity Monitors with multi-grid telemetry widgets at sub-50ms render latency.',
      'Cut DB IOPS overhead by 35% via isolated fraud-check pipelines.',
      'Built scalable full-stack modules for enterprise CRM and ERP — multi-tenant workflows, complex RBAC, automated reporting.',
    ],
    tech: ['React 19', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Redis'],
  },
]

export const projects = [
  {
    title: 'TUDOOR',
    subtitle: 'Public live product · tudoor.co',
    description: 'EdTech teacher-student marketplace I shipped solo — live on web plus Capacitor iOS/Android with 1,000+ active users.',
    features: [
      'Google OAuth / PKCE',
      'Socket.io chat + BullMQ',
      'Razorpay + RevenueCat',
      '~65ms avg · 5,000+ k6 requests, 0 5xx',
    ],
    tech: ['React 19', 'Capacitor', 'Express', 'Prisma', 'Redis'],
    image: tudoorImage,
    imageFit: 'cover',
    imageBg: '#0b1220',
    color: '#7dd3fc',
    live: 'https://tudoor.co',
  },
  {
    title: 'SURYACON',
    subtitle: 'Electron construction ERP',
    description: 'Offline-first desktop ERP for 20+ construction sites. Seven RBAC roles, AES-256 encrypted SQLite, and a 20+ engineer frontend built end to end.',
    features: [
      '59 IPC handlers · ~700 TS files',
      '38 slices / 450+ RTK Query endpoints',
      'Sync 30s → 5s · 85% smaller payloads',
      'Role-isolated DBs · 12 backup pipelines',
    ],
    tech: ['Electron.js', 'React', 'RTK Query', 'SQLite', 'Socket.io'],
    image: suryaconImage,
    imageFit: 'contain',
    imageBg: '#f7f7f7',
    color: '#d4ff5a',
  },
  {
    title: 'GEXUS',
    subtitle: 'Esports platform · gexus.tech',
    description: 'Tournaments, teams, escrow marketplace, and wallets. NestJS API with 43 Prisma models plus a Go/S3 upload microservice.',
    features: [
      'Brackets, prizes, escrow',
      'Go upload for 100MB+ S3 files',
      'Google OAuth + OTP',
      'Hybrid Postgres + Mongo',
    ],
    tech: ['NestJS', 'React 19', 'Go', 'Prisma', 'Razorpay'],
    image: gexusImage,
    imageFit: 'contain',
    imageBg: '#000000',
    color: '#c4b5fd',
    live: 'https://gexus.tech',
  },
  {
    title: 'Code Jett',
    subtitle: 'Realtime code collaboration',
    description: 'Realtime code collaboration platform with WebSocket sync, multi-language execution, and live pairing.',
    features: [
      'WebSocket code sync',
      'Multi-language execution',
      'Live collaboration',
      'Monaco editor workspace',
    ],
    tech: ['React.js', 'WebSocket', 'Node.js', 'Monaco Editor'],
    image: codeJettImage,
    imageFit: 'contain',
    imageBg: '#000000',
    color: '#67e8f9',
    github: 'https://github.com/JScoder-git/Hackistica-24-',
  },
  {
    title: 'JSync Engine',
    subtitle: 'Open-source sync · npm v0.7.8',
    description: 'Realtime offline-first sync engine with CRDTs, delta sync, and React / React Native client SDKs.',
    features: [
      '<5ms local query latency',
      'LWW, OR-Set, PN-Counter',
      '60–80% less bandwidth',
      'AES-256-GCM + Fastify WS',
    ],
    tech: ['TypeScript', 'Fastify', 'SQLite', 'CRDTs', 'Turborepo'],
    image: jsyncImage,
    imageFit: 'contain',
    imageBg: '#000000',
    color: '#fbbf24',
    github: 'https://github.com/JScoder-git/SYNC_ENGINE',
  },
  {
    title: 'TripIt',
    subtitle: 'Travel booking platform · TripIt India',
    description: 'Multi-module travel platform for tours, international packages, custom requests, and blog — JWT booking flows processing $50K+ in bookings.',
    features: [
      'Tours + international packages',
      'Custom tour request flows',
      'JWT-secured booking APIs',
      '$50K+ bookings processed',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'GSAP', 'Docker'],
    image: tripitImage,
    imageFit: 'contain',
    imageBg: '#ffffff',
    wordmark: 'TripIt',
    color: '#38bdf8',
  },
]

export const education = {
  degree: 'Bachelor of Engineering — Computer Science & Engineering',
  school: 'Chandigarh University',
  period: '2021 — 2025',
}
