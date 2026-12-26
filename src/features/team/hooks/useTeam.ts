import { useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router'
import { teamProfilePath } from '~/shared/routes/routesMap'
import { TEAM_MEMBERS } from '../data/team.data'

const useTeam = () => {
  const navigate = useNavigate()
  const onSelectMember = useCallback(
    (slug: string) => {
      navigate(teamProfilePath(slug))
    },
    [navigate],
  )

  return useMemo(
    () => ({ members: TEAM_MEMBERS, onSelectMember }),
    [onSelectMember],
  )
}

export default useTeam
