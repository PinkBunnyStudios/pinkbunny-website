import { HECTOR_CONTRIBUTIONS, HECTOR_LANGUAGES } from './hector-github.data'
import type { ContributionCell, TeamMember } from '../interfaces/team.interface'

const TOTAL_WEEKS = 52
const DAYS_PER_WEEK = 7
const HEATMAP_END_DATE_UTC = Date.UTC(2026, 11, 4)
const MS_PER_DAY = 86_400_000

function mapCountToLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) {
    return 0
  }
  if (count <= 3) {
    return 1
  }
  if (count <= 6) {
    return 2
  }
  if (count <= 9) {
    return 3
  }
  return 4
}

/**
 * Generates a deterministic 52x7 (364-day) contribution heatmap dataset.
 */
function generateContributions(
  seed: number,
  intensityBias: number,
): ContributionCell[] {
  const totalDays = TOTAL_WEEKS * DAYS_PER_WEEK
  const cells: ContributionCell[] = []
  let state = seed >>> 0

  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const roll = (state >>> 16) / 65536

    const currentDate = new Date(HEATMAP_END_DATE_UTC - offset * MS_PER_DAY)
    const dayOfWeek = currentDate.getUTCDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const activeThreshold = isWeekend ? 0.55 : 0.22

    let count = 0
    if (roll > activeThreshold) {
      const normalized = (roll - activeThreshold) / (1 - activeThreshold)
      count = Math.max(1, Math.round(normalized * 12 * intensityBias))
    }

    const isoDate = currentDate.toISOString().slice(0, 10)
    cells.push({
      date: isoDate,
      count,
      level: mapCountToLevel(count),
    })
  }

  return cells
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-alan-escudero',
    slug: 'alan-escudero',
    name: 'Alan Escudero',
    fullName: 'Alan Enrique Escudero Caporal',
    githubUsername: 'Genzan',
    role: 'Technical Lead',
    statusLabel: 'Open to Opportunities',
    headline: "Hey, I'm Alan. I build reliable, high-impact digital products.",
    avatar: '/images/team/AlanEscudero.jpg',
    projects: [
      {
        id: 'proj-pinkbunny-platform',
        title: 'PinkBunny Orchestrator',
        description:
          'Multi-service Docker and FastAPI platform powering studio deployments, telemetry pipelines, and automated CI/CD gates.',
        techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
        highlights: [
          'Designed zero-trust internal bridge networking with Nginx reverse proxy termination',
          'Reduced API p95 latency by 42% through async SQLAlchemy pooling and Redis caching',
          'Automated end-to-end release verification with containerized pytest suites',
        ],
        repoUrl: 'https://github.com/PinkBunnyStudios/pinkbunny-workspace',
        liveUrl: 'https://pinkbunnystudios.org',
      },
      {
        id: 'proj-gcp-ai-suite',
        title: 'Enterprise AI & VertexAI Platform',
        description:
          'Google Cloud AI architectures at Inter.mx automating document processing and reducing operational costs.',
        techStack: ['VertexAI', 'DocumentAI', 'CloudRun', 'Python', 'Firebase'],
        highlights: [
          'Led R&D adoption of VertexAI and DocumentAI pipelines on Google Cloud',
          'Deployed containerized microservices with CloudRun, Artifact Registry, and Cloud Bucket',
          'Increased task precision and team productivity with measurable business impact',
        ],
      },
      {
        id: 'proj-smart-contracts',
        title: 'Web3 & Smart Contract Suite',
        description:
          'Production ERC20, ERC712, ERC721, and ERC1155 smart contracts with Hyperledger BESU and sovereign digital identity.',
        techStack: ['Solidity', 'Node.js', 'OpenZeppelin', 'Docker', 'Web3'],
        highlights: [
          'Implemented ERC20, ERC712, and ERC1155 token & digital identity contracts at Dicio.ai',
          'Built private Hyperledger BESU networks, oracles, and ERC721 tracking at CustomSoft',
          'Automated CI/CD pipelines with GitHub, Travis CI, and Docker',
        ],
      },
    ],
    contributions: generateContributions(42107, 1.05),
    languageSplit: [
      { name: 'Java / TypeScript', percentage: 38, color: '#E4007C' },
      { name: 'Node.js & React', percentage: 28, color: '#B0005E' },
      { name: 'Solidity & Web3', percentage: 20, color: '#00E4C8' },
      { name: 'Python & Cloud', percentage: 14, color: '#7C00E4' },
    ],
    about: {
      variableName: 'alan',
      studio: 'PinkBunnyStudios',
      roles: ['Tech Lead - R&D', 'Blockchain & AI Architect'],
      focus: 'Google Cloud AI, Solidity Blockchain & Scalable Systems',
      location: 'Mexico City, MX',
      status: 'Available for select opportunities',
    },
    experience: [
      {
        year: 'Present',
        title: 'Tech Lead - R&D Department',
        company: 'Inter.mx',
        website: 'https://inter.mx/',
        logoUrl: 'https://www.google.com/s2/favicons?domain=inter.mx&sz=64',
        summary:
          'Leading Google Cloud AI initiatives (VertexAI, DocumentAI, CloudRun, Firebase) to cut costs and boost precision.',
      },
      {
        year: '2021–2023',
        title: 'Smart Contract Developer',
        company: 'Dicio.ai',
        website: 'https://dicio.com/',
        logoUrl: 'https://www.google.com/s2/favicons?domain=dicio.com&sz=64',
        summary:
          'Designed Node.js, Docker, and Web3 architectures with ERC20, ERC712, and ERC1155 smart contracts for digital identity.',
      },
      {
        year: '2019–2021',
        title: 'Blockchain Specialist',
        company: 'CustomSoft',
        website: 'https://www.customsoft.biz/',
        logoUrl:
          'https://www.google.com/s2/favicons?domain=customsoft.biz&sz=64',
        summary:
          'Built Solidity ERC721 contracts, oracles, private Hyperledger BESU networks, and DevOps CI/CD pipelines.',
      },
      {
        year: '2018–2019',
        title: 'Development Lead',
        company: 'EmpowerData',
        website: 'https://www.empowerdata.mx/',
        logoUrl:
          'https://www.google.com/s2/favicons?domain=empowerdata.mx&sz=64',
        summary:
          'Led Mediadores Digitales (Ethereum, Azure, Angular) and built React/Solidity PoCs with Truffle and Ganache.',
      },
      {
        year: '2016–2018',
        title: 'Infrastructure Project Manager',
        company: 'Singular México',
        website: 'https://www.sngular.com/',
        logoUrl: 'https://www.google.com/s2/favicons?domain=sngular.com&sz=64',
        client: 'BBVA Bancomer Seguros',
        summary:
          'Managed infrastructure project plans, estimates, and budgets; contributed to Ethereum/Geth university points PoC.',
      },
      {
        year: '2014–2016',
        title: 'Software Analyst & Developer',
        company: 'Estrategia Tecnológica',
        website: 'https://estrategiatec.com.mx/',
        logoUrl:
          'https://www.google.com/s2/favicons?domain=estrategiatec.com.mx&sz=64',
        summary:
          'Developed ColdFusion, stored procedures, triggers, and webservices for the Treasury & Budgets SAT model upgrade.',
      },
      {
        year: '2011–2014',
        title: 'Systems Analyst',
        company: 'Everis México (NTT DATA)',
        website: 'https://www.nttdata.com/',
        logoUrl: 'https://www.google.com/s2/favicons?domain=nttdata.com&sz=64',
        client: 'BBVA Bancomer Extranet',
        summary:
          'Managed Webseal/WAS infrastructure, webservices, solution design, software factory coordination, and QA testing.',
      },
    ],
    education: [
      {
        degree:
          'B.Sc. in Computer Technologies Engineering (Ingeniero en Tecnologías Computacionales)',
        institution: 'ITESM Campus Veracruz',
        period: 'Aug 2006 – May 2011',
        credentialId: 'SEP Cédula Profesional #7162565',
      },
    ],
    certifications: [
      {
        name: 'Ethereum Smart Contract Developer: Certificate of Proficiency',
        issuer: 'Consensys Academy',
        date: 'Sep 2018',
      },
    ],
    spokenLanguages: [
      { language: 'Spanish', level: 'Native' },
      { language: 'English', level: 'C1 (TOEFL 633)' },
      { language: 'Japanese', level: 'Basic' },
    ],
    contact: {
      github: 'https://github.com/Genzan',
      linkedin: 'https://www.linkedin.com/in/alan-escudero-caporal-0bab67165',
      facebook: 'https://www.facebook.com/share/1GGVaGhxhk/?mibextid=wwXIfr',
      email: 'mailto:alan.escudero.caporal@gmail.com',
      cvUrl: '/cv/CV_ALAN.pdf',
    },
  },
  {
    id: 'member-hector-balan',
    slug: 'hector-balan',
    name: 'Hector Balan',
    fullName: 'Hector Rafael Balan Huchin',
    githubUsername: 'hector4like6gorillaz',
    role: 'Full Stack & Mobile Engineer',
    statusLabel: 'Building at PinkBunny',
    headline: "Hey, I'm Hector. I build web, mobile and AI-powered products.",
    avatar: '/images/team/HectorBalan.jpg',
    projects: [
      {
        id: 'proj-softhector',
        title: 'Soft Hector (in development)',
        description:
          'Full-stack business platform currently in development: server-rendered frontend, modular API and a one-command environment.',
        techStack: [
          'React Router 8',
          'NestJS',
          'PostgreSQL',
          'Redux Toolkit',
          'Docker',
        ],
        highlights: [
          'React Router SSR frontend with a BFF and httpOnly cookie sessions',
          'Modular NestJS and PostgreSQL API with S3-compatible file storage',
          'Docker Compose orchestration for local and production environments',
        ],
      },
      {
        id: 'proj-folio',
        title: 'Folio: AI Documentation Workshop',
        description:
          'AI-powered workshop that turns the repositories of a finished system into complete technical and user documentation.',
        techStack: ['Python', 'LLMs', 'Documentation', 'Diagrams'],
        highlights: [
          'Technical manuals, user manuals and API reference',
          'Architecture, data and flow diagrams',
          'Acceptance test plans, training material and handover documents',
        ],
      },
      {
        id: 'proj-ai-workspace',
        title: 'AI Development Workspace',
        description:
          'Ready-to-copy workspace for AI-assisted development on web, API, mobile or infrastructure projects.',
        techStack: ['AI Agents', 'Shell', 'Git', 'DevFlow'],
        highlights: [
          'Role-based agents with verifiable quality gates',
          'Explicit approval before every commit and push',
          'Velocity tracking and safe parallel tasks',
        ],
        repoUrl: 'https://github.com/hector4like6gorillaz/ai-arch-template',
      },
      {
        id: 'proj-templates',
        title: 'Full Stack Templates',
        description:
          'Production-oriented frontend, backend and workspace templates that start a complete app with one command.',
        techStack: [
          'React Router 8',
          'NestJS',
          'PostgreSQL',
          'MinIO',
          'Docker',
        ],
        highlights: [
          'SSR frontend with BFF pattern and httpOnly cookies',
          'NestJS and PostgreSQL API with rotating refresh tokens',
          'Event-driven FastAPI templates with decoupled workers',
        ],
        repoUrl:
          'https://github.com/hector4like6gorillaz/workspace-fullstack-template',
      },
      {
        id: 'proj-handsfree',
        title: 'HandsFree Shopping',
        description:
          'Shopping mall service where pickers collect, store and deliver shoppers’ bags: two mobile apps, a backend and admin panels.',
        techStack: [
          'React Native',
          'Expo',
          'NestJS',
          'PostgreSQL',
          'Next.js',
          'Stripe',
          'AWS',
        ],
        highlights: [
          'Shopper and Picker apps for iOS and Android; the Shopper app has more than 35 screens',
          'Co-developed the NestJS and PostgreSQL API with Cognito authentication and AppSync real-time events',
          'Stripe payment reliability, including double-charge prevention and webhooks',
        ],
      },
      {
        id: 'proj-claveteador',
        title: 'Claveteador Masivo',
        description:
          'AI platform that identifies internal company codes from natural-language descriptions.',
        techStack: [
          'Vertex AI',
          'FastAPI',
          'Remix',
          'Pub/Sub',
          'PostgreSQL',
          'Docker',
        ],
        highlights: [
          'Automated a highly manual search and classification process',
          'Decoupled frontend, API and asynchronous workers through Pub/Sub',
        ],
      },
      {
        id: 'proj-callcenter-ai',
        title: 'Call Center AI',
        description:
          'Conversation intelligence platform that analyzes calls between advisors and potential customers.',
        techStack: [
          'Vertex AI',
          'FastAPI',
          'Remix',
          'Pub/Sub',
          'PostgreSQL',
          'GCP',
        ],
        highlights: [
          'Detects sales opportunities and complaints',
          'Replaced a manual analysis process with event-driven workers and dashboards',
        ],
      },
      {
        id: 'proj-anabot',
        title: 'Anabot',
        description:
          'Embeddable web widget for an AI agent platform, distributed as a JavaScript SDK.',
        techStack: [
          'Preact',
          'Vite',
          'Web Components',
          'TypeScript',
          'GCP',
          'Nginx',
        ],
        highlights: [
          'Integrates independently into external applications',
          'Deployed through GCP as a CDN-ready resource',
        ],
      },
      {
        id: 'proj-uphill',
        title: 'The Uphill Battle',
        description:
          'Subscription-based marketplace connecting professional service providers and clients.',
        techStack: [
          'React 19',
          'TanStack Router',
          'Supabase',
          'PostgreSQL',
          'Stripe',
        ],
        highlights: [
          'Members’ Lobby with events, resources, partner offers, points and an admin console',
          'Stripe subscription billing, discount codes and referral links',
          'Integrated an AI support assistant through its chat API',
        ],
      },
    ],
    contributions: HECTOR_CONTRIBUTIONS,
    languageSplit: HECTOR_LANGUAGES,
    about: {
      variableName: 'hector',
      studio: 'PinkBunnyStudios',
      roles: ['Full Stack & Mobile Software Engineer', 'AI & LLM Applications'],
      focus: 'React, React Native, FastAPI, NestJS & Vertex AI on GCP and AWS',
      location: 'Mérida, Yucatán, MX',
      status: '7 years building web, mobile and AI products',
    },
    experience: [
      {
        year: '2021',
        title: 'Software Engineer (Full Stack)',
        company: 'Software Consultancy',
        summary:
          'Web, mobile and AI products at a software consultancy, from mobile and frontend to full stack and AI engineering.',
      },
      {
        year: '2026',
        title: 'Full Stack & Mobile Engineer',
        company: 'HandsFree Shopping',
        summary:
          'React Native apps, NestJS API, Stripe payments and Next.js admin panels.',
      },
      {
        year: '2026',
        title: 'Full Stack Engineer',
        company: 'The Uphill Battle',
        summary:
          'Members’ Lobby, subscription billing and an AI support assistant on Supabase.',
      },
      {
        title: 'Full Stack Engineer',
        company: 'Púrpura',
        summary:
          'Enterprise AI and automation platforms with Vertex AI, plus reusable templates.',
      },
      {
        title: 'Software Engineer (Full Stack)',
        company: 'Interprotección',
        summary:
          'HR platform migration with Gemini, PDF policy extraction, call audio analysis and Remix SSR on GCP.',
      },
      {
        title: 'Software Engineer (Frontend)',
        company: 'Monopolio',
        summary:
          'Mortgage calculation tool that cut the application process from weeks to minutes; Mapbox integration.',
      },
      {
        title: 'Software Engineer (Frontend)',
        company: 'DD3',
        summary:
          'Core components for a financial solutions platform using Clean Architecture.',
      },
      {
        title: 'Software Engineer (Frontend)',
        company: 'Ezetera',
        summary:
          'Catalog and table modules for a school supplies e-commerce, with a consistent design system.',
      },
      {
        title: 'Mobile Application Developer',
        company: 'Poball',
        summary:
          'Flutter social app for golfers, with more than 8 types of bets and payment integration.',
      },
      {
        year: '2019–2021',
        title: 'Freelance Software Developer',
        company: 'Self-Employed',
        summary:
          'Independent software development before joining a software consultancy.',
      },
    ],
    education: [
      {
        degree: 'Mechatronics Engineering Degree',
        institution: 'Universidad Autónoma de Campeche',
        period: '2011 – 2015',
      },
    ],
    spokenLanguages: [
      { language: 'Spanish', level: 'Native' },
      { language: 'English', level: 'Intermediate' },
    ],
    contact: {
      github: 'https://github.com/hector4like6gorillaz',
      linkedin: 'https://www.linkedin.com/in/hector-soft-developer',
      email: 'mailto:balan.huchin.3@gmail.com',
      cvUrl: '/cv/CV_HECTOR.pdf',
    },
  },
  {
    id: 'member-sebastian-pineda',
    slug: 'sebastian-pineda',
    name: 'Sebastian Pineda',
    fullName: 'Andrés Sebastián Pineda Posadas',
    role: 'UX/UI Designer',
    statusLabel: 'Designing Experiences',
    headline:
      "Hey, I'm Sebastian. I turn complex requirements into interfaces people enjoy using.",
    avatar: '/images/team/SebastianPineda.jpg',
    projects: [
      {
        id: 'proj-enterprise-ux',
        title: 'Enterprise Platforms, Redesigned',
        description:
          'Interfaces for business platforms that turn complex operational needs into clear, consistent and friendly experiences.',
        techStack: ['Figma', 'HTML5', 'CSS', 'Design Systems'],
        highlights: [
          'Navigation flows and components that make daily work faster to understand',
          'Shared components and visual guidelines that keep products consistent',
          'Functional Figma prototypes that align design and development',
        ],
      },
      {
        id: 'proj-ai-interfaces',
        title: 'Conversational AI Interfaces',
        description:
          'Interface design for AI solutions, where answers, tables and documents live in one natural conversation.',
        techStack: ['Figma', 'Conversational UI', 'Dashboards'],
        highlights: [
          'Data tables and document management inside the chat experience',
          'Complete interaction states, from empty to loading and error',
          'Prototypes used to validate interactions before building',
        ],
      },
      {
        id: 'proj-digital-forms',
        title: 'From Spreadsheets to Digital Forms',
        description:
          'Design and prototyping of digital forms that replace manual Excel-based data capture.',
        techStack: ['Figma', 'UX Research', 'Forms'],
        highlights: [
          'Guided capture flows that reduce friction for users',
          'Requirements translated into wireframes and functional prototypes',
        ],
      },
      {
        id: 'proj-brand-motion',
        title: 'Brand Identity, Illustration & Motion',
        description:
          'Visual identities, characters and animation that give brands and startups a personality of their own.',
        techStack: [
          'Illustrator',
          'Photoshop',
          'After Effects',
          'Premiere Pro',
          'Maya',
        ],
        highlights: [
          'Vector logos and complete visual identities',
          'Original illustrations and characters for digital and promotional media',
          'Animation produced with the Adobe Creative Suite and Maya',
        ],
      },
    ],
    contributions: [],
    languageSplit: [
      { name: 'UI Design', percentage: 40, color: '#E4007C' },
      { name: 'UX & Prototyping', percentage: 30, color: '#B0005E' },
      { name: 'Illustration & Brand', percentage: 20, color: '#00E4C8' },
      { name: 'Motion & 3D', percentage: 10, color: '#7C00E4' },
    ],
    about: {
      variableName: 'sebastian',
      studio: 'PinkBunnyStudios',
      roles: ['UX/UI Designer', 'Digital Illustrator & Animator'],
      focus: 'Product Interfaces, Design Systems & AI Experiences',
      location: 'Mexico City, MX',
      status: 'Designing clear, expressive digital products',
    },
    experience: [
      {
        year: '2025–Present',
        title: 'UX/UI Designer',
        company: 'ANA Seguros',
        summary:
          'Enterprise platforms, digital forms and conversational AI interfaces, prototyped in Figma and built with development teams.',
      },
      {
        year: '2024–2025',
        title: 'Freelance Digital Designer & Animator',
        company: 'Self-Employed',
        summary:
          'Visual identities, illustration, characters, vector logos and animation for brands and startups.',
      },
      {
        title: 'Sales Manager',
        company: 'Gameplanet',
        summary:
          'Led staff and store operations, inventory and visual merchandising, staying close to what customers need.',
      },
    ],
    education: [
      {
        degree: 'B.A. in Design, Animation & Digital Art',
        institution: 'UNITEC',
        period: 'May 2020 – Dec 2024',
      },
    ],
    contact: {
      email: 'mailto:andresspinedap@outlook.com',
      cvUrl: '/cv/CV_SEBASTIAN.pdf',
    },
  },
]

/**
 * Returns the team member matching the provided URL slug, if found.
 */
export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_MEMBERS.find((member) => member.slug === slug)
}
