import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { TEAM_TRANSLATIONS_ES } from '../data/team.data.es'
import { TEAM_MEMBERS } from '../data/team.data'
import { projectCover } from '~/shared/utils/project-cover.utils'

// Las listas traducidas se emparejan por posición: si cambia un perfil en
// inglés, este test obliga a actualizar la traducción.
describe('portadas', () => {
  it.each(TEAM_MEMBERS)('$slug tiene portada en cada proyecto', (member) => {
    for (const project of member.projects) {
      expect(existsSync(`public${projectCover(project.id)}`)).toBe(true)
    }
  })
})

describe('traducciones de perfiles', () => {
  it.each(TEAM_MEMBERS)('$slug está completo en español', (member) => {
    const es = TEAM_TRANSLATIONS_ES[member.slug]

    expect(Object.keys(es.projects)).toEqual(member.projects.map((p) => p.id))
    expect(es.experience).toHaveLength(member.experience.length)
    expect(es.education ?? []).toHaveLength(member.education?.length ?? 0)
    expect(es.certifications ?? []).toHaveLength(
      member.certifications?.length ?? 0,
    )
    expect(es.spokenLanguages ?? []).toHaveLength(
      member.spokenLanguages?.length ?? 0,
    )
    expect(es.languageSplit).toHaveLength(member.languageSplit.length)
  })
})
