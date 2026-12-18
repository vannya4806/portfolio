import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { getProfile } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProfile();
  const headline = p.pdHeadline || p.headline;
  return { title: { absolute: `${p.name} · ${headline}` }, description: p.pdBio || p.bio || undefined };
}

export default function ProductDesign() {
  return <HomePage variant="pd" />;
}
