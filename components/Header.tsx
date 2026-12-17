import Link from "next/link";

export function Header({ name, cv, nav = true }: { name: string; cv: string | null; nav?: boolean }) {
  return (
    <header className="wrap header">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Link href="/" className="logo">
        {name}
      </Link>
      {nav && (
        <nav className="nav" aria-label="Main">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          {cv && (
            <a href={cv} className="pill" download>
              Download CV
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
