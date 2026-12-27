import { BasicCard } from '@pinkbunny/design-system'
import type { ContactInfo } from '../interfaces/team.interface'
import useTranslations from '~/shared/hooks/useTranslations'
import {
  DownloadIcon,
  EmailIcon,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
} from './TeamSocialIcons'

const LINK_CLASS =
  'inline-flex min-h-11 items-center gap-3 rounded-lg -ml-2.5 px-2.5 py-1.5 text-[0.9375rem] font-medium text-text-primary no-underline transition-[color,transform,background-color] duration-200 ease-[ease] hover:[transform:translateX(4px)] hover:bg-[rgba(228,0,124,0.08)] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary xl:min-h-[34px] xl:py-1 xl:text-[0.875rem]'
const ICON_CLASS = 'inline-flex items-center justify-center text-primary'

export interface TeamContactCardProps {
  contact: ContactInfo
}

/**
 * Displays social links, direct email, and CV download action for a team member.
 */
function TeamContactCard({ contact }: TeamContactCardProps) {
  const t = useTranslations().team

  return (
    <div id="contact">
      <BasicCard
        title={t.contactHeading}
        className="text-left [&>h3]:text-text-primary!"
      >
        <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
          {contact.github && (
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                <span className={ICON_CLASS}>
                  <GitHubIcon />
                </span>
                <span>GitHub</span>
              </a>
            </li>
          )}
          {contact.linkedin && (
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                <span className={ICON_CLASS}>
                  <LinkedInIcon />
                </span>
                <span>LinkedIn</span>
              </a>
            </li>
          )}
          {contact.facebook && (
            <li>
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                <span className={ICON_CLASS}>
                  <FacebookIcon />
                </span>
                <span>Facebook</span>
              </a>
            </li>
          )}
          {contact.email && (
            <li>
              <a href={contact.email} className={LINK_CLASS}>
                <span className={ICON_CLASS}>
                  <EmailIcon />
                </span>
                <span>{t.emailLabel}</span>
              </a>
            </li>
          )}
          <li>
            <a
              href={contact.cvUrl ?? contact.email ?? '#contact'}
              download={Boolean(contact.cvUrl)}
              className={LINK_CLASS}
            >
              <span className={ICON_CLASS}>
                <DownloadIcon />
              </span>
              <span>{t.downloadCv}</span>
            </a>
          </li>
        </ul>

        <p className="mt-2 mb-0 text-center text-xs text-[var(--color-text-muted)]">
          {t.buildTogether}
        </p>
      </BasicCard>
    </div>
  )
}

export default TeamContactCard
