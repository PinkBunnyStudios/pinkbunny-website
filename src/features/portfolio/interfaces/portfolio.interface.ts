export type CaseGroup = 'product' | 'experience'
export type CaseStatus =
  'live' | 'development' | 'template' | 'experience' | 'private'

export interface CaseText {
  title: string
  summary: string
  problem: string
  solution: string
  features: string[]
  /** Recorrido paso a paso, si el caso lo necesita. */
  steps?: string[]
  example?: string
}

export interface CaseStudy {
  slug: string
  /** Portada en `public/images/projects/<id>.svg`. */
  id: string
  group: CaseGroup
  status: CaseStatus
  techStack: string[]
  repoUrl?: string
  text: Record<'en' | 'es', CaseText>
}
