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

export const statusLabels: Record<string, string> = {
  "in-progress": "in progress",
  "published-paper": "published paper",
  award: "award winner",
};
