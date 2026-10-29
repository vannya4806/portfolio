import {
  getProfile,
  getProjects,
  getExperience,
  getAchievements,
  getCertificates,
  getLeadership,
} from "@/lib/content";
import { ProjectCard } from "@/components/ProjectCard";

export default async function Home() {
  const [profile, projects, experience, achievements, certificates, leadership] =
    await Promise.all([
      getProfile(),
      getProjects(),
      getExperience(),
      getAchievements(),
      getCertificates(),
      getLeadership(),
    ]);

  const featured = projects.filter((p) => p.entry.featured);
  let n = 0;
  const num = () => `// ${String(++n).padStart(2, "0")}`;

  return (
    <div className="wrap">
      <section className="hero section">
        {profile.status && <p className="status">{profile.status}</p>}
        <h1>{profile.headline}</h1>
        {profile.bio && <p className="lead">{profile.bio}</p>}
        <div className="btn-row">
          <a href="#work" className="btn btn-primary">
            View projects
          </a>
          {profile.cv && (
            <a href={profile.cv} className="btn mono" download>
              cv.pdf ↓
            </a>
          )}
        </div>
        <div className="socials">
          {profile.email && <a href={`mailto:${profile.email}`}>email</a>}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              github
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin
            </a>
          )}
          {profile.location && <span>{profile.location.toLowerCase()}</span>}
        </div>
      </section>

      {featured.length > 0 && (
        <section id="work" className="section">
          <p className="eyebrow">{num()}</p>
          <h2 className="h2">Selected projects</h2>
          <div className="grid">
            {featured.map((p) => (
              <ProjectCard key={p.slug} slug={p.slug} project={p.entry} />
            ))}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section id="experience" className="section">
          <p className="eyebrow">{num()}</p>
          <h2 className="h2">Experience</h2>
          <div className="rows">
            {experience.map(({ slug, entry }) => (
              <div key={slug} className="row">
                <p className="mono faint" style={{ fontSize: 13 }}>
                  {entry.period}
                </p>
                <div>
                  <h3>
                    {entry.title}
                    {entry.organization && <> · {entry.organization}</>}
                  </h3>
                  {entry.description && <p className="muted">{entry.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {achievements.length > 0 && (
        <section className="section">
          <p className="eyebrow">{num()}</p>
          <h2 className="h2">Achievements</h2>
          <div className="grid-sm">
            {achievements.map(({ slug, entry }) => (
              <div key={slug} className="mini-card">
                {entry.badge && (
                  <p className="mono accent" style={{ fontSize: 13, marginBottom: 6 }}>
                    {entry.badge}
                  </p>
                )}
                <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{entry.title}</p>
                {entry.detail && (
                  <p className="muted" style={{ fontSize: 14 }}>
                    {entry.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {certificates.length > 0 && (
        <section id="certificates" className="section">
          <p className="eyebrow">{num()}</p>
          <h2 className="h2">Certificates</h2>
          <div className="grid-sm">
            {certificates.map(({ slug, entry }) => (
              <article key={slug} className="card">
                {entry.image && (
                  <div className="card-media" style={{ aspectRatio: "16 / 10" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={entry.image} alt={`${entry.name} certificate`} loading="lazy" />
                  </div>
                )}
                <div className="card-body" style={{ padding: 16, gap: 4 }}>
                  <p style={{ fontSize: 15, fontWeight: 600 }}>{entry.name}</p>
                  <p className="muted" style={{ fontSize: 13 }}>
                    {[entry.issuer, entry.date].filter(Boolean).join(" · ")}
                  </p>
                  {entry.credentialId && (
                    <p className="mono faint" style={{ fontSize: 12 }}>
                      id: {entry.credentialId}
                    </p>
                  )}
                  {entry.verifyUrl && (
                    <a
                      href={entry.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono"
                      style={{ fontSize: 13, marginTop: 6 }}
                    >
                      verify ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {leadership.length > 0 && (
        <section className="section">
          <p className="eyebrow">{num()}</p>
          <h2 className="h2" style={{ marginBottom: 24 }}>
            Leadership
          </h2>
          <div className="rows">
            {leadership.map(({ slug, entry }) => (
              <div key={slug} className="row-compact">
                <span>
                  <strong style={{ fontWeight: 600 }}>{entry.role}</strong>
                  {entry.organization && <span className="muted"> · {entry.organization}</span>}
                </span>
                <span className="mono faint" style={{ fontSize: 13 }}>
                  {entry.date}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="contact" className="section" style={{ padding: "88px 0 96px" }}>
        <p className="status" style={{ marginBottom: 12 }}>
          $ echo &quot;let&apos;s talk&quot;
        </p>
        <h2 className="h2" style={{ fontSize: 36, marginBottom: 16 }}>
          {profile.contactHeading}
        </h2>
        {profile.contactText && (
          <p className="lead" style={{ fontSize: 17, maxWidth: 560, marginBottom: 28 }}>
            {profile.contactText}
          </p>
        )}
        <div className="btn-row">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
          )}
          {profile.cv && (
            <a href={profile.cv} className="btn mono" download>
              cv.pdf ↓
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
