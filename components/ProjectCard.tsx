import Link from "next/link";
import { statusLabels } from "@/lib/content";

type Project = {
  title: string;
  role: string;
  date: string;
  summary: string;
  status: string;
  cover: string | null;
  tags: readonly string[];
  highlights: readonly { value: string; label: string }[];
  links: {
    github: string | null;
    figma: string | null;
    demo: string | null;
    appStore?: string | null;
  };
};

export function ProjectCard({
  slug,
  project,
  query = "",
}: {
  slug: string;
  project: Project;
  query?: string;
}) {
  const href = `/projects/${slug}${query}`;
  const stats = project.highlights.slice(0, 2);
  const showMedia = Boolean(project.cover) || stats.length > 0;
  const extLink = project.links.appStore
    ? { href: project.links.appStore, label: "app store" }
    : project.links.github
      ? { href: project.links.github, label: "github" }
    : project.links.figma
      ? { href: project.links.figma, label: "figma" }
      : project.links.demo
        ? { href: project.links.demo, label: "demo" }
        : null;

  return (
    <article className="card">
      {showMedia && (
        <div className="card-media">
          {project.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.cover} alt={`${project.title} screenshot`} loading="lazy" />
          ) : (
            stats.map((s) => (
              <div key={s.label}>
                <p className="stat-value">{s.value}</p>
                <p className="stat-label">{s.label}</p>
              </div>
            ))
          )}
        </div>
      )}
      <div className="card-body">
        <div className="card-meta">
          <span>{project.role}</span>
          <span>{project.date}</span>
        </div>
        <h3>
          <Link href={href}>{project.title}</Link>
        </h3>
        {project.status !== "none" && statusLabels[project.status] && (
          <span>
            <span className="badge">{statusLabels[project.status]}</span>
          </span>
        )}
        <p className="card-text">{project.summary}</p>
        {project.tags.length > 0 && (
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="card-links">
          <Link href={href}>case study →</Link>
          {extLink && (
            <a href={extLink.href} target="_blank" rel="noopener noreferrer" className="muted">
              {extLink.label} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
