import { BasicCard, useOptionalI18n } from "@pinkbunny/design-system";
import type { ContactInfo } from "../../data/team";
import { SITE_TRANSLATIONS } from "../../i18n/siteTranslations";
import {
  DownloadIcon,
  EmailIcon,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
} from "./TeamSocialIcons";

export interface TeamContactCardProps {
  contact: ContactInfo;
}

/**
 * Displays social links, direct email, and CV download action for a team member.
 */
export function TeamContactCard({ contact }: TeamContactCardProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

  return (
    <div id="contact">
      <BasicCard title={t.contactHeading} className="text-left">
        <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
          {contact.github && (
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="team-profile__contact-link"
              >
                <span className="team-profile__contact-icon">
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
                className="team-profile__contact-link"
              >
                <span className="team-profile__contact-icon">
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
                className="team-profile__contact-link"
              >
                <span className="team-profile__contact-icon">
                  <FacebookIcon />
                </span>
                <span>Facebook</span>
              </a>
            </li>
          )}
          {contact.email && (
            <li>
              <a href={contact.email} className="team-profile__contact-link">
                <span className="team-profile__contact-icon">
                  <EmailIcon />
                </span>
                <span>Email</span>
              </a>
            </li>
          )}
          <li>
            <a
              href={contact.cvUrl ?? contact.email ?? "#contact"}
              download={Boolean(contact.cvUrl)}
              className="team-profile__contact-link"
            >
              <span className="team-profile__contact-icon">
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
  );
}
