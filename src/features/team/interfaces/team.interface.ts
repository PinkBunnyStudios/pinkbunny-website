export interface ProjectItem {
  id: string
  title: string
  description: string
  techStack: string[]
  highlights: string[]
  repoUrl?: string
  liveUrl?: string
}

export interface ContributionCell {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface LanguageSlice {
  name: string
  percentage: number
  color: string
}

export interface AboutCode {
  variableName: string
  studio: string
  roles: string[]
  focus: string
  location: string
  status: string
}

export interface ExperienceEntry {
  year?: string
  title: string
  company: string
  website?: string
  logoUrl?: string
  client?: string
  summary?: string
}

export interface ContactInfo {
  github?: string
  linkedin?: string
  facebook?: string
  email?: string
  cvUrl?: string
}

export interface EducationEntry {
  degree: string
  institution: string
  period: string
  credentialId?: string
}

export interface CertificationEntry {
  name: string
  issuer: string
  date: string
}

export interface SpokenLanguage {
  language: string
  level: string
}

export interface TeamMember {
  id: string
  slug: string
  name: string
  fullName?: string
  githubUsername?: string
  role: string
  statusLabel: string
  headline: string
  avatar: string
  projects: ProjectItem[]
  contributions: ContributionCell[]
  languageSplit: LanguageSlice[]
  about: AboutCode
  experience: ExperienceEntry[]
  education?: EducationEntry[]
  certifications?: CertificationEntry[]
  spokenLanguages?: SpokenLanguage[]
  contact: ContactInfo
}

/**
 * Textos traducidos de un perfil. Las listas van en el mismo orden que en
 * data/team.data.ts; los proyectos, por id.
 */
export interface TeamMemberTranslation {
  role: string
  statusLabel: string
  headline: string
  about: Pick<AboutCode, 'roles' | 'focus' | 'location' | 'status'>
  projects: Record<
    string,
    Pick<ProjectItem, 'title' | 'description' | 'highlights'>
  >
  experience: (Partial<Pick<ExperienceEntry, 'company'>> &
    Pick<ExperienceEntry, 'year' | 'title' | 'summary' | 'client'>)[]
  education?: Pick<EducationEntry, 'degree' | 'period'>[]
  certifications?: Pick<CertificationEntry, 'name' | 'date'>[]
  spokenLanguages?: SpokenLanguage[]
  languageSplit: string[]
}
