import "@/styles/globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Header, Footer } from "@/components/SiteChrome";
import { getProfile, getVersionCertificateFlags } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [profile, certificates] = await Promise.all([getProfile(), getVersionCertificateFlags()]);
  return (
    <>
      <Header logo={profile.logo || profile.name} certificates={certificates} />
      <main id="main">{children}</main>
      <Footer name={profile.name} />
      <Analytics />
    </>
  );
}
