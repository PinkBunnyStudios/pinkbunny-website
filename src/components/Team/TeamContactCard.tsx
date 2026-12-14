import type { ContactInfo } from "../../data/team";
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
  return (
    <div
      id="contact"
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5"
    >
      <h3 className="m-0 mb-2.5 border-b border-[var(--color-border)] pb-1.5 text-left font-mono text-base font-bold text-[var(--color-text-primary)]">
        Contact
      </h3>
      <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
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
            <span>Download CV</span>
          </a>
        </li>
      </ul>

      <p className="mt-4 mb-0 text-center text-xs text-[var(--color-text-muted)]">
        Let&rsquo;s build together
      </p>
    </div>
  );
}
