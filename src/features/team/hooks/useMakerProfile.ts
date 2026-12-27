import { useOptionalI18n } from '@pinkbunny/design-system'
import { useCallback, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router'
import { teamMakerPath, teamProfilePath } from '~/shared/routes/routesMap'
import { getMakerProfile } from '../data/maker.data'

const useMakerProfile = () => {
  const { slug = '' } = useParams()
  const locale = useOptionalI18n()?.locale ?? 'en'
  const navigate = useNavigate()
  const maker = getMakerProfile(slug, locale)

  const onOpen = useCallback(() => {
    navigate(teamMakerPath(slug))
  }, [navigate, slug])
  const onBack = useCallback(() => {
    navigate(teamProfilePath(slug))
  }, [navigate, slug])

  return useMemo(() => ({ maker, onOpen, onBack }), [maker, onOpen, onBack])
}

export default useMakerProfile
