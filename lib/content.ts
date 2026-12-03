import { createReader } from "@keystatic/core/reader";
import config from "../keystatic.config";

export const reader = createReader(process.cwd(), config);

type Dated = { entry: { sortDate: string | null } };
const newestFirst = (a: Dated, b: Dated) =>
  (b.entry.sortDate ?? "").localeCompare(a.entry.sortDate ?? "");

export async function getProfile() {
  const profile = await reader.singletons.profile.read();
  if (!profile) throw new Error("Profile is missing. Fill it in at /keystatic.");
  return profile;
}

export async function getProjects() {
  const all = await reader.collections.projects.all();
  return all.filter((p) => p.entry.published).sort(newestFirst);
}

export async function getProject(slug: string) {
  const entry = await reader.collections.projects.read(slug);
  if (!entry || !entry.published) return null;
  return entry;
}

export async function getExperience() {
  return (await reader.collections.experience.all()).sort(newestFirst);
}

export async function getAchievements() {
  return (await reader.collections.achievements.all()).sort(newestFirst);
}

export async function getCertificates() {
  return (await reader.collections.certificates.all()).sort(newestFirst);
}

export async function getLeadership() {
  return (await reader.collections.leadership.all()).sort(newestFirst);
}

/* ---------- Portfolio versions ---------- */

export const VERSIONS = {
  ai: { path: "/", label: "AI Engineer" },
  ios: { path: "/ios", label: "iOS Developer" },
  uiux: { path: "/uiux", label: "UI/UX Designer" },
} as const;

export type VersionKey = keyof typeof VERSIONS;

export function isVersionKey(v: unknown): v is VersionKey {
  return typeof v === "string" && v in VERSIONS;
}

/** Keeps the order given in the admin; an empty list means "show everything". */
function pick<T extends { slug: string }>(all: T[], slugs: readonly (string | null)[]) {
  const wanted = slugs.filter((s): s is string => Boolean(s));
  if (wanted.length === 0) return all;
  return wanted
    .map((slug) => all.find((item) => item.slug === slug))
    .filter((item): item is T => Boolean(item));
}

export async function getVersion(key: VersionKey) {
  const [profile, versions, projects, experience, achievements, certificates, leadership] =
    await Promise.all([
      getProfile(),
      reader.singletons.versions.read(),
      getProjects(),
      getExperience(),
      getAchievements(),
      getCertificates(),
      getLeadership(),
    ]);

  const v = versions?.[key];
  const summaries = new Map(
    (v?.projects ?? [])
      .filter((p) => p.project && p.summary)
      .map((p) => [p.project as string, p.summary])
  );
  const featured = pick(
    v && v.projects.length > 0 ? projects : projects.filter((p) => p.entry.featured),
    (v?.projects ?? []).map((p) => p.project)
  ).map((p) => ({ ...p, summary: summaries.get(p.slug) ?? p.entry.summary }));

  return {
    key,
    path: VERSIONS[key].path,
    profile,
    headline: v?.headline || profile.headline,
    bio: v?.bio || profile.bio,
    cv: v?.cv || profile.cv,
    projects: featured,
    experience,
    achievements: pick(achievements, v?.achievements ?? []),
    certificates: pick(certificates, v?.certificates ?? []),
    leadership: pick(leadership, v?.leadership ?? []),
  };
}

/** Project order per version, used for "next project" and back links on case studies. */
export async function getVersionProjectOrder() {
  const entries = await Promise.all(
    (Object.keys(VERSIONS) as VersionKey[]).map(
      async (k) => [k, (await getVersion(k)).projects.map((p) => p.slug)] as const
    )
  );
  return Object.fromEntries(entries) as Record<VersionKey, string[]>;
}

/** Which versions show a Certificates section (for the header nav). */
export async function getVersionCertificateFlags() {
  const entries = await Promise.all(
    (Object.keys(VERSIONS) as VersionKey[]).map(
      async (k) => [k, (await getVersion(k)).certificates.length > 0] as const
    )
  );
  return Object.fromEntries(entries) as Record<VersionKey, boolean>;
}

export const statusLabels: Record<string, string> = {
  "in-progress": "in progress",
  "published-paper": "published paper",
  award: "award winner",
};
