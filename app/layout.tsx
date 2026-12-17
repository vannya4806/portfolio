import "@/styles/globals.css";
import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/inter-tight/latin-400.css";
import "@fontsource/inter-tight/latin-500.css";
import "@fontsource/inter-tight/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import { Analytics } from "@vercel/analytics/next";
import { getProfile } from "@/lib/content";


export async function generateMetadata(): Promise<Metadata> {
  const p = await getProfile();
  const title = `${p.name} · ${p.headline}`;
  return {
    metadataBase: p.siteUrl ? new URL(p.siteUrl) : undefined,
    title: { default: title, template: `%s · ${p.name}` },
    description: p.bio || p.headline,
    openGraph: { title, description: p.bio || p.headline, type: "website" },
  };
}

export const viewport = { themeColor: "#e6ebe3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
