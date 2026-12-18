"use client";

import Link from "next/link";
import { useState } from "react";

export type CardProject = {
  slug: string;
  category: string;
  kind: string;
  year: string;
  title: string;
  summary: string;
  award: string;
};

export type Filter = { id: string; label: string };

const FILTERS: Filter[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI/ML" },
  { id: "software", label: "Software Development" },
  { id: "other", label: "Other" },
];

export function ProjectGrid({ projects, filters = FILTERS }: { projects: CardProject[]; filters?: Filter[] }) {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      <div className="section-head">
        <h2>Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="cards">
        {shown.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="card">
            <div className="card-meta">
              <span>{p.kind}</span>
              <span>{p.year}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            {p.award && <span className="badge">{p.award}</span>}
          </Link>
        ))}
      </div>
    </>
  );
}
