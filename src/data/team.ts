export interface ProjectItem {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    highlights: string[];
    repoUrl?: string;
    liveUrl?: string;
}

export interface ContributionCell {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}

export interface LanguageSlice {
    name: string;
    percentage: number;
    color: string;
}

export interface AboutCode {
    variableName: string;
    studio: string;
    roles: string[];
    focus: string;
    location: string;
    status: string;
}

export interface ExperienceEntry {
    year: string;
    title: string;
    company: string;
    website?: string;
    logoUrl?: string;
    client?: string;
    summary?: string;
}

export interface ContactInfo {
    github?: string;
    linkedin?: string;
    facebook?: string;
    email?: string;
    cvUrl?: string;
}

export interface EducationEntry {
    degree: string;
    institution: string;
    period: string;
    credentialId?: string;
}

export interface CertificationEntry {
    name: string;
    issuer: string;
    date: string;
}

export interface SpokenLanguage {
    language: string;
    level: string;
}

export interface TeamMember {
    id: string;
    slug: string;
    name: string;
    fullName?: string;
    githubUsername?: string;
    role: string;
    statusLabel: string;
    headline: string;
    avatar: string;
    projects: ProjectItem[];
    contributions: ContributionCell[];
    languageSplit: LanguageSlice[];
    about: AboutCode;
    experience: ExperienceEntry[];
    education?: EducationEntry[];
    certifications?: CertificationEntry[];
    spokenLanguages?: SpokenLanguage[];
    contact: ContactInfo;
}

const TOTAL_WEEKS = 52;
const DAYS_PER_WEEK = 7;
const HEATMAP_END_DATE_UTC = Date.UTC(2026, 11, 4);
const MS_PER_DAY = 86_400_000;

function mapCountToLevel(count: number): 0 | 1 | 2 | 3 | 4 {
    if (count <= 0) {
        return 0;
    }
    if (count <= 3) {
        return 1;
    }
    if (count <= 6) {
        return 2;
    }
    if (count <= 9) {
        return 3;
    }
    return 4;
}

/**
 * Generates a deterministic 52x7 (364-day) contribution heatmap dataset.
 */
function generateContributions(seed: number, intensityBias: number): ContributionCell[] {
    const totalDays = TOTAL_WEEKS * DAYS_PER_WEEK;
    const cells: ContributionCell[] = [];
    let state = seed >>> 0;

    for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        const roll = (state >>> 16) / 65536;

        const currentDate = new Date(HEATMAP_END_DATE_UTC - offset * MS_PER_DAY);
        const dayOfWeek = currentDate.getUTCDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const activeThreshold = isWeekend ? 0.55 : 0.22;

        let count = 0;
        if (roll > activeThreshold) {
            const normalized = (roll - activeThreshold) / (1 - activeThreshold);
            count = Math.max(1, Math.round(normalized * 12 * intensityBias));
        }

        const isoDate = currentDate.toISOString().slice(0, 10);
        cells.push({
            date: isoDate,
            count,
            level: mapCountToLevel(count),
        });
    }

    return cells;
}

