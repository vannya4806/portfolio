import { Suspense } from "react";
import Link from "next/link";
import { LogoLink, NavLinks } from "./VersionLinks";

type Flags = { ai: boolean; ios: boolean; uiux: boolean };

export function Header({ logo, certificates }: { logo: string; certificates: Flags }) {
  const dot = logo.lastIndexOf(".");
  const logoText =
    dot > 0 ? (
      <>
        {logo.slice(0, dot)}
        <span className="accent">{logo.slice(dot)}</span>
      </>
    ) : (
      logo
    );
  return (
    <header className="site-header">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <nav className="wrap nav" aria-label="Main">
        <Suspense
          fallback={
            <Link href="/" className="nav-logo">
              {logoText}
            </Link>
          }
        >
          <LogoLink className="nav-logo">{logoText}</LogoLink>
        </Suspense>
        <div className="nav-links">
          <Suspense
            fallback={
              <>
                <Link href="/#work">/work</Link>
                <Link href="/#experience">/experience</Link>
                <Link href="/#contact">/contact</Link>
              </>
            }
          >
            <NavLinks certificates={certificates} />
          </Suspense>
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
