import { ErrorPage404 } from '@pinkbunny/design-system'
import { useNavigate } from 'react-router'
import useDocumentTitle from '~/shared/hooks/useDocumentTitle'
import useTranslations from '~/shared/hooks/useTranslations'
import { mapRoutes } from '~/shared/routes/routesMap'

const NotFoundModule = () => {
  const t = useTranslations()
  const navigate = useNavigate()

  useDocumentTitle(t.titles.notFound)

  return (
    <ErrorPage404
      actionLabel={t.notFound.actionLabel}
      onAction={() => navigate(mapRoutes.home)}
    />
  )
}

export default NotFoundModule
