import { Badge } from '@pinkbunny/design-system'
import { Link } from 'react-router'
import { portfolioCasePath } from '~/shared/routes/routesMap'
import { projectCover } from '~/shared/utils/project-cover.utils'
import type { LocalizedCase } from '../hooks/usePortfolio'

export interface CaseCardProps {
  item: LocalizedCase
  statusLabel: string
}

const CaseCard = ({ item, statusLabel }: CaseCardProps) => (
  <Link
    to={portfolioCasePath(item.slug)}
    className="flex flex-col rounded-xl border border-border bg-surface p-4 text-left no-underline transition hover:-translate-y-0.5 hover:border-primary hover:shadow-glow-pink"
  >
    <img
      src={projectCover(item.id)}
      alt=""
      loading="lazy"
      className="mb-3 aspect-video w-full rounded-lg object-cover"
    />
    <span className="mb-2">
      <Badge variant="pink" size="sm">
        {statusLabel}
      </Badge>
    </span>
    <h3 className="m-0 mb-2 text-left text-base font-bold normal-case text-text-primary">
      {item.title}
    </h3>
    <p className="m-0 text-sm leading-relaxed text-text-secondary">
      {item.summary}
    </p>
  </Link>
)

export default CaseCard
