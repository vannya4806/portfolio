import { createReader } from "@keystatic/core/reader";
import config from "../keystatic.config";

export const reader = createReader(process.cwd(), config);

type Ordered = { entry: { order: number | null } };
const byOrder = (a: Ordered, b: Ordered) => (a.entry.order ?? 0) - (b.entry.order ?? 0);

export async function getProfile() {
  const profile = await reader.singletons.profile.read();
  if (!profile) throw new Error("Profile is missing. Fill it in at /keystatic.");
  return profile;
}

export async function getProjects() {
  const all = await reader.collections.projects.all();
  return all.filter((p) => p.entry.published).sort(byOrder);
}

export async function getProject(slug: string) {
  const entry = await reader.collections.projects.read(slug);
  return entry && entry.published ? entry : null;
}

export const getExperience = async () => (await reader.collections.experience.all()).sort(byOrder);
export const getEducation = async () => (await reader.collections.education.all()).sort(byOrder);
export const getAwards = async () => (await reader.collections.awards.all()).sort(byOrder);
export const getCertificates = async () => (await reader.collections.certificates.all()).sort(byOrder);
