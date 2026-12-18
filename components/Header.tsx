import Link from "next/link";

function cvHref(cv: string) {
  return cv.startsWith("/") || cv.startsWith("http") ? cv : `/files/${cv}`;
}

export function Header({ name, cv, nav = true, home = "/" }: { name: string; cv: string | null; nav?: boolean; home?: string }) {
  return (
    <header className="wrap header">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Link href={home} className="logo">
        {name}
      </Link>
      {nav && (
        <nav className="nav" aria-label="Main">
          <Link href={`${home}#work`}>Work</Link>
          <Link href={`${home}#experience`}>Experience</Link>
          {cv && (
            <a href={cvHref(cv)} className="pill" download>
              Download CV
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
