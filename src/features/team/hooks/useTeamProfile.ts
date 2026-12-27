import { useOptionalI18n } from '@pinkbunny/design-system'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { mapRoutes } from '~/shared/routes/routesMap'
import { TEAM_MEMBERS, getTeamMemberBySlug } from '../data/team.data'
import type { ProjectItem } from '../interfaces/team.interface'
import { localizeMember } from '../utils/localize-member.utils'
import useGitHubContributions from './useGitHubContributions'

const useTeamProfile = () => {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  // MainLayout ya muestra el 404 si el slug no existe.
  const source = getTeamMemberBySlug(slug) ?? TEAM_MEMBERS[0]
  const locale = useOptionalI18n()?.locale ?? 'en'
  const member = useMemo(() => localizeMember(source, locale), [source, locale])
  // Se guarda el id para que el modal abierto cambie de idioma con la página.
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selectedProject =
    member.projects.find((project) => project.id === selectedId) ?? null
  const contributions = useGitHubContributions(
    member.githubUsername,
    member.contributions,
  )

  const hasCredentials =
    Boolean(member.education?.length) ||
    Boolean(member.certifications?.length) ||
    Boolean(member.spokenLanguages?.length)

  const onBack = useCallback(() => {
    navigate(mapRoutes.team)
  }, [navigate])
  const onSelectProject = useCallback((project: ProjectItem) => {
    setSelectedId(project.id)
  }, [])
  const onCloseProject = useCallback(() => setSelectedId(null), [])

  return useMemo(
    () => ({
      member,
      contributions,
      hasCredentials,
      selectedProject,
      onBack,
      onSelectProject,
      onCloseProject,
    }),
    [
      member,
      contributions,
      hasCredentials,
      selectedProject,
      onBack,
      onSelectProject,
      onCloseProject,
    ],
  )
}

export default useTeamProfile
