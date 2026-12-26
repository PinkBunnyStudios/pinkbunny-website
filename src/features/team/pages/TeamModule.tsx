import { ProfileCard } from '@pinkbunny/design-system'
import useTranslations from '~/shared/hooks/useTranslations'
import { getInitials } from '~/shared/utils/words.utils'
import useTeam from '../hooks/useTeam'

const TeamModule = () => {
  const t = useTranslations().team
  const { members, onSelectMember } = useTeam()

  return (
    <section
      className="bg-transparent px-6 py-8 font-sans text-text-secondary max-md:px-4 max-md:pt-10 max-md:pb-14"
      aria-labelledby="team-heading"
    >
      <div className="m-0 w-full">
        <header className="mb-8 max-w-[680px] text-left">
          <span className="mb-4 inline-flex items-center rounded-full border border-[rgba(228,0,124,0.4)] bg-[rgba(228,0,124,0.12)] px-3 py-[5px] font-mono text-[0.75rem] font-semibold tracking-[0.04em] text-[#e4007c]">
            {t.eyebrow}
          </span>
          <h1
            id="team-heading"
            className="m-0 mb-3.5 text-left font-title text-[3rem] leading-[1.1] font-extrabold tracking-[-0.02em] text-text-primary normal-case max-md:text-[2.25rem]"
          >
            {t.heading}
          </h1>
          <p className="m-0 text-[1.0625rem] leading-[1.6] text-text-secondary">
            {t.subtitle}
          </p>
        </header>

        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
          {members.map((member) => (
            <ProfileCard
              key={member.id}
              name={member.name}
              role={member.role}
              description={member.headline}
              avatarSrc={member.avatar}
              avatarInitials={getInitials(member.name)}
              avatarShape="circle"
              className="[&_.aspect-square]:size-40! [&_.aspect-square]:text-[3rem]!"
              onClick={() => onSelectMember(member.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamModule
