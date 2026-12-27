import { TEAM_TRANSLATIONS_ES } from '../data/team.data.es'
import type { TeamMember } from '../interfaces/team.interface'

/** Devuelve el perfil con sus textos en el idioma pedido (inglés = original). */
export const localizeMember = (
  member: TeamMember,
  locale: string,
): TeamMember => {
  const es = locale === 'es' ? TEAM_TRANSLATIONS_ES[member.slug] : undefined
  if (!es) return member

  return {
    ...member,
    role: es.role,
    statusLabel: es.statusLabel,
    headline: es.headline,
    about: { ...member.about, ...es.about },
    projects: member.projects.map((project) => ({
      ...project,
      ...es.projects[project.id],
    })),
    experience: member.experience.map((entry, index) => ({
      ...entry,
      ...es.experience[index],
    })),
    education: member.education?.map((entry, index) => ({
      ...entry,
      ...es.education?.[index],
    })),
    certifications: member.certifications?.map((entry, index) => ({
      ...entry,
      ...es.certifications?.[index],
    })),
    spokenLanguages: es.spokenLanguages ?? member.spokenLanguages,
    languageSplit: member.languageSplit.map((slice, index) => ({
      ...slice,
      name: es.languageSplit[index] ?? slice.name,
    })),
  }
}
