export interface MakerArea {
  title: string
  description: string
  skills: string[]
}

export interface MakerProject {
  title: string
  description: string
  techStack: string[]
  repoUrl?: string
}

/** Trabajo de hardware y fabricación de un miembro del equipo. */
export interface MakerProfile {
  cardTitle: string
  cardText: string
  cardAction: string
  title: string
  intro: string
  areasHeading: string
  areas: MakerArea[]
  projectsHeading: string
  projects: MakerProject[]
  repoAction: string
  nextHeading: string
  nextText: string
  back: string
}
