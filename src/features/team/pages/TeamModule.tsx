import { ProfileCard } from '@pinkbunny/design-system'
import useTranslations from '~/shared/hooks/useTranslations'
import { getInitials } from '~/shared/utils/words.utils'
import useTeam from '../hooks/useTeam'
import '../styles/Team.css'

const TeamModule = () => {
  const t = useTranslations().team
  const { members, onSelectMember } = useTeam()

  return (
    <section className="team-page" aria-labelledby="team-heading">
      <div className="team-page__container">
        <header className="team-page__header">
          <span className="team-page__eyebrow">{t.eyebrow}</span>
          <h1 id="team-heading" className="team-page__title">
            {t.heading}
          </h1>
          <p className="team-page__subtitle">{t.subtitle}</p>
        </header>

        <div className="team-page__grid">
          {members.map((member) => (
            <ProfileCard
              key={member.id}
              name={member.name}
              role={member.role}
              description={member.headline}
              avatarSrc={member.avatar}
              avatarInitials={getInitials(member.name)}
              avatarShape="circle"
              className="team-profile-card-lg"
              onClick={() => onSelectMember(member.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamModule
