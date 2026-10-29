import Link from "next/link";

export function Header({ logo, showCertificates = true }: { logo: string; showCertificates?: boolean }) {
  const dot = logo.lastIndexOf(".");
  return (
    <header className="site-header">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <nav className="wrap nav" aria-label="Main">
        <Link href="/" className="nav-logo">
          {dot > 0 ? (
            <>
              {logo.slice(0, dot)}
              <span className="accent">{logo.slice(dot)}</span>
            </>
          ) : (
            logo
          )}
        </Link>
        <div className="nav-links">
          <Link href="/#work">/work</Link>
          <Link href="/#experience">/experience</Link>
          {showCertificates && <Link href="/#certificates">/certificates</Link>}
          <Link href="/#contact">/contact</Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer({ name }: { name: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <span>
          © {new Date().getFullYear()} {name.toLowerCase()}
        </span>
        <span>built with next.js · deployed on vercel</span>
      </div>
    </footer>
  );
}