export const TEAM_MEMBERS: TeamMember[] = [
    {
        id: "member-alan-escudero",
        slug: "alan-escudero",
        name: "Alan Escudero",
        fullName: "Alan Enrique Escudero Caporal",
        githubUsername: "Genzan",
        role: "Technical Lead",
        statusLabel: "Open to Opportunities",
        headline: "Hey, I'm Alan. I build reliable, high-impact digital products.",
        avatar: "/images/team/AlanEscudero.jpg",
        projects: [
            {
                id: "proj-pinkbunny-platform",
                title: "PinkBunny Orchestrator",
                description:
                    "Multi-service Docker and FastAPI platform powering studio deployments, telemetry pipelines, and automated CI/CD gates.",
                techStack: ["Python", "FastAPI", "PostgreSQL", "Docker", "Nginx"],
                highlights: [
                    "Designed zero-trust internal bridge networking with Nginx reverse proxy termination",
                    "Reduced API p95 latency by 42% through async SQLAlchemy pooling and Redis caching",
                    "Automated end-to-end release verification with containerized pytest suites",
                ],
                repoUrl: "https://github.com/PinkBunnyStudios/pinkbunny-workspace",
                liveUrl: "https://pinkbunnystudios.com",
            },
            {
                id: "proj-gcp-ai-suite",
                title: "Enterprise AI & VertexAI Platform",
                description:
                    "Google Cloud AI architectures at Inter.mx automating document processing and reducing operational costs.",
                techStack: ["VertexAI", "DocumentAI", "CloudRun", "Python", "Firebase"],
                highlights: [
                    "Led R&D adoption of VertexAI and DocumentAI pipelines on Google Cloud",
                    "Deployed containerized microservices with CloudRun, Artifact Registry, and Cloud Bucket",
                    "Increased task precision and team productivity with measurable business impact",
                ],
            },
            {
                id: "proj-smart-contracts",
                title: "Web3 & Smart Contract Suite",
                description:
                    "Production ERC20, ERC712, ERC721, and ERC1155 smart contracts with Hyperledger BESU and sovereign digital identity.",
                techStack: ["Solidity", "Node.js", "OpenZeppelin", "Docker", "Web3"],
                highlights: [
                    "Implemented ERC20, ERC712, and ERC1155 token & digital identity contracts at Dicio.ai",
                    "Built private Hyperledger BESU networks, oracles, and ERC721 tracking at CustomSoft",
                    "Automated CI/CD pipelines with GitHub, Travis CI, and Docker",
                ],
            },
        ],
        contributions: generateContributions(42107, 1.05),
        languageSplit: [
            { name: "Java / TypeScript", percentage: 38, color: "#E4007C" },
            { name: "Node.js & React", percentage: 28, color: "#B0005E" },
            { name: "Solidity & Web3", percentage: 20, color: "#00E4C8" },
            { name: "Python & Cloud", percentage: 14, color: "#7C00E4" },
        ],
        about: {
            variableName: "alan",
            studio: "PinkBunnyStudios",
            roles: ["Tech Lead - R&D", "Blockchain & AI Architect"],
            focus: "Google Cloud AI, Solidity Blockchain & Scalable Systems",
            location: "Mexico City, MX",
            status: "Available for select opportunities",
        },
        experience: [
            {
                year: "Present",
                title: "Tech Lead - R&D Department",
                company: "Inter.mx",
                website: "https://inter.mx/",
                logoUrl: "https://www.google.com/s2/favicons?domain=inter.mx&sz=64",
                summary: "Leading Google Cloud AI initiatives (VertexAI, DocumentAI, CloudRun, Firebase) to cut costs and boost precision.",
            },
            {
                year: "2021–2023",
                title: "Smart Contract Developer",
                company: "Dicio.ai",
                website: "https://dicio.com/",
                logoUrl: "https://www.google.com/s2/favicons?domain=dicio.com&sz=64",
                summary: "Designed Node.js, Docker, and Web3 architectures with ERC20, ERC712, and ERC1155 smart contracts for digital identity.",
            },
            {
                year: "2019–2021",
                title: "Blockchain Specialist",
                company: "CustomSoft",
                website: "https://www.customsoft.biz/",
                logoUrl: "https://www.google.com/s2/favicons?domain=customsoft.biz&sz=64",
                summary: "Built Solidity ERC721 contracts, oracles, private Hyperledger BESU networks, and DevOps CI/CD pipelines.",
            },
            {
                year: "2018–2019",
                title: "Development Lead",
                company: "EmpowerData",
                website: "https://www.empowerdata.mx/",
                logoUrl: "https://www.google.com/s2/favicons?domain=empowerdata.mx&sz=64",
                summary: "Led Mediadores Digitales (Ethereum, Azure, Angular) and built React/Solidity PoCs with Truffle and Ganache.",
            },
            {
                year: "2016–2018",
                title: "Infrastructure Project Manager",
                company: "Singular México",
                website: "https://www.sngular.com/",
                logoUrl: "https://www.google.com/s2/favicons?domain=sngular.com&sz=64",
                client: "BBVA Bancomer Seguros",
                summary: "Managed infrastructure project plans, estimates, and budgets; contributed to Ethereum/Geth university points PoC.",
            },
            {
                year: "2014–2016",
                title: "Software Analyst & Developer",
                company: "Estrategia Tecnológica",
                website: "https://estrategiatec.com.mx/",
                logoUrl: "https://www.google.com/s2/favicons?domain=estrategiatec.com.mx&sz=64",
                summary: "Developed ColdFusion, stored procedures, triggers, and webservices for the Treasury & Budgets SAT model upgrade.",
            },
            {
                year: "2011–2014",
                title: "Systems Analyst",
                company: "Everis México (NTT DATA)",
                website: "https://www.nttdata.com/",
                logoUrl: "https://www.google.com/s2/favicons?domain=nttdata.com&sz=64",
                client: "BBVA Bancomer Extranet",
                summary: "Managed Webseal/WAS infrastructure, webservices, solution design, software factory coordination, and QA testing.",
            },
        ],
        education: [
            {
                degree: "B.Sc. in Computer Technologies Engineering (Ingeniero en Tecnologías Computacionales)",
                institution: "ITESM Campus Veracruz",
                period: "Aug 2006 – May 2011",
                credentialId: "SEP Cédula Profesional #7162565",
            },
        ],
        certifications: [
            {
                name: "Ethereum Smart Contract Developer: Certificate of Proficiency",
                issuer: "Consensys Academy",
                date: "Sep 2018",
            },
        ],
        spokenLanguages: [
            { language: "Spanish", level: "Native" },
            { language: "English", level: "C1 (TOEFL 633)" },
            { language: "Japanese", level: "Basic" },
        ],
        contact: {
            github: "https://github.com/Genzan",
            linkedin: "https://www.linkedin.com/in/alan-escudero-caporal-0bab67165",
            facebook: "https://www.facebook.com/share/1GGVaGhxhk/?mibextid=wwXIfr",
            email: "mailto:alan.escudero.caporal@gmail.com",
            cvUrl: "/cv/CV_ALAN.pdf",
        },
    },
    {
        id: "member-hector-balam",
        slug: "hector-balam",
        name: "Hector Balam",
        role: "Frontend Sr",
        statusLabel: "Building at PinkBunny",
        headline: "Hey, I'm Hector. I craft fast, resilient, and accessible React interfaces.",
        avatar: "/images/hector-balam.jpg",
        projects: [
            {
                id: "proj-pinkbunny-web",
                title: "PinkBunny Studio Portal",
                description:
                    "Flagship React 19 and Vite web application featuring interactive developer telemetry, dynamic routing, and 60fps transitions.",
                techStack: ["React", "TypeScript", "Vite", "CSS Modules", "Vitest"],
                highlights: [
                    "Architected zero-dependency SVG data visualizations for heatmaps and donut charts",
                    "Eliminated layout shifts with responsive CSS Grid tokens and strict aspect-ratio containers",
                    "Configured Vitest and Testing Library regression suites for core UI components",
                ],
                repoUrl: "https://github.com/PinkBunnyStudios/pinkbunny-website",
                liveUrl: "https://pinkbunnystudios.com",
            },
            {
                id: "proj-motion-kit",
                title: "Velvet Motion Kit",
                description:
                    "Lightweight React animation and keyboard-navigation primitives built for dark-mode editorial interfaces.",
                techStack: ["TypeScript", "React", "ARIA", "CSS Custom Properties"],
                highlights: [
                    "Implemented accessible focus-trap modals and reduced-motion media query fallbacks",
                    "Kept bundle footprint under 6 KB gzipped with tree-shakeable ESM exports",
                    "Documented interactive component stories for rapid studio prototyping",
                ],
                repoUrl: "https://github.com/PinkBunnyStudios/velvet-motion-kit",
            },
            {
                id: "proj-edge-storefront",
                title: "Neon Commerce Storefront",
                description:
                    "High-conversion headless storefront with optimistic cart state, instant search filtering, and edge-cached product pages.",
                techStack: ["React", "TypeScript", "REST API", "Tailwind CSS"],
                highlights: [
                    "Boosted Lighthouse performance score to 99 through route-level code splitting",
                    "Built resilient optimistic UI mutations with automatic rollback on network errors",
                    "Integrated WCAG AA contrast-verified theming across checkout flows",
                ],
            },
        ],
        contributions: generateContributions(88319, 0.95),
        languageSplit: [
            { name: "TypeScript", percentage: 52, color: "#E4007C" },
            { name: "CSS & Tailwind", percentage: 26, color: "#B0005E" },
            { name: "JavaScript", percentage: 14, color: "#00E4C8" },
            { name: "HTML & ARIA", percentage: 8, color: "#7C00E4" },
        ],
        about: {
            variableName: "hector",
            studio: "PinkBunnyStudios",
            roles: ["Senior Frontend Engineer", "Performance Specialist"],
            focus: "Component Architecture & Web Performance",
            location: "Mexico City, MX",
            status: "Shipping frontend experiences",
        },
        experience: [
            {
                year: "2024",
                title: "Senior Frontend Engineer",
                company: "PinkBunnyStudios",
            },
            {
                year: "2022",
                title: "Frontend Developer",
                company: "PixelForge Interactive",
            },
            {
                year: "2020",
                title: "UI Engineer",
                company: "WebCraft Studio",
            },
        ],
        contact: {
            github: "https://github.com/PinkBunnyStudios",
            linkedin: "https://www.linkedin.com/company/pinkbunnystudios",
            email: "mailto:hector@pinkbunnystudios.com",
        },
    },
    {
        id: "member-sebastian-pineda",
        slug: "sebastian-pineda",
        name: "Sebastian Pineda",
        role: "UX/UI",
        statusLabel: "Designing Systems",
        headline: "Hey, I'm Sebastian. I shape expressive design systems and intuitive user flows.",
        avatar: "/images/sebastian-pineda.jpg",
        projects: [
            {
                id: "proj-pinkbunny-ds",
                title: "PinkBunny Design System",
                description:
                    "Unified pitch-black and hot-pink token library governing typography, elevation, contrast ratios, and component anatomy.",
                techStack: ["Figma", "Design Tokens", "CSS Variables", "WCAG 2.1"],
                highlights: [
                    "Standardized 40+ semantic color and spacing tokens with automated contrast audits",
                    "Designed responsive 3-column portfolio and telemetry card specifications",
                    "Authored interactive Figma prototypes synced directly to React component props",
                ],
                liveUrl: "https://pinkbunnystudios.com",
            },
            {
                id: "proj-pulse-analytics-ux",
                title: "Pulse Analytics Workspace",
                description:
                    "End-to-end UX overhaul for an engineering telemetry dashboard, turning dense log streams into scannable visual stories.",
                techStack: ["Figma", "User Research", "Information Architecture", "Prototyping"],
                highlights: [
                    "Cut task completion time by 35% in moderated usability testing sessions",
                    "Introduced progressive-disclosure case-study modals and keyboard shortcuts",
                    "Created unified iconographic language for status pills and commit heatmaps",
                ],
            },
            {
                id: "proj-studio-brand-kit",
                title: "PinkBunny Brand Identity",
                description:
                    "Visual identity, editorial typography hierarchy, and art direction for PinkBunnyStudios digital touchpoints.",
                techStack: ["Brand Strategy", "Typography", "SVG Illustration", "Motion"],
                highlights: [
                    "Crafted scalable monochrome vector marks and ambient glow treatment guidelines",
                    "Established editorial headline scales pairing Inter with JetBrains Mono",
                    "Delivered print-ready and web-optimized asset kits across all studio channels",
                ],
            },
        ],
        contributions: generateContributions(55193, 0.85),
        languageSplit: [
            { name: "Design Tokens", percentage: 46, color: "#E4007C" },
            { name: "CSS & Motion", percentage: 28, color: "#B0005E" },
            { name: "TypeScript", percentage: 16, color: "#00E4C8" },
            { name: "SVG & Assets", percentage: 10, color: "#7C00E4" },
        ],
        about: {
            variableName: "sebastian",
            studio: "PinkBunnyStudios",
            roles: ["UX/UI Designer", "Design Systems Lead"],
            focus: "Visual Storytelling & Accessible Interfaces",
            location: "Mexico City, MX",
            status: "Crafting next-gen studio interfaces",
        },
        experience: [
            {
                year: "2024",
                title: "UX/UI Designer",
                company: "PinkBunnyStudios",
            },
            {
                year: "2022",
                title: "Product Designer",
                company: "Forma Digital",
            },
            {
                year: "2020",
                title: "Visual & UI Designer",
                company: "Estudio Norte",
            },
        ],
        contact: {
            github: "https://github.com/PinkBunnyStudios",
            linkedin: "https://www.linkedin.com/company/pinkbunnystudios",
            email: "mailto:sebastian@pinkbunnystudios.com",
        },
    },
];

/**
 * Returns the team member matching the provided URL slug, if found.
 */
export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
    return TEAM_MEMBERS.find((member) => member.slug === slug);
}
