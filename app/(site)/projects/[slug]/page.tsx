import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects, getVersionProjectOrder, statusLabels } from "@/lib/content";
import { CaseStudyNav } from "@/components/VersionLinks";
import { ScenarioSwitcher } from "@/components/ScenarioSwitcher";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.cover ? [project.cover] : undefined,
    },
  };
}

const linkLabels = {
  github: "github",
  figma: "figma",
  demo: "live demo",
  paper: "paper",
  appStore: "app store",
} as const;

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const [all, order] = await Promise.all([getProjects(), getVersionProjectOrder()]);
  const titles = Object.fromEntries(all.map((p) => [p.slug, p.entry.title]));
  const navProps = { slug, order, titles };

  const links = (Object.keys(linkLabels) as (keyof typeof linkLabels)[])
    .filter((k) => project.links[k])
    .map((k) => ({ href: project.links[k] as string, label: linkLabels[k] }));

  const facts = [
    { k: "role", v: project.role },
    { k: "context", v: project.context },
    { k: "date", v: project.date },
  ].filter((f) => f.v);

  let n = 0;
  const label = (s: string) => `// ${s}`;

  return (
    <article className="wrap-narrow">
      <header className="case-hero">
        <p className="eyebrow" style={{ marginBottom: 16 }}>
          <Suspense fallback={<Link href="/#work">← /work</Link>}>
            <CaseStudyNav {...navProps} part="top" />
          </Suspense>{" "}
          &nbsp;case_study / {slug}
        </p>
        <h1>{project.title}</h1>
        {project.status !== "none" && statusLabels[project.status] && (
          <p style={{ margin: "0 0 16px" }}>
            <span className="badge">{statusLabels[project.status]}</span>
          </p>
        )}
        <p className="lead" style={{ marginBottom: 28 }}>
          {project.summary}
        </p>
        <div className="facts">
          {facts.map((f) => (
            <div key={f.k}>
              <p className="mono faint" style={{ fontSize: 12, marginBottom: 4 }}>
                {f.k}
              </p>
              <p style={{ fontWeight: 500 }}>{f.v}</p>
            </div>
          ))}
          {links.length > 0 && (
            <div>
              <p className="mono faint" style={{ fontSize: 12, marginBottom: 4 }}>
                links
              </p>
              <p style={{ fontWeight: 500, display: "flex", gap: 12, flexWrap: "wrap" }}>
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </p>
            </div>
          )}
        </div>
        {project.cover && (
          <div className="cover">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.cover} alt={`${project.title} screenshot`} />
          </div>
        )}
      </header>

      {project.problem && (
        <section className="case-section">
          <p className="eyebrow">{label("problem")}</p>
          <p className="prose">{project.problem}</p>
        </section>
      )}

      {project.approach.length > 0 && (
        <section className="case-section">
          <p className="eyebrow">{label("approach")}</p>
          <ol className="steps">
            {project.approach.map((step) => (
              <li key={step}>
                <span className="mono accent">{String(++n).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {project.scenarios.length > 0 && (
        <section className="case-section">
          <p className="eyebrow">
            {label(project.scenarios.length > 1 ? "results — switch the scenario" : "results")}
          </p>
          <ScenarioSwitcher scenarios={project.scenarios} />
        </section>
      )}

      {project.sections.map((s) => (
        <section key={s.heading} className="case-section">
          <p className="eyebrow">{label(s.heading)}</p>
          <p className="prose">{s.body}</p>
        </section>
      ))}

      <section className="case-section" style={{ paddingBottom: 88 }}>
        {project.tags.length > 0 && (
          <>
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              {label("stack")}
            </p>
            <div className="tags" style={{ fontSize: 13, marginBottom: 40 }}>
              {project.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </>
        )}
        <div
          className="mono"
          style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 14 }}
        >
          <Suspense
            fallback={
              <Link href="/#work" className="muted">
                ← all projects
              </Link>
            }
          >
            <CaseStudyNav {...navProps} part="bottom" />
          </Suspense>
        </div>
      </section>
    </article>
  );
}
