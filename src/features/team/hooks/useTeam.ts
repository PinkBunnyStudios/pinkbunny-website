import { useOptionalI18n } from '@pinkbunny/design-system'
import { useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router'
import { teamProfilePath } from '~/shared/routes/routesMap'
import { TEAM_MEMBERS } from '../data/team.data'
import { localizeMember } from '../utils/localize-member.utils'

const useTeam = () => {
  const navigate = useNavigate()
  const locale = useOptionalI18n()?.locale ?? 'en'
  const members = useMemo(
    () => TEAM_MEMBERS.map((member) => localizeMember(member, locale)),
    [locale],
  )
  const onSelectMember = useCallback(
    (slug: string) => {
      navigate(teamProfilePath(slug))
    },
    [navigate],
  )

  return useMemo(() => ({ members, onSelectMember }), [members, onSelectMember])
}

export default useTeam
