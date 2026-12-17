import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Results } from "@/components/Results";
import { getProfile, getProject, getProjects } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.intro || p.summary };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const [project, all, profile] = await Promise.all([getProject(slug), getProjects(), getProfile()]);
  if (!project) notFound();

  const i = all.findIndex((p) => p.slug === slug);
  const next = all.length > 1 ? all[(i + 1) % all.length] : null;

  const facts = [
    { k: "My role", v: project.role },
    { k: "Team", v: project.team },
    { k: "Timeline", v: project.timeline },
    { k: "Tools", v: project.tools },
  ].filter((f) => f.v);
  const links = project.links.filter((l) => l.url);

  return (
    <>
      <Header name={profile.name} cv={profile.cv} />
      <main id="main">
        <section className="wrap case-hero">
          {project.caseLabel && <p className="case-label">{project.caseLabel}</p>}
          <h1>{project.title}</h1>
          {project.intro && <p className="intro">{project.intro}</p>}
          {(facts.length > 0 || links.length > 0) && (
            <div className="facts">
              {facts.map((f) => (
                <div key={f.k}>
                  <p className="k">{f.k}</p>
                  <p className="v">{f.v}</p>
                </div>
              ))}
              {links.length > 0 && (
                <div>
                  <p className="k">{links.length === 1 ? "Code" : "Links"}</p>
                  <p className="v">
                    {links.map((l) => (
                      <a key={l.url} href={l.url!} target="_blank" rel="noopener noreferrer">
                        {l.label} ↗
                      </a>
                    ))}
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        {(project.whatIDid || project.steps.length > 0) && (
          <section className="wrap split">
            <div>
              <h2>What I did</h2>
              {project.whatIDid && <p className="lead">{project.whatIDid}</p>}
            </div>
            {project.steps.length > 0 && (
              <ol className="steps">
                {project.steps.map((s, n) => (
                  <li key={s.title}>
                    <span className="n">{n + 1}</span>
                    <div>
                      <p className="t">{s.title}</p>
                      <p className="b">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        )}

        {project.decisions.length > 0 && (
          <section className="wrap decisions">
            <h2>Key decisions</h2>
            <p className="lead">The choices that shaped the project, and why I made them.</p>
            <div className="decision-grid">
              {project.decisions.map((d) => (
                <div key={d.question} className="decision">
                  <h3>{d.question}</h3>
                  {d.context && (
                    <div>
                      <p className="k">{d.contextLabel}</p>
                      <p className="v">{d.context}</p>
                    </div>
                  )}
                  <div>
                    <p className="k">Chose</p>
                    <p className="v chose">{d.chose}</p>
                  </div>
                  <div className="why">
                    <p className="k">Why</p>
                    <p className="v">{d.why}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.results.length > 0 && (
          <section className="wrap results">
            <Results results={project.results} />
          </section>
        )}

        {next && next.slug !== slug && (
          <footer className="wrap next">
            <Link href={`/projects/${next.slug}`}>
              <span className="k">Next project</span>
              <span className="v">{next.entry.title} →</span>
            </Link>
          </footer>
        )}
      </main>
    </>
  );
}
