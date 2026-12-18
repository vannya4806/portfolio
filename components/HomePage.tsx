import Link from "next/link";
import { Header } from "@/components/Header";
import { Heatmap } from "@/components/Heatmap";
import { ProjectGrid } from "@/components/ProjectGrid";
import { getAwards, getCertificates, getEducation, getExperience, getProfile, getProjects } from "@/lib/content";

function Row({ left, title, detail, rank }: { left: string; title: string; detail: string; rank?: boolean }) {
  return (
    <div className="row">
      <span className={rank ? "rank" : "when"}>{left}</span>
      <div>
        <p className="title">{title}</p>
        {detail && <p className="detail">{detail}</p>}
      </div>
    </div>
  );
}

export async function HomePage({ variant = "ai" }: { variant?: "ai" | "pd" }) {
  const [profile, projects, experience, education, awards, certificates] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperience(),
    getEducation(),
    getAwards(),
    getCertificates(),
  ]);

  const pd = variant === "pd";
  const home = pd ? "/product-design" : "/";
  const status = pd ? profile.pdStatus || profile.status : profile.status;
  const headline = pd ? profile.pdHeadline || profile.headline : profile.headline;
  const bio = pd ? profile.pdBio || profile.bio : profile.bio;
  const cv = pd ? profile.pdCv || profile.cv : profile.cv;

  const cards = projects.map(({ slug, entry }) => ({
    slug,
    category: pd ? entry.pdCategory : entry.category,
    kind: entry.kind,
    year: entry.year,
    title: entry.title,
    summary: entry.summary,
    award: entry.award,
  }));

  return (
    <>
      <Header name={profile.name} cv={cv} home={home} />
      <main id="main">
        <Heatmap mode="follow" className="hero">
          <div className="wrap hero-inner">
            {status && <p className="status">{status}</p>}
            <h1>{headline}</h1>
            {bio && <p className="bio">{bio}</p>}
            <div className="btn-row">
              <Link href="#work" className="btn btn-dark">
                View projects
              </Link>
              <Link href="#contact" className="btn">
                Contact
              </Link>
            </div>
          </div>
        </Heatmap>

        <section id="work" className="wrap projects">
          <ProjectGrid
            projects={cards}
            filters={
              pd
                ? [
                    { id: "all", label: "All" },
                    { id: "product", label: "Product Designer" },
                    { id: "ai", label: "AI Engineer" },
                    { id: "other", label: "Others" },
                  ]
                : undefined
            }
          />
        </section>

        <section id="experience" className="wrap info">
          <div>
            <h2>Experience and certificates</h2>
            <div className="group">
              <p className="sub">Work</p>
              {experience.map(({ slug, entry }) => (
                <Row key={slug} left={entry.period} title={entry.role} detail={entry.organization} />
              ))}
            </div>
            {certificates.length > 0 && (
              <div className="group">
                <p className="sub">Certificates</p>
                {certificates.map(({ slug, entry }) => (
                  <Row key={slug} left={entry.year} title={entry.name} detail={entry.detail} />
                ))}
              </div>
            )}
          </div>
          <div>
            <h2>Education and awards</h2>
            <div className="group">
              <p className="sub">Education</p>
              {education.map(({ slug, entry }) => (
                <Row key={slug} left={entry.period} title={entry.degree} detail={entry.detail} />
              ))}
            </div>
            {awards.length > 0 && (
              <div className="group">
                <p className="sub">Awards</p>
                {awards.map(({ slug, entry }) => (
                  <Row key={slug} left={entry.rank} title={entry.title} detail={entry.detail} rank />
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="contact" className="wrap contact">
          <h2>{profile.contactHeading}</h2>
          {profile.contactText && <p>{profile.contactText}</p>}
          <div className="btn-row">
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="btn btn-accent">
                {profile.email}
              </a>
            )}
            {profile.github && (
              <a href={profile.github} className="btn" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} className="btn" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
          </div>
          <footer className="footer">
            <span>
              © {new Date().getFullYear()} {profile.name}
              {profile.location && ` · ${profile.location}`}
            </span>
          </footer>
        </section>
      </main>
    </>
  );
}
