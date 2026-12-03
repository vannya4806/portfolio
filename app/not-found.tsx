import "@/styles/globals.css";
import Link from "next/link";
import { Header, Footer } from "@/components/SiteChrome";
import { getProfile, getVersionCertificateFlags } from "@/lib/content";

export const metadata = { title: "Page not found" };

export default async function NotFound() {
  const [profile, certificates] = await Promise.all([getProfile(), getVersionCertificateFlags()]);
  const domain = profile.logo || "this-site";

  return (
    <>
      <Header logo={profile.logo || profile.name} certificates={certificates} />
      <main id="main" className="wrap" style={{ padding: "96px 24px", minHeight: "70vh" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <div className="terminal">
            <p className="muted">$ curl {domain}/this-page</p>
            <p style={{ color: "var(--danger)" }}>error 404: route not found</p>
            <p className="muted">$ suggest --closest</p>
            <p className="accent">→ /work, /experience, /contact</p>
          </div>
          <h1 style={{ margin: "0 0 12px", fontSize: 36, fontWeight: 600, letterSpacing: "-0.02em" }}>
            This page doesn&apos;t exist
          </h1>
          <p className="lead" style={{ fontSize: 17, marginBottom: 28 }}>
            The link may be outdated, or the project was moved. Everything else is still where it
            should be.
          </p>
          <div className="btn-row">
            <Link href="/" className="btn btn-primary">
              Back to home
            </Link>
            <Link href="/#work" className="btn mono">
              /work
            </Link>
          </div>
        </div>
      </main>
      <Footer name={profile.name} />
    </>
  );
}
