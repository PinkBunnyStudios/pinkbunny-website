import { useState } from "react";
import {
  TEAM_MEMBERS,
  getTeamMemberBySlug,
  type ProjectItem,
  type TeamMember,
} from "../data/team";
import { CodeAboutCard } from "../components/Team/CodeAboutCard";
import { ContributionHeatmap } from "../components/Team/ContributionHeatmap";
import { LanguageDonut } from "../components/Team/LanguageDonut";
import { ProjectModal } from "../components/Team/ProjectModal";
import { ProjectsCarousel } from "../components/Team/ProjectsCarousel";
import "./TeamProfile.css";

export interface TeamProfileProps {
  member?: TeamMember;
  slug?: string;
  onBack?: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.57 22.3 24 17.8 24 12.5 24 5.87 18.63 0.5 12 0.5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24h11.495v-9.294H9.691v-3.622h3.129V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.796.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

/**
 * Renders the 3-column zero-scrollbar desktop profile view for a team member.
 */
export function TeamProfile({ member, slug, onBack }: TeamProfileProps) {
  const activeMember =
    member ?? (slug ? getTeamMemberBySlug(slug) : undefined) ?? TEAM_MEMBERS[0];

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [avatarError, setAvatarError] = useState(false);

  const { contact } = activeMember;
  const hasCredentials =
    Boolean(activeMember.education?.length) ||
    Boolean(activeMember.certifications?.length) ||
    Boolean(activeMember.spokenLanguages?.length);

  return (
    <div className="team-profile-shell w-full bg-[#0a0a0f] px-4 py-3 font-mono text-[#e2e4ec] md:px-6 xl:h-svh xl:overflow-hidden">
      <div className="flex h-full min-h-0 w-full flex-col gap-3">
        <div className="shrink-0">
          <button
            type="button"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#2a2a38] bg-[#16161f] px-3.5 py-1.5 text-sm font-medium text-[#e2e4ec] transition hover:border-[#e4007c] hover:text-[#e4007c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4007c]"
            onClick={() => onBack?.()}
          >
            <span aria-hidden="true">←</span>
            <span>Back to The Team</span>
          </button>
        </div>

        <div className="team-profile__grid grid min-h-0 flex-1 grid-cols-1 items-start gap-5 xl:h-full xl:grid-cols-[minmax(280px,19%)_minmax(0,1fr)_minmax(280px,19%)] xl:items-stretch">
          {/* Left Sider: Combined Credentials & Languages + Experience */}
          <aside
            className="team-profile__sider-scroll order-2 flex min-h-0 min-w-0 flex-col gap-3 xl:order-1 xl:h-full xl:overflow-hidden"
            aria-label="Credentials and experience"
          >
            {hasCredentials && (
              <section
                id="credentials"
                aria-label="Credentials & Languages"
                className="shrink-0 rounded-xl border border-[#2a2a38] bg-[#16161f] p-3.5"
              >
                <h3 className="m-0 mb-2.5 border-b border-[#2a2a38] pb-1.5 text-left font-mono text-base font-bold text-white">
                  Credentials &amp; Languages
                </h3>

                <div className="flex flex-col gap-2.5">
                  {activeMember.education && activeMember.education.length > 0 && (
                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e4007c]">
                        Education
                      </span>
                      {activeMember.education.map((edu) => (
                        <div key={edu.degree} className="flex flex-col gap-0.5">
                          <span className="font-mono text-xs text-[#a3a3a3]">{edu.period}</span>
                          <strong className="text-sm font-bold text-white">{edu.degree}</strong>
                          <span className="text-xs text-[#a3a3a3]">{edu.institution}</span>
                          {edu.credentialId && (
                            <span className="font-mono text-xs text-[#e4007c]">
                              {edu.credentialId}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {activeMember.certifications && activeMember.certifications.length > 0 && (
                    <div className="flex flex-col gap-1.5 border-t border-[#2a2a38] pt-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e4007c]">
                        Certifications
                      </span>
                      {activeMember.certifications.map((cert) => (
                        <div key={cert.name} className="flex flex-col gap-0.5">
                          <span className="font-mono text-xs text-[#a3a3a3]">{cert.date}</span>
                          <strong className="text-sm font-bold text-white">{cert.name}</strong>
                          <span className="text-xs text-[#a3a3a3]">{cert.issuer}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeMember.spokenLanguages && activeMember.spokenLanguages.length > 0 && (
                    <div className="flex flex-col gap-2 border-t border-[#2a2a38] pt-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e4007c]">
                        Languages
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeMember.spokenLanguages.map((lang) => (
                          <span
                            key={lang.language}
                            className="rounded-full border border-[#2a2a38] bg-[#1e1e2a] px-2.5 py-1 text-xs text-[#e2e4ec]"
                          >
                            {lang.language} · {lang.level}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            <div id="experience" className="rounded-xl border border-[#2a2a38] bg-[#16161f] p-3.5 xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
              <h3 className="m-0 mb-2.5 shrink-0 border-b border-[#2a2a38] pb-1.5 text-left font-mono text-base font-bold text-white">
                Experience
              </h3>
              <ol className="team-profile__timeline xl:min-h-0 xl:flex-1 xl:overflow-y-auto xl:pr-1.5">
                {activeMember.experience.map((entry) => (
                  <li
                    key={`${entry.year}-${entry.title}`}
                    className="team-profile__timeline-item"
                  >
                    <span className="team-profile__timeline-year">{entry.year}</span>
                    <strong className="team-profile__timeline-role">{entry.title}</strong>
                    <span className="team-profile__timeline-company">{entry.company}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Center Main: Hero, Featured Projects Carousel, Developer Telemetry */}
          <div className="team-profile__center-pane order-1 flex w-full min-h-0 min-w-0 flex-col gap-4 xl:order-2 xl:h-full">
            {/* Minimalist Editorial Hero (65% / 35%) */}
            <section className="team-profile__hero" aria-label="Member overview">
              <div className="team-profile__hero-copy">
                <span className="team-profile__status">
                  <span className="team-profile__status-dot" aria-hidden="true" />
                  <span>{activeMember.statusLabel}</span>
                </span>
                <h1 className="team-profile__headline">{activeMember.headline}</h1>
              </div>

              <div className="team-profile__hero-media">
                <div className="team-profile__portrait-ring">
                  {avatarError ? (
                    <span className="team-profile__portrait-fallback" aria-hidden="true">
                      {getInitials(activeMember.name)}
                    </span>
                  ) : (
                    <img
                      src={activeMember.avatar}
                      alt={`${activeMember.name} portrait`}
                      className="team-profile__portrait-img"
                      onError={() => setAvatarError(true)}
                    />
                  )}
                </div>
              </div>
            </section>

            {/* Featured Projects Carousel */}
            <section id="work" className="flex min-h-0 flex-1 flex-col justify-center" aria-labelledby="featured-projects-heading">
              <h2 id="featured-projects-heading" className="team-profile__h2">
                Featured Projects
              </h2>
              <ProjectsCarousel
                projects={activeMember.projects}
                onSelectProject={setSelectedProject}
              />
            </section>

            {/* Developer Telemetry (2fr / 1fr) */}
            <section id="telemetry" className="flex min-h-0 flex-1 flex-col" aria-label="Developer telemetry">
              <div className="grid h-full min-h-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-[2fr_1fr]">
                <ContributionHeatmap contributions={activeMember.contributions} />
                <LanguageDonut languages={activeMember.languageSplit} />
              </div>
            </section>
          </div>

          {/* Right Sider: About + Contact (with Icon + Text Download CV) */}
          <aside
            className="team-profile__sider-scroll order-3 flex min-h-0 min-w-0 flex-col gap-3 xl:h-full xl:overflow-y-auto"
            aria-label="About and contact"
          >
            <div id="about">
              <CodeAboutCard about={activeMember.about} />
            </div>

            <div id="contact" className="rounded-xl border border-[#2a2a38] bg-[#16161f] p-3.5">
              <h3 className="m-0 mb-2.5 border-b border-[#2a2a38] pb-1.5 text-left font-mono text-base font-bold text-white">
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

              <p className="mt-4 mb-0 text-center text-xs text-[#999999]">
                Let&rsquo;s build together
              </p>
            </div>
          </aside>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default TeamProfile;
