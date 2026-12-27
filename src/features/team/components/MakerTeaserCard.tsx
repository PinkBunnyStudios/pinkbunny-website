import { BasicCard, Button } from '@pinkbunny/design-system'
import type { MakerProfile } from '../interfaces/maker.interface'

export interface MakerTeaserCardProps {
  maker: MakerProfile
  onOpen: () => void
}

const MakerTeaserCard = ({ maker, onOpen }: MakerTeaserCardProps) => (
  <BasicCard title={maker.cardTitle} className="[&>h3]:text-text-primary!">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="m-0 text-sm text-text-secondary">{maker.cardText}</p>
      <Button variant="primary" size="sm" onClick={onOpen}>
        {maker.cardAction}
      </Button>
    </div>
  </BasicCard>
)

export default MakerTeaserCard
