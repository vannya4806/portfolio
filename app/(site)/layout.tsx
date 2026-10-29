import "@/styles/globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Header, Footer } from "@/components/SiteChrome";
import { getCertificates, getProfile } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [profile, certificates] = await Promise.all([getProfile(), getCertificates()]);
  return (
    <>
      <Header logo={profile.logo || profile.name} showCertificates={certificates.length > 0} />
      <main id="main">{children}</main>
      <Footer name={profile.name} />
      <Analytics />
    </>
  );
}
